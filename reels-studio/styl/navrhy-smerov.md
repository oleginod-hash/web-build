# Návrhy smerov štýlu (nezamknuté)

Tri odlišné smery pre 2D vzdelávací kanál o histórii, peniazoch, náboženstve a geopolitike.
Kurzgesagt je latka čistoty, svetla a pohybu, nie predloha. Po výbere sa vybraný smer prepíše do `STYL.md`
a do `remotion/src/styl.ts` a stav sa zmení na ZAMKNUTÉ.

Písma sú z Google Fonts. Pri výbere over v Recrafte aj v Remotion diakritiku: **ľščťžýáíéôňäŕĺ**.

---

## Smer A – „Atlas skrytých dejín“

- **Pocit:** objaviteľský, starý atlas, ktorý ukazuje rubovú stranu dejín.
- **Paleta:**
  | Token | Hex | Použitie |
  | --- | --- | --- |
  | bg-dark | `#1F2A3A` | nočná námornícka modrá |
  | bg-light | `#EFE4CC` | pergamen |
  | ink | `#22201C` | atrament, obrysy |
  | accent-1 | `#D9A441` | zlato, kľúčové slová |
  | accent-2 | `#2F6F73` | patina, mapy |
  | stamp | `#C2412D` | rumelka, pečiatky |
- **Kresba:** ploché tvary, tenký atramentový obrys 3 px, tiene šrafovaním ako v rytine (jedno svetlo zľava hore), jemná papierová textúra, rovné hrany s mierne zaoblenými rohmi.
- **Písmo:** titulky **Fraunces** (Black), text a podtitulky **Inter** (ExtraBold).
- **Stály motív:** rozložený atlas na stole; každá téma je „list“ atlasu, mapy a schémy sa kreslia atramentom.
- **Sprievodná postava:** **Pútnik** – drobná postava v plášti s kapucňou a lampášom, tvár iba tieň s dvoma bodkami očí; ukazuje lampášom na veci, ktoré sú „skryté“.
- **Podpisový prechod:** list atlasu sa preloží a na rubovej strane je „pohľad prednášky“; k tomu šuchot papiera.
- **Prompt štýlu pre Recraft:** `flat 2D editorial illustration, antique atlas engraving feel, thin ink outlines, cross-hatching shadows from top-left light, subtle parchment paper texture, limited palette navy #1F2A3A, parchment #EFE4CC, ink #22201C, gold #D9A441, patina teal #2F6F73, vermilion #C2412D, clean composition, vertical 9:16`
- **Negatívny prompt:** `photorealistic, 3D render, gradients, glossy, neon, text, letters, watermark, logo, realistic faces`
- **Testovacie prompty:**
  1. Postava: `+ small hooded wanderer holding a lantern, face hidden in shadow with two dot eyes, full body, character sheet front/side/back, plain parchment background`
  2. Pozadie: `+ interior of an old bank vault with stacked gold bars and a wooden counter, empty, wide view`
  3. Objekt: `+ a paper bank receipt with a wax seal, isolated, centered`

---

## Smer B – „Nočné observatórium“

- **Pocit:** pokojná nočná zvedavosť, hviezdy sa spájajú do skrytých vzorcov.
- **Paleta:**
  | Token | Hex | Použitie |
  | --- | --- | --- |
  | bg-dark | `#0F1330` | hlboké indigo |
  | bg-light | `#DCE3F2` | ranná hmla |
  | ink | `#F4F1E8` | svetlé línie, text |
  | accent-1 | `#FFB547` | jantárové svetlo |
  | accent-2 | `#4FD1C5` | tyrkysová konštelácia |
  | stamp | `#FF5A5F` | koralová pečiatka |
- **Kresba:** bez obrysov, geometrické tvary skladané z kruhov a trojuholníkov, mäkká žiara okolo svetelných zdrojov, jemné hviezdne zrno, ostré rohy.
- **Písmo:** titulky **Space Grotesk** (Bold), text a podtitulky **Inter** (ExtraBold).
- **Stály motív:** strecha observatória v noci; nad ňou nebo, kde sa z hviezd skladajú schémy (peniaze, mapy, ľudia).
- **Sprievodná postava:** **Iskra** – malý plávajúci plamienok s dvoma očami, svieti jantárovo; pri dôležitých miestach zosilnie.
- **Podpisový prechod:** hviezdy na oblohe sa preskupia a spoja do nového obrazca („skrytý vzorec“); k tomu krátky kryštalický tón.
- **Prompt štýlu pre Recraft:** `flat 2D geometric vector illustration, no outlines, shapes built from circles and triangles, soft glow around light sources, fine star-dust grain, night palette indigo #0F1330, mist #DCE3F2, cream #F4F1E8, amber #FFB547, teal #4FD1C5, coral #FF5A5F, calm and clean, vertical 9:16`
- **Negatívny prompt:** `photorealistic, 3D render, outlines, painterly, text, letters, watermark, logo, realistic faces, space station, planets with rings`
- **Testovacie prompty:**
  1. Postava: `+ a small floating flame spirit with two simple eyes, glowing amber, character sheet with 4 expressions, plain indigo background`
  2. Pozadie: `+ rooftop of an old observatory at night under a starry sky, wide view, empty`
  3. Objekt: `+ a stack of coins made of glowing geometric shapes, isolated, centered`

---

## Smer C – „Papierové divadlo moci“

- **Pocit:** divadlo za oponou; moc ťahá za nitky a my odhaľujeme, kto ich drží.
- **Paleta:**
  | Token | Hex | Použitie |
  | --- | --- | --- |
  | bg-dark | `#2B2522` | tmavé javisko |
  | bg-light | `#F2E8D5` | krémový papier |
  | ink | `#1E1A17` | obrysy, text |
  | accent-1 | `#E3A72F` | horčicová, reflektor |
  | accent-2 | `#7E9A7A` | šalviová |
  | stamp | `#B83A2E` | tehlová pečiatka |
- **Kresba:** vystrihovaný papier vo vrstvách, viditeľné jemné okraje papiera, krátky mäkký tieň pod každou vrstvou (svetlo zhora), textúra kartónu, zaoblené ručne strihané tvary. Vrstvy sa výborne hodia na paralaxu K3.
- **Písmo:** titulky **Archivo Black**, text a podtitulky **Archivo** (ExtraBold).
- **Stály motív:** malé papierové javisko s oponou; každá téma sa hrá ako scéna, postavy sú bábky na nitkách.
- **Sprievodná postava:** **Rozprávač** – papierová bábka s veľkými okrúhlymi okuliarmi a šálom; jediná postava bez nití.
- **Podpisový prechod:** opona sa odhrnie a za ňou je zákulisie: rovnaká scéna zozadu, s nitkami a rukami, ktoré ich ťahajú; k tomu zvuk opony.
- **Prompt štýlu pre Recraft:** `layered paper cut-out 2D illustration, visible paper edges, soft short drop shadow under each layer, cardboard texture, hand-cut rounded shapes, warm theatre palette dark stage #2B2522, cream paper #F2E8D5, ink #1E1A17, mustard #E3A72F, sage #7E9A7A, brick red #B83A2E, vertical 9:16`
- **Negatívny prompt:** `photorealistic, 3D render, glossy, gradients, neon, text, letters, watermark, logo, realistic faces`
- **Testovacie prompty:**
  1. Postava: `+ a paper puppet narrator with big round glasses and a scarf, no strings, full body, character sheet front/side/back, plain cream background`
  2. Pozadie: `+ a small paper theatre stage with half-open curtains, empty stage, front view`
  3. Objekt: `+ a paper bank building facade with columns, isolated, centered`

---

## Porovnanie

| | A Atlas | B Observatórium | C Papierové divadlo |
| --- | --- | --- | --- |
| Sedí na tému „ako funguje moc“ | dobre | stredne | najlepšie |
| Čitateľnosť na mobile | dobrá (svetlé scény) | veľmi dobrá (tmavé, kontrast) | dobrá |
| Náročnosť v Recrafte | stredná (šrafovanie musí držať) | nízka | stredná (tiene vrstiev) |
| Paralaxa a pohyb v Remotion | dobrá | dobrá | najlepšia (prirodzené vrstvy) |
| Riziko, že pôsobí ako iný kanál | nízke | stredné (tmavý vesmír je bežný) | nízke |
