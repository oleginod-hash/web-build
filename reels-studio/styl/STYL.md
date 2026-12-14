# STYL.md – štýlová príručka kanála

> Stav: platí štýl **„Znaky“** (14. 12. 2026). Papierové divadlo je zrušené.
> Kód štýlu: `remotion/src/styl.ts` (tokeny), `remotion/src/znaky/` (znaky), `remotion/src/zaklad/` (rám, titulky, štítky).

## 1. Princíp
Jednoduché ploché piktogramy na jednom stálom pozadí. Obraz nevyzdobuje vetu, ale ukazuje myšlienku:
množstvo sa ukazuje počtom znakov, význam farbou, zmena pohybom. Bez rozprávača a sprievodnej postavy.

## 2. Formát
- 1080×1920, 30 fps; bezpečná zóna 150 px zhora, 170 px zdola, 60 px po stranách
- Dĺžka videa 1:30 až 3:00

## 3. Farby (každá má jeden význam)
| Token | Hex | Význam |
| --- | --- | --- |
| pozadie | `#ECE7DE` | jediné pozadie všetkých videí |
| ink | `#1F1F24` | ľudia, budovy, predmety, text |
| tlmena | `#BDB5A8` | vedľajšie veci, zem, neaktívne prvky |
| zlato | `#D39B1F` | skutočná hodnota: zlato, práca |
| slub | `#33698C` | sľub: papierové peniaze, úvery, zmluvy |
| riziko | `#C23B2A` | hrozba, strata, pečiatka TEÓRIA |
Iné farby sa nepoužívajú. Farba sa nepoužije mimo svojho významu.

## 4. Znaky a kompozícia
- Ploché tvary bez obrysov, tieňov a textúr. Ľudia bez tvárí (hlava, telo, nohy).
- Čiara zeme na y = 1250 je v každom zábere; znaky na nej stoja.
- Každý znak sa kreslí raz v knižnici a potom sa opakovane používa.
- Text v obraze iba ako krátky popisok alebo číslo (napr. „ZLATO 5“, „ITÁLIA“), nikdy celá veta.

## 5. Písmo
| Úloha | Font | Veľkosť | Farba |
| --- | --- | --- | --- |
| Titulky | Archivo 800 | 58 px | ink, stred y = 1480 |
| Popisok v obraze | Archivo Black | 44 px | podľa významu |
| Číslo v obraze | Archivo Black | 150 px | podľa významu |
| Titul (cover) | Archivo Black | 120 px | ink |
| Séria | Archivo 800 | 30 px | ink, modrý štvorček |
| Zdroj | Archivo 600 | 24 px | ink, 60 % |
| Pečiatka | Archivo Black | 42 px | riziko, rámik |

## 6. Pohyb
- Znaky prichádzajú pružne (spring: tlmenie 14, tuhosť 170), presuny s easingom `cubic-bezier(0.45, 0, 0.55, 1)`.
- Žiadna kamera: obraz stojí, hýbu sa znaky.
- Medzi scénami krátke prelínanie cez pozadie (10 snímok).
- Pohyby sa viažu na začiatky viet hlasu, takže každý jazyk má vlastné časovanie.

## 7. Štítky
- **Séria:** „<NÁZOV SÉRIE> · <N>. časť“ / „<SERIES> · Part <N>“, vľavo hore.
- **Zdroj:** „Prof. Jiang Xueqin · Predictive History · <séria> #<n>“ (+ dátum prednášky pri geopolitike), dole.
- **Pečiatky:** TEÓRIA / PREDIKCIA / VÝKLAD (EN: THEORY / PREDICTION / INTERPRETATION), vpravo hore.
- **Cover:** titul hore, pod ním hlavný znak videa.
- **Vodoznak:** OTVORENÉ (závisí od názvu kanála)

## 8. Zvuk
- Voiceover: OTVORENÉ (nástroj, hlas SK, hlas EN). Súbor `vo-<jazyk>.mp3` v priečinku videa.
- Hudba: OTVORENÉ

## 9. Zakázané
- Fotorealizmus, 3D, tiene, textúry, generované obrázky a AI klipy
- Podobizne skutočných ľudí (prednášajúci sa nekreslí)
- Nitky, bábkari a ruky ťahajúce za nitky pri ľuďoch, inštitúciách alebo skupinách
- Náboženské symboly alebo etnické znaky v scénach o peniazoch, bankách a moci
- Logá a rozpoznateľné budovy skutočných bánk, firiem a inštitúcií

## História zmien
- 13. 12. 2026 – papierové divadlo (smer C), potom bez rozprávača a „všetko kódom“.
- 14. 12. 2026 – na žiadosť používateľa zrušené papierové divadlo; nový štýl „Znaky“.
