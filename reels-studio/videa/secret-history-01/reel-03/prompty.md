# Reel 03 – prompty

Každý prompt pre Recraft = **prompt štýlu** + obsah. Negatívny prompt je vždy rovnaký. Oba sú zo `styl/STYL.md` §4, nemeniť.

**Prompt štýlu (vlož pred každý obsah):**
```
layered paper cut-out 2D illustration, simplified hand-cut rounded shapes, visible slightly rough paper edges, soft short drop shadow under each layer, light from above, matte paper and cardboard texture, maximum 5 paper layers, flat even lighting, warm theatre palette dark stage #2B2522, cream paper #F2E8D5, ink #1E1A17, mustard #E3A72F, sage #7E9A7A, brick red #B83A2E, no other colors
```

**Negatívny prompt:**
```
photorealistic, 3D render, photograph, depth of field, blur, bokeh, spotlight beams, glossy, gradients, neon, text, letters, numbers, watermark, logo, realistic faces, puppet strings, marionette strings, puppeteer hands, ornate details
```

Postup v Recrafte: najprv vytvor **custom style** z `styl/referencie/c-divadlo-01.webp` (a ďalších schválených obrázkov), potom generuj všetko v ňom.
Pozadia exportuj ako PNG v pomere 9:16 (aspoň 1080×1920). Objekty a postavy generuj na čistom krémovom pozadí a odstráň pozadie (Remove background) → PNG s priehľadnosťou.
Rozprávača generuj vždy s rovnakým popisom postavy (nižšie), ideálne z character sheetu ako referencie.

## Nové assety (Recraft) – 15 súborov

Tieto assety sú prvé pre kanál a väčšina sa bude opakovať v ďalších reeloch (javisko, zákulisie, Rozprávač, kôpka peňazí, trezor).

### Postava (opakovane používaná)
**Popis Rozprávača (vždy rovnaký):** `an elderly paper cut-out narrator man with messy white hair, big round dark glasses, sage green scarf, brown tweed vest over a cream shirt, brown trousers, simple friendly face with dot eyes, full body, standing`

| Súbor | Obsah (pripoj za prompt štýlu) |
| --- | --- |
| `assets/postavy/rozpravac-sheet.png` | `character sheet of [popis Rozprávača], front view, three-quarter view, side view, back view, plain cream background` – iba referencia, v reeli sa nepoužíva |
| `assets/postavy/rozpravac-ukazuje.png` | `[popis Rozprávača], pointing with one arm to the side, open hand, plain cream background` |
| `assets/postavy/rozpravac-prekvapeny.png` | `[popis Rozprávača], surprised, both hands raised near the face, eyebrows up, plain cream background` |
| `assets/postavy/rozpravac-zamysleny.png` | `[popis Rozprávača], thinking, one hand on chin, looking up, plain cream background` |
| `assets/postavy/komparz-vkladatelia.png` | `group of four faceless cream paper silhouettes of ordinary people walking, each holding a small bundle of paper money, plain dark background` |

### Pozadia
| Súbor | Obsah |
| --- | --- |
| `assets/pozadia/javisko-otvorene.png` | `small paper theatre stage seen from the front, brick red curtains pulled open to the sides, mustard proscenium arch, empty wooden stage floor, dark backdrop, vertical 9:16, empty` |
| `assets/pozadia/trezor.png` | `interior of a simple paper bank vault built as a stage set, round vault door open at the back, empty paper shelves, cream and dark brown, vertical 9:16, empty, no people` |
| `assets/pozadia/zakulisie.png` | `the same paper bank vault stage set seen from behind, backstage view, back sides of cardboard flats with wooden braces and tape, ropes, pulleys and sandbag counterweights, warm work light, vertical 9:16, empty, no people` |
| `assets/pozadia/mesto-vystavba.png` | `paper cut-out city under construction, tall generic skyscrapers, construction cranes, new roads and bridges in layers, dark sky, vertical 9:16, tall composition, no people, no flags, no signs` |

### Objekty (PNG s priehľadnosťou)
| Súbor | Obsah |
| --- | --- |
| `assets/objekty/kopka-penazi.png` | `a neat stack of generic paper banknotes tied with a mustard band, no symbols, no numbers, isolated on plain cream background` |
| `assets/objekty/restauracia.png` | `small paper restaurant facade with a striped awning and a door, generic, no sign, isolated on plain cream background` |
| `assets/objekty/ucebnica.png` | `a thick open paper textbook with blank pages and a simple bar chart drawn as shapes, no letters, isolated on plain cream background` |
| `assets/objekty/banka-fasada.png` | `a generic paper bank building facade with columns and steps, no logo, no sign, no flags, isolated on plain cream background` |
| `assets/objekty/mrakodrap.png` | `a tall generic paper skyscraper with simple window grid, isolated on plain cream background` |
| `assets/objekty/zeriav.png` | `a paper construction tower crane lifting a steel beam, isolated on plain cream background` |

### Zvuk
| Súbor | Obsah |
| --- | --- |
| `assets/zvuk/opona.mp3` | krátky zvuk zaťahovanej opony (~1 s); zo zvukovej knižnice s licenciou na komerčné použitie |

## AI zábery (Higgsfield, image-to-video) – 2 klipy

Prvá snímka je vždy obrázok z Recraftu v zamknutom štýle. Najprv vygeneruj prvú snímku v Recrafte (prompt štýlu + obsah), potom ju nahraj do Higgsfieldu.
Kamera slovami z K-kódu (STYL.md §6). Text v klipe nikdy.

### R03-S1-Z1 – Rozprávač sa pýta (3 s, K1)
- **Prvá snímka (Recraft):** `assets/klipy/R03-S1-Z1-prva-snimka.png` – `[popis Rozprávača] standing in the center of a small paper theatre stage with brick red curtains open, shrugging with both palms up, questioning expression, vertical 9:16`
- **Prompt pohybu (Higgsfield):** `static shot. the paper cut-out narrator shrugs his shoulders and opens both hands outward in a questioning gesture, small head tilt, paper-like stop-motion movement, the stage and curtains stay still, no camera movement, no text, no new objects`
- **Dĺžka:** 3 s (ak model ponúka iba 5 s, vygeneruj 5 s a v Remotion sa použijú prvé 3 s)
- **Cieľový súbor:** `assets/klipy/R03-S1-Z1.mp4`

### R03-S7-Z1 – orbit okolo zamysleného Rozprávača (5 s, K5)
- **Prvá snímka (Recraft):** `assets/klipy/R03-S7-Z1-prva-snimka.png` – `[popis Rozprávača] standing on a small paper theatre stage, thinking with one hand on chin, looking up, warm dark backdrop, vertical 9:16`
- **Prompt pohybu (Higgsfield):** `slow orbit around the character. the camera circles halfway around the paper cut-out narrator while he keeps thinking with his hand on his chin and slowly looks up, paper-like stop-motion movement, no text, no new objects`
- **Dĺžka:** 5 s
- **Cieľový súbor:** `assets/klipy/R03-S7-Z1.mp4`

## Voiceover

Text je v `scenar.md` (stĺpce VO SK a VO EN). Hotové súbory ulož ako:
- `videa/secret-history-01/reel-03/vo-sk.mp3`
- `videa/secret-history-01/reel-03/vo-en.mp3`

Nástroj a hlasy sú v STYL.md §9 zatiaľ OTVORENÉ.
