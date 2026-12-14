// Knižnica znakov (STYL.md §4). Ploché piktogramy bez obrysov, každý ukotvený v strede spodnej hrany:
// (x, y) je bod, ktorým znak stojí na zemi. Veľkosti sú v px pri m = 1.
import React from "react";
import { farby } from "../styl";

type Poloha = { x: number; y: number; m?: number; opacity?: number; otocenie?: number };

const Ukotvenie: React.FC<Poloha & { children: React.ReactNode }> = ({ x, y, m = 1, opacity = 1, otocenie = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${otocenie}) scale(${m})`} opacity={opacity}>
    {children}
  </g>
);

/** Človek, výška 150. */
export const Clovek: React.FC<Poloha & { farba?: string }> = ({ farba = farby.ink, ...p }) => (
  <Ukotvenie {...p}>
    <circle cx={0} cy={-128} r={20} fill={farba} />
    <rect x={-27} y={-104} width={54} height={62} rx={14} fill={farba} />
    <rect x={-24} y={-50} width={20} height={50} rx={7} fill={farba} />
    <rect x={4} y={-50} width={20} height={50} rx={7} fill={farba} />
  </Ukotvenie>
);

/** Kráľ: človek so zlatou korunou, výška 166. */
export const Kral: React.FC<Poloha> = (p) => (
  <Ukotvenie {...p}>
    <Clovek x={0} y={0} />
    <polygon points="-20,-144 -20,-162 -10,-153 0,-166 10,-153 20,-162 20,-144" fill={farby.zlato} />
  </Ukotvenie>
);

/** Robotník s krompáčom; uder 0 = krompáč hore, 1 = krompáč dole. */
export const Robotnik: React.FC<Poloha & { uder?: number; farba?: string; farbaNastroja?: string }> = ({
  uder = 0,
  farba = farby.ink,
  farbaNastroja = farby.ink,
  ...p
}) => (
  <Ukotvenie {...p}>
    <Clovek x={0} y={0} farba={farba} />
    <g transform={`translate(18 -92) rotate(${-50 + uder * 95})`}>
      <rect x={-4} y={-6} width={86} height={9} rx={4} fill={farbaNastroja} />
      <path d="M 70 -34 Q 98 -6 86 30 L 78 30 Q 84 0 62 -28 Z" fill={farbaNastroja} />
    </g>
  </Ukotvenie>
);

/** Zlatá tehla, šírka 80, výška 30. */
export const Zlato: React.FC<Poloha> = (p) => (
  <Ukotvenie {...p}>
    <polygon points="-40,0 40,0 30,-30 -30,-30" fill={farby.zlato} />
    <polygon points="-24,-24 24,-24 27,-18 -27,-18" fill={farby.pozadie} opacity={0.35} />
  </Ukotvenie>
);

/**
 * Papier = sľub (peniaze, potvrdenka, úver), šírka 70, výška 92.
 * kryty: bodka je plná, ak za sľubom stojí zlato; prázdny krúžok = sľub bez zlata.
 */
export const Papier: React.FC<Poloha & { kryty?: boolean; farba?: string }> = ({ kryty = true, farba = farby.slub, ...p }) => (
  <Ukotvenie {...p}>
    <rect x={-35} y={-92} width={70} height={92} rx={6} fill={farba} />
    {[-74, -60, -46].map((ry) => (
      <rect key={ry} x={-23} y={ry} width={ry === -46 ? 28 : 46} height={6} rx={3} fill={farby.pozadie} opacity={0.55} />
    ))}
    {kryty ? (
      <circle cx={16} cy={-18} r={9} fill={farby.zlato} />
    ) : (
      <circle cx={16} cy={-18} r={7.5} fill="none" stroke={farby.zlato} strokeWidth={3} />
    )}
  </Ukotvenie>
);

/** Banka, šírka 240, výška 220. */
export const Banka: React.FC<Poloha & { farba?: string }> = ({ farba = farby.ink, ...p }) => (
  <Ukotvenie {...p}>
    <rect x={-120} y={-22} width={240} height={22} fill={farba} />
    <rect x={-108} y={-40} width={216} height={14} fill={farba} />
    {[-84, -36, 12, 60].map((cx) => (
      <rect key={cx} x={cx} y={-150} width={24} height={106} fill={farba} />
    ))}
    <rect x={-112} y={-166} width={224} height={14} fill={farba} />
    <polygon points="-120,-170 120,-170 0,-220" fill={farba} />
  </Ukotvenie>
);

/** Krava, šírka ~190, výška 120. */
export const Krava: React.FC<Poloha> = (p) => (
  <Ukotvenie {...p}>
    <rect x={-70} y={-100} width={140} height={58} rx={22} fill={farby.ink} />
    {[-58, -30, 26, 50].map((lx) => (
      <rect key={lx} x={lx} y={-50} width={13} height={50} rx={5} fill={farby.ink} />
    ))}
    <rect x={-104} y={-120} width={44} height={40} rx={12} fill={farby.ink} />
    <rect x={-112} y={-132} width={14} height={8} rx={4} fill={farby.tlmena} />
    <rect x={-66} y={-132} width={14} height={8} rx={4} fill={farby.tlmena} />
    <path d="M 70 -92 Q 88 -78 80 -52" stroke={farby.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
  </Ukotvenie>
);

/** Vrece obilia, šírka 90, výška 110. */
export const Vrece: React.FC<Poloha> = (p) => (
  <Ukotvenie {...p}>
    <path d="M -42 0 Q -50 -60 -20 -88 L 20 -88 Q 50 -60 42 0 Z" fill={farby.tlmena} />
    <rect x={-22} y={-98} width={44} height={12} rx={5} fill={farby.ink} />
    <path d="M -14 -98 L -24 -110 M 14 -98 L 24 -110" stroke={farby.tlmena} strokeWidth={8} strokeLinecap="round" />
  </Ukotvenie>
);

/** Mrakodrap s mriežkou okien; vyska je skutočná výška v px. */
export const Mrakodrap: React.FC<Poloha & { sirka?: number; vyska?: number }> = ({ sirka = 110, vyska = 360, ...p }) => {
  const okna: React.ReactNode[] = [];
  const stlpce = Math.max(2, Math.floor((sirka - 20) / 26));
  const riadky = Math.max(2, Math.floor((vyska - 30) / 34));
  const krok = (sirka - 20) / stlpce;
  for (let r = 0; r < riadky; r++)
    for (let c = 0; c < stlpce; c++)
      okna.push(
        <rect
          key={`${r}-${c}`}
          x={-sirka / 2 + 10 + c * krok + 4}
          y={-vyska + 20 + r * 34}
          width={krok - 8}
          height={18}
          fill={farby.pozadie}
          opacity={0.5}
        />,
      );
  return (
    <Ukotvenie {...p}>
      <rect x={-sirka / 2} y={-vyska} width={sirka} height={vyska} fill={farby.ink} />
      {okna}
    </Ukotvenie>
  );
};

/** Trezor: obrys miestnosti so zlatom; w × h je vnútorný rozmer. */
export const Trezor: React.FC<Poloha & { w: number; h: number }> = ({ w, h, ...p }) => (
  <Ukotvenie {...p}>
    <rect x={-w / 2} y={-h} width={w} height={h} rx={18} fill="none" stroke={farby.ink} strokeWidth={10} />
  </Ukotvenie>
);
