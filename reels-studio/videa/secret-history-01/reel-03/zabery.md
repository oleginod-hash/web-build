# Reel 03 – zoznam záberov

Zdroj dát: `scena.json` (tento súbor je jeho čitateľná verzia). Všetka grafika je kreslená kódom v `remotion/src/kresba/`
(asset `kresba:<id>` je v tabuľke uvedený iba ako `<id>`). Časy sú plánovacie podľa scenára; po nahratí voiceoveru ich `/renderuj` dorovná.

| ID | Čas | Typ | Obraz | Kresby | Kamera | Pohyb | Text v obraze SK / EN | VO (SK) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R03-S1-Z1 | 0–3 s | REMOTION | Trezor: kôpky peňazí jedna po druhej odchádzajú zo stola preč | `trezor`<br>`kopka-penazi` | K2 | kopka-penazi príde pružne v 0.6 s, presun (300,1244)→(1400,1244) px; kopka-penazi príde pružne v 0.8 s, presun (420,1244)→(1520,1244) px; kopka-penazi príde pružne v 1 s, presun (540,1244)→(1640,1244) px; kopka-penazi príde pružne v 1.2 s, presun (660,1244)→(1760,1244) px | Banka požičala všetko. Koľko jej zostalo? / The bank lent it all. What's left? (nadpis) | Banka požičala všetky tvoje peniaze. Koľko jej zostalo? |
| R03-S2-Z1 | 3–6 s | REMOTION | Vkladatelia prídu s peniazmi, na stole pribudnú kôpky | `trezor`<br>`dav-s-penazmi`<br>`kopka-penazi` | K2 | dav-s-penazmi príde pružne, presun (-250,1175)→(300,1175) px; kopka-penazi príde pružne v 1 s; kopka-penazi príde pružne v 1.3 s; kopka-penazi príde pružne v 1.6 s | vklad 5 mil. $ / deposit $5M (text) | Vložíte do banky päť miliónov. Desať percent zostane |
| R03-S2-Z2 | 6–9 s | REMOTION | Väčšina peňazí odíde z trezoru do reštaurácie, malá rezerva zostane | `trezor` (vrstva 0)<br>`kopka-penazi` (vrstva 1)<br>`restauracia` (vrstva 2)<br>`kopka-penazi` | K3 | kopka-penazi príde pružne v 0.3 s, presun (360,1218)→(780,1218) px | rezerva 10 % · pôžička 4,5 mil. $ / 10% reserve · $4.5M loan (text) | Desať percent zostane ako rezerva. Štyri a pol milióna banka požičia |
| R03-S2-Z3 | 9–12.5 s | REMOTION | Na stole otvorená učebnica a malá kôpka: podľa učebnice zostalo pol milióna | `trezor`<br>`ucebnica`<br>`kopka-penazi` | K2 | ucebnica príde pružne; kopka-penazi príde pružne v 0.6 s | učebnica: zostalo 0,5 mil. $ / textbook: $0.5M left (text) | milióna banka požičia na reštauráciu. Učebnica povie: zostalo pol milióna. |
| R03-S3-Z1 | 12.5–14.5 s | REMOTION | Banka ako kulisa na javisku, opona sa začne zaťahovať | `javisko`<br>`banka-fasada` | K1 | banka-fasada príde pružne | – | Profesor Jiang tvrdí, že je to úplne inak. |
| R03-S4-Z1 | 14.5–19 s | REMOTION | Zákulisie: vklady stoja na mieste a pribudne nová kôpka | `zakulisie`<br>`kopka-penazi` | K2 | kopka-penazi príde pružne; kopka-penazi príde pružne; kopka-penazi príde pružne v 1.8 s | podľa prednášky: 9,5 mil. $ / per the lecture: $9.5M (text) | úplne inak. Podľa prednášky má banka teraz deväť a pol milióna. |
| R03-S4-Z2 | 19–23 s | REMOTION | Vľavo pôvodné vklady, vpravo nová pôžička; obe platia naraz | `zakulisie` (vrstva 0)<br>`kopka-penazi` (vrstva 1)<br>`kopka-penazi` (vrstva 2) | K3 | iba kamera | 5 + 4,5 = 9,5 mil. $ / 5 + 4.5 = $9.5M (text) | a pol milióna. Vaše vklady stále platia. A k nim pribudla nová pôžička, |
| R03-S4-Z3 | 23–26 s | REMOTION | Úverová zmluva a vedľa nej nová kôpka, ktorá predtým nebola | `zakulisie`<br>`zmluva`<br>`kopka-penazi` | K2 | zmluva príde pružne v 0.2 s; kopka-penazi príde pružne v 1.2 s | nová pôžička navyše / a brand-new loan on top (text) | pribudla nová pôžička, ktorá predtým neexistovala. |
| R03-S5-Z1 | 26–30 s | REMOTION | Papierové mesto vo výstavbe, kamera ide zhora nadol | `mesto` | K4 | iba kamera | Čína · posledných 20 rokov / China · the last 20 years (text) | Dôkaz vidí v Číne. Za posledných dvadsať rokov sa čínske |
| R03-S5-Z2 | 30–34 s | REMOTION | Na javisku vyrastú tri fasády bánk, každá väčšia | `javisko`<br>`banka-fasada` | K2 | banka-fasada príde pružne; banka-fasada príde pružne v 0.5 s; banka-fasada príde pružne v 1 s | najväčšie banky sveta / the world's biggest banks (text) | rokov sa čínske banky stali najväčšími na svete. Nie preto, že by ľudia zrazu |
| R03-S5-Z3 | 34–37 s | REMOTION | Ľudia s prázdnymi rukami: úspory nepribudli | `javisko`<br>`dav-prazdne-ruky` | K1 | dav-prazdne-ruky príde pružne | nie z úspor ľudí / not from people's savings (text) | by ľudia zrazu zbohatli a priniesli úspory. |
| R03-S6-Z1 | 37–41 s | REMOTION | Mesto, mrakodrap a žeriav v troch vrstvách paralaxy | `mesto` (vrstva 0)<br>`mrakodrap` (vrstva 1)<br>`zeriav` (vrstva 2) | K3 | iba kamera | úvery na mrakodrapy a cesty / loans for skyscrapers and roads (text) | S podporou vlády požičiavali firmám, štátu |
| R03-S6-Z2 | 41–44.5 s | REMOTION | V zákulisí sa kôpky peňazí objavujú jedna po druhej z ničoho | `zakulisie`<br>`kopka-penazi` | K2 | kopka-penazi príde pružne v 0.3 s; kopka-penazi príde pružne v 0.9 s; kopka-penazi príde pružne v 1.5 s | peniaze z ničoho / money out of nothing (text) | požičiavali firmám, štátu aj ľuďom. Na mrakodrapy a na cesty. |
| R03-S6-Z3 | 44.5–48 s | REMOTION | Zoom-out na celé zákulisie s veľkou kopou peňazí | `zakulisie`<br>`kopa-penazi` | K6 | kopa-penazi príde pružne | – | na cesty. Peniaze podľa neho vznikli z ničoho. |
| R03-S7-Z1 | 48–53 s | REMOTION | Vľavo veľká kopa peňazí, vpravo osamelý sediaci človek | `javisko`<br>`kopa-penazi`<br>`clovek-sediaci` | K2 | kopa-penazi príde pružne; clovek-sediaci príde pružne v 1 s | Prečo je potom chudoba? / Then why is there poverty? (text) | Ak banky vedia tvoriť peniaze z ničoho, prečo je na svete chudoba? |
| R03-S7-Z2 | 53–55 s | REMOTION | Sediaci človek uprostred javiska, výzva na komentár | `javisko`<br>`clovek-sediaci` | K1 | clovek-sediaci príde pružne | Napíš do komentárov / Tell me in the comments (text) | na svete chudoba? Napíš, čo si myslíš. |
| R03-S8-Z1 | 55–58 s | REMOTION | Rovnaký trezor ako na začiatku, kôpky znova odchádzajú (slučka) | `trezor`<br>`kopka-penazi` | K2 | kopka-penazi príde pružne v 0.3 s, presun (300,1244)→(1400,1244) px; kopka-penazi príde pružne v 0.5 s, presun (420,1244)→(1520,1244) px; kopka-penazi príde pružne v 0.7 s, presun (540,1244)→(1640,1244) px; kopka-penazi príde pružne v 0.9 s, presun (660,1244)→(1760,1244) px | – | Tak ešte raz: banka požičala všetky tvoje peniaze. |
| R03-S8-Z2 | 58–60 s | REMOTION | Prázdny stôl v trezore: koľko zostalo? | `trezor` | K1 | iba kamera | Koľko jej zostalo? / What's left? (nadpis) | tvoje peniaze. Koľko jej zostalo? |

**Podpisový prechod:** opona 14.1–15.1 s (kreslí Remotion), zvuk `assets/zvuk/opona.mp3`. Pečiatka TEORIA 15–48 s.

**AI zábery:** 0 z 18. Externé obrázky: žiadne. Kredity: 0.

**Cover:** pozadie `trezor`, obraz `kopka-penazi`, titulok „Koľko peňazí zostalo v banke?“ / “How much is left in the bank?”.

## Kontrola štýlu

| Pravidlo | Výsledok |
| --- | --- |
| Farby iba z tokenov | PASS – kresby aj šablóna berú farby zo `styl.ts`; tiene iba čiernym prekrytím |
| Písmo iba zo STYL.md | PASS – Archivo / Archivo Black z projektu (overené na renderi, vrátane ľ, š, č, ť, ž, ň) |
| Kamera iba K1–K6, bez K5 | PASS – validácia šablóny inak render odmietne |
| Žiadne externé obrázky ani AI klipy | PASS – všetky assety sú `kresba:` |
| Bezpečné zóny | PASS – štítky, titulky a pečiatka sú v šablóne vnútri zón; objekty stoja na podlahe y = 1300 |
| Max. 6 farieb na záber | PASS – paleta má presne 6 tokenov |
| Žiadny rozprávač, žiadna podobizeň skutočnej osoby | PASS – iba komparz bez tvárí a predmety; prednášajúci sa nekreslí |
| Žiadne nitky ani bábkari, žiadne náboženské či etnické znaky pri peniazoch | PASS |
| Žiadne logá a skutočné budovy bánk | PASS – fasády bánk generické |
