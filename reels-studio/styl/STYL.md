# STYL.md – štýlová príručka kanála

> Stav: **NEZAMKNUTÉ**. Vyplní ju agent `vizualny-straznik` cez `/navrhni-styl` po výbere smeru používateľom.
> Po zamknutí zmeň stav na **ZAMKNUTÉ (dátum)**. Odvtedy sa mení iba cez `/zmen-styl`.

## 1. Identita
- Názov kanála: TBD
- Jedna veta o pocite (napr. „pokojná vesmírna zvedavosť“): TBD
- Stály motív / prostredie, ktoré sa vracia v každom reeli: TBD
- Sprievodná postava (meno, opis, character sheet v `assets/postavy/`): TBD

## 2. Formát
- Rozlíšenie 1080×1920, 30 fps
- Bezpečná zóna: 150 px zhora, 170 px zdola (UI Instagramu), 60 px po stranách
- Dĺžka reelu: 45–75 s (cieľ 60 s)
- Dĺžka záberu: 2–5 s (AI klip max. 5 s, potom strih)

## 3. Farby (tokeny)
| Token | Hex | Použitie |
| --- | --- | --- |
| bg-dark | TBD | pozadie |
| bg-light | TBD | svetlé scény |
| ink | TBD | obrysy, text |
| accent-1 | TBD | kľúčové slová, svetlo |
| accent-2 | TBD | druhý akcent |
| stamp | TBD | pečiatky TEÓRIA / PREDIKCIA / VÝKLAD |
Max. 6 farieb na záber. Iné farby sa nepoužívajú.

## 4. Kresba
- Obrysy: TBD (žiadne / hrúbka px / farba)
- Tiene: TBD (ploché, jeden smer svetla)
- Textúra: TBD (zrno, papier, žiadna)
- Tvary: TBD (zaoblené rohy, geometrické…)
- Prompt štýlu pre Recraft (nemeniť, iba pripájať obsah scény): TBD
- Negatívny prompt: TBD

## 5. Písmo
| Úloha | Font | Veľkosť | Farba | Poloha |
| --- | --- | --- | --- | --- |
| Titulok (cover) | TBD | TBD | TBD | TBD |
| Text v obraze | TBD | TBD | TBD | TBD |
| Podtitulky | TBD | TBD | TBD | spodná tretina nad bezpečnou zónou |
| Pečiatka | TBD | TBD | stamp | pravý horný roh |
| Zdroj | TBD | malé | TBD | spodný okraj |
Podtitulky: 2–3 slová naraz, kľúčové slovo v accent-1.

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
- Easing: TBD
- Podpisový prechod (zlom „bežný pohľad → pohľad prednášky“): TBD
- Bežný strih: TBD

## 8. Šablóny
- **Cover:** TBD (séria · N. časť, titulok, pozícia postavy)
- **Pečiatky:** TEÓRIA / PREDIKCIA / VÝKLAD, rovnaký tvar, farba stamp
- **Zdroj:** „Prof. Jiang Xueqin · Predictive History · <séria> #<n>“
- **Séria:** „<NÁZOV SÉRIE> · <N>. časť“
- **Vodoznak:** TBD

## 9. Zvuk
- Voiceover: TBD (nástroj, hlas SK, hlas EN, tempo ~140 slov/min)
- Hudba: TBD (jeden stály podklad pre sériu)
- Podpisový zvuk pri prechode: TBD

## 10. Zakázané
- Fotorealizmus, 3D render, iné písma a farby ako vyššie
- Text napálený v AI klipe
- Podobizne skutočných ľudí (prednášajúci sa nekreslí)
- Kopírovanie cudzích postáv a štýlov (Kurzgesagt je latka kvality, nie predloha)
