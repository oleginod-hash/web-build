Prvé spustenie projektu. Urob postupne a po každom kroku krátko povedz, čo sa stalo:

1. Skontroluj, či je nainštalovaný Node.js 20+ (`node -v`). Ak nie, povedz používateľovi, ako ho nainštalovať, a skonči.
2. Ak priečinok `remotion/` neexistuje, vytvor Remotion projekt: `npx create-video@latest --yes --blank remotion`.
3. V `remotion/` pridaj Remotion skills pre Claude Code: `npx remotion skills add`.
4. V `remotion/src/` vytvor kostru šablóny `Reel` (1080×1920, 30 fps), ktorá načíta `scena.json` a vykreslí:
   zábery (obrázok / SVG / video klip), pohyb kamery podľa kódov K1–K6, podtitulky, pečiatku, štítok zdroja,
   štítok série. Všetky farby a fonty berie zo súboru `remotion/src/styl.ts` (zatiaľ zástupné hodnoty).
5. Over, že `npx remotion studio` v `remotion/` beží, a vyrenderuj testovacie 3-sekundové video do `videa/_test/`.
6. Na konci vypíš: čo je hotové a že ďalší krok je `/navrhni-styl`.
