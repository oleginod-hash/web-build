import React from "react";
import { farby } from "../styl";
import { FILTER_PAPIER, FILTER_PAPIER_JEMNY } from "./papier";

// Pozadia 1080×1920. Podlaha / stôl je vo všetkých na y = 1300, aby objekty z rôznych záberov stáli rovnako.
export const PODLAHA_Y = 1300;
const F = farby;

const Plocha: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
    <rect width={1080} height={1920} fill={F.bgDark} />
    {children}
  </svg>
);

/** Bočné krídlo opony so záhybmi a uviazaním. */
const KrildoOpony: React.FC<{ vlavo: boolean }> = ({ vlavo }) => {
  const m = vlavo ? 1 : -1;
  const x0 = vlavo ? 0 : 1080;
  const d = `M${x0},180 L${x0 + m * 250},180 Q${x0 + m * 200},700 ${x0 + m * 120},900 Q${x0 + m * 210},1050 ${x0 + m * 230},1420 L${x0},1420 Z`;
  return (
    <g filter={FILTER_PAPIER}>
      <path d={d} fill={F.stamp} />
      {[40, 100, 160].map((o) => (
        <path key={o} d={`M${x0 + m * o},180 Q${x0 + m * (o - 20)},700 ${x0 + m * (o * 0.5)},900 L${x0 + m * (o * 0.5 + 14)},900 Q${x0 + m * (o - 6)},700 ${x0 + m * (o + 14)},180 Z`} fill="#000" opacity={0.15} />
      ))}
      <rect x={vlavo ? 60 : 1080 - 60 - 110} y={880} width={110} height={26} rx={10} fill={F.bgLight} />
    </g>
  );
};

/** Papierové javisko s otvorenou oponou. */
export const Javisko: React.FC = () => (
  <Plocha>
    <g filter={FILTER_PAPIER_JEMNY}>
      <rect x={0} y={PODLAHA_Y} width={1080} height={620} fill={F.accent1} />
      <rect x={0} y={PODLAHA_Y} width={1080} height={620} fill="#000" opacity={0.5} />
      {[1360, 1440, 1540, 1660, 1800].map((y) => (
        <rect key={y} x={0} y={y} width={1080} height={5} fill="#000" opacity={0.25} />
      ))}
    </g>
    <KrildoOpony vlavo />
    <KrildoOpony vlavo={false} />
    <g filter={FILTER_PAPIER}>
      <rect x={0} y={0} width={1080} height={190} fill={F.accent1} />
      <path
        d={`M0,150 ${Array.from({ length: 9 }, (_, i) => `Q${60 + i * 120},${290} ${120 + i * 120},150`).join(" ")} L1080,0 L0,0 Z`}
        fill={F.stamp}
      />
      <rect x={0} y={0} width={1080} height={40} fill={F.accent1} />
    </g>
    <g filter={FILTER_PAPIER}>
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${80 + i * 115},${PODLAHA_Y + 40} a26,20 0 0 1 52,0 Z`} fill={F.bgLight} />
      ))}
    </g>
  </Plocha>
);

/** Bankový trezor postavený ako kulisa: okrúhle dvere vzadu, stôl na peniaze. */
export const Trezor: React.FC = () => (
  <Plocha>
    <g filter={FILTER_PAPIER_JEMNY}>
      <rect x={60} y={260} width={960} height={1040} fill={F.bgLight} />
      <rect x={60} y={260} width={960} height={1040} fill="#000" opacity={0.12} />
      {[0, 1, 2].map((c) =>
        [0, 1, 2, 3].map((r) => <rect key={`${c}-${r}`} x={640 + c * 120} y={330 + r * 140} width={100} height={110} rx={8} fill="#000" opacity={0.1} />),
      )}
    </g>
    <g filter={FILTER_PAPIER}>
      <circle cx={340} cy={720} r={250} fill={F.ink} />
      <circle cx={340} cy={720} r={200} fill={F.bgDark} />
      <ellipse cx={590} cy={720} rx={60} ry={250} fill={F.accent2} />
      <ellipse cx={590} cy={720} rx={30} ry={190} fill="#000" opacity={0.2} />
      {[-150, -50, 50, 150].map((y) => (
        <rect key={y} x={560} y={720 + y - 8} width={60} height={16} rx={6} fill={F.bgLight} />
      ))}
    </g>
    <g filter={FILTER_PAPIER}>
      <rect x={40} y={PODLAHA_Y} width={1000} height={40} fill={F.ink} />
      <rect x={90} y={PODLAHA_Y + 40} width={40} height={400} fill={F.ink} />
      <rect x={950} y={PODLAHA_Y + 40} width={40} height={400} fill={F.ink} />
    </g>
  </Plocha>
);

/** Tá istá kulisa zozadu: rub kulís, vzpery, laná, kladky, protizávažia. */
export const Zakulisie: React.FC = () => (
  <Plocha>
    <g filter={FILTER_PAPIER_JEMNY}>
      <rect x={60} y={300} width={430} height={1000} fill={F.bgLight} />
      <rect x={510} y={240} width={510} height={1060} fill={F.bgLight} />
      <rect x={60} y={300} width={960} height={1000} fill="#000" opacity={0.32} />
    </g>
    <g filter={FILTER_PAPIER}>
      {[
        [80, 320, 470, 1280],
        [470, 320, 80, 1280],
        [530, 260, 1000, 1280],
        [1000, 260, 530, 1280],
      ].map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={F.accent1} strokeWidth={22} />
      ))}
      <rect x={60} y={760} width={430} height={20} fill={F.accent1} />
      <rect x={510} y={760} width={510} height={20} fill={F.accent1} />
      {[200, 700, 880].map((x) => (
        <rect key={x} x={x} y={500} width={70} height={18} fill={F.bgLight} transform={`rotate(-12 ${x} 500)`} />
      ))}
    </g>
    <g filter={FILTER_PAPIER}>
      {[180, 620, 900].map((x, i) => (
        <g key={x}>
          <rect x={x - 2} y={0} width={5} height={460 + i * 120} fill={F.bgLight} />
          <circle cx={x} cy={120} r={28} fill={F.accent2} />
          <circle cx={x} cy={120} r={9} fill={F.ink} />
          <path d={`M${x - 45},${460 + i * 120} L${x + 45},${460 + i * 120} L${x + 55},${560 + i * 120} L${x - 55},${560 + i * 120} Z`} fill={F.ink} />
          <rect x={x - 50} y={478 + i * 120} width={100} height={12} fill={F.accent1} />
        </g>
      ))}
    </g>
    <g filter={FILTER_PAPIER_JEMNY}>
      <rect x={0} y={PODLAHA_Y} width={1080} height={620} fill={F.ink} />
      {[1380, 1480, 1600, 1740].map((y) => (
        <rect key={y} x={0} y={y} width={1080} height={5} fill={F.bgLight} opacity={0.12} />
      ))}
    </g>
  </Plocha>
);

/** Papierové mesto vo výstavbe: mrakodrapy, žeriavy, cesty a most. */
export const Mesto: React.FC = () => (
  <Plocha>
    <g filter={FILTER_PAPIER_JEMNY}>
      {[
        [40, 640, 150],
        [210, 520, 130],
        [360, 700, 170],
        [560, 460, 140],
        [720, 600, 160],
        [900, 540, 140],
      ].map(([x, y, w], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={1300 - y} fill={F.accent2} />
          <rect x={x} y={y} width={w} height={1300 - y} fill="#000" opacity={0.35} />
        </g>
      ))}
    </g>
    <g filter={FILTER_PAPIER}>
      {[
        [90, 820, 170],
        [300, 900, 150],
        [480, 760, 190],
        [700, 880, 160],
        [880, 800, 170],
      ].map(([x, y, w], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={1300 - y} fill={F.bgLight} />
          <rect x={x + w * 0.7} y={y} width={w * 0.3} height={1300 - y} fill="#000" opacity={0.14} />
          {Array.from({ length: Math.floor((1300 - y - 40) / 60) }, (_, r) =>
            [0, 1, 2].map((c) => <rect key={`${r}-${c}`} x={x + 18 + c * (w / 3.3)} y={y + 30 + r * 60} width={w / 6} height={26} fill={F.ink} opacity={0.5} />),
          )}
        </g>
      ))}
      <rect x={600} y={420} width={20} height={340} fill={F.accent1} />
      <rect x={470} y={420} width={300} height={16} fill={F.accent1} />
      <rect x={160} y={560} width={18} height={260} fill={F.accent1} />
      <rect x={60} y={560} width={240} height={14} fill={F.accent1} />
    </g>
    <g filter={FILTER_PAPIER_JEMNY}>
      <rect x={0} y={1300} width={1080} height={620} fill={F.ink} />
      <path d="M0,1520 Q540,1440 1080,1520 L1080,1600 Q540,1520 0,1600 Z" fill={F.bgLight} opacity={0.85} />
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={40 + i * 135} y={1548 - Math.sin((i / 7) * Math.PI) * 38} width={70} height={10} fill={F.accent1} />
      ))}
      <path d="M0,1760 L1080,1700 L1080,1730 L0,1790 Z" fill={F.accent2} />
    </g>
  </Plocha>
);
