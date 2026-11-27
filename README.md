# web-build

Repozitár s `CLAUDE.md` v koreni.

## Krok 2 – Claude Code

1. Otvor terminál v tomto priečinku (`cd web-build`).
2. Spusti nové sedenie: `claude`.
3. Prvá odpoveď má začínať riadkom `[VXNQR]` – rýchla kontrola, že sa `CLAUDE.md` načítal.
4. Potvrdenie: v sedení spusti `/context all` – `CLAUDE.md` musí byť v zozname načítaných súborov.

## Krok 3 – API

`CLAUDE.md` sa posiela v poli `system` na najvyššej úrovni požiadavky. Príklad: `api_example.py`.

```bash
pip install anthropic
export ANTHROPIC_API_KEY=...
python api_example.py "ahoj"
```
