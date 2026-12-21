const fs=require('node:fs');process.chdir(__dirname);
const dir='./';
const read=p=>fs.readFileSync(p,'utf8'),b64=p=>fs.readFileSync(p).toString('base64');


const set={...require('./icons.json'),OFL:read(dir+'OFL.txt').replaceAll('--','- -'),REG:b64(dir+'SpaceGrotesk_400Regular.ttf'),BOLD:b64(dir+'SpaceGrotesk_700Bold.ttf'),DATA:read('lecture.js'),APP:read('app.js'),DIAGRAMS:read('diagrams.js')};

let html=read('shell.html');for(let i=0;i<2;i++)html=html.replace(/\{\{([A-Z]+)\}\}/g,(all,k)=>set[k]||all);
if(html.includes('{{'))throw Error('Missing variable');
html=html.replace(/<\/html>\s*$/i,'<!--\n'+read('LICENSE-lucide.txt').replaceAll('--','- -')+'\n--></html>');
const js=html.split('<script>')[1].split('</script>')[0];new Function(js);const all=Function(set.DATA+';return slides;')();
if(all.at(-1).end!==90)throw Error('Schedule');const polls=all.filter(q=>q.type==='poll').map(({id,title,context,options,key,answer})=>({id,title,context,options,key,answer}));
const guide=Function(set.DATA+';'+set.DIAGRAMS+';const nm=n=>String(n).padStart(2,"0"),abc="ABCD";'+set.APP.slice(set.APP.indexOf('function notesHTML'),set.APP.indexOf('function showDialog'))+set.APP.slice(set.APP.indexOf('function guideSource'),set.APP.indexOf('function help()'))+';return guideSource()')();
if(polls.length!==14||all.some(s=>s.min<=0))throw Error("Check schedule");
const studyHtml=html.replace('const studyMode =/*STUDY*/false;','const studyMode =/*STUDY*/true;');
if(studyHtml===html)throw Error('Study flag');
fs.writeFileSync('../lib/material.js','export const polls='+JSON.stringify(polls)+';\nexport const html='+JSON.stringify(html)+';\n');
fs.writeFileSync('../Vodic-za-predavaca-v3.html',guide);
fs.writeFileSync('../Ko-ima-pristup-v3.html',html);
fs.writeFileSync('../public/index.html',studyHtml);
console.log(all.length,'slajdova /',polls.length,'glasanja /',all.at(-1).end,'min');