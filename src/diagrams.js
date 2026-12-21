const runs={
tls:[
[['Zahtev','Plaintext','Pretraživač priprema poruku „Prijava 418“. Šta može da vidi neko ko prati mrežni saobraćaj?'],['Veza','HTTP','Pretraživač koristi nezaštićenu vezu. Nema TLS provere identiteta servera.'],['Prenos','Packet sniffing','Sniffer može da pročita sadržaj koji prolazi ovom vezom.'],['Prijem','Ko vidi sadržaj?','Poruku mogu da pročitaju i server i osoba koja prati saobraćaj.']],
[['Zahtev','Plaintext','Ista poruka ovog puta ide na poznati domen preko HTTPS-a.'],['Veza','TLS handshake','Pretraživač proverava sertifikat za kampus.example. Klijent i server uspostavljaju ključeve sesije.'],['Prenos','Ciphertext','Sadržaj je šifrovan. Sniffer i dalje vidi da postoji saobraćaj.'],['Prijem','Decryption','Odredišni server dešifruje zahtev. Posmatrač na mreži i dalje vidi ciphertext.']],
[['Zahtev','Promena odredišta','Link iz poruke vodi na provera.test, sajt koji kontroliše napadač.'],['Veza','TLS handshake','Sertifikat važi za provera.test. Pretraživač je proverio baš taj domen.'],['Prenos','Ciphertext','Mrežni posmatrač opet vidi šifrovani sadržaj. Ko je na drugom kraju veze?'],['Prijem','Phishing','Napadač može da pročita poruku na svom serveru. Pre unosa podataka proverite adresu sajta.']]],
reuse:[
[['Portal za praksu','Password reuse','Na sva tri naloga koristite lozinku A. U ovom primeru MFA je isključen.'],['Curenje','Data breach','Napadač je došao do vaše mejl adrese i lozinke sa portala za praksu.'],['Provera','Credential stuffing','Istom adresom i lozinkom napadač može da se prijavi i na druga dva naloga.'],['Ishod','Account takeover','Napadač sada ima pristup i drugim nalozima. Promenite lozinke i proverite aktivne sesije.']],
[['Portal za praksu','Unique passwords','Svaki servis ima drugačiju lozinku. Slova A, B i C zamenjuju stvarne vrednosti.'],['Curenje','Data breach','Podaci portala su opet otkriveni, uključujući lozinku A.'],['Provera','Različite lozinke','Lozinka A ne odgovara ni mejlu ni cloud nalogu.'],['Ishod','Ograničena šteta','Napadač nije uspeo da se prijavi na druga dva servisa. Promenite lozinku na portalu i proverite kojim je podacima mogao da pristupi.']]],
mfa:[
[['Prijava','Nepoznat uređaj','Neko drugi zna lozinku. Prijava počinje na njegovom računaru.'],['Zahtev','MFA push','Servis šalje zahtev za potvrdu na telefon vlasnika naloga.'],['Odluka','MFA fatigue','Zahtevi se ponavljaju. Da bi obaveštenja prestala, vlasnik naloga na kraju odobrava prijavu.'],['Ishod','Tuđa sesija je aktivna','Napadač je sada prijavljen na svom računaru. Promenite lozinku i odjavite sve uređaje.']],
[['Prijava','Nepoznat uređaj','Ponovo pretpostavljamo da neko zna lozinku i da je pokrenuo prijavu.'],['Zahtev','MFA push','Na telefon vam stiže zahtev. Da li ste pokušali da se prijavite?'],['Odluka','Deny','Odbijate zahtev i prijavljujete pokušaj IT podršci.'],['Ishod','Pokušaj je zaustavljen','Napadač nije ušao na nalog, ali i dalje zna lozinku. Promenite je i proverite ranije prijave.']]],
share:[
[['Izbor','Anyone with the link','Vlasnik želi da Ana pročita dokument. Aktivni link omogućava čitanje svakom ko ga dobije.'],['Slanje','View only','Ana dobija link i može da otvori fajl. Nema pravo uređivanja.'],['Prosleđivanje','Ko još vidi fajl?','Ana prosleđuje isti link kolegama za koje vlasnik nije predvideo pristup.'],['Ishod','Pristup preko linka','I kolege mogu da čitaju dokument. Isključite deljenje preko linka i odaberite ko sme da otvori fajl.']],
[['Izbor','Specific people','Pravo čitanja dobija samo Ana. Ostali korisnici nemaju pristup tom fajlu.'],['Slanje','Provera identiteta','Ana potvrđuje identitet i otvara dokument.'],['Prosleđivanje','Šta ako Ana prosledi link?','Ana može da prosledi adresu. Servis posebno proverava prava novog primaoca.'],['Ishod','Access denied','Kolege nemaju pristup preko ovog linka. I dalje je moguće da neko prosledi prethodno sačuvanu kopiju.']]],
ransom:[
[['Uređaj','Početak incidenta','Ransomware je zarazio računar na prijemu. Do kojih sistema napad može da se proširi?'],['Mreža','Lateral movement','Zaraženi računar može da pristupi centralnom serveru. U ovom primeru napad se širi i na njega.'],['Servisi','Prekid rada','Klinički servisi postaju nedostupni. Šta bi pacijent prvo primetio?'],['Oporavak','Backup i restore','IT tim prvo sanira okruženje, a zatim obnavlja podatke iz proverene izdvojene kopije.']],
[['Uređaj','Isti početak incidenta','Ponovo je zaražen računar na prijemu. Sada je pristup drugim delovima mreže ograničen.'],['Mreža','Network segmentation','Pravilo blokira baš ovaj put širenja. Druge putanje mogu i dalje predstavljati rizik.'],['Servisi','Ograničen incident','Laboratorija i dalje radi. IT tim mora da odvoji zaraženi računar od mreže i ukloni uzrok problema.'],['Oporavak','Provera oporavka','Tim sanira uređaj i proverava usluge. Izdvojena kopija ostaje dostupna za eventualni oporavak.']]]
};
const lime='#d2fb59',teal='#77dded',coral='#ff927d',silver='#a5b0b5',ink='#11181b';
const repeated=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const tx=(x,y,t,k='',a='middle')=>`<text class="${k}" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const path=(d,c='#596864',w=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
function box(x,y,w,h,fill,st='none',rad=7,extra=''){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${fill}" stroke="${st}" ${extra}/>`}
function at(x,y,body,scale=1){return `<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`}
function light(x,y,c,r=4){return `<circle cx="${x}" cy="${y}" r="${r*2}" opacity=".5" fill="${c}" filter="url(#bloom)"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`}
function defs(){return `<defs>
<linearGradient id="metal" x1="0%" x2="100%" y1="5%" y2="100%"><stop stop-color="#8b999e"/><stop offset=".35" stop-color="#46555c"/><stop offset=".75" stop-color="#354044"/><stop offset="1" stop-color="#1a2227"/></linearGradient>
<linearGradient id="face"><stop stop-color="#303939"/><stop offset="1" stop-color="#141c20"/></linearGradient>
<linearGradient id="panel" x2=".8" y2="1"><stop stop-color="#26363c"/><stop offset=".65" stop-color="#111c21"/><stop offset="1" stop-color="#101718"/></linearGradient>
<radialGradient id="haze"><stop stop-color="#283938" stop-opacity=".56"/><stop offset="1" stop-color="#0c0f11" stop-opacity="0"/></radialGradient>
<filter id="bloom" x="-150%" y="-200%" width="400%" height="500%"><feGaussianBlur stdDeviation="5"/></filter>
<pattern id="grid" width="76" height="38" patternUnits="userSpaceOnUse"><path d="M0 19 38 0 76 19 38 38Z" fill="none" stroke="#8faca8" stroke-width=".9" opacity=".19"/></pattern>
<radialGradient id="fade"><stop stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
<mask id="gridfade"><ellipse cx="620" cy="198" rx="795" ry="220" fill="url(#fade)"/></mask></defs><ellipse cx="620" cy="180" rx="620" ry="185" fill="url(#haze)"/><rect y="0" width="1240" height="380" fill="url(#grid)" mask="url(#gridfade)"/>`}
function base(c){return `<ellipse cy="18" rx="114" ry="31" fill="#000" opacity=".38" filter="url(#bloom)"/><path d="M-108 0 -12 -43 108 -1 108 10 13 54 -108 11Z" fill="#161d21" stroke="#617074"/><path d="M-108 0 -12 -45 108 -1 13 44Z" fill="url(#face)" stroke="#708185"/>`+path('M-101 6 12 47 103 5',c,2.2)+light(13,47,c,2)}
function rack(x,y,c=teal,s=1){return at(x,y,base(c)+`<path d="M-63 -108 5 -80 5 26 -63 -2Z" fill="url(#face)" stroke="#7a898d"/><path d="M5 -80 61 -107 61 -2 5 26Z" fill="#11181b" stroke="#5d696f"/><path d="M-63 -108 -9 -132 61 -107 5 -80Z" fill="url(#metal)" stroke="#8d9ca2"/>`+repeated(5,i=>`<g transform="translate(-56 ${-94+i*19}) skewY(22)">${box(0,0,54,13,'#0c1213','#4b5555',2)}${repeated(6,j=>path('M'+(4+j*4)+' 4v5','#657477',1.5))}${light(45,6,c,2.1)}</g>`)+repeated(9,i=>path('M'+(12+5*i)+' '+(-74-2.4*i)+' v82','#2b383c',2.3))+light(3,-81,c,2.3),s)}
function laptop(x,y,c=lime,s=1){return at(x,y,base(c)+`<path d="M-77 0 -13 -30 75 3 75 9 10 39 -77 6Z" fill="url(#metal)" stroke="#798a8e"/><path d="M-77 0 -13 -30 75 3 10 32Z" fill="#566268" stroke="#9aa9ac"/><path d="M-75 0 -85 -85 0 -55 10 32Z" fill="#293236" stroke="#839297" transform="translate(58 -28)"/><path d="M-18 -30 -28 -112 58 -81 67 1Z" fill="#101a1d" stroke="#a4b2b2" stroke-width="2"/><g transform="matrix(1 .36 .113 1 -22 -103)">${box(0,0,76,68,'url(#panel)','none',2)}${box(6,7,23,4,c,'none',1)}${repeated(5,i=>box(6,19+i*8,[53,42,60,37,50][i],2.5,i===2?c:'#687b82','none',1))}</g><g transform="matrix(1 .36 -1 .46 -13 -24)">${repeated(4,j=>repeated(10,i=>box(i*7,j*7,5.5,5.3,'#202a2e','none',1)))}${box(25,31,21,9,'#435156','#899699',1)}</g>`+light(8,33,c,2),s)}
function sensor(x,y,c,s=1){return at(x,y,base(c)+`<g transform="translate(-64 -90)">${box(0,0,128,92,'url(#metal)','#adbabc',10)}${box(6,6,116,79,'#0b1518','#465658',6)}${repeated(3,i=>path('M12 '+(24+i*20)+' H116','#2c4243',1))}${path('M12 48H25L31 40L40 57L49 18L59 72L65 43L74 51L80 39L87 46H115',c,3)}${light(114,46,c,3)}</g>`,s)}
function fileIcon(x,y,c,s=1){return at(x,y,base(c)+`<g transform="translate(-49 -109) skewY(12)">${box(19,-5,83,110,'#263638','#617578',4)}${box(10,0,85,110,'#35474a','#7a9291',4)}${box(0,7,86,110,'url(#panel)',c,4)}${box(10,21,43,7,c,'none',1)}${repeated(6,i=>box(10,42+i*10,i===5?38:65,3,'#75898b','none',1))}</g>`,s)}
function wire(d,c,active=true){return path(d,'#040608',8)+path(d,active?c:'#495453',2.5)+ (active?path(d,c,7,'opacity=".20" filter="url(#bloom)"')+path(d,'#f2ffea',2.4,'class="flow" opacity=".68"'):'')}
function packet(d,txt,c=lime,delay=0,dur=1.25){if(reduced)return '';const w=Math.max(32,txt.length*10+25);return `<g opacity="0"><animateMotion path="${d}" dur="${dur}s" begin="${delay}s" fill="freeze" calcMode="linear"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.07;0.89;1" dur="${dur}s" begin="${delay}s" fill="freeze"/>${box(-w/2,-16,w,32,c,'none',6)}${tx(0,6,txt,'pdata')}</g>`}
function ring(x,y,c){return `<ellipse cx="${x}" cy="${y}" rx="87" ry="35" fill="none" stroke="${c}" class="shock" stroke-width="3"/>`}
function desc(x,y,name,s,k=''){return tx(x,y,name)+tx(x,y+27,s,'smallt '+k)}
function result(x,y,t,k='bright'){return `<g class="appears">${tx(x,y,t,k)}</g>`}
function diagram(kind,m,i){
const alt=m===1, bad=m===2;let art='';
if(kind==='tls'){
 const route='M238 157H1001',back='M1001 157H238',color=alt||bad?teal:coral;
 art+=wire(route,color,i>0)+wire('M619 157V234',color,i>=2);
 if(m&&i>=1)art+=`<g class="appears">${box(242,124,756,66,teal+'0d',teal+'80',33)}${path('M268 133H971M268 182H971',teal,1,'stroke-dasharray="5 7" opacity=".55"')}${repeated(19,j=>path('M'+(288+j*37)+' 135v45','#7ed0dc',1,'opacity=".13"'))}</g>`;
 art+=laptop(139,157,lime,1.12)+rack(1101,157,bad?coral:teal,1.06)+sensor(619,295,i>=2?color:silver,.74)+light(619,157,color,5);
 art+=desc(138,248,'Client','Prijava 418','bright')+desc(1100,248,bad?'Lažni server':'Server',bad?'provera.test':'kampus.example',bad?'warn':'blue');
 art+=tx(620,37,i===0?(m?'HTTPS':'HTTP'):i===1?(m?'TLS handshake':'HTTP veza'):m?'TLS application data':'Plaintext',m?'blue':'warn');
 art+=tx(620,70,i===0?'Poruka je još na uređaju':i===1?(m?'Sertifikat odgovara domenu':'Sadržaj nije šifrovan'):m?'AF 09 C3 7B 15 E2 8D':'Prijava 418','monot');
 art+=tx(620,355,'Sniffer')+tx(620,378,i>=2?(m?'AF 09 C3 7B 15 E2 8D':'Prijava 418'):'Čeka prenos','monot '+(i>=2?(m?'blue':'warn'):''));
 if(i===1)art+=packet(route,m?'ClientHello':'HTTP',color,0,.97)+packet(back,m?'Certificate':'Server',color,1.02,1.15);
 if(i===2)art+=packet(route,m?'AF 09 C3 7B':'Prijava 418',color,0,1.9)+packet('M619 157V234',m?'AF 09 C3 7B':'Prijava 418',color,.95,1.05);
 if(i===3)art+=ring(1098,160,bad?coral:lime)+result(1100,318,'Prijava 418',bad?'warn':'bright')+packet(route,m?'15 E2 8D':'Prijava 418',color,0,1.1);
}else if(kind==='reuse'){
 const c=alt?lime:coral,d1='M231 203H435L604 113H913',d2='M435 203L606 283H913';
 art+=wire(d1,c,i>=2)+wire(d2,c,i>=2)+light(435,203,i>=2?c:silver);
 art+=rack(138,201,i>0?coral:teal,1.02)+laptop(986,108,i>=2?c:teal,.81)+rack(986,290,i>=2?c:teal,.8);
 art+=desc(140,289,'Portal za praksu','Lozinka A',i>0?'warn':'')+tx(1110,72,'Mejl','','start')+tx(1110,100,alt?'Lozinka B':'Lozinka A','smallt','start')+tx(1110,245,'Cloud','','start')+tx(1110,273,alt?'Lozinka C':'Lozinka A','smallt','start');
 art+=result(411,63,i===0?'Ista adresa mejla':'Otkriven par podataka',i===0?'blue':'warn')+tx(411,94,i===0?'':'mejl + A','monot');
 if(i===1)art+=ring(138,199,coral)+packet('M214 202H435','mejl + A',coral);
 if(i>=2){if(i===2)art+=packet(d1,'mejl + A',coral)+packet('M231 203H435L606 283H913','mejl + A',coral,1.32);art+=result(755,84,alt?'A ≠ B':'A = A',alt?'bright':'warn')+result(755,255,alt?'A ≠ C':'A = A',alt?'bright':'warn')}
 if(i===3)art+=result(758,154,alt?'Access denied':'Access granted',alt?'bright':'warn')+result(758,323,alt?'Access denied':'Access granted',alt?'bright':'warn')+ring(986,108,c)+ring(986,290,c);
}else if(kind==='mfa'){
 let c=alt?lime:coral;let d='M242 185H510',e='M698 185H958';art+=wire(d,coral)+wire(e,i>1?c:teal,i>=1)+laptop(143,184,coral)+rack(603,184,i===3?c:teal);
 art+=desc(145,275,'Tuđi računar',i===3?(alt?'Pristup odbijen':'Aktivna sesija'):'Zna lozinku',i===3&&alt?'bright':'warn')+desc(604,275,'Login service',i===3?(alt?'Odbijeno':'Odobreno'):'Provera identiteta',i===3?(alt?'bright':'warn'):'');
 art+=`<g class="${i===1?'vibrate':''}">${box(963,14,184,312,'url(#metal)','#879495',28)}${box(970,21,170,298,'#0d1416','#1c292a',23)}${box(1030,29,50,8,'#394442','none',5)}${tx(1055,78,i===0?'Telefon':'Sign in?','')}${tx(1055,106,i===0?'Bez zahteva':'Novi uređaj','smallt')}`;
 if(i>0){art+=repeated(i===1?1:3,j=>`<g class="push" style="animation-delay:${j*.16}s">${box(982,122+j*36,146,31,'#233031','#475c5e',6)}${tx(1055,144+j*36,'MFA push','smallt')}</g>`);if(i>=2)art+=box(982,248,146,44,c,'none',9)+tx(1055,276,alt?'Deny':'Approve','pdata')}
 art+=`</g>`+tx(1055,362,'Tvoj telefon');
 if(i===0)art+=packet(d,'Password',coral);
 if(i===1)art+=packet(e,'MFA push',teal,0,1.05)+packet(e,'MFA push',teal,1.15,.95);
 if(i===2)art+=packet('M964 185H692',alt?'Deny':'Approve',c,.55)+result(829,146,'MFA fatigue','warn');
 if(i===3)art+=packet('M510 185H242',alt?'Denied':'Session',c)+ring(144,184,c)+result(374,149,alt?'Access denied':'Session',alt?'bright':'warn');
}else if(kind==='share'){
 let c=alt?lime:coral;const d='M251 185H501',e='M697 185H820L926 101H1041',f='M697 185H820L926 278H1041';
 art+=wire(d,lime,i>=1)+wire(e,c,i>=2)+wire(f,c,i>=2)+fileIcon(151,181,lime,1.05)+laptop(599,184,teal,1.04)+laptop(1057,101,i===3?c:silver,.76)+laptop(1057,278,i===3?c:silver,.76);
 art+=desc(150,272,'Rezultati.xlsx',alt?'Specific people':'Anyone with the link','bright')+desc(599,272,'Ana',i>=1?'Može da čita':'Pozvana osoba',i>=1?'bright':'')+tx(1057,169,'Kolega')+tx(1057,348,'Koleginica');
 if(i>0)art+=tx(376,161,'View only','bright');
 if(i===1)art+=packet(d,'Link',lime);
 if(i===2)art+=packet(e,'Link',teal)+packet(f,'Link',teal,1.3)+light(820,185,teal,5);
 if(i===3)art+=result(808,67,alt?'Access denied':'Mogu da čitaju',alt?'bright':'warn')+result(808,322,alt?'Access denied':'Mogu da čitaju',alt?'bright':'warn')+ring(1057,101,c)+ring(1057,278,c);
}else{
 const protectedMode=alt;const unsafe=!alt&&i>=1&&i<3;let side=unsafe&&i>=2?coral:lime;
 let a='M235 157H517',b='M702 158H797L872 109H939',d='M702 158H796L876 270H939';
 art+=wire(a,i===3?lime:coral,i>0)+wire(b,side,i>=2)+wire(d,side,i>=2)+laptop(142,158,i===3?lime:coral)+rack(607,160,unsafe?coral:lime,.9)+rack(980,111,side,.75)+rack(980,272,side,.75);
 art+=desc(142,248,'Radna stanica',i===3?'Sanirana':'Pogođena',i===3?'bright':'warn')+desc(607,236,'Centralni server',unsafe?'Pogođen':'Dostupan',unsafe?'warn':'bright');
 art+=tx(1151,85,'Kartoni')+tx(1151,111,side===coral?'Nedostupni':'Dostupni','smallt '+(side===coral?'warn':'bright'))+tx(1151,251,'Laboratorija')+tx(1151,277,side===coral?'Ne radi':'Radi','smallt '+(side===coral?'warn':'bright'));
 art+=at(380,331,box(-47,-24,94,43,'url(#metal)','#749496',7)+box(-40,-17,80,27,'#152223','#677576',4)+light(-29,-4,lime,3)+path('M-14 -4H24','#7b928f',3))+tx(448,329,'Offline backup','','start')+tx(448,354,i===3&&!alt?'Proverena kopija za restore':'Odvojen od mreže','smallt','start');
 if(protectedMode)art+=`<g class="lockdown">${box(365,73,22,164,'#456061','#8ae1ec',3)}${repeated(7,j=>path('M367 '+(87+j*22)+'l17 -8',teal,2))}${tx(377,50,'Pravilo pristupa','blue')}</g>`;
 if(i===0)art+=ring(142,156,coral);
 if(i===1)art+=packet(alt?'M235 157H356':a,alt?'Block':'Incident',coral,0,1.3)+ring(alt?376:608,158,alt?teal:coral);
 if(i===2&&!alt)art+=packet(b,'Incident',coral)+packet(d,'Incident',coral,1.32)+ring(980,111,coral)+ring(980,272,coral);
 if(i===3)art+=ring(143,158,lime)+ring(606,158,lime)+result(789,35,alt?'Provera servisa':'Restore','bright');
}
return `<svg class="diagram" viewBox="0 0 1240 390" role="img" aria-label="${runs[kind][m][i][2]}">${defs()}${art}</svg>`;
}
