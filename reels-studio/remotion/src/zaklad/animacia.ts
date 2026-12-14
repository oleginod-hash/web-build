// Spoločné pohyby (STYL.md §6). Časy sú snímky relatívne k scéne.
import { interpolate, spring } from "remotion";
import { format, pohyb } from "../styl";

/** Príchod znaku: pružný nábeh 0→1 od snímky `od`. */
export const vstup = (snimka: number, od: number): number =>
  spring({ frame: snimka - od, fps: format.fps, config: pohyb.spring });

/** Plynulý presun hodnoty a→b medzi snímkami od, do. */
export const presun = (snimka: number, od: number, doSn: number, a: number, b: number): number =>
  interpolate(snimka, [od, Math.max(od + 1, doSn)], [a, b], {
    easing: pohyb.easing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

/** Sekundy → snímky. */
export const s = (sekundy: number): number => Math.round(sekundy * format.fps);
