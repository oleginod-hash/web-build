# Kontext projektu (odovzdanie do nového chatu, 14. 12. 2026)

## Cieľ
Séria krátkych vzdelávacích reelov (Instagram, 9:16, cca 60 s, SK + EN) z prednášok
Prof. Jiang Xueqin · Predictive History. Prepisy sú v `prepisy/`. Témy: náboženstvo, história,
spiritualita, geopolitika. Laťka kvality je Kurzgesagt, vizuál však musí byť vlastný.

## Rozhodnutia používateľa (platia)
- Celý obraz robí Claude kódom v Remotione. Žiadny Recraft, Higgsfield ani AI klipy.
- Žiadny rozprávač ani sprievodná postava. V obraze je to, o čom sa hovorí:
  ľudia, bitky, bohovia, zvieratá, predmety, mapy.
- Štýl „papierové divadlo“ (smer C, referencia `styl/referencie/c-divadlo-01.webp`). Používateľ ho vybral,
  ale doterajšie prevedenie hodnotí ako slabé.
- Pravidlá obsahu v `CLAUDE.md` (pečiatky TEÓRIA/PREDIKCIA/VÝKLAD, zdroj, vylúčené témy) zostávajú.

## Spätná väzba k prvému pokusu (reel 03 „Koľko zostalo v banke“)
- Scenáre sú príliš doslovné. Prerozprávajú, čo profesor hovorí, a nemajú vlastný príbeh.
  Treba vybrať jednu silnú myšlienku a vystavať ju ako príbeh s háčikom, napätím a pointou,
  nie ako zhrnutie prednášky.
- Spracovanie scenárov je slabé: veľa textu v obraze, titulky iba opakujú hlas,
  obrazy len ilustrujú vety namiesto toho, aby myšlienku ukázali.
- Vizuál nie je dosť dobrý: statické kulisy, jednoduché tvary, málo pohybu a hĺbky,
  opakujú sa tie isté prvky (trezor, kôpky peňazí, opona).

## Čo existuje a dá sa použiť alebo zahodiť
- `remotion/`: Remotion 4.0.549, kompozície Reel a Cover, `scena.json` s validáciou (`src/logika.ts`),
  kamery K1–K6, papierové SVG filtre, knižnica kresieb `src/kresba/`, lokálne písma Archivo.
  Spustenie: `npm test`, `npm run lint`, `npm run render -- <scena.json> <sk|en> <out.mp4> [--animatik] [--cover=<png>]`.
  V cloudovom kontajneri je potrebný prepínač `--browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`.
- `videa/secret-history-01/analyza.md`: rozdelenie prednášky „How Power Works“ na 15 tém. Témy sú použiteľné,
  scenáre treba písať odznova.
- `videa/secret-history-01/reel-03/`: prvý pokus, slúži iba ako odstrašujúci príklad.
- Agenti a príkazy v `.claude/` (analytik, scenarista, vizualny-straznik, planovac) vychádzajú z doterajšieho
  postupu. Scenárista potrebuje prísnejšie pravidlá (príbeh, nie prepis).

## Otvorené
- Názov kanála (vodoznak), nástroj a hlasy pre voiceover SK/EN, hudba.
- Nový smer scenárov a vyššia úroveň animácie: dohodnúť na jednom krátkom pilote,
  potom až pokračovať v sérii.
