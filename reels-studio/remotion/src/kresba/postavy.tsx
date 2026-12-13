import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { farby } from "../styl";
import { FILTER_PAPIER } from "./papier";

// Komparz: siluety z krémového papiera bez tvárí (STYL.md §4). Súradnice: chodidlá na y = 0, výška ~200.

type Poza = { krok: number; ruky: "nesie" | "prazdne" | "dole" };

/** Jeden človek. `krok` −1…1 rozkýve nohy a ruky pri chôdzi. */
export const Clovek: React.FC<{ x: number; poza: Poza; farba?: string }> = ({ x, poza, farba = farby.bgLight }) => {
  const k = poza.krok;
  const noha = (uhol: number, dx: number) => (
    <rect x={dx - 9} y={-72} width={18} height={74} rx={7} fill={farba} transform={`rotate(${uhol} ${dx} -70)`} />
  );
  const ruka = (uhol: number, dx: number) => (
    <rect x={dx - 8} y={-158} width={16} height={70} rx={7} fill={farba} transform={`rotate(${uhol} ${dx} -156)`} />
  );
  return (
    <g transform={`translate(${x} 0)`}>
      {noha(18 * k, -10)}
      {noha(-18 * k, 10)}
      <path d="M-26,-162 L26,-162 L30,-66 L-30,-66 Z" fill={farba} />
      <circle cx={0} cy={-186} r={21} fill={farba} />
      {poza.ruky === "nesie" ? (
        <>
          {ruka(-70, 18)}
          <rect x={30} y={-150} width={58} height={36} rx={4} fill={farby.accent2} />
          <rect x={52} y={-150} width={10} height={36} fill={farby.accent1} />
        </>
      ) : poza.ruky === "prazdne" ? (
        <>
          {ruka(-120, -20)}
          {ruka(120, 20)}
        </>
      ) : (
        <>
          {ruka(-15 * k, -24)}
          {ruka(15 * k, 24)}
        </>
      )}
    </g>
  );
};

/** Skupina štyroch ľudí, ktorí kráčajú (s peniazmi alebo s prázdnymi rukami). viewBox 520×260. */
export const Dav: React.FC<{ ruky: "nesie" | "prazdne" }> = ({ ruky }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const kraca = ruky === "nesie";
  return (
    <svg viewBox="-10 -250 520 260" width="100%" height="100%" overflow="visible">
      <g filter={FILTER_PAPIER}>
        {[60, 180, 300, 420].map((x, i) => (
          <g key={x} transform={`translate(0 ${i % 2 === 0 ? 0 : 10}) scale(${i % 2 === 0 ? 1 : 0.94})`}>
            <Clovek x={x} poza={{ krok: kraca ? Math.sin(t * 7 + i * 1.3) : 0, ruky }} />
          </g>
        ))}
      </g>
    </svg>
  );
};

/** Osamelý sediaci človek so sklonenou hlavou. viewBox 220×200. */
export const ClovekSediaci: React.FC = () => (
  <svg viewBox="-110 -190 220 200" width="100%" height="100%" overflow="visible">
    <g filter={FILTER_PAPIER} fill={farby.bgLight}>
      <path d="M-60,0 L-60,-40 L40,-40 L60,0 Z" />
      <path d="M-50,-40 Q-60,-120 -20,-140 L20,-130 Q10,-80 20,-40 Z" />
      <circle cx={10} cy={-140} r={22} />
      <rect x={10} y={-100} width={60} height={16} rx={7} transform="rotate(30 10 -100)" />
    </g>
  </svg>
);
