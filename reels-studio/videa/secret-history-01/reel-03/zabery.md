# Reel 03 – zoznam záberov

Zdroj dát: `scena.json` (tento súbor je jeho čitateľná verzia). Časy sú plánovacie podľa scenára; po nahratí voiceoveru ich `/renderuj` dorovná.

| ID | Čas | Typ | Obraz | Assety | Kamera | Pohyb | Text v obraze SK / EN | VO (SK) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R03-S1-Z1 | 0–3 s | AI | Rozprávač na javisku pokrčí plecami a rozhodí rukami: otázka | `assets/klipy/R03-S1-Z1.mp4` | K1 | pohyb postavy robí AI klip | Banka požičala všetko. Koľko jej zostalo? / The bank lent it all. What's left? (nadpis) | Banka požičala všetky tvoje peniaze. Koľko jej zostalo? |
| R03-S2-Z1 | 3–6 s | REMOTION | Trezor banky; vkladatelia prinesú tri kôpky peňazí | `assets/pozadia/trezor.png`<br>`assets/postavy/komparz-vkladatelia.png`<br>`assets/objekty/kopka-penazi.png` | K2 | komparz-vkladatelia.png príde pružne; kopka-penazi.png príde pružne v 0.4 s; kopka-penazi.png príde pružne v 0.7 s; kopka-penazi.png príde pružne v 1.0 s | vklad 5 mil. $ / deposit $5M (text) | Vložíte do banky päť miliónov. Desať percent zostane |
| R03-S2-Z2 | 6–9 s | REMOTION | Kôpka peňazí odíde z trezoru do reštaurácie, malá rezerva zostane | `assets/pozadia/trezor.png (vrstva 0)`<br>`assets/objekty/kopka-penazi.png (vrstva 1)`<br>`assets/objekty/restauracia.png (vrstva 2)`<br>`assets/objekty/kopka-penazi.png` | K3 | kopka-penazi.png príde pružne v 0.3 s, presun (330,1180)→(780,1250) px | rezerva 10 % · pôžička 4,5 mil. $ / 10% reserve · $4.5M loan (text) | Desať percent zostane ako rezerva. Štyri a pol milióna banka požičia |
| R03-S2-Z3 | 9–12.5 s | REMOTION | Učebnica sa otvorí v prázdnom trezore, zostala iba malá kôpka | `assets/pozadia/trezor.png`<br>`assets/objekty/ucebnica.png`<br>`assets/objekty/kopka-penazi.png` | K2 | ucebnica.png príde pružne; kopka-penazi.png príde pružne v 0.6 s | učebnica: zostalo 0,5 mil. $ / textbook: $0.5M left (text) | milióna banka požičia na reštauráciu. Učebnica povie: zostalo pol milióna. |
| R03-S3-Z1 | 12.5–14.5 s | REMOTION | Rozprávač ukazuje na oponu, ktorá sa začne zaťahovať | `assets/pozadia/javisko-otvorene.png`<br>`assets/postavy/rozpravac-ukazuje.png` | K1 | rozpravac-ukazuje.png príde pružne | – | Profesor Jiang tvrdí, že je to úplne inak. |
| R03-S4-Z1 | 14.5–19 s | REMOTION | Zákulisie trezoru: vklady stoja na mieste a pribudne nová kôpka | `assets/pozadia/zakulisie.png`<br>`assets/objekty/kopka-penazi.png` | K2 | kopka-penazi.png príde pružne; kopka-penazi.png príde pružne; kopka-penazi.png príde pružne v 1.8 s | podľa prednášky: 9,5 mil. $ / per the lecture: $9.5M (text) | úplne inak. Podľa prednášky má banka teraz deväť a pol milióna. |
| R03-S4-Z2 | 19–23 s | REMOTION | Vľavo pôvodné vklady, vpravo nová pôžička; obe platia naraz | `assets/pozadia/zakulisie.png (vrstva 0)`<br>`assets/objekty/kopka-penazi.png (vrstva 1)`<br>`assets/objekty/kopka-penazi.png (vrstva 2)` | K3 | iba kamera | 5 + 4,5 = 9,5 mil. $ / 5 + 4.5 = $9.5M (text) | a pol milióna. Vaše vklady stále platia. A k nim pribudla nová pôžička, |
| R03-S4-Z3 | 23–26 s | REMOTION | Rozprávač prekvapene ukazuje na novú kôpku | `assets/pozadia/zakulisie.png`<br>`assets/postavy/rozpravac-prekvapeny.png`<br>`assets/objekty/kopka-penazi.png` | K2 | rozpravac-prekvapeny.png príde pružne; kopka-penazi.png príde pružne | nová pôžička navyše / a brand-new loan on top (text) | pribudla nová pôžička, ktorá predtým neexistovala. |
| R03-S5-Z1 | 26–30 s | REMOTION | Papierové mesto vo výstavbe, kamera ide zhora nadol | `assets/pozadia/mesto-vystavba.png` | K4 | iba kamera | Čína · posledných 20 rokov / China · the last 20 years (text) | Dôkaz vidí v Číne. Za posledných dvadsať rokov sa čínske |
| R03-S5-Z2 | 30–34 s | REMOTION | Na javisku vyrastú tri fasády bánk, každá väčšia | `assets/pozadia/javisko-otvorene.png`<br>`assets/objekty/banka-fasada.png` | K2 | banka-fasada.png príde pružne; banka-fasada.png príde pružne v 0.5 s; banka-fasada.png príde pružne v 1.0 s | najväčšie banky sveta / the world's biggest banks (text) | rokov sa čínske banky stali najväčšími na svete. Nie preto, že by ľudia zrazu |
| R03-S5-Z3 | 34–37 s | REMOTION | Vkladatelia s prázdnymi rukami; úspory nepribudli | `assets/pozadia/javisko-otvorene.png`<br>`assets/postavy/komparz-vkladatelia.png` | K1 | komparz-vkladatelia.png príde pružne | nie z úspor ľudí / not from people's savings (text) | by ľudia zrazu zbohatli a priniesli úspory. |
| R03-S6-Z1 | 37–41 s | REMOTION | Mesto, mrakodrap a žeriav v troch vrstvách paralaxy | `assets/pozadia/mesto-vystavba.png (vrstva 0)`<br>`assets/objekty/mrakodrap.png (vrstva 1)`<br>`assets/objekty/zeriav.png (vrstva 2)` | K3 | iba kamera | úvery na mrakodrapy a cesty / loans for skyscrapers and roads (text) | S podporou vlády požičiavali firmám, štátu |
| R03-S6-Z2 | 41–44.5 s | REMOTION | V zákulisí sa kôpky peňazí objavujú jedna po druhej z ničoho | `assets/pozadia/zakulisie.png`<br>`assets/objekty/kopka-penazi.png` | K2 | kopka-penazi.png príde pružne v 0.3 s; kopka-penazi.png príde pružne v 0.9 s; kopka-penazi.png príde pružne v 1.5 s | peniaze z ničoho / money out of nothing (text) | požičiavali firmám, štátu aj ľuďom. Na mrakodrapy a na cesty. |
| R03-S6-Z3 | 44.5–48 s | REMOTION | Zoom-out na celé zákulisie s Rozprávačom | `assets/pozadia/zakulisie.png`<br>`assets/postavy/rozpravac-zamysleny.png` | K6 | rozpravac-zamysleny.png príde pružne | – | na cesty. Peniaze podľa neho vznikli z ničoho. |
| R03-S7-Z1 | 48–53 s | AI | Orbit okolo zamysleného Rozprávača na javisku | `assets/klipy/R03-S7-Z1.mp4` | K5 | pohyb postavy robí AI klip | Prečo je potom chudoba? / Then why is there poverty? (text) | Ak banky vedia tvoriť peniaze z ničoho, prečo je na svete chudoba? |
| R03-S7-Z2 | 53–55 s | REMOTION | Prázdne javisko, výzva na komentár | `assets/pozadia/javisko-otvorene.png` | K1 | iba kamera | Napíš do komentárov / Tell me in the comments (text) | na svete chudoba? Napíš, čo si myslíš. |
| R03-S8-Z1 | 55–58 s | REMOTION | Rovnaký trezor ako na začiatku, slučka | `assets/pozadia/trezor.png`<br>`assets/objekty/kopka-penazi.png` | K2 | kopka-penazi.png príde pružne | – | Tak ešte raz: banka požičala všetky tvoje peniaze. |
| R03-S8-Z2 | 58–60 s | REMOTION | Rozprávač ukazuje na diváka: koľko zostalo? | `assets/pozadia/javisko-otvorene.png`<br>`assets/postavy/rozpravac-ukazuje.png` | K1 | rozpravac-ukazuje.png príde pružne | Koľko jej zostalo? / What's left? (nadpis) | tvoje peniaze. Koľko jej zostalo? |

**Podpisový prechod:** opona 14.1–15.1 s (kreslí Remotion), zvuk `assets/zvuk/opona.mp3`. Pečiatka TEÓRIA 15–48 s.

**Podiel AI záberov:** 2 z 18 (11 %, limit 25 %); spolu 8 s AI videa.

**Odhad kreditov Higgsfieldu:** 2 klipy (3 s a 5 s), počítaj s 2–3 pokusmi na klip. Cenu za klip neviem overiť (cenník sa mení a závisí od modelu a plánu), doplň podľa aktuálneho cenníka.

## Kontrola štýlu

| Pravidlo | Výsledok |
| --- | --- |
| Farby iba z tokenov | PASS – šablóna berie farby zo `styl.ts`; prompty assetov obsahujú paletu a „no other colors“ |
| Písmo iba zo STYL.md | PASS – Archivo / Archivo Black z projektu (overené na renderi, vrátane ľ, š, č, ť, ž, ň) |
| Kamera iba K1–K6 | PASS – validácia šablóny inak render odmietne |
| Žiadny text v AI klipe | PASS – texty sú Remotion vrstvy, prompty klipov majú „no text“ |
| Bezpečné zóny | PASS – štítky, titulky a pečiatka sú v šablóne vnútri zón; objekty umiestnené medzi 980 a 1300 px výšky |
| Max. 6 farieb na záber | PASS – paleta má presne 6 tokenov |
| Žiadna podobizeň skutočnej osoby | PASS – Rozprávač je vymyslená postava, komparz sú siluety; prednášajúci sa nekreslí |
| Žiadne nitky ani bábkari, žiadne náboženské či etnické znaky pri peniazoch | PASS – v promptoch zakázané negatívnym promptom |
| Žiadne logá a skutočné budovy bánk | PASS – fasády bánk generické, prompt „no logo“ |
