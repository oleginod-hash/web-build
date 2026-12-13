import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { rozdelTitulok, textPeciatky, type Jazyk, type TypPeciatky } from "../logika";
import { farby, format, papier, pismo } from "../styl";

const { hore, dole, bok } = format.bezpecnaZona;

/** Podtitulky v spodnej tretine nad bezpečnou zónou; kľúčové slovo (*slovo*) v accent-1. */
export const Podtitulok: React.FC<{ text: string }> = ({ text }) => (
  <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", padding: `0 ${bok}px ${dole + 260}px` }}>
    <div
      style={{
        fontFamily: pismo.podtitulky.rodina,
        fontSize: pismo.podtitulky.velkost,
        fontWeight: pismo.podtitulky.vaha,
        color: pismo.podtitulky.farba,
        textAlign: "center",
        lineHeight: 1.15,
        textShadow: papier.tienTextu,
        background: farby.bgDark,
        borderRadius: 14,
        padding: "8px 22px",
        boxShadow: papier.tienVrstvy,
      }}
    >
      {rozdelTitulok(text).map((c, i) => (
        <span key={i} style={c.kluc ? { color: farby.accent1 } : undefined}>
          {c.text}
        </span>
      ))}
    </div>
  </AbsoluteFill>
);

/** Pečiatka TEÓRIA / PREDIKCIA / VÝKLAD v pravom hornom rohu (STYL.md §5, §8). */
export const Peciatka: React.FC<{ typ: TypPeciatky; jazyk: Jazyk }> = ({ typ, jazyk }) => {
  const frame = useCurrentFrame();
  const mierka = interpolate(frame, [0, 6], [1.4, 1], { extrapolateRight: "clamp" });
  const opacity = interpolate(frame, [0, 3], [0, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ alignItems: "flex-end", padding: `${hore + 70}px ${bok}px 0` }}>
      <div
        style={{
          fontFamily: pismo.peciatka.rodina,
          fontSize: pismo.peciatka.velkost,
          fontWeight: pismo.peciatka.vaha,
          color: farby.stamp,
          border: `6px solid ${farby.stamp}`,
          background: farby.bgLight,
          borderRadius: 10,
          padding: "6px 18px",
          letterSpacing: 2,
          transform: `rotate(-6deg) scale(${mierka})`,
          opacity,
        }}
      >
        {textPeciatky(typ, jazyk)}
      </div>
    </AbsoluteFill>
  );
};

/** Štítok série hore a štítok zdroja dole, oba vnútri bezpečnej zóny. */
export const StitkySerieAZdroja: React.FC<{ seria: string; zdroj: string }> = ({ seria, zdroj }) => (
  <AbsoluteFill style={{ justifyContent: "space-between", padding: `${hore}px ${bok}px ${dole}px` }}>
    <div
      style={{
        fontFamily: pismo.seria.rodina,
        fontSize: pismo.seria.velkost,
        fontWeight: pismo.seria.vaha,
        color: pismo.seria.farba,
        letterSpacing: 1,
        alignSelf: "flex-start",
        background: farby.bgDark,
        borderRadius: 10,
        padding: "6px 16px",
        boxShadow: papier.tienVrstvy,
      }}
    >
      {seria}
    </div>
    <div
      style={{
        fontFamily: pismo.zdroj.rodina,
        fontSize: pismo.zdroj.velkost,
        fontWeight: pismo.zdroj.vaha,
        color: pismo.zdroj.farba,
        opacity: 0.85,
        textAlign: "center",
        textShadow: papier.tienTextu,
      }}
    >
      {zdroj}
    </div>
  </AbsoluteFill>
);
