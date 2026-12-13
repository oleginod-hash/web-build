Spracuj prepis prednášky na sériu reelov: $ARGUMENTS

1. Over, že `styl/STYL.md` má stav ZAMKNUTÉ. Ak nie, zastav a odporuč `/navrhni-styl` (analýzu a scenáre môžeš urobiť aj tak, zábery nie).
2. Odvoď `<slug>` z názvu prepisu (napr. `secret-history-01`).
3. Spusti agenta `analytik` → `videa/<slug>/analyza.md`. Ukáž používateľovi tabuľku reelov a opýtaj sa,
   ktoré spracovať (predvolene všetky so skóre ≥ 15).
4. Pre každý vybraný reel spusti agenta `scenarista` → `videa/<slug>/reel-NN/scenar.md`.
   Reely sú nezávislé, môžeš ich spúšťať paralelne.
5. Pre každý reel spusti agenta `vizualny-straznik` v režime B → `zabery.md`, `kresby.md`, `scena.json`.
6. Na konci vypíš súhrn: počet reelov, počet nových kresieb doplnených do knižnice a čo musí používateľ urobiť ručne
   (voiceover).
