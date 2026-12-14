// Stály rám: jedno pozadie a čiara zeme v každom zábere (STYL.md §4).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { farby, format, pohyb, rozlozenie } from "../styl";

/** Scéna je jedno SVG 1080×1920. Na začiatku a konci sa krátko prelína cez pozadie. */
export const Ram: React.FC<{ trvanie: number; zem?: boolean; children: React.ReactNode }> = ({ trvanie, zem = true, children }) => {
  const f = useCurrentFrame();
  const opacity = interpolate(f, [0, pohyb.prechod, trvanie - pohyb.prechod, trvanie], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${format.sirka} ${format.vyska}`} width={format.sirka} height={format.vyska}>
        <g opacity={opacity}>
          {zem && <rect x={60} y={rozlozenie.zem} width={960} height={6} rx={3} fill={farby.tlmena} />}
          {children}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Popisok v obraze (iba krátke slová a čísla, STYL.md §5). */
export const Popisok: React.FC<{
  x: number;
  y: number;
  text: string;
  farba?: string;
  velkost?: number;
  opacity?: number;
  zarovnanie?: "start" | "middle" | "end";
}> = ({ x, y, text, farba = farby.ink, velkost, opacity = 1, zarovnanie = "middle" }) => (
  <text
    x={x}
    y={y}
    textAnchor={zarovnanie}
    fontFamily="Archivo Black"
    fontSize={velkost ?? 44}
    fill={farba}
    opacity={opacity}
    letterSpacing={1}
  >
    {text}
  </text>
);
