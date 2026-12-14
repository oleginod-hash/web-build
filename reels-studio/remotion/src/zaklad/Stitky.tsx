// Stále prvky nad obrazom: séria, zdroj, titulky a pečiatka TEÓRIA (STYL.md §5, §7).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { farby, format, pismo, rozlozenie } from "../styl";

const { hore, bok } = format.bezpecnaZona;

export const Seria: React.FC<{ text: string }> = ({ text }) => (
  <AbsoluteFill style={{ padding: `${hore + 10}px ${bok}px 0` }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{ width: 18, height: 24, borderRadius: 3, background: farby.slub }} />
      <div
        style={{
          fontFamily: pismo.seria.rodina,
          fontWeight: pismo.seria.vaha,
          fontSize: pismo.seria.velkost,
          color: pismo.seria.farba,
          letterSpacing: 2,
          textTransform: "uppercase",
        }}
      >
        {text}
      </div>
    </div>
  </AbsoluteFill>
);

export const Zdroj: React.FC<{ text: string }> = ({ text }) => (
  <AbsoluteFill style={{ top: rozlozenie.zdrojY, alignItems: "center" }}>
    <div
      style={{
        fontFamily: pismo.zdroj.rodina,
        fontWeight: pismo.zdroj.vaha,
        fontSize: pismo.zdroj.velkost,
        color: pismo.zdroj.farba,
        opacity: 0.6,
      }}
    >
      {text}
    </div>
  </AbsoluteFill>
);

/** Jeden kúsok titulkov; zobrazuje sa v Sequence s dĺžkou kúsku. */
export const Titulok: React.FC<{ text: string }> = ({ text }) => {
  const f = useCurrentFrame();
  const posun = interpolate(f, [0, 4], [10, 0], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ top: rozlozenie.titulkyStred - 45, height: 90, alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          fontFamily: pismo.titulky.rodina,
          fontWeight: pismo.titulky.vaha,
          fontSize: pismo.titulky.velkost,
          color: pismo.titulky.farba,
          transform: `translateY(${posun}px)`,
          textAlign: "center",
          padding: `0 ${bok}px`,
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

export const Peciatka: React.FC<{ text: string }> = ({ text }) => {
  const f = useCurrentFrame();
  const mierka = interpolate(f, [0, 6], [1.4, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ alignItems: "flex-end", padding: `${hore + 70}px ${bok}px 0` }}>
      <div
        style={{
          fontFamily: pismo.peciatka.rodina,
          fontSize: pismo.peciatka.velkost,
          color: pismo.peciatka.farba,
          border: `5px solid ${farby.riziko}`,
          borderRadius: 8,
          padding: "4px 16px",
          letterSpacing: 3,
          transform: `rotate(-6deg) scale(${mierka})`,
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};
