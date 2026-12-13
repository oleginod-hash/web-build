# Reels Studio – štúdio na animované reely z prednášok

Tento projekt mení dlhé prednášky (prepisy v `prepisy/`) na série 2D animovaných reelov pre Instagram.
Vzorom kvality je Kurzgesagt, vizuál je však **vlastný** a je zamknutý v `styl/STYL.md`.

## Zlaté pravidlo štýlu

Štýl sa **nikdy nevymýšľa v prompte**. Existuje raz, v `styl/STYL.md`, v referenciách `styl/referencie/`
a v šablónach Remotion. Každé video sa z nich iba skladá. Ak niečo v STYL.md chýba, agent sa opýta
používateľa. Nevymýšľa si. Štýl sa mení iba príkazom `/zmen-styl` na výslovnú žiadosť používateľa.

## Pipeline

| Krok | Príkaz | Agent | Výstup |
| --- | --- | --- | --- |
| 0 (raz) | `/zacni` | – | Remotion projekt v `remotion/`, kontrola prostredia |
| 1 (raz) | `/navrhni-styl` | vizualny-straznik | 3 smery na výber, potom vyplnený a zamknutý `styl/STYL.md` |
| 2 | `/spracuj-video <prepis>` | analytik → scenarista → vizualny-straznik | `videa/<slug>/…` |
| 3 | `/naplanuj` | planovac | `plan/kalendar.md` |

## Štruktúra

- `prepisy/` – vstupné prepisy prednášok (needitovať)
- `styl/STYL.md` – štýlová príručka (jediný zdroj pravdy o vizuáli)
- `styl/referencie/` – referenčné obrázky štýlu (Recraft custom style)
- `assets/postavy|pozadia|objekty` – schválené assety, opakovane používané
- `assets/klipy/` – klipy vygenerované v Higgsfielde (vkladá používateľ)
- `videa/<slug>/analyza.md` – zoznam reelov z jednej prednášky
- `videa/<slug>/reel-NN/` – `scenar.md`, `zabery.md`, `prompty.md`, `scena.json`
- `plan/kalendar.md` – plán zverejňovania
- `remotion/` – Remotion projekt so šablónami (vznikne cez `/zacni`)

## Pravidlá obsahu

1. Tvrdenia z prednášok zostávajú tak, ako zazneli, aj keď nie sú overené alebo idú proti mainstreamu.
   Vždy sa uvádzajú ako názor autora: „podľa prednášky“, „profesor Jiang tvrdí“.
2. Neoverené tvrdenia dostanú pečiatku **TEÓRIA**, predpovede **PREDIKCIA**, interpretácie textu **VÝKLAD**.
3. Geopolitické reely nesú dátum prednášky (v obraze aj v popise), aby nepôsobili ako aktuálne správy.
4. V každom reeli je uvedený zdroj: „Prof. Jiang Xueqin · Predictive History“.
5. Nespracúvajú sa tieto časti prednášok:
   - návody na „skratky“ k duchovnu cez psychedeliká, hladovanie, vyčerpávanie tela alebo blízkosť smrti,
     ani rámcovanie smrti ako vyslobodenia,
   - odrádzanie od psychiatrickej alebo psychologickej pomoci,
   - stereotypy o rasách,
   - tvrdenia, ktoré obviňujú Židov alebo inú náboženskú či etnickú skupinu z ovládania sveta alebo zo zlých
     úmyslov (napr. „kabala ako ideológia elity“). Kozmológia kabaly ako náboženská tradícia je v poriadku.
   Ak by reel bez týchto častí nedával zmysel, analytik ho vyradí a napíše prečo.

## Jazyky

Hlavné jazyky: SK a EN. Animácia je pre všetky jazyky rovnaká, menia sa iba voiceover, podtitulky
a textové vrstvy. Text v obraze je preto vždy v samostatnej vrstve (Remotion props), nikdy nie je
napálený v AI klipe.

## Nástroje

- **Recraft** (custom style z `styl/referencie/`) – postavy, pozadia, kľúčové snímky, ideálne SVG.
- **Remotion** – 70–80 % animácie: pohyb tvarov, paralaxa, mapy, grafy, text, titulky, prechody.
- **Higgsfield** (Seedance / Kling, image-to-video) – iba zábery s organickým pohybom postavy.
  Prvá snímka je vždy obrázok z Recraftu v zamknutom štýle.
- **Voiceover** – podľa STYL.md (sekcia Zvuk).
