# Ko ima pristup? • FON

Paket za Vercel sa glasanjem preko interneta. Predavanje traje 90 minuta. U 46 slajdova staje 14 glasanja, 5 animiranih demonstracija, 7 stvarnih incidenata i 9 tabela pojmova. Izvori i predlozi pitanja su u vodiču.

## Samostalno učenje

Produkciona adresa (`/`) bez ikakvih parametara prikazuje javnu, samostalnu verziju predavanja — isti slajdovi, animacije, studije slučaja, tabele pojmova i pitanja, sa značkom „Samostalno učenje“ u zaglavlju. Odgovori na pitanja ostaju u pretraživaču posetioca; ništa se ne šalje na server niti u Redis, pa stranica radi i bez aktivne sesije, bez prijave predavača i bez Upstash promenljivih. Beleške predavača i vodič nisu dostupni u ovom režimu. Ova stranica se generiše automatski pri svakom `npm run build` (i pri svakom Vercel deployu) iz istih izvornih fajlova kao i predavačka verzija — nije posebna kopija koju treba ručno održavati.

Link sa QR koda vodi direktno na `/vote.html?s=KOD`, stranicu za glasanje, a ne na koren sajta — tako svaki neuspeo skener (slab signal, aplikacija koja odseče parametre iz linka) ostavlja studenta na jasnom „unesi kod" ekranu, umesto da ga nečujno prebaci na samostalnu verziju i ostavi van glasanja a da to ne primeti. Ako student nema QR čitač, ručni unos koda je na `/vote.html` (ne na `/`).

## Postavljanje pre časa

1. Raspakuj ZIP. U privatni Git repozitorijum stavi sadržaj direktorijuma u kojem se nalaze `vercel.json`, `package.json`, `public`, `src`, `lib` i `api`. Zadrži sve ove direktorijume. Ne objavljuj ZIP ili izvorni kod studentima jer sadrži odgovore.
2. U [Upstash konzoli](https://console.upstash.com/) kreiraj Redis bazu, po mogućnosti blizu regiona Vercel funkcije. U podešavanjima baze pronađi REST URL i token sa pravom upisa. Sačuvaj ih bez okolnih navodnika. Ako već koristiš Upstash na Vercelu, proveri da li integracija daje ista imena promenljivih.
3. U [Vercel-u](https://vercel.com/new) uvezi repozitorijum. Za Root Directory izaberi direktorijum sa `vercel.json`. Za Framework Preset koristi **Other**. Konfiguracija već postavlja komandu `node src/build.cjs` i Output Directory `public`. Folder `api` mora ostati pored foldera `public`. Nema paketa koje moraš ručno instalirati.
4. U Environment Variables postavi tri vrednosti iz tabele za Production. Pokreni Deploy. Ako vrednosti promeniš naknadno, ponovi deploy.
5. Pre predavanja koristi istu produkcionu adresu za prijavu i QR. Proveri da li studenti mogu da otvore tu adresu bez naloga na Vercelu. Ako Deployment Protection zahteva prijavu, QR ne preskače tu zaštitu. Koristi adresu koju smeš da deliš sa grupom.

| Promenljiva | Vrednost |
| --- | --- |
| `UPSTASH_REDIS_REST_URL` | HTTPS adresa Redis REST servisa iz konzole |
| `UPSTASH_REDIS_REST_TOKEN` | REST token za čitanje i pisanje |
| `PRESENTER_SECRET` | Nova nasumična lozinka za predavača od 24 do 256 znakova. Generiši je u password manageru ili komandom `openssl rand -hex 32` |

Ove vrednosti se čuvaju na serveru. Ne stavljaj ih u Git, QR kod, URL, materijale za studente ili promenljive sa prefiksom NEXT_PUBLIC_. Ne koristi fakultetsku lozinku.

## Proba sa dva uređaja

- **Laptop** • Dodaj `/predavac.html` na produkcionu adresu. Prijavi se pre uključivanja projektora. Nova prijava stvara novu sesiju. Koristi jednu karticu za upravljanje. Taster **Q** prikazuje QR i kod od osam znakova.
- **Telefon** • Isključi Wi-Fi i otvori QR preko mobilnog interneta. Druga mogućnost je `/vote.html` na produkcionoj adresi i ručni unos koda (početna stranica `/` sada prikazuje samostalnu verziju predavanja, ne ovaj unos). Na prvom slajdu telefon čeka pitanje.
- **Provera** • Na laptopu pređi na slajd 2. Sačekaj nekoliko sekundi. Na telefonu glasaj A, pa B. Broj glasova na laptopu treba da ostane 1. Izaberi „Prikaži glasove“ i proveri da piše 100% uz B. Na telefonu više ne možeš da promeniš izbor. Pritisni razmak da pokažeš odgovor sa objašnjenjem.
- **Nova runda** • Izaberi „Ponovi glasanje“. Broj glasova se vraća na nulu. Pređi na naslovni slajd tasterom Home. Po završetku probe možeš da zadržiš istu sesiju ako ima dovoljno vremena ili preko Q izabereš „Završi sesiju“ i otvoriš novu pred čas. Nova sesija ima nov QR.
- **Kraj časa** • Preko Q izaberi „Završi sesiju“. Obriši projekciju pre otvaranja bilo kog administrativnog panela. Bez ručnog završetka sesija ističe četiri sata posle prijave.

## Vođenje diskusije

Predloži da se prvo glasa samostalno. Zaključaj pitanje prikazom raspodele. Pozovi dvoje studenata koji su izabrali različite opcije da objasne na koji se podatak oslanjaju. Tek tada otkrij odgovor. Na slajdu sa pojmovima sakrij srednju kolonu i traži da u jednoj rečenici povežu engleski termin sa odlukom.

| Taster | Radnja |
| --- | --- |
| ← / → | Prethodni ili sledeći slajd. Ulazak na pitanje otvara novu rundu, uključujući povratak ili osvežavanje stranice. |
| Q | QR kod i kraj sesije, samo u Vercel verziji za predavača |
| Razmak | Prikazuje sledeći detalj ili meru zaštite, pokreće ili pauzira animaciju, odnosno otkriva odgovor na pitanje |
| ↑ / ↓ i R | Koraci animacije i ponavljanje |
| K | Sakriva i prikazuje značenja termina |
| T | Svetla ili tamna tema |
| M / N / F | Sadržaj, beleške i prikaz preko celog ekrana |

Beleške na ekranu predavača vidi i publika ako je ekran preslikan. Na drugom uređaju otvori **Vodic-za-predavaca-v3.html**. **Ko-ima-pristup-v3.html** je samostalna verzija za pripremu i rezervu predavača, sa beleškama i vodičem, bez prijema glasova. Nema potrebe za lokalnim serverom. Ovo nije isto što i javna stranica za samostalno učenje na `/` — ona nema beleške ni vodič i namenjena je studentima, ne predavaču.

## Kako radi glasanje

- Vercel funkcija u `api/class.js` povezuje uređaje preko Upstash Redis REST API-ja. Trenutna runda je u jednom Redis ključu po sesiji. Promena glasa i zaključavanje su atomske operacije. Nema upisa u lokalni fajl servera.
- Pretraživač predavača dobija Secure, HttpOnly cookie. Studentski klijent dobija trenutno pitanje, a ključ i objašnjenje tek pri otkrivanju. Samo predavač vidi zbirne rezultate. Prelazak na drugi slajd briše glasove prethodne runde. Nema trajne rang-liste niti izvoza rezultata.
- Aplikacija ne traži ime, indeks ili mejl. Kartica koristi nasumični ID. Druga kartica ili uređaj mogu dobiti drugi ID. Ko ima aktivan kod može da glasa. Ovo je diskusija sa publikom i nije predviđeno za ocenjivanje. Hosting i baza mogu voditi tehničke logove prema podešavanjima naloga.
- Svaka kartica proverava stanje približno na 3,2 sekunde, uz CDN keš do 2 sekunde za studentski prikaz. Promena može stići sa nekoliko sekundi zakašnjenja. Server odbija glas iz stare ili zatvorene runde. Za 100 stalno aktivnih telefona tokom 90 minuta računaj na približno 169.000 zahteva za stanje na ulazu u CDN, uz glasove i upravljanje. Broj poziva baze zavisi od keširanja. Proveri kvote i trošak oba servisa. Granica u kodu je 1.500 identifikatora po rundi i nije garancija kapaciteta.
- Ako prijava javlja grešku konfiguracije, proveri imena promenljivih, dužinu lozinke, REST token sa pravom upisa, kvote, region i novi deployment. Ako telefon prikazuje staro pitanje, sačekaj nekoliko sekundi i proveri kod. Kod prekida mreže ponovo otvaranje pitanja resetuje rundu. Ako je sesija istekla, prijavi se ponovo i pokaži novi QR.

## Izmene i provera

Uredi `src/lecture.js` za tekst, ponuđene odgovore, izvore i beleške. Tačan izbor je `key` od 0 do 3. Izmene animacija su u `src/diagrams.js`, kontrole u `src/app.js`, a izgled u `src/shell.html`. Zadrži redosled identifikatora i zbir od 90 minuta ili prilagodi provere u skripti. Za ponovno generisanje pokreni `npm run build` iz korena projekta — isti build piše `Ko-ima-pristup-v3.html`, `Vodic-za-predavaca-v3.html`, `lib/material.js` i `public/index.html` (javna stranica za samostalno učenje) iz istih izvornih fajlova. Vercel isto radi pri svakom deployu. `public/vote.html` (studentsko glasanje telefonom) i `public/predavac.html` (prijava predavača) su ručno održavani statički fajlovi, van ovog koraka.

`npm test` proverava materijal i ponašanje bez konfiguracije. Za opcioni integracioni test postavi iste tri promenljive u okruženju terminala, upotrebi izdvojenu test bazu i pokreni `TEST_REDIS=yes npm test`. Taj test koristi Redis komande, kreira dve privremene sesije i prolazi svih 14 pitanja. U isporučenom paketu nema stvarnih kredencijala.

[Node.js na Vercelu](https://vercel.com/docs/functions/runtimes/node-js) • [Vercel build](https://vercel.com/docs/builds/configure-a-build) • [Upstash REST](https://upstash.com/docs/redis/features/restapi)

Licence za Space Grotesk i Lucide su u folderu `src`, a za QR biblioteku u `lib`. QR se generiše u funkciji bez slanja adrese drugom servisu.
