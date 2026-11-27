# Web StudioStars, postup

Stav k 27. 11. 2026. Podklady sú tri. Prvý je súbor `StudioStars-kontext.md`. Druhý sú všetky návody zo sekcie „Weby a dizajn“ na patriksystems.sk/g (14 návodov) a k tomu súvisiace návody o e-shope, pamäti a značke. Tretí je celá knižnica supahero.io (573 hero sekcií, prezreté všetky náhľady).

Web sa zatiaľ nestavia. Tento dokument hovorí, v akom poradí čo urobiť, čo treba získať od majiteľky a aké prompty použiť.

Značky v texte:
- **[overené]** som videl v podkladoch alebo na stránke,
- **[návrh]** je moje odporúčanie, rozhodnúť musíš ty alebo majiteľka,
- **[overiť]** je údaj, ktorý som nemohol overiť a pred použitím ho treba skontrolovať.

---

## 1. Čo platí pre celý projekt

Z návodov na patriksystems.sk vychádza sedem princípov, na ktorých stojí celý postup.

1. **Najprv obsah, potom dizajn.** Portfólio aj landing page v návodoch začínajú rozhovorom, z ktorého vznikne `obsah.md`. Čo sa nevie, ostane ako `[DOPLNIŤ]`. **[overené: /g/portfolio, /g/fable-5-landing]**
2. **Najprv systém značky, potom stránky.** Logo, písmo, tri farby a rozostupy ako tokeny, teda CSS premenné. Agent potom nič nehádá. „Hodina strávená nad tokenmi spraví viac než desať promptov nad prázdnym plátnom.“ **[overené: /g/paper-mcp, /g/claude-design-stitch]**
3. **Referencie vyberať úzko.** „Desať presných referencií je viac ako sto náhodných.“ Z referencie sa berie princíp, nie obsah. **[overené: /g/savee-mcp, /g/portfolio]**
4. **Stavať po sekciách**, najprv statické, pohyb až nakoniec. Najprv mobil, potom počítač. **[overené: /g/high-end-weby, /g/paper-mcp]**
5. **Kontrola screenshotom** na mobile aj na počítači podľa 17 pravidiel „Dizajn bez AI vzorov“. Čo sa nájde, opraví sa a urobí sa nový screenshot. **[overené: /g/ai-dizajn-znaky]**
6. **Výkon a prístupnosť** aspoň 90 v Lighthouse. Animovať len `transform` a `opacity`, bez `backdrop-blur` a bez `mix-blend-mode`. **[overené: /g/portfolio, /g/luxusna-stranka]**
7. **Žiadne vymyslené dôkazy.** Bez recenzií, čísel a log klientov, kým neexistujú skutočné a so súhlasom. **[overené: /g/ai-dizajn-znaky, bod 16]**

### Rozpor, ktorý treba rozhodnúť

V kontexte firmy je „moderný web s animáciami“. Pravidlo 17 zo zoznamu, ktorý si mi dal, však hovorí: „Žiadne animácie pri skrolovaní ani dvíhanie kariet.“ Nedá sa dodržať oboje naraz.

**[návrh]** Pohyb na webe zabezpečí skutočné video zo stroja v úvode, nie efekty. Žiadne vysúvanie blokov pri skrolovaní. Najviac jemná zmena farby tlačidla a jedno krátke zobrazenie nadpisu pri načítaní. Je to aj najrýchlejšie riešenie pre mobil.

---

## 2. Logo a farby

### Prečo súčasné logo nefunguje

Súhlasím s tebou. Konkrétne dôvody:

1. **Prechod na „STARS“** sa nedá vyšiť. Niť má jednu farbu, takže výšivka prechod nevie zachytiť. Pre firmu, ktorá vyšíva, je to podstatná chyba. Rovnako ho nevyreže ani Roland z jednofarebnej fólie.
2. **Dve farby v jednom slove** pôsobia rovnako ako pravidlo 7 („koniec nadpisu inou farbou“). Na prechod sa vzťahuje aj pravidlo 8 o plných plochách.
3. **Tenké lúče hviezdy** sa pri 2 až 3 cm na šiltovke stratia. Ako favicon v 32 px z nich ostane škvrna.
4. **Tmavomodrá s bronzovou** pôsobí ako advokátska kancelária, hotel alebo banka. StudioStars však robí farebné nite, dresy, hrnčeky a banery.

### Aké musí byť nové logo [návrh]

Logo, ktoré si firma vie sama vyšiť a vyrezať. Potom môže byť to isté logo aj v úvodnom videu, ako ho stroj šije. Firma tak nemusí ukazovať logá zákazníkov bez ich súhlasu.

Logo musí prejsť štyrmi skúškami:

| Skúška | Ako | Kritérium |
|---|---|---|
| Výšivka | vyšiť na šiltovku, šírka 5 cm, a na hruď trička, 8 cm | čitateľné, žiadna čiara tenšia ako cca 1 mm **[overiť s tým, kto robí puncho výšivky]** |
| Fólia | vyrezať na Rolande z jednej farby | žiadne časti, ktoré pri vyberaní odpadnú |
| Favicon | zmenšiť na 32 × 32 px | rozpoznateľná značka |
| Jedna farba | čierna na bielej a biela na čiernej | funguje bez farby |

Návrh tvaru:
- slovo „STUDIOSTARS“ alebo „STUDIO STARS“ v jednej farbe, rovnakým písmom ako web,
- jednoduchá značka z hrubších ťahov, napríklad hviezda zo 4 až 5 rovných čiar, ako keby bola vyšitá saténovým stehom. Funguje aj samostatne ako favicon a nášivka.

Logo musí schváliť majiteľka. Je to jej firma a jej značka. Kým ho neschváli, web môže bežať s dočasným textovým logom.

### Farby [návrh]

Prax z návodov znie: jedna farba na akcent, jedna na text a jedna na pozadie. Všetko plné plochy, bez prechodov. **[overené: /g/claude-design-stitch]**

Akcent nevymýšľaj od stola. Odfoť cievky nití, ktoré dielňa naozaj používa, a vyber z nich jednu výraznú farbu. Farba značky tak bude farba skutočnej nite.

Na vybraný hero (pozri časť 4) sa hodia dva smery:

| Smer | Pozadie | Text | Akcent | Kedy |
|---|---|---|---|---|
| A, Dielňa | surové plátno `#F1ECE2` | atrament `#151515` | oranžová niť, okolo `#E8572A` | svetlý web, tmavý je len úvod s videom |
| B, Noc a niť | takmer čierna `#111111` | plátno `#EEEAE3` | žltá niť, okolo `#F2C230` | tmavý web, farby nití svietia ako v referencii Cosmos Lac |

Hex hodnoty sú len štartovací bod. Finálny akcent vyber z fotky nite a over kontrast tlačidla, aspoň 4,5 : 1 pre text.

Ak chce majiteľka tmavomodrú zachovať, dá sa použiť ako farba textu namiesto čiernej (`#1F2A40`). Bronzový prechod ide preč.

### Písmo [návrh]

Pravidlo 13 hovorí: písmo značky, inak jedno písmo v dvoch hrúbkach, nie Inter, Space Grotesk, Sora ani Poppins.

Návrh je **Archivo**, variabilné písmo s osou šírky. Nadpisy môžu byť úzke a hrubé ako v referencii, text normálne široký. Stále je to jedno písmo a licencia je otvorená. **[overiť]** Pred použitím vyrenderuj vetu „Ľúbezná ťava ďobe ôsmy ŕbet, ĺ ä ň ž č“ a skontroluj všetky znaky.

Záložná možnosť je rodina **Barlow** a **Barlow Condensed**. Písmo hostovať priamo na webe, nie cez Google Fonts. Je to kvôli GDPR, ako je uvedené v kontexte.

---

## 3. Čo potrebuješ od majiteľky

Bez týchto údajov sa web nedá spustiť. Pripraviť ho však ide aj bez nich, chýbajúce miesta budú označené ako `[DOPLNIŤ]`.

Poradie je podľa toho, čo blokuje najviac:

1. **Obchodné meno, sídlo a IČO**, prípadne IČ DPH. Zákon ich vyžaduje na webe.
2. **Telefón a e-mail** a či chce e-mail na doméne (info@…).
3. **Súhlas s novým logom a farbami.**
4. **Doména.** Kúpiť `studiostars.sk` alebo `studiostars-presov.sk` na jej meno alebo jej firmu, nie na teba. Doménu .sk nepredáva Cloudflare, kupuje sa u slovenského registrátora. **[overené: /g/portfolio]**
5. **Ceny „od“** pre šesť položiek: hrnček s fotkou, tričko s potlačou, vyšité logo, nášivka, baner za m² a polep za m².
6. **Bežný termín výroby a minimálne množstvá.**
7. **Doprava.** Len osobný odber, alebo aj kuriér či Zásielkovňa? Na e-shope to rozhoduje veľa.
8. **Hrubá adresa** (ulica stačí, číslo môže byť skryté) pre Firemný profil Google.
9. **Typ vyšívacieho stroja a tlačiarne** a čo znamená „siaxi“.
10. **Súhlas zákazníkov**, ak sa ich zákazky majú objaviť na webe alebo vo videu.

---

## 4. Hero sekcia, výber zo Supahero

Prezrel som všetkých 573 hero sekcií. Väčšina sú SaaS produkty, AI nástroje a osobné portfóliá, ktoré sa na dielňu nehodia. Vybral som šesť, ktoré riešia podobnú vec ako StudioStars: remeslo, materiál, výrobu alebo službu pre firmy. Porovnanie je v obrázku `plan/hero-kandidati.jpg`.

### Hlavný vzor, Cosmos Lac

- Supahero: https://supahero.io/hero/cosmos-lac
- Živá stránka: https://cosmoslac.com/

Výrobca sprejových farieb. Celá prvá obrazovka je makro záber na materiál, teda rady plechoviek, na čiernom pozadí. Vľavo dole je úzky hrubý nadpis veľkými písmenami, pod ním dva riadky textu. Logo je vľavo hore a navigácia je malá vpravo hore.

Prečo práve tento:
- **Sedí to na plánované video.** Plechovky stačí nahradiť záberom zblízka na ihlu, ktorá šije, alebo na rad farebných cievok. Princíp je rovnaký: materiál sám je obrázok.
- **Tmavé pozadie** nechá vyniknúť farby nití. Text na ňom je dobre čitateľný bez efektov.
- **Nadpis je vľavo dole**, takže stredu obrazu, kde sa šije, nič neprekáža.
- Nemá nič z 17 znakov AI: žiadne kartičky, odznaky ani prechody.

### Čo doplniť z Mammoth Murals

- Supahero: https://supahero.io/hero/mammoth-murals
- Živá stránka: https://mammothmurals.com/

Firma, ktorá maľuje steny pre firmy. Je to teda podobná B2B služba ako StudioStars. Hero je veľký nadpis, jedna konkrétna veta, komu a čo robia, dve tlačidlá vedľa seba a malé video v rohu.

Z Cosmos Lac sa preberá vzhľad. Z Mammoth Murals sa preberá **štruktúra textu**: nadpis, jedna veta, hlavné a vedľajšie tlačidlo. Cosmos Lac totiž nemá výraznú výzvu na akciu a StudioStars potrebuje dopyty.

### Ďalšie štyri, ktoré obstáli

| Hero | Čo z neho vziať | Prečo nie ako hlavný |
|---|---|---|
| Brant (brant-paints.webflow.io) | produkt zblízka v tmavom, nadpis vľavo dole hovorí presne, čo robia | takmer to isté ako Cosmos Lac, ale slabšie |
| 200/0 (200pct.com) | obrovská typografia s malým videom vloženým medzi slová | na mobile sa veľké slová lámu na kúsky |
| The Shirt by Matthew | textil, jednoduchosť, jeden produkt | módna značka, nie dielňa so službami |
| Biograph | celoplošná fotka a krátky nadpis vľavo dole | málo textu pre službu, ktorá potrebuje vysvetliť, čo robí |

### Ako bude vyzerať hero StudioStars [návrh]

Na počítači je video na celú obrazovku, logo vľavo hore. Vpravo hore tri odkazy (Služby, Ukážky, Kontakt) a tlačidlo „Napísať dopyt“. Vľavo dole je tento text.

> **Výšivky, potlač a banery v Prešove**
> Firemné oblečenie s vyšitým logom, klubové nášivky, dresy, hrnčeky s fotkou aj banery. Napíšte nám, čo potrebujete, a do 24 hodín v pracovných dňoch dostanete návrh s cenou.
> [Napísať dopyt] [Pozrieť ukážky]
> Dielňa v centre Prešova, osobne po dohode.

Texty sú z kontextu, nič som nepridal.

Na mobile (375 až 390 px) video na výšku zaberie hornú časť obrazovky, zhruba 55 až 60 %. Pod ním je nadpis, veta a hlavné tlačidlo na plnom tmavom pozadí, nie cez video. Nadpis aj tlačidlo musia byť vidieť bez skrolovania. **[overené: požiadavka z promptu Supahero na /g/inspo-78]**

Video má tieto parametre.
- slučka 6 až 10 sekúnd bez zvuku,
- dve verzie, na šírku pre počítač a na výšku pre mobil,
- súbor do 1 až 2 MB,
- kým sa načíta, ukáže sa statický obrázok, teda poster,
- pri zapnutom obmedzení pohybu (`prefers-reduced-motion`) a pri šetrení dát sa zobrazí len poster.

Animácie živej stránky na screenshote nevidno. Cosmos Lac aj Mammoth Murals si otvor sám na mobile aj na počítači a pohyb mi opíš vlastnými slovami. Tak to radí aj návod. **[overiť: živé stránky som neotváral, videl som len screenshoty zo Supahero]**

---

## 5. Natáčanie, zoznam záberov

Bez vlastných záberov web nebude vyzerať ako na referenciách. Všetko sa dá natočiť mobilom.

Pravidlá natáčania
- statív alebo telefón opretý o niečo pevné,
- rovnaké svetlo vo všetkých záberoch, ideálne denné z okna z jednej strany a bez blesku,
- 4K a 30 snímok za sekundu (60 pre spomalenie),
- každý záber natočiť raz na šírku a raz na výšku,
- žiadne logá zákazníkov bez ich súhlasu, najlepšie šiť vlastné nové logo,
- pozadie upratané, ideálne tmavá látka alebo stôl.

Zábery podľa priority
1. Ihla vyšívacieho stroja zblízka, ako šije logo. Toto je hlavné video do úvodu, stačí 15 až 20 sekúnd.
2. Rad farebných cievok nití, pomalý pohyb kamery pozdĺž nich.
3. Roland pri tlači a pri orezávaní fólie.
4. Tepelný lis, ako sa otvára a ako sa odlepuje fólia z hotového trička.
5. Hrnček vyťahovaný z lisu.
6. Hotové veci na jednom stole: šiltovka, nášivka, tričko, hrnček a kus baneru.
7. Ruky pri práci, bez tváre, ak majiteľka nechce byť na webe.

Tie isté zábery poslúžia aj na Instagram, Facebook a TikTok. Tieto kanály sú v stratégii na druhom mieste.

---

## 6. Technológia

### Čo použiť [návrh]

| Vec | Voľba | Dôvod |
|---|---|---|
| Rámec | **Astro** | z jednoduchých stránok posiela takmer nulový JavaScript, video a obrázky optimalizuje sám a neskôr zvládne aj produkty |
| Štýly | CSS premenné ako tokeny, Tailwind v4 je voliteľný | farby, písmo a rozostupy na jednom mieste |
| Komponenty | **bez shadcn/ui** na verejnom webe | na marketingovom webe je hlavným zdrojom „šablónového“ vzhľadu, hodí sa skôr do aplikácií |
| Ikony | Lucide alebo Phosphor, len kde nahrádzajú slovo (menu, zavrieť, šípka) | pravidlo 2 |
| Pohyb | žiadna knižnica na začiatok, GSAP až ak sa rozhodne pre animácie | pravidlo 17, video robí pohyb |
| Hosting | **Netlify** | Netlify Forms zvládne formulár aj s prílohou (logo, fotka) bez vlastného servera **[overiť aktuálne limity bezplatného plánu pri registrácii]** |
| Doména | .sk u slovenského registrátora, na majiteľku | pozri časť 3 |

Patrik v návodoch používa Cloudflare Pages. Je to rovnako dobrá voľba, len formulár s prílohou by si musel riešiť sám. Preto Netlify, ako je uvedené aj v kontexte.

### Kde to bude žiť

Repozitár `web-build` má v `CLAUDE.md` inštrukcie na úplne iný typ práce. Pre web odporúčam samostatný repozitár, napríklad `studiostars-web`, s vlastným `CLAUDE.md`, ktorý obsahuje:
- kontext firmy (súbor `StudioStars-kontext.md`),
- blok „Dizajn bez AI vzorov“ so 17 pravidlami,
- tokeny značky, keď budú hotové,
- pravidlo: nevymýšľať ceny, recenzie a čísla, chýbajúce veci označiť ako `[DOPLNIŤ]`.

---

## 7. Postup krok za krokom

### Krok 1, podklady a rozhodnutia, 1 týždeň popri tom

- Pošli majiteľke zoznam z časti 3.
- Kúp doménu na jej meno.
- Rozhodnite rozpor o animáciách z časti 1.

### Krok 2, značka, 1 až 2 večery

Logo, farby, písmo a tokeny. Najrýchlejšie to ide v **Claude Design** (claude.ai/design), ktorý je v cene predplatného Claude Pro. **[overené: /g/claude-design-stitch]** Bezplatná alternatíva je Google Stitch.

Pozor: podľa návodu Claude Design nevie generovať vlastné obrázky ani logá. Logo ako jednoduchý tvar z ťahov a písma však vie Claude nakresliť priamo ako SVG kód. Na takéto logo to stačí.

Prompt, upravený z master promptu návodu /g/claude-design-system:

```
Postav design systém pre StudioStars, dielňu v Prešove na výšivky, nášivky, sublimačnú potlač a banery.
Cieľová audiencia: firmy a živnostníci v Prešove, kluby a školy, ľudia, ktorí hľadajú darček s fotkou alebo menom.
Hlavný benefit: výšivka, nášivky, potlač aj banery na jednom mieste, od malého množstva, s návrhom a cenou do 24 hodín v pracovných dňoch.
Vibe: remeselný, priamy, lokálny, súčasný, bez luxusu.
Farby: [vybraný smer A alebo B z plánu], všetko plné plochy, žiadne prechody.
Písmo: Archivo, nadpisy úzke a hrubé, text normálny, jedno písmo v dvoch hrúbkach.
Logo: 3 varianty, jednofarebné. Musia sa dať vyšiť na šiltovku v šírke 5 cm a vyrezať z jednej fólie, takže žiadne prechody a žiadne čiary tenšie ako 1 mm v tej veľkosti. Jedna samostatná značka, ktorá funguje ako favicon 32 px.
Pravidlá: žiadne karty s farebným pruhom na boku, žiadne emoji, žiadne ikony vo farebných štvorčekoch, tlačidlá 8 px radius, fotky bez zaoblenia, hierarchia typografiou a medzerami.
Export: logá ako SVG, tokeny ako design-tokens.json a ako CSS premenné.
```

Výsledok skontroluj štyrmi skúškami z časti 2. Logo naozaj vyšite a vyrežte, nestačí obrazovka.

### Krok 3, obsah, 1 večer

Pustí sa v repozitári webu. Prompt je upravený z /g/portfolio:

```
Staviame web pre StudioStars. Najprv obsah, dizajn až potom. Kontext firmy je v StudioStars-kontext.md, prečítaj si ho celý.
Pýtaj sa ma vždy len jednu otázku naraz, iba na to, čo v kontexte chýba alebo je nejasné.
Potom napíš obsah.md po slovensky so sekciami: úvod, služby, pre koho, ako objednať, ukážky prác, ceny od, časté otázky, o nás, kontakt.
Píš konkrétne a krátko, čo vec robí. Žiadne reklamné frázy, dlhé pomlčky ani dvojbodky za slovom typu „Výsledok:“.
Nič si nevymýšľaj. Čo nevieš, označ [DOPLNIŤ]. Na konci vypíš zoznam všetkých [DOPLNIŤ].
```

Hlavný nadpis a vetu pod ním môžeš ešte preveriť „turnajom“ z /g/fable-5-landing. AI napíše 8 verzií a oboduje ich 5 sudcov. Sudcov si prispôsob:
- majiteľ malej stavebnej firmy z Prešova, ktorý chce 10 tričiek s logom,
- tréner detského klubu,
- mamička, ktorá hľadá darček,
- konkurent chcemtricko.sk,
- copywriter.

### Krok 4, natáčanie, 1 popoludnie v dielni

Podľa časti 5. Natoč skôr, ako začneš stavať, lebo na videu stojí celý úvod.

### Krok 5, hero, 1 večer

Prompt je upravený z návodu /g/inspo-78. Prilož screenshot Cosmos Lac a Mammoth Murals:

```
Prikladám dva screenshoty hero sekcií zo Supahero. Postav podľa nich hero sekciu webu StudioStars.
Z prvého (Cosmos Lac) preber: video na celú plochu, tmavé pozadie, úzky hrubý nadpis vľavo dole, malú navigáciu vpravo hore.
Z druhého (Mammoth Murals) preber: pod nadpisom jedna veta a dve tlačidlá vedľa seba, hlavné plné a vedľajšie obrysové.
Moje ostáva: texty z obsah.md, logo, farby a písmo z tokenov. Žiadne natvrdo zapísané farby ani veľkosti.
Video: hero-sirka.mp4 pre počítač a hero-vyska.mp4 pre mobil, bez zvuku, v slučke, s posterom. Pri prefers-reduced-motion a pri Save-Data ukáž len poster.
Na mobile od 375 px je video hore a text s tlačidlom pod ním na plnom pozadí. Nadpis a hlavné tlačidlo musia byť vidieť bez skrolovania.
Nepridávaj prechody farieb, žiaru, sklo, štítky nad nadpisom ani animácie pri skrolovaní.
Na konci sprav screenshoty na 390 a 1440 px a skontroluj ich podľa pravidiel „Dizajn bez AI vzorov“ v CLAUDE.md.
```

### Krok 6, zvyšok webu, 2 až 4 večery

Po sekciách, každá s kontrolou screenshotom. Najprv statické. Pre túto firmu odporúčam toto.

- **Služby** nie ako tri rovnaké karty s ikonou (pravidlo 4), ale ako **tabuľka** so stĺpcami služba, na čo, od koľko kusov, cena od. Je to konkrétne a dá sa to porovnať.
- **Pre koho** ako tri skupiny z kontextu, každá s jedným skutočným príkladom a fotkou zákazky.
- **Ako objednať** ako štyri očíslované kroky z kontextu. Žiadne fajky (pravidlo 12).
- **Ukážky prác** ako mriežka skutočných fotiek s pomerom strán 4:3. Kým fotky nie sú, sekcia sa nezobrazí.
- **Formulár** s poľami meno, telefón alebo e-mail, služba, počet kusov, popis a príloha. Pri formulári krátka informácia o spracovaní osobných údajov.
- **Päta** s obchodným menom, sídlom a IČO.

Na konci spusti Lighthouse a dotiahni výkon aj prístupnosť aspoň na 90.

### Krok 7, spustenie

- Nasaď na Netlify ešte počas stavby a iteruj na živej adrese. **[overené: tip z /g/high-end-weby]**
- Pripoj doménu a e-mail na doméne.
- Založ Firemný profil Google ako firmu bez verejnej predajne, s oblasťou pôsobenia Prešov. Pridaj fotky a odkaz na web.
- Pridaj web do Google Search Console.
- Lišta na cookies bude len vtedy, ak sa pridá meranie návštevnosti.

### Krok 8, kontrola hotového webu

Prompt z /g/ai-dizajn-znaky:

```
Otvor [adresa webu], sprav screenshot na mobile aj na počítači a prejdi ho podľa pravidiel v sekcii „Dizajn bez AI vzorov“ v CLAUDE.md. Vypíš, čo si našiel, kde presne to je a čím to nahradiť. Zatiaľ nič neprepisuj.
```

---

## 8. E-shop neskôr

### Čo z toho vyplýva pre web už teraz

StudioStars predáva väčšinou **zákazkovú výrobu**. Ide o logo firmy na 20 tričiek, nášivky pre klub alebo baner na mieru. Takúto objednávku košík nevybaví, potrebuje dopyt a cenovú ponuku. E-shop má zmysel pre úzku skupinu **štandardných darčekov**: hrnček s fotkou, tričko s menom a nášivka s menom do škôlky.

Preto **[návrh]**:
1. **Teraz** spraviť web s dopytom, ale produkty a ceny „od“ držať v Astro ako dáta (content collections), nie ako text natvrdo v stránke. Neskôr z rovnakých dát vzniknú produkty v e-shope.
2. **E-shop spustiť**, až keď bude jasné, že sa darčeky predávajú. Napríklad keď cez dopyty príde 10 až 20 rovnakých objednávok mesačne. Dovtedy je e-shop len ďalšia vec na údržbu pre majiteľku na materskej.
3. **E-shop na subdoméne**, napríklad `obchod.studiostars.sk`, na hotovej platforme. Vzhľad sa zladí rovnakými tokenmi a hlavný web sa nemusí prerábať.

### Možnosti

| Cesta | Plusy | Mínusy |
|---|---|---|
| **Shoptet** | slovensko-česká platforma, platobné brány, Zásielkovňa a faktúry sú hotové | vlastný dizajn je obmedzený a rozšírenia stoja peniaze |
| **Shopify** (samostatne alebo napojený na Astro) | najlepšie nástroje na personalizáciu cez aplikácie, dá sa napojiť na vlastný dizajn | mesačný poplatok v dolároch a slovenské veci (faktúry, Zásielkovňa) cez aplikácie |
| **WooCommerce** | lacný a slovenské pluginy existujú | WordPress treba udržiavať, zálohovať a aktualizovať |
| **Astro + Stripe** | jeden dizajn, najlacnejšie | faktúry, doprava, sklad a obchodné podmienky si musíš doriešiť sám, na malú firmu príliš veľa práce |

Ceny platforiem nemám overené a menia sa, pred rozhodnutím ich skontroluj. **[overiť]**

Moje odporúčanie, keď príde čas: **Shoptet alebo Shopify**, podľa toho, či je dôležitejšia jednoduchá prevádzka (Shoptet), alebo personalizácia produktu (Shopify). Na hrnček s fotkou je potrebný **konfigurátor**: nahratie fotky, text mena, náhľad a varianty veľkosti. Je to najťažšia časť e-shopu tlačiarne. Pred výberom platformy si over, ako ho platforma rieši.

### Čo e-shop prinesie navyše právne [overiť s účtovníkom alebo právnikom]

- obchodné podmienky, reklamačný poriadok a informácie pred uzavretím zmluvy,
- odstúpenie od zmluvy do 14 dní. Pri tovare vyrobenom podľa želania zákazníka, teda s vlastnou fotkou alebo menom, platí podľa pravidiel EÚ výnimka. Treba ju výslovne uviesť v podmienkach,
- pri zľavách uvádzať najnižšiu cenu za posledných 30 dní. **[overené: /g/black-73 to spomína pre SR a EÚ]**
- informácia o alternatívnom riešení sporov,
- eKasa pri platbe v hotovosti alebo kartou pri osobnom odbere.

---

## 9. Nástroje z návodov a ich využitie

| Nástroj | Na čo pri StudioStars | Cena podľa návodu |
|---|---|---|
| Claude Design | logo, tokeny, prvý návrh sekcií | v cene Claude Pro |
| Google Stitch | bezplatná alternatíva k Claude Design | zadarmo |
| Supahero | hero, už vybrané | zadarmo |
| Inspora | ďalšie vzory štýlu podľa screenshotu | zadarmo |
| Paper alebo pen.dev | plátno, kde agent kreslí z tokenov, ak chceš ladiť ručne | Paper Free 100 volaní MCP týždenne |
| Savee | knižnica referencií pre agenta, na tento projekt netreba | od 9 $ mesačne |
| Paper Animation | vystrihnutý produkt (hrnček, nášivka) ako animácia do reklamy | zadarmo s vodoznakom |
| Tripo | 3D model z fotky, napríklad hrnček. Na tento web sa nehodí, pôsobil by ako efekt navyše | podľa plánu |
| GSAP, Lenis | len ak sa rozhodne pre animácie | zadarmo |

Ceny sú prevzaté z návodov (stav október a november 2026), sám som ich neoveroval.

---

## 10. Čo som urobil a čo nie

- Prečítal som všetkých 14 návodov zo sekcie „Weby a dizajn“ a 10 súvisiacich na patriksystems.sk.
- Prezrel som náhľady všetkých 573 hero sekcií zo Supahero a 10 kandidátov vo veľkom rozlíšení.
- Živé stránky referencií (cosmoslac.com, mammothmurals.com) som neotváral, takže ich animácie a mobilnú verziu nepoznám.
- Písmo Archivo a slovenskú diakritiku som nekontroloval vyrenderovaním.
- Ceny hostingu, domén a e-shopových platforiem som neoveroval.
