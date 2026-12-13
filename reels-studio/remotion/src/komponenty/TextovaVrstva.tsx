import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { intervalSnimok, type Jazyk, type TextVObraze } from "../logika";
import { format, pismo, pohyb } from "../styl";

const Obsah: React.FC<{ text: TextVObraze; jazyk: Jazyk }> = ({ text, jazyk }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const n = Math.min(pohyb.nabehTextu, Math.floor(durationInFrames / 2));
  const opacity =
    n > 0
      ? interpolate(frame, [0, n, durationInFrames - n, durationInFrames], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const s = text.sablona === "nadpis" ? pismo.titulok : pismo.textVObraze;
  const { hore, bok } = format.bezpecnaZona;
  return (
    <AbsoluteFill
      style={{
        justifyContent: text.sablona === "nadpis" ? "flex-start" : "center",
        alignItems: "center",
        padding: `${hore + 120}px ${bok}px 0`,
        opacity,
      }}
    >
      <div
        style={{
          fontFamily: s.rodina,
          fontSize: s.velkost,
          fontWeight: s.vaha,
          color: s.farba,
          textAlign: "center",
          lineHeight: 1.1,
        }}
      >
        {text.text[jazyk]}
      </div>
    </AbsoluteFill>
  );
};

/** Text v obraze (STYL.md §5). Časy sú relatívne k záberu; bez nich platí celý záber. */
export const TextovaVrstva: React.FC<{ text: TextVObraze; jazyk: Jazyk }> = ({ text, jazyk }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const zaciatok = text.zaciatok ?? 0;
  const koniec = text.koniec ?? durationInFrames / fps;
  const { od, trvanie } = intervalSnimok(zaciatok, koniec, fps);
  return (
    <Sequence from={od} durationInFrames={trvanie} layout="none" name={`text: ${text.text[jazyk]}`}>
      <Obsah text={text} jazyk={jazyk} />
    </Sequence>
  );
};
