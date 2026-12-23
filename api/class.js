import {randomBytes, createHash, timingSafeEqual} from 'node:crypto';
import QRCode from '../lib/QRCode/index.js';
import {html,polls} from '../lib/material.js';

const ttl=14400;
const random=n=>randomBytes(n).toString('hex');
const digest=value=>createHash('sha256').update(value).digest();
const cookie=(value,age=ttl)=>'__Host-fon='+value+'; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age='+age;
const defaults={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY'};
const json=(data,status=200,h={})=>Response.json(data,{status,headers:{...defaults,...h}});
const err=status=>json({error:status},status);
const roomPattern=/^[A-F0-9]{8}$/;
const redisKey=code=>'fon:v2:'+code;
async function redis(...command){
  const r=await fetch(process.env.UPSTASH_REDIS_REST_URL,{
    method:'POST',headers:{Authorization:'Bearer '+process.env.UPSTASH_REDIS_REST_TOKEN,'Content-Type':'application/json'},
    body:JSON.stringify(command),signal:AbortSignal.timeout(6000),cache:'no-store'
  });
  if(!r.ok) throw Error('Redis');
  const result=await r.json();
  if(result.error || !('result' in result))throw Error('Redis result');
  return result.result;
}
function qrSvg(url) {
  const qr=new QRCode(-1,0); qr.addData(url); qr.make();
  const size=qr.modules.length+8;
  let squares='';
  qr.modules.forEach((row,y)=>row.forEach((on,x)=>{if(on)squares+='M'+(x+4)+' '+(y+4)+'h1v1h-1z'}));
  return '<svg xmlns="http://www.w3.org/2000/svg" width="'+size*12+'" height="'+size*12+'" viewBox="0 0 '+size+' '+size+'" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path fill="black" d="'+squares+'"/></svg>';
}

// Only one hash per room. Never expose voter IDs on the state or stats routes.
const create=`
if redis.call('EXISTS',KEYS[1])==1 then return 0 end
redis.call('HSET',KEYS[1],'owner',ARGV[1],'phase','waiting','round',ARGV[2],'idx',-1,'seq',0)
redis.call('EXPIRE',KEYS[1],ARGV[3])
return 1`;
const change=`
local k=KEYS[1]
local owner,cmd,idx,seq,round=unpack(ARGV)
if redis.call('HGET',k,'owner')~=owner then return 403 end
if cmd=='end' then return redis.call('DEL',k) end
if cmd=='start' then
 local lifetime=redis.call('PTTL',k)
 if lifetime<1 then return 403 end
 redis.call('DEL',k)
 local phase='open'
 if idx=='-1' then phase='waiting' end
 redis.call('HSET',k,'owner',owner,'phase',phase,'round',round,'idx',idx,'seq',seq,'c0',0,'c1',0,'c2',0,'c3',0)
 redis.call('PEXPIRE',k,lifetime)
elseif cmd~='stats' then
 if redis.call('HGET',k,'seq')~=seq or redis.call('HGET',k,'idx')~=idx then return 409 end
 if cmd=='close' and redis.call('HGET',k,'phase')~='open' then return 409 end
 redis.call('HSET',k,'phase',cmd)
end
return redis.call('HMGET',k,'seq','c0','c1','c2','c3')`;
const vote=`
local k=KEYS[1]
local round,id,choice=unpack(ARGV)
if redis.call('HGET',k,'phase')~='open' or redis.call('HGET',k,'round')~=round then return 409 end
local field='v:'..id
local old=redis.call('HGET',k,field)
if old==choice then return 200 end
if old then
 redis.call('HINCRBY',k,'c'..old,-1)
else
 if tonumber(redis.call('HGET',k,'n') or '0')>=1500 then return 429 end
 redis.call('HINCRBY',k,'n',1)
end
redis.call('HSET',k,field,choice)
redis.call('HINCRBY',k,'c'..choice,1)
return 200`;

async function handle(req){
 const url=new URL(req.url), op=url.searchParams.get('op');
 const secret=process.env.PRESENTER_SECRET;
 if(!secret||secret.length<24||!process.env.UPSTASH_REDIS_REST_TOKEN||!/^https:\/\//.test(process.env.UPSTASH_REDIS_REST_URL))return err(503);
 const isPost=['login','sync','end','vote'].includes(op);
 if(!isPost&&!['stats','qr','deck','state'].includes(op))return err(404);
 if(req.method!==(isPost?'POST':'GET'))return err(405);
 let body={};
 if(isPost){
   if(req.headers.get('origin')!==url.origin||!/^application\/json(;|$)/i.test(req.headers.get('content-type')||''))return err(403);
   if(Number(req.headers.get('content-length'))>2048)return err(413);
   const text=await req.text();
   if(text.length>2048)return err(413);
   try{body=JSON.parse(text)}catch{return err(400)}
   if(!body||typeof body!=='object')return err(400);
 }
 if(op==='login'){
   if(typeof body.secret!=='string'||!timingSafeEqual(digest(secret),digest(body.secret)))return err(401);
   const room=random(4).toUpperCase(),token=random(32);
   const ok=await redis('EVAL',create,1,redisKey(room),digest(token).toString('hex'),random(12),String(ttl));
   if(ok!==1)return err(503);
   return json({room},200,{'Set-Cookie':cookie(room+'.'+token)});
 }
 if(op==='state'||op==='vote'){
   const room=url.searchParams.get('s')||'';
   if(!roomPattern.test(room))return err(400);
   const k=redisKey(room);
   if(op==='vote'){
     const {id,round,choice}=body;
     if(typeof id!=='string'||!/^[a-f0-9]{32}$/.test(id)||typeof round!=='string'||!/^[a-f0-9]{24}$/.test(round)||!Number.isInteger(choice)||choice<0||choice>3)return err(400);
     const status=await redis('EVAL',vote,1,k,round,id,String(choice));
     return status===200?json({round,choice}):err(status);
   }
   const [phase,round,idx]=await redis('HMGET',k,'phase','round','idx');
   if(!phase)return err(404);
   const state={phase,round};
   if(phase!=='waiting'){
      const i=polls.findIndex(p=>p.id===Number(idx));
      if(i<0)return err(503);
      const {title,context,options,answer,key}=polls[i];
      Object.assign(state,{title,context,options,no:i+1,total:polls.length});
      if(phase==='reveal')Object.assign(state,{answer,key});
   }
   return json(state,200,{'Cache-Control':'public, max-age=0, must-revalidate','Vercel-CDN-Cache-Control':'public, s-maxage=2'});
 }
 const match=(req.headers.get('cookie')||'').match(/(?:^|;\s*)__Host-fon=([A-F0-9]{8})\.([a-f0-9]{64})(?:;|$)/);
 if(!match)return err(401);
 const [,room,token]=match,k=redisKey(room),owner=digest(token).toString('hex');
 if(op==='qr'||op==='deck'){
    if(await redis('HGET',k,'owner')!==owner)return err(403);
    const link=url.origin+'/vote.html?s='+room;
    if(op==='qr')return new Response(qrSvg(link),{headers:{...defaults,'Content-Type':'image/svg+xml'}});
    const config=JSON.stringify({room,url:link}).replaceAll('<','\\u003c');
    return new Response(html.replace('/*CONFIG*/null',()=>config),{headers:{...defaults,'Content-Type':'text/html;charset=utf-8'}});
 }
 const cmd=op==='sync'?body.cmd:op;
 if(op==='sync'&&(!['start','close','reveal'].includes(cmd)||!Number.isSafeInteger(body.seq)||body.seq<1||
   !(body.idx===-1&&cmd==='start'||polls.some(p=>p.id===body.idx))))return err(400);
 const result=await redis('EVAL',change,1,k,owner,cmd,String(body.idx??-1),String(body.seq??0),random(12));
 if(result===403||result===409)return err(result);
 if(op==='end')return json({ok:true},200,{'Set-Cookie':cookie('',0)});
 return json({seq:Number(result[0]),counts:result.slice(1).map(Number)});
}
export default {async fetch(request){try{return await handle(request)}catch{return err(503)}}};
