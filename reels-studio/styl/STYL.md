# STYL.md – štýlová príručka kanála

> Stav: **ZAMKNUTÉ (13. 12. 2026)** – smer C „Papierové divadlo moci“ s úpravami z hodnotenia referencie.
> Odvtedy sa mení iba cez `/zmen-styl`. Položky označené **OTVORENÉ** doplní používateľ; nemenia vizuál, ktorý je zamknutý.
> Referencia: `styl/referencie/c-divadlo-01.webp` (platí kresba, paleta a javisko; **neplatia** z nej nitky na postavách a fotografické svetlo).

## 1. Identita
- Názov kanála: **OTVORENÉ**
- Jedna veta o pocite: „Pozrime sa do zákulisia – ako je táto scéna naozaj postavená.“
- Stály motív / prostredie: malé papierové javisko s tehlovou oponou a horčicovým portálom. Každá téma je inscenácia na tomto javisku.
  „Pohľad prednášky“ = **zákulisie**: tá istá scéna zozadu, s lanami, kladkami, protizávažiami, rubom kulís a lepiacou páskou.
- Sprievodná postava: **Rozprávač** – papierová figúrka, starší pán so strapatými bielymi vlasmi, okrúhle okuliare, šalviový šál,
  hnedá tvídová vesta. Je to vymyslená postava kanála, **nie** prednášajúci; nikdy sa tak neoznačuje ani neopisuje.
  Character sheet: `assets/postavy/rozpravac-*.png` (vytvorí používateľ v Recrafte).

## 2. Formát
- Rozlíšenie 1080×1920, 30 fps
- Bezpečná zóna: 150 px zhora, 170 px zdola (UI Instagramu), 60 px po stranách
- Dĺžka reelu: 45–75 s (cieľ 60 s)
- Dĺžka záberu: 2–5 s (AI klip max. 5 s, potom strih)

## 3. Farby (tokeny)
| Token | Hex | Použitie |
| --- | --- | --- |
| bg-dark | `#2B2522` | javisko, zákulisie, pozadie |
| bg-light | `#F2E8D5` | krémový papier, štítky pod textom |
| ink | `#1E1A17` | obrysy, text na svetlom |
| accent-1 | `#E3A72F` | horčica: kľúčové slová, reflektor, portál |
| accent-2 | `#7E9A7A` | šalvia: druhý akcent, šál, grafy |
| stamp | `#B83A2E` | tehlová: opona, pečiatky TEÓRIA / PREDIKCIA / VÝKLAD |
Max. 6 farieb na záber. Iné farby sa nepoužívajú. Odtiene vznikajú iba papierovou textúrou a tieňom, nie novými farbami.
Text na tmavom pozadí je `bg-light`, na svetlom `ink`.

## 4. Kresba
- Obrysy: žiadne kreslené obrysy; tvar určuje hrana vystrihnutého papiera (jemne nerovná, mierne svetlejšia).
- Tiene: krátky mäkký vrhnutý tieň pod každou vrstvou, svetlo vždy zhora. Žiadne reflektorové kužele s fotografickým svetlom,
  žiadna hĺbka ostrosti (rozmazanie), žiadne odlesky.
- Textúra: matný papier a kartón, rovnaká hrúbka zrna na všetkých assetoch.
- Tvary: ručne strihané, zaoblené, zjednodušené. Najviac 4–5 vrstiev papiera v jednom obraze; architektúra bez drobných ornamentov
  (stĺpy áno, rímsy a vyrezávania nie).
- Postavy: papierové figúrky s jednoduchou tvárou (bodky alebo malé oči, jednoduché ústa). Komparz = siluety z krémového papiera bez tvárí.
- **Nitky a vodiace kríže sa na postavy nedávajú.** Nikto „neťahá za nitky“ ľudí, inštitúcie ani skupiny.
- Assety sa generujú **samostatne** (jedna postava / jeden objekt / jedno pozadie) na čistom pozadí, aby sa dali vrstviť a hýbať v Remotion.
  Formát: PNG s priehľadným pozadím (papierová textúra sa vo vektore stráca); pozadia PNG 1080×1920 alebo väčšie.
- Prompt štýlu pre Recraft (nemeniť, iba pripájať obsah scény):
  `layered paper cut-out 2D illustration, simplified hand-cut rounded shapes, visible slightly rough paper edges, soft short drop shadow under each layer, light from above, matte paper and cardboard texture, maximum 5 paper layers, flat even lighting, warm theatre palette dark stage #2B2522, cream paper #F2E8D5, ink #1E1A17, mustard #E3A72F, sage #7E9A7A, brick red #B83A2E, no other colors`
- Negatívny prompt:
  `photorealistic, 3D render, photograph, depth of field, blur, bokeh, spotlight beams, glossy, gradients, neon, text, letters, numbers, watermark, logo, realistic faces, puppet strings, marionette strings, puppeteer hands, ornate details`

## 5. Písmo
| Úloha | Font | Veľkosť | Farba | Poloha |
| --- | --- | --- | --- | --- |
| Titulok (cover) | Archivo Black | 104 px | ink na bg-light štítku | horná tretina, pod štítkom série |
| Text v obraze | Archivo Black | 76 px | ink na bg-light štítku | podľa záberu, vnútri bezpečnej zóny |
| Podtitulky | Archivo ExtraBold (800) | 64 px | bg-light, kľúčové slovo accent-1 | spodná tretina nad bezpečnou zónou |
| Pečiatka | Archivo Black | 46 px | stamp | pravý horný roh |
| Zdroj | Archivo SemiBold (600) | 26 px | bg-light, 85 % krytie | spodný okraj nad bezpečnou zónou |
| Séria | Archivo ExtraBold (800) | 32 px | accent-1 | horný okraj pod bezpečnou zónou |
Podtitulky: 2–3 slová naraz, kľúčové slovo v accent-1, jemný tmavý tieň pre čitateľnosť na papieri.
Text v obraze leží vždy na krémovom papierovom štítku (bg-light) s tieňom, nikdy priamo na obraze.

## 6. Kamera (pevný slovník – iné pohyby sa nepoužívajú)
| Kód | Pohyb | Kde |
| --- | --- | --- |
| K1 | statický záber | Remotion / AI |
| K2 | pomalý push-in (zoom 100→110 %) | Remotion |
| K3 | paralaxa do strany (3 vrstvy) | Remotion |
| K4 | vertikálny pan (zhora nadol) | Remotion |
| K5 | orbit okolo postavy | AI |
| K6 | zoom-out na celok | Remotion |
Rovnaký text kódu = rovnaký text v Higgsfield prompte.

## 7. Pohyb a prechody
- Easing: `cubic-bezier(0.45, 0, 0.55, 1)` pre kameru; papierové prvky prichádzajú s malým prekmitom
  (spring, tlmenie 12, bez opakovaného kmitania) – ako papier pritlačený na kulisu.
- Podpisový prechod (zlom „bežný pohľad → pohľad prednášky“): **opona** – tehlová opona sa za 0,4 s zatiahne, 0,2 s drží,
  za 0,4 s sa odhrnie a za ňou je zákulisie. Celkom 1 s. Kreslí ho Remotion z tokenov, nie AI.
- Bežný strih: tvrdý strih; pri zmene miesta krátke „vysunutie kulisy“ do strany (0,3 s).

## 8. Šablóny
- **Cover:** pozadie javisko (bg-dark) s otvorenou oponou, hore štítok „<SÉRIA> · <N>. časť“ (accent-1), pod ním titulok
  na krémovom štítku (max. 6 slov, Archivo Black), Rozprávač vpravo dole, vnútri bezpečnej zóny.
- **Pečiatky:** TEÓRIA / PREDIKCIA / VÝKLAD (EN: THEORY / PREDICTION / INTERPRETATION), rovnaký tvar, farba stamp, mierne pootočené.
- **Zdroj:** „Prof. Jiang Xueqin · Predictive History · <séria> #<n>“ (+ „· prednáška <dátum>“ pri geopolitike)
- **Séria:** „<NÁZOV SÉRIE> · <N>. časť“ / „<SERIES> · Part <N>“
- **Vodoznak:** **OTVORENÉ** (závisí od názvu kanála)

## 9. Zvuk
- Voiceover: **OTVORENÉ** (nástroj, hlas SK, hlas EN); tempo ~140 slov/min
- Hudba: **OTVORENÉ** (jeden stály podklad pre sériu)
- Podpisový zvuk pri prechode: šuchot opony (súbor `assets/zvuk/opona.mp3` dodá používateľ)

## 10. Zakázané
- Fotorealizmus, 3D render, fotografické svetlo, rozmazanie, iné písma a farby ako vyššie
- Text napálený v AI klipe
- Podobizne skutočných ľudí (prednášajúci sa nekreslí; Rozprávač nie je prednášajúci)
- Kopírovanie cudzích postáv a štýlov (Kurzgesagt je latka kvality, nie predloha)
- Nitky, bábkari a ruky ťahajúce za nitky pri akýchkoľvek ľuďoch, inštitúciách alebo skupinách
- Náboženské symboly, postavy alebo etnické znaky v scénach o peniazoch, bankách a moci
- Rozpoznateľné logá a budovy skutočných bánk, firiem a inštitúcií

## História zmien
- 13. 12. 2026 – zamknutie smeru C. Oproti návrhu: podpisový prechod je zákulisie s mechanikou javiska namiesto rúk ťahajúcich nitky;
  nitky na postavách zakázané; obmedzenie detailov a svetla; assety ako PNG s priehľadnosťou namiesto SVG.
