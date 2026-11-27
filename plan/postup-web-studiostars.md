# Web StudioStars, postup

Stav k 27. 11. 2026. Podklady sú tri. Prvý je súbor `StudioStars-kontext.md`. Druhý sú všetky návody zo sekcie „Weby a dizajn“ na patriksystems.sk/g (14 návodov) a k tomu súvisiace návody o e-shope, pamäti a značke. Tretí je celá knižnica supahero.io (573 hero sekcií, prezreté všetky náhľady).

Web sa zatiaľ nestavia. Tento dokument hovorí, v akom poradí čo urobiť, čo treba získať od majiteľky a aké prompty použiť.

Zadanie k logu a úvodu: logo sa nemení kvôli vyšívaniu a na webe nebude video.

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

**[návrh]** Držať sa pravidla 17. Najviac jemná zmena farby tlačidla a jedno krátke zobrazenie nadpisu pri načítaní. Je to aj najrýchlejšie riešenie pre mobil.

---

## 2. Logo a farby

### Čo sa mení

Tvar loga ostáva, mení sa farebná kombinácia. **[návrh, podľa tvojej poznámky, že nesedí farebná kombinácia]**

Tmavomodrá s bronzovým prechodom pôsobí ako advokátska kancelária, hotel alebo banka. StudioStars však robí farebné veci: dresy, nášivky, hrnčeky a banery.

Na prefarbenie treba logo vo vektore (SVG, AI, EPS alebo PDF). Ak ho majiteľka nemá, tvar loga sa obkreslí do SVG podľa PNG.

### Farby [návrh]

Prax z návodov znie: jedna farba na akcent, jedna na text a jedna na pozadie. Všetko plné plochy, bez prechodov. **[overené: /g/claude-design-stitch]**

Logo bude v jednej farbe, tmavé na svetlom pozadí a svetlé na tmavom. Výrazná farba značky bude na plochách a tlačidlách webu.

| Smer | Plocha značky | Text a logo | Svetlé pozadie | Kedy |
|---|---|---|---|---|
| A, Žltá | `#F2C230` | atrament `#151515` | `#FAF7F0` | najvýraznejšie, ako referencia Mammoth Murals v časti 4 |
| B, Oranžová | `#E8572A` | atrament `#151515` | plátno `#F1ECE2` | teplejšie, stále výrazné |
| C, Tmavomodrá ostáva | jedna výrazná farba z A alebo B | tmavomodrá `#1F2A40` | `#F7F5F0` | ak chce majiteľka zachovať tmavomodrú z pôvodného loga |

Hex hodnoty sú štartovací bod. Pred použitím over kontrast textu na ploche, aspoň 4,5 : 1. Žltá a oranžová potrebujú tmavý text, biely na nich neprejde.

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
3. **Logo vo vektore** a súhlas so zmenou farieb.
4. **Doména.** Kúpiť `studiostars.sk` alebo `studiostars-presov.sk` na jej meno alebo jej firmu, nie na teba. Doménu .sk nepredáva Cloudflare, kupuje sa u slovenského registrátora. **[overené: /g/portfolio]**
5. **Ceny „od“** pre šesť položiek: hrnček s fotkou, tričko s potlačou, vyšité logo, nášivka, baner za m² a polep za m².
6. **Bežný termín výroby a minimálne množstvá.**
7. **Doprava.** Len osobný odber, alebo aj kuriér či Zásielkovňa? Na e-shope to rozhoduje veľa.
8. **Hrubá adresa** (ulica stačí, číslo môže byť skryté) pre Firemný profil Google.
9. **Fotky hotových zákaziek** do sekcie ukážok a súhlas zákazníkov, ak je na nich ich logo.

---

## 4. Hero sekcia, výber zo Supahero

Prezrel som všetkých 573 hero sekcií. Väčšina sú SaaS produkty, AI nástroje a osobné portfóliá, ktoré sa na dielňu nehodia. Hero StudioStars musí fungovať bez videa a bez fotiek, lebo vlastné fotky zatiaľ nie sú a fotky z fotobánk sa nepoužijú. Preto vyhráva typografia a plná farba značky.

### Hlavný vzor, Mammoth Murals

- Supahero: https://supahero.io/hero/mammoth-murals
- Živá stránka: https://mammothmurals.com/

Firma, ktorá maľuje steny pre firmy, teda podobná služba ako StudioStars. Celá prvá obrazovka je jedna plná žltá plocha. Na nej je obrovský úzky nadpis veľkými písmenami na tri riadky. Vľavo dole je jedna veta, komu a čo robia, a pod ňou dve tlačidlá vedľa seba. Logo je vľavo hore, tri odkazy sú v strede a tlačidlo kontaktu vpravo hore.

Prečo práve tento:
- **Funguje bez fotiek.** Celý dojem robí písmo a jedna farba. Malý obrázok vpravo dole sa dá vynechať a doplniť neskôr, keď bude skutočná fotka zákazky.
- **Je to služba pre firmy** s jasnou výzvou na akciu. StudioStars potrebuje dopyty.
- **Nadpis hovorí, čo robia**, nie slogan.
- Nemá nič z 17 znakov AI: žiadne kartičky, odznaky, prechody ani sklo.

### Alternatíva, 200/0

- Supahero: https://supahero.io/hero/200-studio
- Živá stránka: https://200pct.com/

Obrovský nadpis cez celú šírku na svetlom pozadí. Medzi slová je vložený malý obrázok. Tento vzor sa hodí, ak chceš svetlý web a neskôr do nadpisu jednu fotku zákazky. Na mobile sa veľké slová lámu, treba to postrážiť.

Porovnanie všetkých kandidátov je v obrázku `plan/hero-kandidati.jpg`. Cosmos Lac, Brant a Biograph stoja na veľkej fotke alebo videe, preto teraz nevyhovujú.

### Ako bude vyzerať hero StudioStars [návrh]

Na počítači je celá plocha vo farbe značky. Logo je vľavo hore, vpravo hore tri odkazy (Služby, Ukážky, Kontakt) a tlačidlo „Napísať dopyt“. Cez väčšinu plochy je nadpis a vľavo dole veta s tlačidlami.

> **Výšivky, potlač a banery v Prešove**
> Firemné oblečenie s vyšitým logom, klubové nášivky, dresy, hrnčeky s fotkou aj banery. Napíšte nám, čo potrebujete, a do 24 hodín v pracovných dňoch dostanete návrh s cenou.
> [Napísať dopyt] [Pozrieť ukážky]
> Dielňa v centre Prešova, osobne po dohode.

Texty sú z kontextu, nič som nepridal.

Na mobile (375 až 390 px) je to isté pod sebou. Nadpis sa zmenší tak, aby nadpis aj hlavné tlačidlo boli vidieť bez skrolovania. **[overené: požiadavka z promptu Supahero na /g/inspo-78]**

Animácie živej stránky na screenshote nevidno. Mammoth Murals si otvor sám na mobile aj na počítači a pohyb mi opíš vlastnými slovami. Tak to radí aj návod. **[overiť: živú stránku som neotváral, videl som len screenshot zo Supahero]**

---

## 5. Technológia

### Čo použiť [návrh]

| Vec | Voľba | Dôvod |
|---|---|---|
| Rámec | **Astro** | z jednoduchých stránok posiela takmer nulový JavaScript, obrázky optimalizuje sám a neskôr zvládne aj produkty |
| Štýly | CSS premenné ako tokeny, Tailwind v4 je voliteľný | farby, písmo a rozostupy na jednom mieste |
| Komponenty | **bez shadcn/ui** na verejnom webe | na marketingovom webe je hlavným zdrojom „šablónového“ vzhľadu, hodí sa skôr do aplikácií |
| Ikony | Lucide alebo Phosphor, len kde nahrádzajú slovo (menu, zavrieť, šípka) | pravidlo 2 |
| Pohyb | žiadna knižnica na začiatok, GSAP až ak sa rozhodne pre animácie | pravidlo 17 |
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

## 6. Postup krok za krokom

### Krok 1, podklady a rozhodnutia, 1 týždeň popri tom

- Pošli majiteľke zoznam z časti 3.
- Kúp doménu na jej meno.
- Rozhodnite rozpor o animáciách z časti 1.

### Krok 2, farby, písmo a tokeny, 1 večer

Vyber farebný smer z časti 2, prefarbi logo a zapíš tokeny. Najrýchlejšie to ide v **Claude Design** (claude.ai/design), ktorý je v cene predplatného Claude Pro. **[overené: /g/claude-design-stitch]** Bezplatná alternatíva je Google Stitch.

Prompt, upravený z /g/claude-design-stitch:

```
Ulož si toto ako design systém StudioStars a od teraz z neho skladaj každý výstup.
StudioStars je dielňa v Prešove na výšivky, nášivky, sublimačnú potlač a banery.
Logo: priložené. Tvar nemeň, len farbu. Tmavá verzia na svetlom pozadí, svetlá na tmavom a na ploche značky.
Farby: plocha značky [hex], text [hex], pozadie [hex]. Všetko plné plochy, žiadne prechody.
Písmo: Archivo, nadpisy úzke a hrubé, text normálny, jedno písmo v dvoch hrúbkach.
Odstupy: 4 px mriežka. Tlačidlá 8 px radius, fotky bez zaoblenia.
Zakázané: karty s farebným pruhom na boku, emoji, ikony vo farebných štvorčekoch, žiara, sklo, dlhé pomlčky v texte.
Export: logo v oboch farbách ako SVG, tokeny ako design-tokens.json a ako CSS premenné.
```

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

### Krok 4, hero, 1 večer

Prompt je upravený z návodu /g/inspo-78. Prilož screenshot Mammoth Murals:

```
Prikladám screenshot hero sekcie zo Supahero. Postav podľa neho hero sekciu webu StudioStars. Zo vzoru beriem rozloženie, obsah a značka ostávajú moje.
Zo vzoru preber: celá plocha jednou plnou farbou, obrovský úzky nadpis veľkými písmenami, vľavo dole jedna veta a dve tlačidlá vedľa seba (hlavné plné, vedľajšie obrysové), logo vľavo hore, odkazy a tlačidlo kontaktu hore.
Obrázok vpravo dole vynechaj.
Moje ostáva: texty z obsah.md, logo, farby a písmo z tokenov. Žiadne natvrdo zapísané farby ani veľkosti.
Na mobile od 375 px sa to poskladá pod seba. Nadpis a hlavné tlačidlo musia byť vidieť bez skrolovania.
Nepridávaj prechody farieb, žiaru, sklo, štítky nad nadpisom ani animácie pri skrolovaní.
Na konci sprav screenshoty na 390 a 1440 px a skontroluj ich podľa pravidiel „Dizajn bez AI vzorov“ v CLAUDE.md.
```

### Krok 5, zvyšok webu, 2 až 4 večery

Po sekciách, každá s kontrolou screenshotom. Najprv statické. Pre túto firmu odporúčam toto.

- **Služby** nie ako tri rovnaké karty s ikonou (pravidlo 4), ale ako **tabuľka** so stĺpcami služba, na čo, od koľko kusov, cena od. Je to konkrétne a dá sa to porovnať.
- **Pre koho** ako tri skupiny z kontextu, každá s jedným skutočným príkladom.
- **Ako objednať** ako štyri očíslované kroky z kontextu. Žiadne fajky (pravidlo 12).
- **Ukážky prác** ako mriežka skutočných fotiek s pomerom strán 4:3. Kým fotky nie sú, sekcia sa nezobrazí.
- **Formulár** s poľami meno, telefón alebo e-mail, služba, počet kusov, popis a príloha. Pri formulári krátka informácia o spracovaní osobných údajov.
- **Päta** s obchodným menom, sídlom a IČO.

Na konci spusti Lighthouse a dotiahni výkon aj prístupnosť aspoň na 90.

### Krok 6, spustenie

- Nasaď na Netlify ešte počas stavby a iteruj na živej adrese. **[overené: tip z /g/high-end-weby]**
- Pripoj doménu a e-mail na doméne.
- Založ Firemný profil Google ako firmu bez verejnej predajne, s oblasťou pôsobenia Prešov. Pridaj odkaz na web.
- Pridaj web do Google Search Console.
- Lišta na cookies bude len vtedy, ak sa pridá meranie návštevnosti.

### Krok 7, kontrola hotového webu

Prompt z /g/ai-dizajn-znaky:

```
Otvor [adresa webu], sprav screenshot na mobile aj na počítači a prejdi ho podľa pravidiel v sekcii „Dizajn bez AI vzorov“ v CLAUDE.md. Vypíš, čo si našiel, kde presne to je a čím to nahradiť. Zatiaľ nič neprepisuj.
```

---

## 7. E-shop neskôr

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

## 8. Nástroje z návodov a ich využitie

| Nástroj | Na čo pri StudioStars | Cena podľa návodu |
|---|---|---|
| Claude Design | prefarbenie loga, tokeny, prvý návrh sekcií | v cene Claude Pro |
| Google Stitch | bezplatná alternatíva k Claude Design | zadarmo |
| Supahero | hero, už vybrané | zadarmo |
| Inspora | ďalšie vzory štýlu podľa screenshotu | zadarmo |
| Paper alebo pen.dev | plátno, kde agent kreslí z tokenov, ak chceš ladiť ručne | Paper Free 100 volaní MCP týždenne |
| Savee | knižnica referencií pre agenta, na tento projekt netreba | od 9 $ mesačne |
| GSAP, Lenis | len ak sa rozhodne pre animácie | zadarmo |

Ceny sú prevzaté z návodov (stav október a november 2026), sám som ich neoveroval.

---

## 9. Čo som urobil a čo nie

- Prečítal som všetkých 14 návodov zo sekcie „Weby a dizajn“ a 10 súvisiacich na patriksystems.sk.
- Prezrel som náhľady všetkých 573 hero sekcií zo Supahero a 10 kandidátov vo veľkom rozlíšení.
- Živé stránky referencií (mammothmurals.com, 200pct.com) som neotváral, takže ich animácie a mobilnú verziu nepoznám.
- Písmo Archivo a slovenskú diakritiku som nekontroloval vyrenderovaním.
- Ceny hostingu, domén a e-shopových platforiem som neoveroval.
