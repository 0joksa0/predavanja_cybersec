const slides = [
 {
  "ch": 0,
  "type": "cover",
  "min": 1,
  "title": "Ko ima pristup?",
  "notes": [
   "Otvori čas pitanjem „Ko još može da pročita sledeći mejl ako ste upravo promenili lozinku?“ Zapiši prvu pretpostavku i vrati joj se u završnoj vežbi.",
   "Zamoli studente da za svaki odgovor navedu na šta se oslanjaju. Pitaj ih šta bi moralo da se promeni da izaberu drugi odgovor.",
   "U verziji za Vercel otvori QR kod tasterom Q. Studenti zadržavaju istu karticu. Za probu bez servera biraj A–D. Ne prikupljaj stvarne lozinke ili privatne poruke."
  ],
  "refs": [
   "well"
  ],
  "id": 0,
  "start": 0,
  "end": 1
 },
 {
  "ch": 0,
  "type": "poll",
  "min": 2,
  "title": "Koji nalog prvo štitite?",
  "context": "Neko se prijavio na vaš mejl. Ubrzo su stigle potvrde da su promenjene lozinke na još dva naloga. Za oba koristite taj mejl za oporavak. Još možete da se prijavite na sva tri naloga.",
  "options": [
   "Menjam lozinke na druga dva naloga.",
   "Menjam lozinku za mejl i prekidam nepoznate sesije.",
   "Na jednom od naloga menjam adresu za oporavak.",
   "Prosleđujem svu poštu na novu adresu."
  ],
  "key": 1,
  "answer": "Ko god čita vašu poštu može ponovo da zatraži promenu lozinke. Prvo zaštitite mejl i proverite podatke za oporavak. Zatim zaštitite ostale naloge.",
  "notes": [
   "Nacrtaj dva naloga povezana sa istom mejl adresom. Pitaj ko bi sve dobio link kad biste ponovo zatražili promenu lozinke.",
   "Ako je prijavljena i neovlašćena uplata, neko u timu odmah kontaktira banku. Prioritet zavisi od neposredne štete.",
   "Razlikuj lozinku, već otvorenu sesiju i kanal za oporavak. U poslednjoj vežbi videćemo šta može da ostane aktivno i posle promene lozinke."
  ],
  "refs": [
   "recover"
  ],
  "id": 1,
  "start": 1,
  "end": 3
 },
 {
  "type": "terms",
  "min": 1,
  "ch": 0,
  "title": "Kako da vratite pristup nalogu",
  "rows": [
   [
    "Account takeover",
    "Druga osoba preuzima kontrolu nad nalogom.",
    "Preko vašeg mejla neko može da promeni lozinke na drugim nalozima."
   ],
   [
    "Session",
    "Period u kome servis prepoznaje već prijavljenog korisnika.",
    "Pogledajte gde ste sve prijavljeni i odjavite nepoznate uređaje."
   ],
   [
    "Account recovery",
    "Način da ponovo uđete na nalog ako izgubite pristup.",
    "Proverite ko kontroliše rezervni mejl i broj telefona."
   ]
  ],
  "notes": [
   "Pritisni K da sakriješ objašnjenja. Daj studentima 20 sekundi da svojim rečima objasne jedan pojam iz primera. Ponovo pritisni K.",
   "Zašto promena lozinki na ta dva servisa možda nije dovoljna?",
   "Ko još ima pristup pošti može ponovo da zatraži promenu lozinke. Zato proverite aktivne sesije, rezervni broj telefona i mejl za oporavak."
  ],
  "refs": [
   "well",
   "recover"
  ],
  "id": 2,
  "start": 3,
  "end": 4
 },
 {
  "ch": 1,
  "type": "mail",
  "min": 2,
  "title": "Ko traži da dopunite prijavu?",
  "notes": [
   "Pokaži poruku bez dodatnih objašnjenja. U ovoj vežbi rok se poklapa sa rokom iz konkursa. Pitaj kako bi proverili da li je komisija zaista tražila dokument.",
   "Prikaži adresu pošiljaoca i pokaži kuda vodi link. Objasni da se prikazano ime može proizvoljno upisati. Spoljni servis može biti legitiman partner, ali to treba nezavisno potvrditi.",
   "Ako je autentičan nalog kompromitovan, odgovor u istom razgovoru može stići napadaču."
  ],
  "refs": [
   "cert",
   "scam"
  ],
  "id": 3,
  "start": 4,
  "end": 6
 },
 {
  "ch": 1,
  "type": "poll",
  "min": 2,
  "title": "Rok ističe danas. Koga pitate?",
  "context": "Prijavili ste se za stipendiju. Stiže mejl u kom vas mole da ponovo pošaljete kopiju lične karte. Link vodi na platformu za koju prvi put čujete. Kako ćete proveriti zahtev?",
  "options": [
   "Proveriću naziv platforme i njen sertifikat.",
   "Pitaću pošiljaoca koji je broj moje prijave.",
   "Pozvaću organizatora na broj iz zvaničnog konkursa.",
   "Pitaću drugog kandidata da li je dobio isti mejl."
  ],
  "key": 2,
  "answer": "Prevarant može da zna broj prijave i pošalje isti mejl većem broju ljudi. Organizator može da potvrdi i da li je dokument potreban i gde ga treba poslati.",
  "notes": [
   "Koja provera daje informaciju iz nezavisnog izvora? Osoba koja kontroliše prepisku možda zna i broj prijave.",
   "Razdvoji identitet pošiljaoca od prava da traži dokument. Čak i uz potvrdu proveri koje podatke zaista treba poslati."
  ],
  "refs": [
   "cert",
   "scam"
  ],
  "id": 4,
  "start": 6,
  "end": 8
 },
 {
  "ch": 1,
  "type": "poll",
  "min": 2,
  "title": "Koji link vodi na sajt organizatora?",
  "context": "U konkursu piše da se prijave podnose samo na domenu kampus.example ili nekom od njegovih poddomena. Koja adresa odgovara tom opisu?",
  "options": [
   "https://upis.kampus.example/prijava",
   "https://kampus.example.upis.test/prijava",
   "https://upis.test/kampus.example",
   "https://prijava-kampus.example"
  ],
  "key": 0,
  "answer": "U odgovoru A, upis je poddomen domena kampus.example. Adrese B i C pripadaju domenu upis.test, a D je zaseban domen.",
  "notes": [
   "Pokaži gde se završava hostname. Pročitaj ga zdesna nalevo. U odgovorima B i C domen je upis.test. U odgovoru D crtica je deo imena domena.",
   "Kod D crtica ne pravi poddomen. Kod C tekst u putanji nema uticaja na odredišni host. Sve adrese su izmišljene.",
   "Podseti ih da provera domena smanjuje rizik, ali i legitimni sajt može imati incident."
  ],
  "refs": [
   "cert",
   "tls",
   "host"
  ],
  "id": 5,
  "start": 8,
  "end": 10
 },
 {
  "ch": 1,
  "type": "incident",
  "min": 3,
  "title": "Ko je objavljivao poruke u ime poznatih ljudi?",
  "caseName": "Twitter, 15. jul 2020.",
  "notes": [
   "Pitaj kako bi jedan telefonski poziv mogao da dovede do objave na tuđem profilu. Za taj prvi korak uvedi termin vishing.",
   "Pitaj koju bi radnju administrator morao dodatno da potvrdi. Primer je promena adrese za oporavak tuđeg naloga.",
   "Pitaj zašto se pominju dva broja. Napadači su ušli na 130 naloga, a poruke su objavili sa 45."
  ],
  "refs": [
   "twitter",
   "cert"
  ],
  "id": 6,
  "start": 10,
  "end": 13,
  "evidence": [
   [
    "Poziv iz „IT podrške“",
    "Napadači su pozvali zaposlene koji su radili od kuće. Predstavili su se kao kolege iz IT podrške i ponudili pomoć oko VPN-a."
   ],
   [
    "Kako su došli do korisničkih naloga",
    "Kad su ušli u sistem, pronašli su zaposlene sa širim ovlašćenjima. Preko njihovih alata za podršku preuzeli su naloge korisnika."
   ],
   [
    "Objave sa 45 naloga",
    "Prema izveštaju njujorškog regulatora NYDFS, napadači su pristupili 130 naloga. Sa 45 su objavili poruke."
   ]
  ],
  "question": "Profil je verifikovan. Kako znamo ko je napisao poslednju poruku?",
  "control": "Ako vas neko iz podrške pozove i traži pristup, prekinite razgovor. Sami pozovite broj iz službenog imenika."
 },
 {
  "type": "terms",
  "min": 1,
  "ch": 1,
  "title": "Kako proveriti ko šalje poruku",
  "rows": [
   [
    "Social engineering",
    "Napadač koristi poverenje ili pritisak da vas navede da nešto uradite.",
    "Poziv zbog problema sa VPN-om zvuči uverljivo kada radite od kuće."
   ],
   [
    "Phishing",
    "Lažna poruka kojom vas neko navodi da otkrijete podatke ili otvorite sumnjiv link.",
    "Zahtev za novu kopiju dokumenta proverite kod organizatora."
   ],
   [
    "Vishing",
    "Phishing preko telefona ili drugog govornog poziva.",
    "Prekinite poziv i koristite broj iz imenika."
   ],
   [
    "Hostname",
    "Naziv računara ili servisa u URL-u. U njemu nema putanje ni broja porta.",
    "U adresi upis.test/kampus.example host je upis.test."
   ]
  ],
  "notes": [
   "Pritisni K da sakriješ objašnjenja. Daj studentima 20 sekundi da svojim rečima objasne jedan pojam iz primera. Ponovo pritisni K.",
   "Podrška vas zove i zna broj prijave. Koja dva pojma opisuju ovaj poziv?",
   "Vishing je phishing putem poziva i jedan je oblik social engineeringa. Podatak iz prijave ne dokazuje ko zove. Prekinite poziv i sami izaberite broj iz imenika."
  ],
  "refs": [
   "cert",
   "scam",
   "tls",
   "host",
   "twitter"
  ],
  "id": 7,
  "start": 13,
  "end": 14
 },
 {
  "ch": 2,
  "type": "poll",
  "min": 2,
  "title": "Šta nam govori HTTPS?",
  "context": "Otvorili ste link iz mejla. Pretraživač prihvata sertifikat, ali još ne znate da li organizator stipendije koristi taj sajt. Šta pouzdano znate?",
  "options": [
   "Izdavalac sertifikata proverio je ko organizuje konkurs.",
   "Ko prati mrežu ne vidi ni kada ni koliko podataka šaljem.",
   "Samo komisija za stipendije može da pročita prijavu.",
   "Pretraživač je proverio sertifikat za taj domen i šifrovao vezu."
  ],
  "key": 3,
  "answer": "Veza je zaštićena do sajta koji ste otvorili. I prevarant može da dobije važeći sertifikat za svoj domen i pročita sve što mu pošaljete.",
  "notes": [
   "Traži da precizno imenuju oba kraja veze. Sa kojim serverom je pretraživač uspostavio vezu, a kome je korisnik hteo da pošalje podatke?",
   "Pitaj šta se menja na javnom Wi-Fi-ju ako pretraživač i server ispravno koriste TLS."
  ],
  "refs": [
   "tls",
   "https"
  ],
  "id": 8,
  "start": 14,
  "end": 16
 },
 {
  "ch": 2,
  "type": "lab",
  "min": 4,
  "title": "Ko može da pročita poruku?",
  "kind": "tls",
  "modes": [
   "HTTP",
   "HTTPS",
   "HTTPS + phishing"
  ],
  "notes": [
   "Pusti animaciju, a zatim je ponovi i zaustavi kod oznake Sniffer. Pitaj ko može da pročita poruku u svakom od tri primera. Animacija ne šalje podatke preko mreže.",
   "Kod HTTPS-a izdvoji TLS handshake, proveru sertifikata za hostname i uspostavljanje ključeva sesije. Plaintext je čitljiv sadržaj, a ciphertext njegov šifrovani oblik. Prikazani simboli su ilustracija.",
   "Promeni odredište i zadrži HTTPS. Pitaj „Da li je TLS zakazao?“ Objasni da server koji kontroliše prevarant dobija zahtev namenjen upravo njemu.",
   "Na istom Wi-Fi-ju drugi korisnici ne vide automatski sav saobraćaj. U ovom primeru pretpostavljamo da posmatrač već može da prati vezu."
  ],
  "refs": [
   "tls",
   "https",
   "well"
  ],
  "id": 9,
  "start": 16,
  "end": 20
 },
 {
  "ch": 2,
  "type": "list",
  "min": 2,
  "title": "Ko je zamenio QR kod na plakatu?",
  "intro": "Na plakatu za stipendiju novi QR kod vodi do obrasca za dopunu prijave. Kako ćete proveriti čiji je obrazac?",
  "items": [
   [
    "Pre nego što otvorite link",
    "Pogledajte punu adresu. Ako telefon prikazuje samo deo adrese, pronađite konkurs na sajtu fakulteta."
   ],
   [
    "Pre nego što pošaljete dokument",
    "U tekstu konkursa proverite koja se dokumenta traže i kako se dostavljaju."
   ],
   [
    "Ako ste već poslali dokument",
    "Sačuvajte adresu stranice i zabeležite vreme slanja. Javite nadležnoj službi šta ste poslali i kome."
   ]
  ],
  "notes": [
   "Daj paru 20 sekundi da smisli provere za QR kod zalepljen preko drugog koda na plakatu.",
   "Razdvoji otvaranje stranice, unos podataka i pokretanje preuzetog fajla. Rizik i reakcija zavise od toga šta se zaista desilo."
  ],
  "refs": [
   "cert",
   "scam",
   "https"
  ],
  "id": 10,
  "start": 20,
  "end": 22
 },
 {
  "type": "terms",
  "min": 1,
  "ch": 2,
  "title": "Šta TLS štiti tokom prenosa?",
  "rows": [
   [
    "TLS",
    "Protokol koji šifruje podatke u prenosu i omogućava proveru identiteta servera.",
    "Provera sertifikata odnosi se na traženi domen."
   ],
   [
    "HTTPS",
    "HTTP preko veze zaštićene TLS-om.",
    "Proverite da li ste na domenu organizatora."
   ],
   [
    "Sniffer",
    "Alat za snimanje i pregled dostupnog mrežnog saobraćaja.",
    "Na mreži se vidi da šaljete podatke, iako je njihov sadržaj šifrovan."
   ],
   [
    "Plaintext i ciphertext",
    "Čitljiv sadržaj i njegov šifrovani oblik.",
    "Server posle dešifrovanja može da pročita sadržaj zahteva."
   ]
  ],
  "notes": [
   "Pritisni K da sakriješ objašnjenja. Daj studentima 20 sekundi da svojim rečima objasne jedan pojam iz primera. Ponovo pritisni K.",
   "Šta vidi sniffer, a šta vlasnik lažnog HTTPS sajta?",
   "U ovom primeru posmatrač vidi šifrovan prenos i metapodatke. Server je kraj TLS veze i može pročitati poslati dokument."
  ],
  "refs": [
   "tls",
   "https",
   "well",
   "cert",
   "scam"
  ],
  "id": 11,
  "start": 22,
  "end": 23
 },
 {
  "ch": 3,
  "type": "poll",
  "min": 2,
  "title": "Kako je neko ušao i u mejl?",
  "context": "Sa portala za praksu procurele su mejl adrese i lozinke u čitljivom obliku. Dva dana kasnije neko ulazi u vaš mejl. Na oba mesta koristili ste istu lozinku. Šta je najverovatnije?",
  "options": [
   "Portal za praksu ima administratorski pristup vašem mejlu.",
   "Neko je isprobao istu adresu i lozinku na servisu za mejl.",
   "Neko je pročitao lozinku tokom prenosa preko HTTPS-a.",
   "Portal i servis za mejl koriste istu bazu naloga."
  ],
  "key": 1,
  "answer": "Ista lozinka bi objasnila obe prijave. Redosled događaja je samo trag. Proverite vreme prijave, uređaje i aktivne sesije.",
  "notes": [
   "Ovo je radna hipoteza. Pitaj gde bi se tražili dodatni tragovi i koje lozinke menjamo odmah.",
   "Password reuse znači da korisnik istu lozinku koristi na više mesta. Kod napada koji zovemo credential stuffing, napadač automatski isprobava otkrivene adrese i lozinke na drugim servisima."
  ],
  "refs": [
   "dna",
   "cisa"
  ],
  "id": 12,
  "start": 23,
  "end": 25
 },
 {
  "ch": 3,
  "type": "lab",
  "min": 3,
  "title": "Koliko naloga zavisi od jedne lozinke?",
  "kind": "reuse",
  "modes": [
   "Ista lozinka",
   "Različite lozinke"
  ],
  "notes": [
   "Prvo pitaj za koliko naloga je potrebno promeniti lozinku ako je ista na sva tri mesta. U animaciji su simboli A, B i C zamene za različite lozinke.",
   "Ponovi animaciju sa različitim lozinkama. Sa portala za praksu u oba slučaja cure isti podaci. Zašto se ishod za druga dva naloga razlikuje?",
   "U ovom primeru smo izostavili MFA. Pitaj kako bi dodatna provera uticala na ishod."
  ],
  "refs": [
   "dna",
   "cisa"
  ],
  "id": 13,
  "start": 25,
  "end": 28
 },
 {
  "ch": 3,
  "type": "incident",
  "min": 2,
  "title": "Kako su procureli podaci skoro sedam miliona ljudi?",
  "caseName": "23andMe, 2023.",
  "notes": [
   "Prvo pokaži koliko je naloga direktno kompromitovano. Pre nego što prikažeš kako se incident proširio, pitaj zašto broj tih naloga nije isti kao ukupan broj pogođenih korisnika.",
   "To što su nečiji podaci bili dostupni napadaču ne znači da je preuzeo kompletan genetski zapis te osobe.",
   "Istraga iz 2025. navodi i nedostatke u prevenciji, otkrivanju i odgovoru servisa. Koja mera je u nadležnosti korisnika, a koja platforme?"
  ],
  "refs": [
   "dna"
  ],
  "id": 14,
  "start": 28,
  "end": 30,
  "evidence": [
   [
    "Više od 18.000 preuzetih naloga",
    "Tokom pet meseci napadač je ulazio na naloge pomoću adresa i lozinki koje su korisnici već koristili na drugim sajtovima."
   ],
   [
    "Šta je otkrila opcija DNA Relatives",
    "Korisnici su mogli da vide deo profila svojih rođaka. Kad bi napadač preuzeo jedan nalog, mogao je da vidi i te podatke."
   ],
   [
    "Skoro sedam miliona ljudi",
    "Kanadski i britanski regulatori su u istrazi uračunali i ljude do čijih je podataka napadač došao preko tuđih naloga."
   ]
  ],
  "question": "Kako su mogli da procure vaši podaci ako niko nije ušao na vaš nalog?",
  "control": "Proverite šta drugi vide na vašem profilu. Platforma može da ograniči koliko tuđih podataka jedan korisnik može da pregleda."
 },
 {
  "ch": 3,
  "type": "hash",
  "min": 2,
  "title": "Kako servis proverava lozinku?",
  "notes": [
   "Uporedi dva postupka. Primalac mora da dešifruje poruku da bi je pročitao, dok servis može da proveri lozinku poređenjem hash vrednosti.",
   "Za svaku lozinku servis bira nasumičnu vrednost (salt) i čuva je uz hash. Zato i dve iste lozinke mogu imati različite hash vrednosti.",
   "Prikaži tačnu i pogrešnu prijavu. Naglasi da su ispisi skraćene ilustrativne oznake. Za čuvanje lozinki koriste se namenski algoritmi kao što je Argon2id.",
   "Ne obećavaj da hash čini lošu lozinku bezbednom. Sporo računanje otežava pogađanje, a dobra lozinka i MFA ostaju važni."
  ],
  "refs": [
   "hash",
   "tls"
  ],
  "id": 15,
  "start": 30,
  "end": 32
 },
 {
  "ch": 3,
  "type": "list",
  "min": 2,
  "title": "Lozinka je procurela. Šta dalje?",
  "intro": "Koristili ste istu lozinku za mejl, portal za praksu i skladište u oblaku. Za sada znate samo da su podaci procureli sa portala.",
  "items": [
   [
    "Prvo zaštitite mejl",
    "Proverite nedavne prijave i odjavite nepoznate uređaje. Promenite lozinku na svakom nalogu na kom ste je koristili."
   ],
   [
    "Za svaki nalog druga lozinka",
    "Password manager može da ih napravi i sačuva. Zaštitite ga dugom, jedinstvenom lozinkom i uključite MFA."
   ],
   [
    "Šta ako izgubite telefon?",
    "Sačuvajte rezervne kodove (recovery codes) na sigurnom mestu, odvojeno od telefona. Proverite adresu i broj za oporavak."
   ]
  ],
  "notes": [
   "Pitaj ih kako bi ušli u nalog ako se telefon pokvari pred ispit.",
   "Razgovarajte o tome šta mora da bude dostupno i bez telefona. Ne otvaraj privatni password manager na projektoru.",
   "Prvi praktični zadatak posle časa je zamena jedne ponovljene lozinke i uključivanje MFA na mejlu."
  ],
  "refs": [
   "cisa",
   "recover"
  ],
  "id": 16,
  "start": 32,
  "end": 34
 },
 {
  "type": "terms",
  "min": 1,
  "ch": 3,
  "title": "Zašto je rizično koristiti istu lozinku",
  "rows": [
   [
    "Data breach",
    "Neovlašćen pristup podacima ili njihovo otkrivanje.",
    "Procureli su i podaci rođaka čije naloge napadač nije preuzeo."
   ],
   [
    "Password reuse",
    "Korišćenje iste lozinke na više servisa.",
    "Za svaki servis generišite jedinstvenu lozinku."
   ],
   [
    "Credential stuffing",
    "Automatsko isprobavanje ranije otkrivenih podataka za prijavu na drugim servisima.",
    "Jedinstvene lozinke i MFA smanjuju rizik."
   ],
   [
    "Password hashing i salt",
    "Servis računa hash lozinke uz posebnu nasumičnu vrednost za svaki zapis (salt).",
    "Pri prijavi servis ponavlja postupak sa istom vrednošću i poredi rezultate."
   ]
  ],
  "notes": [
   "Pritisni K da sakriješ objašnjenja. Daj studentima 20 sekundi da svojim rečima objasne jedan pojam iz primera. Ponovo pritisni K.",
   "Šta ako servis za mejl dobro čuva lozinke, ali ista lozinka procuri sa drugog sajta?",
   "Napadač može da se prijavi sa već poznatom lozinkom. Zato je važno da koristite različite lozinke, čak i kada servis bezbedno čuva podatke."
  ],
  "refs": [
   "dna",
   "cisa",
   "hash",
   "tls",
   "recover"
  ],
  "id": 17,
  "start": 34,
  "end": 35
 },
 {
  "ch": 4,
  "type": "poll",
  "min": 2,
  "title": "Da li ste pokušali da se prijavite?",
  "context": "Usred predavanja telefon pet puta traži da potvrdite prijavu. Zove vas neko iz „podrške“ i kaže da testira novi sistem. Vi niste pokušali da se prijavite. Šta radite?",
  "options": [
   "Odbijam zahteve i proveravam nalog na zvaničnom sajtu.",
   "Odobravam prijavu ako prepoznajem grad u obaveštenju.",
   "Odobravam prijavu ako sagovornik zna moj broj indeksa.",
   "Čekam da obaveštenja nestanu pa nastavljam sa radom."
  ],
  "key": 0,
  "answer": "Napadač računa na to da ćete u jednom trenutku pritisnuti „Odobri“ samo da obaveštenja prestanu. To je MFA fatigue. Prijavite pokušaj i proverite aktivne sesije.",
  "notes": [
   "Približna lokacija i indeks nisu pouzdan dokaz identiteta. Da li ste pokrenuli prijavu i na kom uređaju?",
   "Uporedi ono što znamo, recimo lozinku, sa onim što imamo kod sebe, recimo fizičkim ključem. Dve lozinke su i dalje ista vrsta dokaza."
  ],
  "refs": [
   "uber",
   "mfa"
  ],
  "id": 18,
  "start": 35,
  "end": 37
 },
 {
  "ch": 4,
  "type": "lab",
  "min": 3,
  "title": "Na kom uređaju će se otvoriti nalog?",
  "kind": "mfa",
  "modes": [
   "Odobri zahtev",
   "Odbij i prijavi"
  ],
  "notes": [
   "Pretpostavimo da napadač već zna lozinku. Pitaj studente na kom uređaju počinje prijava, a na kom je korisnik potvrđuje.",
   "Pusti oba ishoda. U drugom je pokušaj blokiran, dok je otkrivena lozinka i dalje problem.",
   "Pitaj šta bi uradili ako su već kliknuli Approve. Pređi na proveru sesija, promenu lozinke i kontakt sa podrškom."
  ],
  "refs": [
   "uber",
   "mfa"
  ],
  "id": 19,
  "start": 37,
  "end": 40
 },
 {
  "ch": 4,
  "type": "compare",
  "min": 3,
  "title": "Šta je zaustavilo napad na Cloudflare?",
  "notes": [
   "Oba incidenta dogodila su se 2022. godine. Uporedi šta se desilo nakon što su napadači saznali lozinke.",
   "Prema Uberu, spoljni saradnik je na kraju odobrio jedan od ponovljenih zahteva. Kod Cloudflare-a su neki zaposleni uneli podatke na lažnu stranicu. Fizički ključevi su zaustavili opisani pokušaj.",
   "Passkey i odgovarajući FIDO security key vezuju prijavu za domen servisa. Na tuđem domenu ne mogu potvrditi prijavu za originalni servis.",
   "Ako passkey nije ponuđen, i dalje uključi dostupan MFA i čuvaj kodove za sebe."
  ],
  "refs": [
   "uber",
   "cloud",
   "fido"
  ],
  "id": 20,
  "start": 40,
  "end": 43
 },
 {
  "ch": 4,
  "type": "poll",
  "min": 2,
  "title": "Kome je potreban kod iz SMS-a?",
  "context": "Razgovarate telefonom o studentskom kreditu. Stiže vam SMS sa kodom za promenu lozinke koju niste tražili. Sagovornik zna broj predmeta i traži da mu pročitate kod. Kako ćete postupiti?",
  "options": [
   "Zamoliću ga da ponovi broj predmeta pa ću mu pročitati kod.",
   "Tražiću da pošalje još jedan kod kao potvrdu da radi u službi.",
   "Prekinuću poziv i pozvati službu na njen zvanični broj.",
   "Poslaću kod na adresu iz potpisa poslednjeg mejla."
  ],
  "key": 2,
  "answer": "U SMS-u piše šta potvrđujete. Ko dobije taj kod može da pokuša da promeni vašu lozinku. Broj predmeta nije dokaz da zove službenik.",
  "notes": [
   "Pitaj na kom ekranu bi student uneo kod da je sam pokrenuo postupak.",
   "Ako je kod već prosleđen, pretpostavite moguću zloupotrebu i odmah proverite pristup nalogu."
  ],
  "refs": [
   "cert",
   "recover"
  ],
  "id": 21,
  "start": 43,
  "end": 45
 },
 {
  "ch": 4,
  "type": "list",
  "min": 2,
  "title": "Već ste odobrili tuđu prijavu. Šta sad?",
  "intro": "Na uređaju kome verujete otvorite zvanični sajt. Ako više ne možete da se prijavite, odmah pokrenite postupak za oporavak naloga.",
  "items": [
   [
    "Prekinite tuđi pristup",
    "Promenite lozinku i odjavite sve uređaje. Ako ste istu lozinku koristili još negde, promenite je i tamo."
   ],
   [
    "Proverite šta je promenjeno",
    "Pregledajte podešavanja za MFA, podatke za oporavak, povezane aplikacije i pravila za prosleđivanje pošte."
   ],
   [
    "Obavestite podršku",
    "Zabeležite vreme i sačuvajte poruke. Ne šaljite lozinke ili kodove. Upozorite ljude koji su dobili sumnjive poruke sa vašeg naloga."
   ]
  ],
  "notes": [
   "Pitaj da li bi lozinku promenili na istom računaru. Ako postoji sumnja da je računar zaražen, koristite drugi uređaj kome verujete.",
   "Promena lozinke ne prekida uvek sve sesije. Pitaj gde bi potražili opciju „Sign out everywhere“ i kako bi proverili da li je uspela.",
   "Za fakultetski nalog odmah prijavi incident zvaničnoj podršci, paralelno sa oporavkom. Ako su otkriveni podaci kartice ili je novac poslat, odmah kontaktiraj banku putem zvaničnog broja."
  ],
  "refs": [
   "recover",
   "report"
  ],
  "id": 22,
  "start": 45,
  "end": 47
 },
 {
  "type": "terms",
  "min": 1,
  "ch": 4,
  "title": "Potvrda identiteta",
  "rows": [
   [
    "MFA",
    "Provera identiteta pomoću bar dve različite vrste dokaza.",
    "Lozinku znate, a fizički ključ imate kod sebe."
   ],
   [
    "MFA fatigue",
    "Ponavljanje zahteva dok korisnik greškom ne odobri pristup.",
    "Odbijte tuđi zahtev i proverite sesije."
   ],
   [
    "OTP",
    "Jednokratna lozinka za konkretan postupak.",
    "Pročitajte šta potvrđujete kodom. Ne saopštavajte ga preko telefona."
   ],
   [
    "Passkey",
    "Način prijave pomoću para ključeva vezanog za određeni servis.",
    "Lažni sajt ne može da iskoristi vaš passkey za prijavu na pravi sajt."
   ]
  ],
  "notes": [
   "Pritisni K da sakriješ objašnjenja. Daj studentima 20 sekundi da svojim rečima objasne jedan pojam iz primera. Ponovo pritisni K.",
   "Koja zaštita zavisi od toga da čovek prepozna tuđi zahtev, a koja proverava domen?",
   "Korisnik može greškom prihvatiti push. Kod passkey prijave pretraživač i autentikator vezuju prijavu za odgovarajući servis."
  ],
  "refs": [
   "uber",
   "mfa",
   "cloud",
   "fido",
   "cert",
   "recover",
   "report"
  ],
  "id": 23,
  "start": 47,
  "end": 48
 },
 {
  "ch": 5,
  "type": "poll",
  "min": 2,
  "title": "Da li je dobavljač zaista promenio račun?",
  "context": "Na video-sastanku predsednica odbora traži da avans uplatite na novi račun dobavljača. Još dvoje ljudi na sastanku potvrđuje promenu. Kako ćete je nezavisno proveriti?",
  "options": [
   "Tražiću i pisanu potvrdu u četu sastanka.",
   "Preuzeću potpisanu fakturu sa linka iz četa.",
   "Proveriću da li se glas poklapa sa pokretima usana.",
   "Pozvaću dobavljača na broj iz ranije potpisanog ugovora."
  ],
  "key": 3,
  "answer": "Broj u ugovoru imali ste i pre sastanka. Tako možete da proverite zahtev čak i ako je ceo poziv lažiran. Neka promenu potvrdi još jedna ovlašćena osoba.",
  "notes": [
   "Pitaj šta vredi potvrda još dve osobe ako sve tri čujemo na istom pozivu. Ko uopšte sme da odobri promenu računa dobavljača?",
   "Razlikuj proveru identiteta prisutnih od prava da menjaju podatke dobavljača."
  ],
  "refs": [
   "arup",
   "hk",
   "voice"
  ],
  "id": 24,
  "start": 48,
  "end": 50
 },
 {
  "ch": 5,
  "type": "incident",
  "min": 3,
  "title": "Ko je bio na drugoj strani video-poziva?",
  "caseName": "Arup, Hongkong, januar 2024.",
  "notes": [
   "U prethodnoj vežbi učesnici su razgovarali. U slučaju kompanije Arup policija je opisala unapred pripremljen snimak. Pitaj zašto je ta razlika važna.",
   "Deepfake je uverljiva digitalna imitacija. Voice cloning je imitiranje glasa. Razgovarajte o odluci koja ostaje bezbedna i bez prepoznavanja falsifikata."
  ],
  "refs": [
   "hk",
   "arup",
   "voice"
  ],
  "id": 25,
  "start": 50,
  "end": 53,
  "evidence": [
   [
    "Poverljiv zahtev",
    "Zaposlenom je stigao mejl koji je izgledao kao da ga šalje finansijski direktor iz Velike Britanije. U poruci je bio poziv na sastanak o poverljivim uplatama."
   ],
   [
    "Unapred pripremljen snimak",
    "Policija je utvrdila da su prevaranti koristili javno dostupne snimke lica i glasova. Ljudi na ekranu nisu razgovarali sa zaposlenim."
   ],
   [
    "Oko 200 miliona hongkonških dolara",
    "Zaposleni je odobrio uplate na pet računa u Hongkongu. Financial Times je objavio da je reč o kompaniji Arup."
   ]
  ],
  "question": "Glas i lice deluju poznato. Kako biste proverili da li je direktor zaista tražio uplatu?",
  "control": "Pre uplate pozovite osobu koja je navodno tražila novac na broj koji već imate. Za velike iznose uvedite i drugu proveru."
 },
 {
  "ch": 5,
  "type": "duo",
  "min": 2,
  "title": "Kako odgovoriti na hitan zahtev za uplatu?",
  "notes": [
   "Jedan student traži hitnu uplatu, drugi mora da proveri račun. Daj im 45 sekundi da napišu odgovor u kom se vidi šta će sledeće uraditi.",
   "Zamenite uloge. Ko će proveriti promenu, kojim kanalom i gde će zabeležiti ishod?",
   "Prikaži primer. Traži da objasne zašto potvrda u istom mejlu ne rešava problem."
  ],
  "refs": [
   "voice",
   "scam"
  ],
  "id": 26,
  "start": 53,
  "end": 55
 },
 {
  "ch": 5,
  "type": "poll",
  "min": 2,
  "title": "Šta biste poslali AI asistentu?",
  "context": "Treba vam formula za prosečan broj poena. Tabela sadrži imena, brojeve indeksa i rezultate. Fakultet nije odobrio slanje tih podataka spoljnom AI servisu. Kako ćete zatražiti pomoć?",
  "options": [
   "Izbrisaću imena i poslati ostale kolone.",
   "Opisaću kolone i dati izmišljene primere sa nulom i praznim poljem.",
   "Isključiću čuvanje razgovora i poslati tabelu.",
   "Poslaću sliku tabele sa zamagljenim prezimenima."
  ],
  "key": 1,
  "answer": "Za formulu je dovoljno da objasnite šta je u kolonama i kako računate prosek. Na izmišljenim podacima proverite da li formula razlikuje nulu od praznog polja.",
  "notes": [
   "Jedan student nije polagao test, a drugi je dobio nula poena. Da li to isto utiče na prosek?",
   "Koji podatak bi mogao ponovo da poveže red sa osobom i kada uklonimo ime?"
  ],
  "refs": [
   "ai"
  ],
  "id": 27,
  "start": 55,
  "end": 57
 },
 {
  "ch": 5,
  "type": "redact",
  "min": 2,
  "title": "Koji su podaci potrebni za formulu?",
  "notes": [
   "Sakrij imena i pitaj po čemu se još vidi čiji su rezultati. U tabeli su i dalje brojevi indeksa.",
   "U poslednjem koraku ostaju samo izmišljene vrednosti za dve kolone. Traži od studenata da pretvore pitanje u precizan prompt.",
   "Uvedi termin data minimization. Za ovaj zadatak dovoljno je opisati kolone i dati nekoliko izmišljenih redova.",
   "Neka provere rezultat na uzorku. Ako se prazno polje preskače, a nula računa, proseci su 11, 17 i 5,5. U suprotnom je formula pogrešna."
  ],
  "refs": [
   "ai"
  ],
  "id": 28,
  "start": 57,
  "end": 59
 },
 {
  "type": "terms",
  "min": 1,
  "ch": 5,
  "title": "AI i provera izvora",
  "rows": [
   [
    "Deepfake",
    "Digitalno generisan ili izmenjen snimak koji uverljivo imitira osobu.",
    "Poznato lice u snimku može da zavara tim."
   ],
   [
    "Voice cloning",
    "Generisanje govora koji oponaša nečiji glas.",
    "Pozovite osobu na broj koji ste imali pre nego što je zahtev stigao."
   ],
   [
    "Out-of-band verification",
    "Provera preko drugog, nezavisno izabranog kanala.",
    "Pozovite kontakt iz ugovora umesto broja iz sumnjive poruke."
   ],
   [
    "Data minimization",
    "Upotreba samo podataka potrebnih za određenu svrhu.",
    "Za izradu formule dovoljan je izmišljen uzorak."
   ]
  ],
  "notes": [
   "Pritisni K da sakriješ objašnjenja. Daj studentima 20 sekundi da svojim rečima objasne jedan pojam iz primera. Ponovo pritisni K.",
   "Račun je ubedljiv, glas takođe. Koju proveru zadržavamo čak i ako niko ne prepozna deepfake?",
   "Pozovite dobavljača na broj iz ugovora. Ta nezavisna provera zove se out-of-band verification. Promenu pre uplate potvrđuje još jedna osoba."
  ],
  "refs": [
   "arup",
   "hk",
   "voice",
   "scam",
   "ai"
  ],
  "id": 29,
  "start": 59,
  "end": 60
 },
 {
  "ch": 6,
  "type": "poll",
  "min": 2,
  "title": "Ko može da vidi rezultate?",
  "context": "Troje članova komisije dobija link do privremenih rezultata konkursa. Uključene su opcije „Anyone with the link“ i „View only“. Jedan član prosleđuje link kolegi van komisije. Šta kolega može da uradi?",
  "options": [
   "Ne može da otvori fajl jer nije u komisiji.",
   "Mora da zatraži dozvolu od vlasnika fajla.",
   "Može da pročita rezultate, ali ne i da ih menja.",
   "Može da menja rezultate i dozvole za pristup."
  ],
  "key": 2,
  "answer": "„View only“ ograničava izmene. „Anyone with the link“ omogućava čitanje svakome ko dobije link. Isključite tu opciju i dozvolite pristup samo članovima komisije.",
  "notes": [
   "Postavi dva pitanja. Ko može da otvori fajl? Šta može da radi kada ga otvori? Pitaj i šta se dešava sa već preuzetim kopijama.",
   "Šta ostaje izvan kontrole vlasnika ako je neko već sačuvao kopiju?"
  ],
  "refs": [
   "share",
   "auth"
  ],
  "id": 30,
  "start": 60,
  "end": 62
 },
 {
  "ch": 6,
  "type": "lab",
  "min": 3,
  "title": "Šta se dešava kada prosledite link?",
  "kind": "share",
  "modes": [
   "Anyone with the link",
   "Specific people"
  ],
  "notes": [
   "Izaberi „Anyone with the link“. Pre nego što Ana prosledi link kolegama, pitaj ko će moći da otvori fajl.",
   "Ponovi isti primer uz „Specific people“. Ovog puta samo Ana ima dozvolu za pristup.",
   "Podseti studente da ukidanje pristupa ne briše već preuzete kopije. Pre slanja proverite kome dajete pristup, šta sme da uradi i do kada."
  ],
  "refs": [
   "share",
   "auth"
  ],
  "id": 31,
  "start": 62,
  "end": 65
 },
 {
  "ch": 6,
  "type": "incident",
  "min": 2,
  "title": "Kako je bivši saradnik zadržao pristup?",
  "caseName": "Chegg, april 2018.",
  "notes": [
   "Objasni da se opis zasniva na navodima američke Federalne trgovinske komisije (FTC). Količina dostupnih podataka razlikovala se od korisnika do korisnika.",
   "Ako petoro ljudi koristi isti nalog, kako biste iz evidencije utvrdili ko je preuzeo bazu?",
   "Poveži sa studentskim udruženjem koje po završetku mandata menja pristup disku i društvenim mrežama."
  ],
  "refs": [
   "chegg",
   "ftc",
   "auth"
  ],
  "id": 32,
  "start": 65,
  "end": 67,
  "evidence": [
   [
    "Zajednički pristup",
    "Prema navodima FTC-a, zaposleni i spoljni saradnici koristili su iste podatke za pristup resursima na AWS-u."
   ],
   [
    "Bivši saradnik",
    "Prema navodima FTC-a, bivši saradnik je u aprilu 2018. preko AWS root naloga preuzeo bazu sa ličnim podacima oko 40 miliona korisnika."
   ],
   [
    "Pet meseci kasnije",
    "U septembru je spoljna firma obavestila Chegg da se deo podataka pojavio na internet forumu."
   ]
  ],
  "question": "Šta bivši saradnik i dalje može da koristi ako mu ugasite samo lični nalog?",
  "control": "Promenite lozinke koje je koristilo više ljudi. Svakom saradniku otvorite zaseban nalog i ukinite pristup čim se saradnja završi."
 },
 {
  "ch": 6,
  "type": "rights",
  "min": 2,
  "title": "Ko može da vidi ocene, a ko da ih upiše?",
  "notes": [
   "Pitaj da li činjenica da se dugme „Promeni ocenu“ ne prikazuje znači da je sistem bezbedan. Objasni da servis proverava ovlašćenje za svaku radnju.",
   "Uloge u ovoj vežbi su pojednostavljene. Promeni ulogu i uporedi dozvole. Za stvarna pravila na FON-u treba proveriti zvanična uputstva.",
   "Authentication proverava identitet. Authorization određuje dozvoljene radnje. Least privilege ograničava ih na ono što je potrebno za zadatak."
  ],
  "refs": [
   "auth"
  ],
  "id": 33,
  "start": 67,
  "end": 69
 },
 {
  "type": "terms",
  "min": 1,
  "ch": 6,
  "title": "Identitet korisnika i prava pristupa",
  "rows": [
   [
    "Authentication",
    "Provera identiteta korisnika.",
    "Servis proverava ko se prijavio."
   ],
   [
    "Authorization",
    "Provera prava na konkretnu radnju ili podatak.",
    "Prijavljen student može da čita materijal, ali ne i da upisuje ocene."
   ],
   [
    "Least privilege",
    "Najmanji skup dozvola potreban za zadatak.",
    "Član komisije može samo da čita dokument koji ocenjuje."
   ],
   [
    "Offboarding",
    "Ukidanje pristupa kada osoba napusti tim ili promeni ulogu.",
    "Prekinite aktivne sesije i promenite zajedničke lozinke."
   ]
  ],
  "notes": [
   "Pritisni K da sakriješ objašnjenja. Daj studentima 20 sekundi da svojim rečima objasne jedan pojam iz primera. Ponovo pritisni K.",
   "Saradnik je otišao. Nalog je ugašen. Šta ipak može ostati otvoreno?",
   "Bivši saradnik možda zna zajedničku lozinku, ima otvorenu sesiju ili sačuvan link koji još važi."
  ],
  "refs": [
   "share",
   "auth",
   "chegg",
   "ftc"
  ],
  "id": 34,
  "start": 69,
  "end": 70
 },
 {
  "ch": 7,
  "type": "poll",
  "min": 2,
  "title": "Šta ćete prvo uraditi?",
  "context": "Na računaru u učionici više ne možete da otvorite dokumente. Na ekranu se pojavljuje zahtev za otkup. Računar je povezan sa zajedničkim diskom. Pravila učionice dozvoljavaju da ga isključite sa mreže.",
  "options": [
   "Prekinuću mrežnu vezu i odmah pozvati IT podršku.",
   "Kopiraću fajlove koje još mogu da otvorim na eksterni disk.",
   "Vratiću poslednju ispravnu kopiju na isti računar.",
   "Restartovaću računar i pokušati ponovo da otvorim fajlove."
  ],
  "key": 0,
  "answer": "Prekid mrežne veze može da spreči širenje napada. Nemojte priključivati disk sa rezervnom kopijom. Recite podršci na kom računaru se problem pojavio, kada i šta vidite na ekranu.",
  "notes": [
   "U vežbi je reč o računaru u učionici. Kod medicinske opreme prekid veze može da ugrozi pacijenta. Uvek proverite ko sme da isključi uređaj.",
   "Ako izolacija nije bezbedna ili nije dozvoljena, odmah zovite odgovornu osobu. Objasnite zašto prerani restore može ugroziti kopiju."
  ],
  "refs": [
   "ransom",
   "backup"
  ],
  "id": 35,
  "start": 70,
  "end": 72
 },
 {
  "ch": 7,
  "type": "lab",
  "min": 3,
  "title": "Koji servisi ostaju dostupni?",
  "kind": "ransom",
  "modes": [
   "Ravna mreža",
   "Network segmentation"
  ],
  "notes": [
   "Pokaži mrežu bolnice. Ako se zarazi računar na prijemu, da li će laboratorija moći da izdaje rezultate?",
   "Pokreni drugi primer i pokaži koju vezu pravilo blokira. Pitaj kojim bi se još putem napad mogao proširiti.",
   "Lateral movement je prelazak sa jednog sistema na drugi. Izolacija ograničava incident, a patching uklanja poznatu ranjivost. Backup služi za oporavak.",
   "Mreža na slici je izmišljena za ovu vežbu. Rezervna kopija je odvojena od mreže."
  ],
  "refs": [
   "backup",
   "ransom",
   "nhs"
  ],
  "id": 36,
  "start": 72,
  "end": 75
 },
 {
  "ch": 7,
  "type": "incident",
  "min": 2,
  "title": "Zašto su otkazani pregledi?",
  "caseName": "WannaCry, NHS u Engleskoj, maj 2017.",
  "notes": [
   "Zabeleženih 6.912 otkazanih termina već je uračunato u procenu od preko 19.000. Ove brojeve ne treba sabirati.",
   "Zatraži primer procesa koji zavisi od više servisa, poput prijave ispita. Kako bi fakultet evidentirao prijave tokom prekida?",
   "Podseti grupu da dijagram sa prethodnog slajda služi samo da objasni širenje napada."
  ],
  "refs": [
   "nhs",
   "ransom"
  ],
  "id": 37,
  "start": 75,
  "end": 77,
  "evidence": [
   [
    "Ranjivi sistemi",
    "Prema podacima NHS Digital, u pogođenim ustanovama su radili računari bez potrebne zakrpe ili sa verzijom Windowsa za koju je podrška istekla."
   ],
   [
    "Prekid rada",
    "I neke bolnice u kojima nije bilo zaraženih računara isključile su sisteme iz predostrožnosti. Zbog toga su morale da otkažu preglede."
   ],
   [
    "Koliko je pregleda otkazano?",
    "NHS England je zabeležio 6.912 otkazanih termina. Pošto evidencija nije obuhvatila sve preglede, procenio je da ih je otkazano više od 19.000."
   ]
  ],
  "question": "Kako prekid rada jednog sistema može da utiče na pacijente u drugoj ustanovi?",
  "control": "Redovno instalirajte zakrpe. Podelite mrežu na segmente da ograničite širenje napada. Dogovorite kako se zakazuju pregledi dok sistem ne radi."
 },
 {
  "ch": 7,
  "type": "cia",
  "min": 2,
  "title": "Šta je u svakom primeru ugroženo?",
  "notes": [
   "Pročitaj svaki slučaj i zamoli grupu da kaže šta je najdirektnije ugroženo. Klikni za otkrivanje termina.",
   "Confidentiality znači da samo ovlašćeni ljudi vide podatke. Integrity znači da ih niko ne menja bez dozvole. Availability znači da su dostupni kad su potrebni.",
   "Pitaj može li jedan događaj ugroziti sva tri svojstva. U slučaju krađe, menjanja i zaključavanja podataka odgovor je da."
  ],
  "refs": [
   "cia"
  ],
  "id": 38,
  "start": 77,
  "end": 79
 },
 {
  "ch": 7,
  "type": "poll",
  "min": 2,
  "title": "Možemo li da vratimo raniju verziju?",
  "context": "U 16 sati primećujete da je neko u 11 sati greškom obrisao deo zajedničkog fajla. Izmena se već vidi na svim uređajima. Kako ćete biti sigurni da možete da vratite verziju od 10 sati?",
  "options": [
   "Aplikacija kaže da je sinhronizacija uspela.",
   "Broj fajlova je isti kao pre brisanja.",
   "Noćni backup je završen bez greške.",
   "Vratili smo kopiju od 10 sati u drugi folder i proverili sadržaj."
  ],
  "key": 3,
  "answer": "Tek kada vratite fajl (restore) i proverite sadržaj, znate da imate verziju koja vam treba. Izveštaj o kopiranju nije dovoljan.",
  "notes": [
   "Šta se dešava sa ispravnim izmenama između 10 i 11 sati? Kako biste utvrdili koje treba ponoviti?",
   "Neki servisi nude istoriju verzija. Proverite rok čuvanja, prava brisanja i probajte oporavak."
  ],
  "refs": [
   "backup",
   "ransom"
  ],
  "id": 39,
  "start": 79,
  "end": 81
 },
 {
  "ch": 7,
  "type": "list",
  "min": 2,
  "title": "Da li rezervna kopija zaista radi?",
  "intro": "Projekat čuvate na zajedničkom disku. Ako danas ostanete bez njega, koliko ćete rada izgubiti? Kad ćete moći da nastavite?",
  "items": [
   [
    "Redovno ažurirajte softver",
    "Uključite automatska ažuriranja. Programe preuzimajte sa zvaničnih sajtova."
   ],
   [
    "Čuvajte kopiju odvojeno",
    "Posle kopiranja isključite eksterni disk. Ako čuvate fajlove u oblaku, proverite koliko dugo servis čuva prethodne verzije."
   ],
   [
    "Isprobajte vraćanje podataka",
    "Vratite fajl u drugi folder, otvorite ga i proverite sadržaj. Izmerite koliko vam je vremena trebalo."
   ]
  ],
  "notes": [
   "Pitaj koliko rada bi izgubili ako je poslednja kopija stara sedam dana. Poveži učestalost kopiranja sa prihvatljivim gubitkom rada.",
   "Ako je uređaj zaražen, oporavak ide tek u provereno čisto okruženje. Za fakultetsku opremu to koordinira nadležni IT tim."
  ],
  "refs": [
   "cisa",
   "backup",
   "ransom"
  ],
  "id": 40,
  "start": 81,
  "end": 83
 },
 {
  "type": "terms",
  "min": 1,
  "ch": 7,
  "title": "Prekid rada i oporavak",
  "rows": [
   [
    "Ransomware",
    "Zlonamerni softver koji uskraćuje pristup podacima ili sistemima uz zahtev za otkup.",
    "Izolujte uređaj prema proceduri i odmah prijavite incident."
   ],
   [
    "Network segmentation",
    "Podela mreže na zone sa kontrolisanim vezama.",
    "Zaraženi računar nema direktan pristup sistemu laboratorije."
   ],
   [
    "CIA triad",
    "Confidentiality, integrity i availability označavaju poverljivost, integritet i dostupnost.",
    "Čitanje, izmena i nedostupnost ocena imaju različite posledice."
   ],
   [
    "Backup i restore",
    "Rezervna kopija i postupak vraćanja podataka iz nje.",
    "Vratite probni fajl i proverite sadržaj."
   ]
  ],
  "notes": [
   "Pritisni K da sakriješ objašnjenja. Daj studentima 20 sekundi da svojim rečima objasne jedan pojam iz primera. Ponovo pritisni K.",
   "Koje dve provere pokazuju da usluga može bezbedno da se vrati?",
   "IT tim prvo proverava da li je bezbedno vratiti podatke. Zatim vraća kopiju, proverava sadržaj i meri koliko je trajao oporavak."
  ],
  "refs": [
   "ransom",
   "backup",
   "nhs",
   "cia",
   "cisa"
  ],
  "id": 41,
  "start": 83,
  "end": 84
 },
 {
  "ch": 8,
  "type": "poll",
  "min": 2,
  "title": "Zašto kopije mejlova i dalje odlaze?",
  "context": "Promenili ste lozinku i odjavili sve uređaje. Ipak, u evidenciji isporuke vidite da kopija svake nove poruke o stipendiji i dalje stiže na istu nepoznatu adresu. Šta prvo proveravate?",
  "options": [
   "Kada je dodat poslednji uređaj.",
   "Filtere i pravila za prosleđivanje pošte na serveru.",
   "Rezervnu adresu za oporavak naloga.",
   "Da li je na telefonu ostala otvorena sesija."
  ],
  "key": 1,
  "answer": "Server nastavlja da prosleđuje poruke sve dok pravilo važi. Zabeležite kako je podešeno, uklonite ga i proverite koje su poruke već prosleđene.",
  "notes": [
   "Vrati se na prvi slajd. Lozinka je promenjena u 09.05. Kako je šest minuta kasnije još jedna poruka završila na tuđoj adresi?",
   "Pitaj šta sada znamo o prosleđivanju i šta još treba da proverimo na nalogu."
  ],
  "refs": [
   "recover",
   "report"
  ],
  "id": 42,
  "start": 84,
  "end": 86
 },
 {
  "ch": 8,
  "type": "poll",
  "min": 2,
  "title": "Da li je time problem rešen?",
  "context": "Uklonili ste pravilo za prosleđivanje. Jedan od mejlova sadržao je link do dokumenata kandidata. Svako ko ima link može da ih otvori. Još ne znate da li ih je neko pogledao. Šta ćete uraditi?",
  "options": [
   "Završiću proveru jer nema dokaza da je neko otvorio fajlove.",
   "Promeniću vlasnika foldera i ostaviti link aktivan do kraja konkursa.",
   "Isključiću deljenje preko linka i uz prijavu priložiti evidenciju.",
   "Pitaću primaoca da li je otvarao dokumente."
  ],
  "key": 2,
  "answer": "Znate da je link stigao do nepoznate osobe. Još ne znate da li je neko otvorio dokumente. Ukinite pristup preko linka i zatražite proveru evidencije pristupa.",
  "notes": [
   "Traži izveštaj u dve rečenice. Prva navodi činjenice i preduzete mere, druga šta još ne znamo.",
   "Ko mora da bude uključen u procenu? Vlasnik dokumenta i služba nadležna za incident. Ne prikazujte stvarne podatke kandidata."
  ],
  "refs": [
   "share",
   "recover",
   "report"
  ],
  "id": 43,
  "start": 86,
  "end": 88
 },
 {
  "ch": 8,
  "type": "finish",
  "min": 1,
  "title": "Šta ćete proveriti na svom nalogu?",
  "notes": [
   "Svako bira jednu proveru i kaže kako će znati da je uspešno završena. Niko ne mora da prikazuje nalog ili dokument.",
   "Na pitanje o incidentu uputi ih na zvanični kanal ustanove i obrazac Nacionalnog CERT-a. Ne traži da predaju kodove, lozinke ili tuđe podatke.",
   "Ako preostane vremena, neka neko objasni kako važeći TLS, preuzet nalog i aktivan link mogu biti delovi istog incidenta."
  ],
  "refs": [
   "report",
   "recover",
   "cisa",
   "well"
  ],
  "id": 44,
  "start": 88,
  "end": 89
 },
 {
  "type": "terms",
  "min": 1,
  "ch": 8,
  "title": "Od sumnje do prijave",
  "rows": [
   [
    "Forwarding rule",
    "Pravilo koje automatski prosleđuje određene poruke.",
    "Proverite koje se poruke prosleđuju i na koju adresu."
   ],
   [
    "Audit log",
    "Zapis o tome ko je šta uradio i kada.",
    "Slanje linka i otvaranje fajla dva su različita događaja."
   ],
   [
    "Containment",
    "Mere kojima se ograničava dalja šteta.",
    "Isključite deljenje preko linka i prekinite tuđe sesije."
   ],
   [
    "Incident report",
    "Prijava sa poznatim činjenicama, vremenom i preduzetim merama.",
    "Navedite šta je potvrđeno i šta još treba proveriti."
   ]
  ],
  "notes": [
   "Pritisni K da sakriješ objašnjenja. Daj studentima 20 sekundi da svojim rečima objasne jedan pojam iz primera. Ponovo pritisni K.",
   "Sastavite prijavu iz dve rečenice. Šta je potvrđeno, a šta mora da se proveri?",
   "„U 09.11 kopija poruke sa linkom do dokumenata kandidata poslata je na nepoznatu adresu. Uklonili smo pravilo za prosleđivanje i isključili deljenje preko linka, a sada proveravamo da li je neko otvorio dokumente.“"
  ],
  "refs": [
   "recover",
   "report",
   "share",
   "cisa",
   "well"
  ],
  "id": 45,
  "start": 89,
  "end": 90
 }
];
const chapters = [
 "Oporavak naloga",
 "Poruke i pozivi",
 "HTTPS i poverenje",
 "Lozinke i curenje podataka",
 "Zaštita prijave",
 "AI i identitet",
 "Prava pristupa",
 "Ransomware i oporavak",
 "Analiza incidenta"
];
const sources = {
 "cert": [
  "Nacionalni CERT Srbije, Fišing",
  "https://www.cert.rs/files/shares/Fi%C5%A1ing%20lat.pdf"
 ],
 "report": [
  "Nacionalni CERT Srbije, Prijavi incident",
  "https://www.cert.rs/rs/prijava.html"
 ],
 "scam": [
  "FTC, How to avoid a scam",
  "https://consumer.ftc.gov/articles/how-avoid-scam"
 ],
 "recover": [
  "FTC, How to recover your hacked email or social media account",
  "https://consumer.ftc.gov/articles/how-recover-your-hacked-email-or-social-media-account"
 ],
 "twitter": [
  "NYDFS, Twitter Investigation Report, 2020",
  "https://www.dfs.ny.gov/reports-and-publications/other-reports/Twitter_Report"
 ],
 "tls": [
  "MDN, Transport Layer Security",
  "https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security"
 ],
 "https": [
  "FTC, Before giving to a charity, provera sajta i HTTPS",
  "https://consumer.ftc.gov/articles/giving-charity"
 ],
 "cisa": [
  "CISA, Secure Our World, četiri navike",
  "https://www.cisa.gov/sites/default/files/2024-08/CISA-SOW-Opportunities-Guide.pdf#page=6"
 ],
 "host": [
  "MDN, URL hostname",
  "https://developer.mozilla.org/en-US/docs/Web/API/URL/hostname"
 ],
 "dna": [
  "OPC i ICO, Joint investigation into a data breach at 23andMe, 2025",
  "https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2025/pipeda-2025-001/"
 ],
 "hash": [
  "OWASP, Password Storage Cheat Sheet",
  "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html"
 ],
 "uber": [
  "Uber, Security update, 19. septembar 2022, SEC Exhibit 99.1",
  "https://www.sec.gov/Archives/edgar/data/1543151/000155278122000558/e22427_ex99-1.htm"
 ],
 "cloud": [
  "Cloudflare, The mechanics of a sophisticated phishing scam and how we stopped it, 2022",
  "https://blog.cloudflare.com/2022-07-sms-phishing-attacks/"
 ],
 "fido": [
  "FIDO Alliance, Passkeys",
  "https://fidoalliance.org/passkeys/"
 ],
 "mfa": [
  "CISA, Building resilience, primer MFA fatigue",
  "https://www.cisa.gov/sites/default/files/2024-10/24_0424_NECP_Webinar_MFA_Slide_Presentation_24_1015_508C.pdf#page=23"
 ],
 "arup": [
  "Financial Times, Arup lost $25mn in Hong Kong deepfake video conference scam, 2024",
  "https://www.ft.com/content/b977e8d4-664c-4ae4-8a8e-eb93bdf785ea"
 ],
 "voice": [
  "FTC, Scammers use AI to enhance their family emergency schemes",
  "https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes"
 ],
 "ai": [
  "University of Illinois, Using Public AI Tools",
  "https://ai.uillinois.edu/using_public_ai_tools"
 ],
 "share": [
  "Microsoft Learn, How shareable links work in OneDrive and SharePoint",
  "https://learn.microsoft.com/sharepoint/shareable-links-anyone-specific-people-organization"
 ],
 "chegg": [
  "FTC, Chegg and the exposure of personal data, 2022",
  "https://www.ftc.gov/news-events/news/press-releases/2022/10/ftc-brings-action-against-ed-tech-provider-chegg-careless-security-exposed-personal-data-millions"
 ],
 "auth": [
  "OWASP, Authorization Cheat Sheet",
  "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
 ],
 "nhs": [
  "National Audit Office, Investigation into the WannaCry cyber attack and the NHS, 2017",
  "https://www.nao.org.uk/reports/investigation-wannacry-cyber-attack-and-the-nhs/"
 ],
 "ransom": [
  "CISA i MS-ISAC, Ransomware Guide",
  "https://www.cisa.gov/sites/default/files/publications/CISA_MS-ISAC_Ransomware%20Guide_S508C_.pdf"
 ],
 "backup": [
  "NCSC, Mitigating malware and ransomware attacks",
  "https://www.ncsc.gov.uk/guidance/mitigating-malware-and-ransomware-attacks"
 ],
 "cia": [
  "NIST, FIPS 199, Security objectives",
  "https://csrc.nist.gov/pubs/fips/199/final"
 ],
 "well": [
  "Well-Kept Secrets, interaktivne lekcije za dalje istraživanje",
  "https://well-kept-secrets.vercel.app/"
 ],
 "hk": [
  "Vlada Hongkonga, izveštaj o prevarama uz deepfake, 26. jun 2024.",
  "https://www.info.gov.hk/gia/general/202406/26/P2024062600192.htm"
 ],
 "ftc": [
  "FTC, pritužba protiv kompanije Chegg, stavovi 12 i 13",
  "https://www.ftc.gov/system/files/ftc_gov/pdf/2023151-Chegg-Complaint.pdf#page=3"
 ]
};