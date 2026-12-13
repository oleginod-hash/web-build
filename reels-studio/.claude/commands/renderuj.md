Vyrenderuj reel: $ARGUMENTS (napr. `secret-history-01/reel-02 sk`).

1. Skontroluj, či existujú všetky assety a klipy uvedené v `scena.json`. Chýbajúce vypíš a skonči.
2. Skontroluj voiceover v `videa/<slug>/reel-NN/vo-<jazyk>.mp3`. Ak chýba, skonči a povedz, ktorý text treba nahovoriť.
3. Dorovnaj časy záberov podľa dĺžky voiceoveru (podtitulky podľa časovania slov, ak je k dispozícii).
4. Vyrenderuj cez Remotion do `videa/<slug>/reel-NN/render-<jazyk>.mp4` a cover do `cover-<jazyk>.png`.
5. Pozri si 4 snímky z renderu (0 s, 3 s, stred, koniec) a skontroluj ich proti STYL.md. Problémy oprav a renderuj znova.
