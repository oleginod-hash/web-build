import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { farby } from "../styl";
import { FILTER_PAPIER } from "./papier";

// Objekty sú kreslené vo vlastnom viewBoxe; spodok objektu je spodný okraj viewBoxu.
const F = farby;

const Svg: React.FC<{ vb: string; children: React.ReactNode }> = ({ vb, children }) => (
  <svg viewBox={vb} width="100%" height="100%" overflow="visible">
    <g filter={FILTER_PAPIER}>{children}</g>
  </svg>
);

/** Zviazaný balík bankoviek bez symbolov. viewBox 200×150. */
export const KopkaPenazi: React.FC = () => (
  <Svg vb="0 0 200 150">
    {[0, 1, 2, 3].map((i) => (
      <g key={i} transform={`translate(${i % 2 === 0 ? 0 : 6} ${105 - i * 30})`}>
        <rect x={10} y={0} width={180} height={34} rx={4} fill={F.accent2} />
        <rect x={18} y={6} width={164} height={22} rx={3} fill="none" stroke={F.bgLight} strokeWidth={3} opacity={0.8} />
        <rect x={10} y={26} width={180} height={8} fill="#000" opacity={0.18} />
      </g>
    ))}
    <rect x={88} y={15} width={26} height={124} fill={F.accent1} />
  </Svg>
);

/** Veľká kopa balíkov (pyramída). viewBox 420×330. */
export const KopaPenazi: React.FC = () => {
  const rady = [5, 4, 3, 2, 1];
  return (
    <Svg vb="0 0 420 330">
      {rady.map((pocet, r) =>
        Array.from({ length: pocet }, (_, i) => {
          const x = 210 - (pocet * 80) / 2 + i * 80;
          const y = 280 - r * 62;
          return (
            <g key={`${r}-${i}`} transform={`translate(${x} ${y})`}>
              <rect x={0} y={0} width={76} height={52} rx={4} fill={F.accent2} />
              <rect x={6} y={6} width={64} height={30} rx={3} fill="none" stroke={F.bgLight} strokeWidth={3} opacity={0.8} />
              <rect x={30} y={0} width={14} height={52} fill={F.accent1} />
              <rect x={0} y={42} width={76} height={10} fill="#000" opacity={0.18} />
            </g>
          );
        }),
      )}
    </Svg>
  );
};

/** Fasáda reštaurácie s pruhovanou markízou. viewBox 300×300. */
export const Restauracia: React.FC = () => (
  <Svg vb="0 0 300 300">
    <rect x={20} y={70} width={260} height={230} fill={F.bgLight} />
    <path d="M10,70 L150,20 L290,70 Z" fill={F.stamp} />
    <rect x={20} y={70} width={260} height={14} fill="#000" opacity={0.15} />
    {Array.from({ length: 7 }, (_, i) => (
      <path
        key={i}
        d={`M${20 + i * 37.1},110 L${57.1 + i * 37.1},110 L${57.1 + i * 37.1},150 Q${38.5 + i * 37.1},165 ${20 + i * 37.1},150 Z`}
        fill={i % 2 === 0 ? F.stamp : F.bgLight}
      />
    ))}
    <rect x={20} y={110} width={260} height={8} fill="#000" opacity={0.12} />
    <rect x={120} y={190} width={60} height={110} rx={6} fill={F.ink} />
    <rect x={40} y={190} width={60} height={60} rx={4} fill={F.accent1} />
    <rect x={200} y={190} width={60} height={60} rx={4} fill={F.accent1} />
  </Svg>
);

/** Otvorená učebnica s jednoduchým stĺpcovým grafom (bez písmen). viewBox 400×260. */
export const Ucebnica: React.FC = () => (
  <Svg vb="0 0 400 260">
    <path d="M10,40 Q100,10 200,40 L200,250 Q100,220 10,250 Z" fill={F.bgLight} />
    <path d="M200,40 Q300,10 390,40 L390,250 Q300,220 200,250 Z" fill={F.bgLight} />
    <path d="M200,40 L200,250 Q180,240 170,236 L170,40 Z" fill="#000" opacity={0.1} />
    {[80, 105, 130, 155, 180].map((y) => (
      <rect key={y} x={40} y={y} width={130} height={7} rx={3} fill={F.ink} opacity={0.35} />
    ))}
    <rect x={240} y={140} width={28} height={70} fill={F.accent2} />
    <rect x={285} y={110} width={28} height={100} fill={F.accent2} />
    <rect x={330} y={170} width={28} height={40} fill={F.stamp} />
    <rect x={232} y={212} width={135} height={5} fill={F.ink} opacity={0.6} />
  </Svg>
);

/** Generická fasáda banky so stĺpmi, bez loga. viewBox 300×280. */
export const BankaFasada: React.FC = () => (
  <Svg vb="0 0 300 280">
    <rect x={10} y={250} width={280} height={30} fill={F.bgLight} />
    <rect x={25} y={235} width={250} height={18} fill={F.bgLight} />
    <rect x={25} y={235} width={250} height={6} fill="#000" opacity={0.15} />
    <rect x={30} y={95} width={240} height={140} fill={F.bgLight} />
    <rect x={30} y={95} width={240} height={140} fill="#000" opacity={0.22} />
    {[45, 105, 165, 225].map((x) => (
      <rect key={x} x={x} y={100} width={30} height={135} fill={F.bgLight} />
    ))}
    <rect x={20} y={80} width={260} height={20} fill={F.bgLight} />
    <path d="M15,80 L150,15 L285,80 Z" fill={F.bgLight} />
    <path d="M55,72 L150,30 L245,72 Z" fill="#000" opacity={0.12} />
  </Svg>
);

/** Mrakodrap s mriežkou okien. viewBox 160×520. */
export const Mrakodrap: React.FC = () => (
  <Svg vb="0 0 160 520">
    <rect x={76} y={0} width={8} height={60} fill={F.bgLight} />
    <rect x={10} y={60} width={140} height={460} fill={F.bgLight} />
    <rect x={110} y={60} width={40} height={460} fill="#000" opacity={0.15} />
    {Array.from({ length: 14 }, (_, r) =>
      [0, 1, 2].map((c) => <rect key={`${r}-${c}`} x={25 + c * 42} y={80 + r * 31} width={26} height={18} fill={F.ink} opacity={0.55} />),
    )}
  </Svg>
);

/** Vežový žeriav; výložník sa pomaly otáča. viewBox 360×440. */
export const Zeriav: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const uhol = Math.sin((frame / fps) * 0.9) * 6;
  return (
    <Svg vb="0 0 360 440">
      <rect x={150} y={60} width={26} height={380} fill={F.accent1} />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={150} y={70 + i * 40} width={26} height={5} fill="#000" opacity={0.3} transform={`rotate(-35 163 ${72 + i * 40})`} />
      ))}
      <g transform={`rotate(${uhol} 163 64)`}>
        <rect x={20} y={52} width={330} height={20} fill={F.accent1} />
        <rect x={20} y={64} width={330} height={8} fill="#000" opacity={0.25} />
        <rect x={0} y={44} width={60} height={36} fill={F.ink} />
        <rect x={300} y={72} width={3} height={150} fill={F.bgLight} />
        <rect x={250} y={222} width={100} height={18} fill={F.ink} />
      </g>
      <rect x={130} y={420} width={66} height={20} fill={F.ink} />
    </Svg>
  );
};

/** Úverová zmluva: list s riadkami a červenou pečaťou (bez písmen). viewBox 220×280. */
export const Zmluva: React.FC = () => (
  <Svg vb="0 0 220 280">
    <rect x={10} y={10} width={200} height={260} rx={6} fill={F.bgLight} />
    <rect x={40} y={40} width={140} height={14} rx={4} fill={F.ink} opacity={0.6} />
    {[80, 104, 128, 152, 176].map((y) => (
      <rect key={y} x={40} y={y} width={y === 176 ? 90 : 140} height={7} rx={3} fill={F.ink} opacity={0.3} />
    ))}
    <path d="M40,225 Q60,200 75,225 T110,222" stroke={F.ink} strokeWidth={4} fill="none" opacity={0.7} />
    <circle cx={168} cy={222} r={28} fill={F.stamp} />
    <circle cx={168} cy={222} r={18} fill="#000" opacity={0.18} />
  </Svg>
);
