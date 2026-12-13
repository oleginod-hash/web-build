# Reels Studio – ako začať

## 1. Inštalácia (raz)
1. Nainštaluj **Node.js 20 alebo novší** (nodejs.org, verzia LTS).
2. Nainštaluj **Claude Code** podľa návodu na claude.com/claude-code.
3. Rozbaľ tento priečinok kamkoľvek, napr. `Dokumenty/reels-studio`.
4. V termináli: `cd` do priečinka a spusti `claude`.

## 2. Prvé spustenie (v Claude Code)
1. `/zacni` – vytvorí Remotion projekt a šablónu reelu.
2. `/navrhni-styl` – dostaneš 3 vizuálne smery. Vyber jeden, štýl sa zamkne.
   Voliteľne pred tým vlož do `styl/referencie/` obrázky, ktoré sa ti páčia.
3. V Recrafte si podľa výsledných promptov vytvor custom style a postavu. Obrázky ulož do
   `styl/referencie/` a `assets/postavy/`.

## 3. Každá prednáška
1. Vlož prepis do `prepisy/` (8 prepisov už tam je).
2. `/spracuj-video prepisy/secret-history-01.txt` → analýza, scenáre, zábery, prompty.
3. Vygeneruj nové assety v Recrafte → `assets/…`, AI klipy v Higgsfielde → `assets/klipy/`.
4. Nahovor alebo vygeneruj voiceover → `videa/<slug>/reel-NN/vo-sk.mp3` (a `vo-en.mp3`).
5. `/renderuj secret-history-01/reel-01 sk`
6. `/naplanuj` → `plan/kalendar.md`

## Agenti
| Agent | Úloha |
| --- | --- |
| analytik | Koľko reelov sa dá z prednášky spraviť, časové značky, skóre, diely série |
| scenarista | Voiceover SK/EN, scény, popis, cover |
| vizualny-straznik | Štýl (návrh a zámok), presné zábery, prompty, kontrola štýlu |
| planovac | Kalendár zverejňovania podľa sérií a jazykov |

Pravidlá obsahu a štýlu sú v `CLAUDE.md` a `styl/STYL.md`. Claude Code ich číta automaticky.
