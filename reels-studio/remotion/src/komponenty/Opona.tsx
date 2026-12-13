import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { farby, papier, pohyb } from "../styl";

/** Jedna polovica opony: tehlový papier so záhybmi (iba tieň, žiadna nová farba) a krémovým strapcom. */
const Polovica: React.FC<{ strana: "lava" | "prava"; sirka: number; vyska: number }> = ({ strana, sirka, vyska }) => {
  const zahyby = 6;
  const sirkaZahybu = sirka / zahyby;
  return (
    <svg
      width={sirka}
      height={vyska}
      viewBox={`0 0 ${sirka} ${vyska}`}
      style={{
        position: "absolute",
        top: 0,
        [strana === "lava" ? "left" : "right"]: 0,
        filter: `drop-shadow(${papier.tienVrstvy})`,
      }}
    >
      <rect x={0} y={0} width={sirka} height={vyska} fill={farby.stamp} />
      {Array.from({ length: zahyby }, (_, i) => (
        <rect key={i} x={i * sirkaZahybu + sirkaZahybu * 0.55} y={0} width={sirkaZahybu * 0.3} height={vyska} fill="#000" opacity={0.14} />
      ))}
      {Array.from({ length: Math.ceil(sirka / 36) }, (_, i) => (
        <rect key={`s${i}`} x={i * 36 + 4} y={vyska - 70} width={22} height={70} rx={6} fill={farby.bgLight} />
      ))}
      <rect x={0} y={0} width={sirka} height={120} fill={farby.accent1} />
      <rect x={0} y={120} width={sirka} height={10} fill="#000" opacity={0.2} />
    </svg>
  );
};

/** Podpisový prechod STYL.md §7: zatiahnuť 0,4 s, držať 0,2 s, odhrnúť 0,4 s. Snímka 0 = začiatok prechodu. */
export const Opona: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const z = pohyb.opona.zatiahni * fps;
  const d = pohyb.opona.drz * fps;
  const o = pohyb.opona.odhrn * fps;
  const zatvorenie = interpolate(frame, [0, z, z + d, z + d + o], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: pohyb.easing,
  });
  const sirka = Math.ceil((width / 2) * zatvorenie) + (zatvorenie > 0 ? 24 : 0);
  if (sirka <= 0) return null;
  return (
    <AbsoluteFill>
      <Polovica strana="lava" sirka={sirka} vyska={height} />
      <Polovica strana="prava" sirka={sirka} vyska={height} />
    </AbsoluteFill>
  );
};
