import React from "react";
import { AbsoluteFill } from "remotion";

// Papierový vzhľad (STYL.md §4): nerovný strihaný okraj, krátky tieň zhora, zrno papiera.
// Filtre sú definované raz na snímku (<PapierDefs/>) a kresby sa na ne odkazujú cez id.
export const FILTER_PAPIER = "url(#papier)";
export const FILTER_PAPIER_JEMNY = "url(#papier-jemny)";

export const PapierDefs: React.FC = () => (
  <svg width={0} height={0} style={{ position: "absolute" }} aria-hidden>
    <defs>
      <filter id="papier" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={4} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale={5} xChannelSelector="R" yChannelSelector="G" result="d" />
        <feDropShadow in="d" dx={0} dy={7} stdDeviation={5} floodColor="#000" floodOpacity={0.45} />
      </filter>
      {/* Pre veľké plochy pozadia: menší tieň, aby nestmavil celý obraz. */}
      <filter id="papier-jemny" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={2} seed={7} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale={6} xChannelSelector="R" yChannelSelector="G" result="d" />
        <feDropShadow in="d" dx={0} dy={5} stdDeviation={4} floodColor="#000" floodOpacity={0.35} />
      </filter>
      <filter id="zrno">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={3} seed={9} />
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.10 0" />
      </filter>
    </defs>
  </svg>
);

/** Zrno papiera cez celý obraz (iba tieň, žiadna nová farba). */
export const Zrno: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="none">
      <rect width={1080} height={1920} filter="url(#zrno)" />
    </svg>
  </AbsoluteFill>
);

/** Tmavší odtieň tej istej farby: prekrytie čiernou (STYL.md §3: odtiene iba tieňom). */
export const Tien: React.FC<{ d: string; sila?: number }> = ({ d, sila = 0.2 }) => <path d={d} fill="#000" opacity={sila} />;
