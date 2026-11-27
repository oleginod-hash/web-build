"""Krok 3: CLAUDE.md sa cez API posiela v poli `system` na najvyššej úrovni požiadavky.

Spustenie:
    pip install anthropic
    export ANTHROPIC_API_KEY=...   # kľúč nikdy nedávaj do kódu ani do gitu
    python api_example.py "ahoj"
"""
import sys
from pathlib import Path

import anthropic

SYSTEM = Path(__file__).with_name("CLAUDE.md").read_text(encoding="utf-8")

client = anthropic.Anthropic()  # kľúč berie z ANTHROPIC_API_KEY

odpoved = client.messages.create(
    model="claude-opus-5-5",
    max_tokens=1024,
    system=SYSTEM,  # <- top-level system pole
    messages=[{"role": "user", "content": " ".join(sys.argv[1:]) or "ahoj"}],
)

print(odpoved.content[0].text)
