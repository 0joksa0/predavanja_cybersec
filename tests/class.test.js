import test from 'node:test';
import assert from 'node:assert/strict';
import app from '../api/class.js';
import {polls,html} from '../lib/material.js';
import {readFileSync} from 'node:fs';
const origin='https://predavanje.example';
async function call(op,body,cookie='',status=200){
 const headers={origin,cookie,'content-type':'application/json'};
 const request=new Request(origin+'/api/class?op='+op,{method:body?'POST':'GET',headers,body:JSON.stringify(body)});
 const response=await app.fetch(request);
 assert.equal(response.status,status,op);
 return response;
}
test('Materijal i klijentske skripte',()=>{
 assert.equal(polls.length,14);
 assert.equal(new Set(polls.map(x=>x.id)).size,14);
 for(const p of polls){assert.equal(p.options.length,4);assert.ok(p.options[p.key]&&p.answer)}
 for(const page of [html,...['index','vote','predavac'].map(x=>readFileSync('public/'+x+'.html','utf8'))]){
   new Function(page.split('<script>')[1].split('</script>')[0])
 }
 assert.ok(!readFileSync('public/vote.html','utf8').includes(polls[0].answer));
 assert.ok(!readFileSync('public/predavac.html','utf8').includes(polls[0].answer));
});
test('Samostalno učenje je nezavisno od sesije i servera',()=>{
 const page=readFileSync('public/index.html','utf8');
 assert.ok(page.includes('const studyMode =/*STUDY*/true;'));
 assert.ok(page.includes('const liveCfg =/*CONFIG*/null;'));
 assert.ok(page.includes('Samostalno učenje'));
 assert.ok(!page.includes('PRESENTER_SECRET'));
 assert.ok(!page.includes('UPSTASH'));
 new Function(page.split('<script>')[1].split('</script>')[0]);
});
test('Zatvoreno bez konfiguracije',async()=>{
 const before=process.env.PRESENTER_SECRET;
 delete process.env.PRESENTER_SECRET;
 try{await call('login',{secret:'primer'},'',503)}
 finally{if(before)process.env.PRESENTER_SECRET=before}
});
test('Dve odvojene sesije, 14 rundi, ponovljen i zakasneli glas, otkrivanje i brisanje',{skip:process.env.TEST_REDIS!=='yes'},async()=>{
 const login=async()=>{
   const res=await call('login',{secret:process.env.PRESENTER_SECRET});
   assert.match(res.headers.get('set-cookie'),/HttpOnly/);
   return {cookie:res.headers.get('set-cookie').split(';')[0],room:(await res.json()).room}
 };
 await call('login',{secret:'pogresna'},'',401);
 for(const op of ['stats','deck','qr'])await call(op,undefined,'',401);
 await call('sync',{cmd:'start',idx:1,seq:1},'',401);
 const {cookie,room}=await login(),other=await login();
 const state=async(s=room)=>(await call('state&s='+s)).json();
 const stats=async()=>(await call('stats',undefined,cookie)).json();
 assert.equal((await state()).phase,'waiting');
 const deck=await (await call('deck',undefined,cookie)).text();
 assert.ok(deck.includes(origin+'/vote.html?s='+room)&&!deck.includes('/*CONFIG*/null')&&!deck.includes(process.env.PRESENTER_SECRET));
 assert.match(await (await call('qr',undefined,cookie)).text(),/^<svg /);
 let last;
 for(const [i,p] of polls.entries()){
  const sync=async cmd=>(await call('sync',{cmd,idx:p.id,seq:i+1},cookie)).json();
  const submit=(id,choice,round,status)=>call('vote&s='+room,{id:id.repeat(32),choice,round},'',status);
  assert.deepEqual((await sync('start')).counts,[0,0,0,0]);
  const q=await state();
  assert.equal(q.no,i+1);assert.equal(q.phase,'open');assert.ok(!('key' in q||'answer' in q));
  assert.equal((await state(other.room)).phase,'waiting');
  if(last)await submit('c',0,last,409);
  await submit('a',9,q.round,400);
  await submit('a',0,q.round);
  await submit('a',0,q.round);
  await submit('a',2,q.round);
  await submit('b',1,q.round);
  assert.deepEqual((await stats()).counts,[0,1,1,0]);
  await sync('close');
  const closed=await state();
  assert.equal(closed.phase,'close');assert.ok(!('key' in closed||'answer' in closed));
  await submit('b',2,q.round,409);
  await sync('reveal');
  const revealed=await state();
  assert.equal(revealed.key,p.key);assert.equal(revealed.answer,p.answer);
  last=q.round;
 }
 await call('end',{},cookie);
 await call('state&s='+room,undefined,'',404);
 await call('deck',undefined,cookie,403);
 await call('end',{},other.cookie);
});
