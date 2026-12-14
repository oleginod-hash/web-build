# Remotion – videá Reels Studio

## Príkazy (z priečinka `remotion/`)

```bash
npm install
npm run dev        # Remotion Studio (náhľad)
npm test           # testy časovania (src/casovanie.ts)
npm run lint       # eslint + tsc
npm run render -- <id-videa> <sk|en> <výstup.mp4> [--cover=<cover.png>] [prepínače remotion]
```

Príklad:

```bash
npm run render -- peniaze-z-nicoho sk ../videa/secret-history-01/peniaze-z-nicoho/nahlad-sk.mp4 --cover=../videa/secret-history-01/peniaze-z-nicoho/cover-sk.png
```

V cloudovom kontajneri pridaj
`--browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`.

Voiceover sa pridá sám, ak existuje `videa/**/<id-videa>/vo-<jazyk>.mp3`. Bez neho je video tiché a časovanie
je odhad z počtu znakov (`RYCHLOST_RECI` v `src/casovanie.ts`). Písma (Archivo, OFL) sú v `public/fonty/`.

## Súbory

| Súbor | Čo robí |
| --- | --- |
| `src/styl.ts` | tokeny štýlu „Znaky“ (STYL.md) |
| `src/znaky/znaky.tsx` | knižnica piktogramov (človek, kráľ, robotník, zlato, papier, banka, …) |
| `src/zaklad/` | rám scény, popisky, titulky, séria, zdroj, pečiatka, pomocné pohyby |
| `src/casovanie.ts` | čisté časovanie: scény, vety, kúsky titulkov |
| `src/videa/<id-videa>/` | obraz konkrétneho videa (`sceny.tsx`) a kompozícia s coverom (`Video.tsx`) |
| `src/Root.tsx` | registrácia kompozícií |

## Nové video

1. `videa/<slug>/<id-videa>/text.json`: titul, séria, zdroj, popisky a scény s textom hlasu SK/EN.
2. `src/videa/<id-videa>/sceny.tsx`: pre každé `id` scény komponent; pohyby viaž na začiatky viet `v(i)`.
3. Zaregistruj kompozíciu `<id-videa>` a still `<id-videa>-cover` v `src/Root.tsx`.
