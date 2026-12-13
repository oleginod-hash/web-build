import React from "react";
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { intervalSnimok, type Jazyk, type TextVObraze } from "../logika";
import { format, papier, pismo, pohyb } from "../styl";

/** Text na krémovom papierovom štítku (STYL.md §5): nikdy nie priamo na obraze. */
export const PapierovyStitok: React.FC<{
  text: string;
  styl: { rodina: string; velkost: number; vaha: number; farba: string };
}> = ({ text, styl }) => (
  <div
    style={{
      background: papier.stitok.farba,
      borderRadius: papier.stitok.polomer,
      padding: papier.stitok.odsadenie,
      boxShadow: papier.tienVrstvy,
      fontFamily: styl.rodina,
      fontSize: styl.velkost,
      fontWeight: styl.vaha,
      color: styl.farba,
      textAlign: "center",
      lineHeight: 1.08,
      maxWidth: format.sirka - 2 * format.bezpecnaZona.bok,
    }}
  >
    {text}
  </div>
);

const Obsah: React.FC<{ text: TextVObraze; jazyk: Jazyk }> = ({ text, jazyk }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const n = Math.min(pohyb.nabehTextu, Math.floor(durationInFrames / 2));
  const nabeh = spring({ frame, fps, config: pohyb.spring });
  const zanik =
    n > 0
      ? interpolate(frame, [durationInFrames - n, durationInFrames], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const s = text.sablona === "nadpis" ? pismo.titulok : pismo.textVObraze;
  const { hore, bok } = format.bezpecnaZona;
  return (
    <AbsoluteFill
      style={{
        // Kompozícia: text hore, obraz v strede (podlaha kresieb je na y = 1300), titulky dole.
        justifyContent: "flex-start",
        alignItems: "center",
        padding: `${hore + (text.sablona === "nadpis" ? 110 : 330)}px ${bok}px 0`,
        opacity: zanik,
      }}
    >
      <div style={{ transform: `translateY(${(1 - nabeh) * 40}px) scale(${0.9 + 0.1 * nabeh})`, opacity: Math.min(1, nabeh * 1.5) }}>
        <PapierovyStitok text={text.text[jazyk]} styl={s} />
      </div>
    </AbsoluteFill>
  );
};

/** Text v obraze. Časy sú relatívne k záberu; bez nich platí celý záber. */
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
