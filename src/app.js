
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)), main=$('#main'),rail=$('#rail'),modal=$('#modal'),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const nm=n=>String(n).padStart(2,'0'), abc='ABCD',hud=(content,kind='')=>'<div class="kicker '+kind+'">'+content+'</div>',heading=t=>'<h1>'+t+'</h1>';
const btn=(op,label,k='minor',extra='')=>'<button class="'+k+'" data-do="'+op+'" '+extra+'>'+label+'</button>';
const tabs=(a,n,op='sub')=>'<div class="tabbar">'+a.map((v,j)=>btn(op,v,'tab','data-v="'+j+'" aria-pressed="'+(n===j)+'"')).join('')+'</div>';
let current=Math.max(0,Math.min(slides.length-1,(parseInt(location.hash.slice(1))||1)-1)), sub=0,seen=new Set(),ticking=0,clock=45,pairShow=false;
let mode=0,stage=0,playing=false,animTimer=null,deadline=0,frozen=false,left=0,selected=-1,openAnswer=false,results=false,counts=[],voteNo=0,liveError=false,serial=0,commands=Promise.resolve(),adminPoll=0;
const data=()=>slides[current], clocktext=n=>nm(Math.floor(n/60))+':'+nm(n%60);
function notesHTML(s){
 return '<p class="clock">Minut '+s.start+'–'+s.end+' / '+s.min+' min</p><h3>'+s.title+'</h3>'+(s.type==='incident'?'<h3>'+s.caseName+'</h3>'+s.evidence.map(([k,v])=>'<p><b>'+k+'</b> '+v+'</p>').join('')+'<p>'+s.question+'</p><p><b>Kako smanjiti rizik?</b> '+s.control+'</p>':s.type==='terms'?termTable(s):'')+(s.type==='lab'?'<p>'+s.modes.map((m,j)=>'<b>'+m+'</b> • '+runs[s.kind][j][3][2]).join('</p><p>')+'</p>':'')+(s.type==='poll'?'<p>'+s.context+'</p><p><b class="accent">Odgovor '+abc[s.key]+'</b> &nbsp;'+s.options[s.key]+'</p><p>'+s.answer+'</p>':'')+'<h3>Tok razgovora</h3><ul>'+s.notes.map(v=>'<li>'+v+'</li>').join('')+'</ul><h3>Izvori</h3><ul>'+s.refs.map(k=>'<li><a rel="noopener noreferrer" target="_blank" href="'+sources[k][1]+'">'+sources[k][0]+'</a></li>').join('')+'</ul>';
}
function termTable(s){return '<table class="terms"><thead><tr><th scope="col">Termin</th><th scope="col">Značenje</th><th scope="col">Primer sa časa</th></tr></thead><tbody>'+s.rows.map(([k,m,v])=>'<tr><th scope="row">'+k+'</th><td><span>'+m+'</span></td><td>'+v+'</td></tr>').join('')+'</tbody></table>'}

function showDialog(title,html){if(playing)pauseLab();$('#dialogtitle').textContent=title;$('#dialogbody').innerHTML=html;modal.showModal();modal.scrollTop=0}
function showMenu(){showDialog('Sadržaj predavanja','<div class="chaplist">'+chapters.map((c,j)=>{let items=slides.filter(s=>s.ch===j);return '<section><h3>'+c+'<small>'+items[0].start+'–'+items[items.length-1].end+' min</small></h3>'+items.map(s=>btn('jump','<span>'+nm(s.id+1)+'</span>'+s.title,'goto '+(s.id===current?'here':''),'data-v="'+s.id+'"')).join('')+'</section>'}).join('')+'</div>')}
function showNotes(){if(studyMode)return;showDialog('Beleške predavača','<div class="actions">'+btn('guide','Otvori ceo vodič u novom prozoru','btn')+'</div>'+notesHTML(data()))}
function guide(){if(studyMode)return;let w=window.open('','_blank');if(!w){showDialog('Vodič za predavača',slides.map(notesHTML).join('<hr>'));return}
w.document.open();w.document.write(guideSource());w.document.close();w.opener=null;w.location.hash='s'+current}
function guideSource(){return '<!doctype html><html lang="sr-Latn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Vodič za predavača / Ko ima pristup?</title><style>body{font:18px/1.5 system-ui,sans-serif;color:#172129;margin:0 auto;max-width:840px;padding:22px}table{border-collapse:collapse;text-align:left;width:100%;font-size:.9em}th,td{border-bottom:1px solid #c6d1cf;padding:.6em;vertical-align:top;overflow-wrap:anywhere}a{color:#005568;overflow-wrap:anywhere}h1,h2,h3{line-height:1.18;letter-spacing:-.025em}h3{margin:.75em 0 .25em}ul{margin-top:.35em;padding-left:1.3em}p{margin:.45em 0}li+li{margin-top:.35em}.clock,.accent{color:#236033;font-weight:bold}article{border-top:1px solid #adb9be;margin:28px 0;padding:12px 0}nav{display:flex;flex-direction:column;gap:8px}button{border:0;border-radius:6px;background:#182a24;color:#fff;padding:10px 18px;font:inherit;cursor:pointer}strong{display:block;margin-top:1em}@media print{body{font-size:11pt;padding:0}nav,button,article>a{display:none}article{break-inside:avoid;margin:12px 0}h2,h3{break-after:avoid}a{color:inherit}}</style></head><body><h1 id="start">Ko ima pristup?</h1><p>FON / Sajber bezbednost za prvu godinu</p><p>90 minuta, 14 glasanja, 5 animiranih demonstracija. Primeri sa domenima .example i .test su izmišljeni. Devet tabela povezuje pojmove sa odlukama iz slučajeva. Izvori su uz svaki slajd. Svako pitanje ima po jedan najbolji odgovor.</p><p>Na Vercel adresi otvori /predavac.html pre deljenja ekrana, prijavi se i proveri glasanje drugim uređajem. Sa studentima deli samo QR iz prezentacije. U HTML pregledu nema prikupljanja glasova. Odgovor otkrij tek posle obrazloženja dva različita izbora. U verziji za glasanje telefonom otvori QR kod tasterom Q. Posle glasanja prvo prikaži raspodelu glasova, pa otkrij odgovor. Pri povratku na pitanje glasanje kreće iznova.</p><p>T menja temu, K skriva i vraća objašnjenja termina. U studijama slučaja razmak otkriva sledeću činjenicu, a zatim predlog mere. Strelice menjaju slajd, razmak otkriva odgovor ili pokreće animaciju, M otvara sadržaj, F uključuje ceo ekran. Na animacijama koristi ↑ i ↓ za pojedinačne korake i R za ponovno prikazivanje. Beleške se vide na projektoru ako su otvorene na istom ekranu. Ovaj vodič možeš da otvoriš odvojeno ili odštampaš.</p><p>Ako kasniš, preskoči poređenje hash vrednosti i skrati vežbu u paru. Sačuvaj vreme za oporavak naloga i poslednja dva glasanja.</p><button onclick="window.print()">Štampaj vodič</button><h2>Raspored</h2><nav>'+chapters.map((name,i)=>{const a=slides.filter(s=>s.ch===i);return '<a href="#s'+a[0].id+'">'+a[0].start+'–'+a[a.length-1].end+' min / '+name+'</a>'}).join('')+'</nav>'+slides.map(s=>'<article id="s'+s.id+'"><h2>'+nm(s.id+1)+' / '+chapters[s.ch]+'</h2>'+notesHTML(s)+'<a href="#start">Na početak</a></article>').join('')+'</body></html>'}
function help(){
 const second=liveCfg?'Za povezivanje telefona pritisni Q. Svako pitanje otvara glasanje. Prikaz raspodele zaključava odgovore.':studyMode?'Ovo je samostalno učenje. Odgovor i objašnjenje ostaju u ovom pretraživaču i ne šalju se na server. Pitanja možeš ponavljati bez ograničenja.':'Ovo je pregled. Za glasanje telefonom otvori /predavac.html na Vercel adresi.';
 const tools='<h3>Alati</h3><p>T menja temu, K skriva i vraća značenja termina, M otvara sadržaj, F prikazuje ceo ekran.'+(studyMode?'':' N otvara beleške na istom ekranu.')+' Esc zatvara otvoreni prozor.</p>'+(studyMode?'':'<p>'+btn('guide','Otvori vodič','btn')+'</p>');
 showDialog('Upravljanje predavanjem','<p>Slajdove menjaj strelicama levo i desno ili tasterima Page Up i Page Down. Tasteri Home i End vode na početak i kraj.</p><h3>Glasanje</h3><p>Odgovor grupe označi klikom ili tasterom A, B, C ili D. Pritisni razmak da otkriješ rešenje. Izbor nije obavezan.</p><p>'+second+'</p><h3>Animacije</h3><p>Razmak pokreće ili pauzira animaciju. Koraci na liniji omogućavaju da zastaneš na jednom događaju. Taster R ponavlja trenutni scenario.</p>'+tools+'<p class="noteAlert">Sve simulacije koriste izmišljene podatke. Studije slučaja imaju izvore u beleškama.</p>')
}
function showQR(){if(!liveCfg)return;showDialog('Glasanje telefonom','<div class="qrlive"><img alt="QR kod za pristup glasanju" src="/api/class?op=qr"><p class="address">'+liveCfg.url+'</p><p>Skenirajte QR ili unesite kod <b>'+liveCfg.room+'</b> na početnoj stranici.</p><p class="noteAlert">Glasanje bez imena i registracije. Ne unosi lozinku niti druge lične podatke.</p>'+btn('close','Nastavi predavanje','btn')+' &nbsp; '+btn('logout','Završi sesiju')+'</div>')}
function go(j,reset=false){
 if(j<0||j>=slides.length)return;if(j===current&&!reset)return;
 cancelLab();clearInterval(ticking);ticking=0;pairShow=false;clock=45;selected=-1;openAnswer=results=false;sub=0;mode=stage=0;seen=new Set();counts=[0,0,0,0];current=j;liveError=false;voteNo++;if(modal.open)modal.close();
 try{history.replaceState(null,'','#'+(current+1))}catch{} render();window.scrollTo(0,0);controlLive('start')
}
function render(){
 const s=data();$('#app').className=s.type==='cover'?'cover':'';$('#topic').textContent=s.ch===0?'Sajber bezbednost':chapters[s.ch];main.className='scene '+s.type;main.innerHTML='';main.style.animation='none';void main.offsetWidth;main.style.animation='';
 if(s.type==='cover')rail.innerHTML=btn('next','Počni predavanje','btn')+'<span class="hint">ili pritisni <kbd>Enter</kbd></span>';
 else rail.innerHTML='<span class="idx"><b>'+nm(current+1)+'</b> / '+slides.length+'</span><div class="track">'+chapters.map((c,j)=>{const a=slides.filter(z=>z.ch===j);return '<button aria-label="'+c+'" title="'+c+'" style="flex:'+a.length+';--prog:'+100*a.filter(z=>z.id<=current).length/a.length+'%" data-do="jump" data-v="'+a[0].id+'"><i></i></button>'}).join('')+'</div><div class="actions">'+btn('prev','Nazad','navlink')+btn(s.id===slides.length-1?'home':'next',s.id===slides.length-1?'Na početak':'Dalje','btn')+'</div>';
 switch(s.type){
 case 'cover':main.innerHTML='<div class="two"><div class="hero">'+hud('Sajber bezbednost za prvu godinu')+'<h1>Ko ima<br>pristup<em>?</em></h1><div class="byline">Aleksandar Joksimović<small>Fakultet organizacionih nauka</small></div></div><aside class="timeline">'+hud('Primer / Aktivnost na nalogu')+['08:42|Prijava sa novog uređaja','08:44|Izmena podešavanja pošte','09:05|Promenjena lozinka','09:11|Kopija mejla poslata na nepoznatu adresu'].map((line,i)=>{const [t,v]=line.split('|');return '<div style="--i:'+i+'"><time>'+t+'</time><span>'+v+'</span></div>'}).join('')+'</aside></div>';break;
 case 'poll':pollView();break;
 case 'lab':labView();break;
 case 'incident':incidentView();break;
 case 'terms':termsView();break;
 case 'list':main.innerHTML='<div class="listbody"><section>'+heading(s.title)+'<p class="lead">'+s.intro+'</p></section><div class="lines">'+s.items.map(([k,b])=>'<section class="line"><h2>'+k+'</h2><p>'+b+'</p></section>').join('')+'</div></div>';break;
 case 'mail':sub=-1;mailView();break;
 case 'hash':hashView();break;
 case 'compare':main.innerHTML='<div>'+hud('Dva incidenta iz 2022. godine')+heading(s.title)+'<div class="evidence"><section class="red"><h2>Uber</h2><p>Napadač je imao lozinku spoljnog saradnika. Saradnik je posle više zahteva za potvrdu odobrio jednu prijavu.</p><strong>MFA fatigue</strong>Napadač je ušao u interne alate.</section><section class="accent"><h2>Cloudflare</h2><p>Tri zaposlena su unela podatke na stranici iz SMS-a. Za prijavu je bio potreban i fizički bezbednosni ključ.</p><strong>FIDO security key</strong>Ključ nije prihvatio lažni domen.</section></div><p class="fact"><b>Passkey</b> vezuje prijavu za domen servisa. Lažni domen ne može da ga upotrebi za prijavu na pravi servis.</p></div>';break;
 case 'duo':duoView();break;
 case 'redact':tableView();break;

 case 'rights':tableView();break;
 case 'cia':ciaView();break;
 case 'finish':finishView();break;
 }
}
function incidentView(){
 const s=data();
 main.innerHTML='<div class="incident">'+hud(s.caseName)+heading(s.title)+'<div class="findings"><section>'+s.evidence.map(([k,v],i)=>i<=sub?'<article><h2>'+k+'</h2><p>'+v+'</p></article>':'').join('')+'</section><aside>'+(s.image?'<figure class="incidentPhoto'+(s.image.fit==='contain'?' contain':'')+'"><img src="'+s.image.src+'" alt="'+s.image.alt+'" loading="lazy">'+(s.image.caption?'<figcaption>'+s.image.caption+(s.image.credit?' <span class="credit">'+s.image.credit+'</span>':'')+'</figcaption>':'')+'</figure>':'')+'<p>'+s.question+'</p>'+(sub===3?'<div class="control">'+s.control+'</div>':'')+btn('discover',sub===3?'Od početka':sub===2?'Kako je ovo moglo da se spreči?':'Šta se zatim dogodilo?',sub===3?'minor':'btn')+'</aside></div></div>'
}
function termsView(){const s=data();main.innerHTML='<div class="gloss '+(sub?'masked':'')+'">'+hud('Pojmovi / '+nm(s.ch+1))+'<div class="titleRow">'+heading(s.title)+btn('mask',sub?'Prikaži značenja':'Sakrij značenja','minor','title="K"')+'</div>'+termTable(s)+'</div>'}
function setTheme(v){document.documentElement.dataset.theme=v;const b=$('[data-do=theme]');b.title=b.ariaLabel=(v==='light'?'Tamna':'Svetla')+' tema (T)';try{localStorage.setItem('fon-theme',v)}catch{}}
let theme='light';try{if(localStorage.getItem('fon-theme')==='dark')theme='dark'}catch{}setTheme(theme);

function distribution(xs,total){
 if(!total)return xs.map(()=>0);
 const whole=xs.map(v=>Math.floor(100*v/total));
 const rest=100-whole.reduce((a,b)=>a+b,0);
 const order=xs.map((v,i)=>({i,r:(v*100)%total})).sort((a,b)=>b.r-a.r);
 for(const {i} of order.slice(0,rest))whole[i]++;
 return whole;
}
function pollView(){
 const s=data(),total=counts.reduce((a,b)=>a+b,0);const pctList=distribution(counts,total);const pno=slides.slice(0,current+1).filter(x=>x.type==='poll').length;
 main.innerHTML='<div class="pollgrid '+(results?'done':'')+'"><section>'+hud('Glasanje '+pno+' / 14')+heading(s.title)+'<p class="lead">'+s.context+'</p><div class="quizfoot">'+(!openAnswer?btn('answer','Otkrij odgovor','btn')+(liveCfg&&!results?btn('results','Prikaži glasove','minor'):''):btn('retry','Ponovi glasanje','minor'))+(liveCfg?'<span class="status qcount" aria-live="polite">'+(liveError?'Veza je prekinuta':'Glasova '+total)+'</span>':'')+'</div></section><section><div class="choices">'+s.options.map((v,i)=>{
 let pct=pctList[i],key=abc[i];return btn('choose','<span class="key">'+key+'</span><span class="'+(v.startsWith('https')?'mono url':'')+'">'+v+'</span>'+(results&&total?'<i class="portion" style="width:'+pct+'%"></i><span class="pct" title="Glasova '+counts[i]+'">'+pct+'%</span>':'')+(openAnswer&&i===s.key?'{{CHECK}}':''),'choice '+(selected===i?'picked ':'')+(openAnswer?(i===s.key?'winner':selected===i?'wrong':''):''),'data-v="'+i+'" aria-pressed="'+(i===selected)+'" aria-disabled="'+openAnswer+'"')}).join('')+'</div>'+(openAnswer?'<p class="explain" aria-live="polite"><strong>'+abc[s.key]+'</strong> &nbsp;'+s.answer+'</p>':results?'<p class="explain">'+(total?'Glasanje je završeno. Ko želi da obrazloži svoj izbor?':'Nema primljenih glasova.')+'</p>':'')+'</section></div>';
}
function mailView(){const items=[['Pošiljalac','Prikazano ime ne potvrđuje identitet pošiljaoca. Puna adresa pripada drugom domenu.'],['Rok','Rok je javno objavljen. Svako je mogao da ga prepiše u mejl.'],['Odredište','Dugme vodi na domen provera.test. U konkursu piše kampus.example.']];
 main.innerHTML='<div class="two"><section>'+hud('Simulacija mejla')+heading(data().title)+'<div class="stack">'+items.map(([v],i)=>btn('sub','<span>'+v+'</span><span>'+(i===sub?'−':'+')+'</span>','spot','data-v="'+i+'" aria-pressed="'+(sub===i)+'"')).join('')+'</div><p class="detail">'+(sub<0?'Zvanični domen u ovoj vežbi je kampus.example.':items[sub][1])+'</p></section><section class="panel"><div class="mailhead">Primljeno &nbsp; / &nbsp; 14:32</div><h2>Dopuna dokumentacije</h2><div class="thin '+(sub===0?'hot':'')+'">Komisija za stipendije</div><p class="realurl mono" style="min-height:1.4em;margin-top:.3em">'+(seen.has(0)?'sluzba@kampus-provera.test':'')+'</p><p class="mailmsg">Kopija lične karte u prijavi 418 nije čitljiva. Dostavite novu <span class="thin '+(sub===1?'hot':'')+'">do 16:00</span> kako bi komisija završila proveru.</p><div class="democta">Dopuni prijavu</div><div class="realurl mono">'+(seen.has(2)?'https://kampus.example.provera.test/prijava':'')+'</div></section></div>'}
function hashView(){const ok=sub!==2;main.innerHTML='<div class="two"><section>'+hud(sub===0?'Encryption':'Password hashing')+heading(data().title)+'<p class="lead">'+['Zaštićenu poruku primalac može da dešifruje odgovarajućim ključem.','Servis iz unosa i sačuvanog salt-a ponovo računa hash. Poredi ga sa sačuvanom vrednošću.','Drugačiji unos daje drugačiji rezultat. Servis odbija prijavu.'][sub]+'</p><div class="trial">'+tabs(['Poruka','Tačna lozinka','Pogrešna lozinka'],sub)+'</div></section><section class="panel">'+(sub===0?'<h2>TLS prenos</h2><div class="field">Plaintext<div class="codebox">Prijava 418</div></div><div class="field">Ciphertext<div class="codebox">AF 09 C3 7B 15 E2 8D …</div></div><div class="field">Posle dešifrovanja<div class="codebox accent">Prijava 418</div></div>':'<h2>Provera na serveru</h2><div class="field">Sačuvani hash<div class="codebox">8ce1…b90a</div></div><div class="field">Isti salt, '+(ok?'isti':'drugačiji')+' unos<div class="codebox">'+(ok?'8ce1…b90a':'3f2c…aa71')+'</div></div><div class="field"><b class="'+(ok?'accent':'red')+'">'+(ok?'Vrednosti se poklapaju':'Prijava odbijena')+'</b></div>')+'<p class="tiny">Skraćene ilustrativne vrednosti</p></section></div>'}
function duoView(){main.innerHTML='<div class="two"><section>'+hud('Vežba u paru')+heading(data().title)+'<p class="quote">„Rezervacija sale ističe za 15 minuta. Dobavljač je promenio račun. Molim vas da po novoj fakturi odmah uplatite avans.“</p></section><section><p class="muted">Organizujete konferenciju. U paru sastavite odgovor i dogovorite ko će proveriti promenu računa.</p><div class="timer">'+clocktext(clock)+'</div><div class="actions">'+btn('timer',ticking?'Pauziraj':clock===0?'Nova runda':clock===45?'Pokreni 45 s':'Nastavi','btn')+btn('model',pairShow?'Sakrij primer':'Primer odgovora')+'</div><p class="taskanswer">'+(pairShow?'„Sačekaću sa uplatom dok ne pozovem dobavljača na broj iz ugovora. Molim vas da još neko iz odbora proveri promenu.“':clock===0?'Zamenite uloge.':'')+'</p></section></div>'}
function tableView(){
 const privacy=data().type==='redact';
 const opts=privacy?['Cela tabela','Bez imena','Izmišljeni uzorak']:['Student','Nastavnik','Bivši saradnik'];
 let heads=privacy?[['Ime','Indeks','Test 1','Test 2'],['Indeks','Test 1','Test 2'],['Test 1','Test 2']][sub]:['Radnja','Dozvola'];
 const rs=[['Ana','20XX/0021','14','17'],['Milan','20XX/0078','19','—'],['Iva','20XX/0124','15','0']];
 let rows=privacy?[rs,rs.map(a=>a.slice(1)),[['10','12'],['17','—'],['11','0']]][sub]:[['Čitanje materijala predmeta',sub<2?'Da':'Ne'],['Pregled ocena cele grupe',sub===1?'Da':'Ne'],['Upis ocene za svoj predmet',sub===1?'Da':'Ne']];
 const expl=privacy?['Ime i broj indeksa su suvišni za pisanje formule.','Broj indeksa i dalje može da otkrije o kom studentu je reč.','„Izračunaj prosek kolona A i B po redu. Uključi nulu, preskoči prazno polje (—).“'][sub]:['Authentication potvrđuje identitet. Student može da pristupi materijalima svog predmeta.','Authorization određuje radnje koje nastavnik sme da obavlja na svom predmetu.','Least privilege podrazumeva da uklonimo pristup kada prestane potreba za njim.'][sub];
 main.innerHTML='<div class="widehead">'+hud(privacy?'Data minimization / Svi podaci su izmišljeni':'Access control / Primer uloga na predmetu')+heading(data().title)+tabs(opts,sub)+'<div class="tablewrap"><table><thead><tr>'+heads.map(v=>'<th>'+v+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((v,i)=>'<td class="flash '+(privacy?(i<heads.length-2?'restricted':''):(v==='Da'?'yes':v==='Ne'?'no':''))+'">'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><p aria-live="polite"><span class="steplabel">'+(privacy&&sub===2?'Primer upita':'')+'</span>'+expl+'</p></div>'
}
function ciaView(){const a=[['Neko je pročitao tuđe ocene.','Confidentiality'],['Neko je promenio 54 poena u 84.','Integrity'],['Portal ne radi na dan prijave ispita.','Availability']];main.innerHTML='<div>'+hud('CIA triad')+heading(data().title)+'<div class="triple">'+a.map(([q,k],i)=>btn('flip','<span>'+q+'</span><b class="'+(seen.has(i)?'':'pending')+'">'+(seen.has(i)?k:'Otkrij pojam')+'</b>','','data-v="'+i+'" aria-expanded="'+seen.has(i)+'"')).join('')+'</div></div>'}
function finishView(){const a=['Zaštitite mejl koji koristite za oporavak. Uključite MFA ili podesite passkey.','Zamenite jednu lozinku koju koristite na više mesta.','Proverite ko može da otvori poslednji fajl koji ste podelili.','Vratite jedan fajl iz rezervne kopije i otvorite ga.'];main.innerHTML='<div class="two"><section>'+hud('Lična provera')+heading(data().title)+'<p class="lead">Izaberite jednu stvar koju možete da uradite za deset minuta.</p><div class="finishlinks"><a target="_blank" rel="noopener noreferrer" href="'+sources.report[1]+'">Nacionalni CERT Srbije</a><a target="_blank" rel="noopener noreferrer" href="'+sources.well[1]+'">Well-Kept Secrets</a></div></section><section class="lines">'+a.map((v,i)=>btn('flip','<i class="boxcheck">'+(seen.has(i)?'{{CHECK}}':'')+'</i><span>'+v+'</span>','check','data-v="'+i+'" aria-pressed="'+seen.has(i)+'"')).join('')+'</section></div>'}
function labView(){const s=data(),a=runs[s.kind][mode];main.innerHTML='<div><div class="titleRow">'+heading(s.title)+tabs(s.modes,mode,'mode')+'</div><div class="labstage">'+diagram(s.kind,mode,stage)+'</div><p class="onlymobile mobilehint">Prevuci dijagram u stranu za ceo prikaz.</p><div class="labnav">'+a.map(([n],j)=>btn('stage','<span>'+(j+1)+'. '+n+'</span>',j<stage?'past':'','data-v="'+j+'" '+(j===stage?'aria-current="step"':''))).join('')+'</div><div class="stepLine"><div class="labtext" aria-live="polite"><h2>'+a[stage][1]+'</h2><p>'+a[stage][2]+'</p></div><div class="actions">'+btn('backstage','{{CHEVL}}','minor mini','aria-label="Prethodni korak" title="Prethodni korak" '+(!stage?'disabled':''))+btn('play',playing?'{{PAUSE}} Pauza':stage===3&&!frozen?'{{REPLAY}} Ponovi':'{{PLAY}} Pusti','btn')+btn('nextstage','Korak {{CHEVR}}','minor mini','aria-label="Sledeći korak" '+(stage===3?'disabled':''))+'</div></div></div>'}
function cancelLab(){clearTimeout(animTimer);playing=false;frozen=false;left=0}
function advanceLab(){if(stage<3){stage++;labView();scheduleLab()}else{playing=false;frozen=false;labButton()}}
function labButton(){let b=main.querySelector('[data-do=play]');if(b)b.innerHTML=playing?'{{PAUSE}} Pauza':frozen?'{{PLAY}} Nastavi':stage===3?'{{REPLAY}} Ponovi':'{{PLAY}} Pusti'}
function scheduleLab(t=stage===0?2300:stage===3?2900:3700){clearTimeout(animTimer);deadline=performance.now()+t;animTimer=setTimeout(advanceLab,t)}
function pauseLab(){if(!playing)return;left=Math.max(40,deadline-performance.now());clearTimeout(animTimer);playing=false;frozen=true;main.querySelector('svg.diagram')?.pauseAnimations();main.querySelectorAll('.diagram *').forEach(el=>el.style.animationPlayState='paused');labButton()}
function playLab(reset=false){
 if(playing&&!reset){pauseLab();return}
 if(reset)cancelLab();playing=true;
 if(frozen&&!reset){frozen=false;main.querySelector('svg.diagram')?.unpauseAnimations();main.querySelectorAll('.diagram *').forEach(el=>el.style.animationPlayState='running');labButton();scheduleLab(left);return}
 if(reset||stage===3)stage=0;labView();scheduleLab()
}
function toStep(i){cancelLab();stage=Math.min(3,Math.max(0,i));labView()}
function changeSub(n){sub=n===sub&&data().type==='mail'?-1:n;seen.add(sub);const v={mail:mailView,hash:hashView,rights:tableView,redact:tableView};v[data().type]()}
let settling=0;
function finishPoll(cmd){
 if(data().type!=='poll'||openAnswer||settling===voteNo)return;
 const seq=voteNo;
 if(!liveCfg){results=true;openAnswer=cmd==='reveal';pollView();return}
 settling=seq;
 const count=$('.qcount');if(count)count.textContent='Potvrđujem…';
 controlLive(cmd);
 commands.finally(()=>{if(settling===seq)settling=0});
}
function answer(){finishPoll('reveal')}
function choose(i){if(data().type!=='poll'||openAnswer||i>3||i<0)return;selected=selected===i?-1:i;pollView()}
function action(op,n){switch(op){
 case 'mask':if(data().type==='terms'){sub=1-sub;termsView()}break;
 case 'discover':sub=(sub+1)%4;incidentView();break;
 case 'theme':setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');break;
 case 'logout':if(confirm('Završiti sesiju i obrisati glasove?'))liveRequest('end',{}).then(()=>location.replace('/predavac.html')).catch(()=>alert('Prekid veze ili je sesija istekla.'));break;

 case 'next':go(current+1);break;case 'prev':go(current-1);break;case 'home':go(0,true);break;
 case 'notes':showNotes();break;case 'menu':showMenu();break;case 'guide':guide();break;case 'close':modal.close();break;
 case 'help':help();break;case 'qr':showQR();break;case 'jump':if(modal.open)modal.close();go(n);break;
 case 'full': if(document.fullscreenElement)document.exitFullscreen();else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>showDialog('Ceo ekran','<p>Otvori prezentaciju u zasebnom prozoru pretraživača i pritisni F11.</p>'));else showDialog('Ceo ekran','<p>Koristi prikaz preko celog ekrana u meniju pretraživača.</p>');break;
 case 'choose':choose(n);break;case 'answer':answer();break;case 'retry':go(current,true);break;
 case 'results':finishPoll('close');break;
 case 'sub':changeSub(n);break;case 'stage':toStep(n);break;case 'play':playLab();break;case 'mode':mode=n;toStep(0);break;
 case 'nextstage':toStep(stage+1);break;case 'backstage':toStep(stage-1);break;
 case 'model':pairShow=!pairShow;duoView();break;
 case 'timer':if(ticking){clearInterval(ticking);ticking=0}else{if(!clock)clock=45;const end=Date.now()+clock*1000;ticking=setInterval(()=>{clock=Math.max(0,Math.ceil((end-Date.now())/1000));if(!clock){clearInterval(ticking);ticking=0;duoView()}else $('.timer').textContent=clocktext(clock)},200)}duoView();break;
 case 'flip':if(seen.has(n))seen.delete(n);else seen.add(n);if(data().type==='cia')ciaView();else finishView();break;
}}
document.addEventListener('click',ev=>{const b=ev.target.closest('button[data-do]');if(!b||b.disabled)return;action(b.dataset.do,Number(b.dataset.v))});
modal.addEventListener('click',ev=>{if(ev.target===modal){let b=modal.getBoundingClientRect();if(ev.clientX<b.left||ev.clientX>b.right||ev.clientY<b.top||ev.clientY>b.bottom)modal.close()}});
document.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||modal.open||e.repeat)return;
 let k=e.key.toLowerCase(),t=data().type;
 if(k===' '&&document.activeElement?.matches('button:focus-visible')&&document.activeElement!==document.body&&document.activeElement.closest('#main')&&!['lab','poll'].includes(t))return;
 if(k==='arrowright'||k==='pagedown'||(k==='enter'&&t==='cover'&&!e.target.closest('button')))go(current+1);
 else if(k==='arrowleft'||k==='pageup')go(current-1);
 else if(k==='home')go(0);else if(k==='end')go(slides.length-1);
 else if(k==='t')action('theme');else if(k==='k'&&t==='terms')action('mask');else if(k===' '&&t==='incident')action('discover');
 else if(k==='m')showMenu();else if(k==='n'&&!studyMode)showNotes();else if(k==='f')action('full');else if(k==='q'&&liveCfg)showQR();else if(k==='?'||k==='h')help();
 else if(t==='poll'&&'abcd'.includes(k)&&k.length===1)choose('abcd'.indexOf(k));
 else if(t==='poll'&&k===' ')answer();else if(t==='lab'&&k===' ')playLab();else if(t==='lab'&&k==='r')playLab(true);else if(t==='lab'&&k==='arrowup')toStep(stage-1);else if(t==='lab'&&k==='arrowdown')toStep(stage+1);else return;
 e.preventDefault()
});
function setCounts(state){if(!state||state.seq!==voteNo||data().type!=='poll')return;liveError=false;counts=state.counts;const count=$('.qcount');if(count)count.textContent='Glasova '+counts.reduce((a,b)=>a+b,0);if(results)pollView()}
function problem(){liveError=true;const count=$('.qcount');if(count)count.innerHTML='Veza nije potvrđena. '+btn('retry','Ponovo otvori pitanje','minor')}
async function liveRequest(route,body){
 const resp=await fetch('/api/class?op='+route,{method:body?'POST':'GET',cache:'no-store',headers:{'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(8500)});
 if(!resp.ok)throw new Error('Veza nije dostupna');return await resp.json()
}
function controlLive(cmd){
 if(!liveCfg)return;
 const s=data(),seq=voteNo,payload={cmd,seq,idx:s.type==='poll'?s.id:-1};
 const my=++serial;clearInterval(adminPoll);
 commands=commands.catch(()=>{}).then(async()=>{try{
 const state=await liveRequest('sync',payload);if(my!==serial)return;
 if(cmd!=='start'&&state.seq===seq){results=true;openAnswer=cmd==='reveal'}
 setCounts(state);
 if(cmd==='start'&&s.type==='poll'){let busy=false;adminPoll=setInterval(async()=>{if(busy)return;busy=true;try{let r=await liveRequest('stats');if(my===serial)setCounts(r)}catch{if(my===serial)problem()}finally{busy=false}},1800)}
 }catch{if(my===serial)problem()}})
}
if(liveCfg)document.body.classList.add('live');
if(studyMode)document.body.classList.add('study');
go(current,true);