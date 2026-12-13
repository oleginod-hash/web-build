# Remotion – šablóna `Reel`

Kompozícia `Reel` (1080×1920, 30 fps) vykreslí reel zo súboru `scena.json`.
Farby, písma, veľkosti a easing berie iba zo `src/styl.ts` (tokeny zo `styl/STYL.md`).

## Príkazy (v priečinku `remotion/`)

```bash
npm run dev                                   # Studio, predtým zrkadlí ../assets a voiceovery do public/
npm run render -- ../videa/<slug>/reel-NN/scena.json sk ../videa/<slug>/reel-NN/render-sk.mp4
npm test                                      # testy logiky (validácia, časovanie, kamera)
npm run lint                                  # eslint + typová kontrola
```

`npm run render` overí, že existujú všetky assety a voiceover, a až potom renderuje.
Ďalšie prepínače idú za výstupný súbor (napr. `--frames=0-89`).

- `--animatik` – chýbajúce assety nahradí papierovou kartou s popisom záberu, chýbajúci voiceover a zvuky vynechá.
  Slúži na kontrolu strihu a časovania skôr, ako sa minú kredity v Recrafte a Higgsfielde.
- `--cover=<súbor.png>` – po videu vyrenderuje aj cover (kompozícia `Cover`).

Písma (Archivo, Archivo Black, licencia OFL) sú v `public/fonty/`, render nepotrebuje internet.

## Súbory

| Súbor | Čo robí |
| --- | --- |
| `src/styl.ts` | tokeny vizuálu zo zamknutého STYL.md (farby, písma, tiene, pohyb, kamera) |
| `src/logika.ts` | typy a validácia `scena.json`, časovanie, kamera K1–K6, texty štítkov |
| `src/Reel.tsx` | kompozícia: zábery, štítky série a zdroja, pečiatky, podtitulky, voiceover |
| `src/Cover.tsx` | cover podľa STYL.md §8 |
| `src/komponenty/` | záber (pozadie, vrstvy, objekty, kamera), textová vrstva na papierovom štítku, štítky, opona |
| `scripts/sync-public.mjs` | zrkadlí `../assets` → `public/assets`, `../videa/**/*.mp3` → `public/videa` |
| `scripts/render.mjs` | render jednej scény v jednom jazyku |
| `public/_test/` | zástupné testovacie súbory pre `videa/_test/scena.json` |

## Formát `scena.json` (verzia 1)

Všetky časy sú v sekundách. Cesty k súborom sú relatívne k `public/`, teda `assets/…` alebo
`videa/<slug>/reel-NN/vo-sk.mp3` (zrkadlo zo zdrojových priečinkov). Absolútne cesty a `..` sú zakázané.

```jsonc
{
  "verzia": 1,
  "jazyk": "sk",                    // predvolený jazyk; render ho prepíše
  "trvanie": 60,                    // dĺžka reelu
  "seria": { "nazov": { "sk": "Tajné dejiny", "en": "Secret History" }, "diel": 1 },
  "zdroj": { "datumPrednasky": "12. 3. 2025" },        // voliteľné; povinné pri geopolitike
  "peciatky": [{ "typ": "TEORIA", "zaciatok": 15, "koniec": 48 }],   // TEORIA / PREDIKCIA / VYKLAD
  "podtitulky": {
    "sk": [{ "zaciatok": 0, "koniec": 0.8, "text": "kto napísal *dejiny*" }],   // *slovo* = accent-1
    "en": [{ "zaciatok": 0, "koniec": 0.8, "text": "who wrote *history*" }]
  },
  "vo": { "sk": "videa/secret-history-01/reel-01/vo-sk.mp3", "en": "videa/secret-history-01/reel-01/vo-en.mp3" },
  "prechody": [{ "typ": "opona", "zaciatok": 14.1, "zvuk": "assets/zvuk/opona.mp3" }],   // trvá 1 s
  "cover": { "titulok": { "sk": "…", "en": "…" }, "pozadie": "assets/pozadia/javisko-otvorene.png",
             "postava": "assets/postavy/rozpravac-ukazuje.png" },
  "zabery": [
    { "id": "R01-S1-Z1", "zaciatok": 0, "koniec": 3, "typ": "REMOTION", "kamera": "K2",
      "asset": "assets/pozadia/trezor.png", "popis": "čo je v zábere (ukáže sa v animatiku)",
      "objekty": [{ "asset": "assets/objekty/kopka-penazi.png", "x": 330, "y": 1180, "sirka": 220,
                    "doX": 780, "doY": 1250, "zaciatok": 0.3 }],
      "texty": [{ "sablona": "nadpis", "text": { "sk": "…", "en": "…" }, "zaciatok": 0.2, "koniec": 2.8 }] },
    { "id": "R01-S2-Z1", "zaciatok": 3, "koniec": 7, "typ": "REMOTION", "kamera": "K3",
      "vrstvy": [{ "asset": "assets/pozadia/a.png", "hlbka": 0 },
                 { "asset": "assets/objekty/b.png", "hlbka": 1, "umiestnenie": { "x": 300, "y": 1150, "sirka": 280 } },
                 { "asset": "assets/postavy/c.png", "hlbka": 2, "umiestnenie": { "x": 760, "y": 1200, "sirka": 420 } }] },
    { "id": "R01-S2-Z2", "zaciatok": 7, "koniec": 12, "typ": "AI", "kamera": "K5",
      "asset": "assets/klipy/R01-S2-Z2.mp4" }
  ]
}
```

Pravidlá, ktoré šablóna vynucuje (neplatná scéna sa nevyrenderuje a vypíše všetky chyby naraz):

- kamera iba K1–K6; K5 iba pri type `AI`; AI záber iba K1 alebo K5 a vždy s video klipom,
- K3 má presne 3 `vrstvy` s hĺbkami 0, 1, 2 (zadná → predná) a žiadny `asset`, ostatné kódy majú `asset`,
- zábery sa neprekrývajú (medzera ukáže `bg-dark`), všetky časy ležia v 0–`trvanie`,
- texty záberu majú časy relatívne k záberu; bez nich platia celý záber,
- text sa do AI klipu nenapaľuje, ide ako Remotion vrstva nad ním (`texty`); AI záber nemá `objekty`,
- `objekty` a `umiestnenie`: `x`, `y` je stred v px rámu 1080×1920, `sirka` v px; objekt príde s pruženým nábehom
  a voliteľne sa presunie do `doX`, `doY`; časy objektu sú relatívne k záberu. Pri K3 sa objekty hýbu s prednou vrstvou,
- prechod je iba `opona` (STYL.md §7), trvá 1 s.

Štítok série: „NÁZOV · N. časť“ / „NAME · Part N“. Štítok zdroja:
„Prof. Jiang Xueqin · Predictive History · <séria> #<n>“ a pri vyplnenom dátume „· prednáška <dátum>“.
