// Tokeny vizuálu. Jediné miesto, odkiaľ šablóny berú farby, písma, veľkosti a easing.
// Zdroj pravdy je styl/STYL.md. Kým tam je stav NEZAMKNUTÉ, hodnoty nižšie sú ZÁSTUPNÉ
// (zámerne neutrálne sivé) a prepíše ich vizualny-straznik pri /navrhni-styl.
import { Easing } from "remotion";

export const STYL_STAV: "ZASTUPNE" | "ZAMKNUTE" = "ZASTUPNE";

// STYL.md §2 – formát
export const format = {
  sirka: 1080,
  vyska: 1920,
  fps: 30,
  bezpecnaZona: { hore: 150, dole: 170, bok: 60 },
} as const;

// STYL.md §3 – farby (ZÁSTUPNÉ)
export const farby = {
  bgDark: "#1E1E1E",
  bgLight: "#E6E6E6",
  ink: "#F5F5F5",
  accent1: "#BDBDBD",
  accent2: "#8A8A8A",
  stamp: "#B0B0B0",
} as const;

// STYL.md §5 – písmo (ZÁSTUPNÉ: systémové bezpätkové písmo, žiadny Google Font zatiaľ)
export const pismo = {
  titulok: { rodina: "sans-serif", velkost: 96, vaha: 800, farba: farby.ink },
  textVObraze: { rodina: "sans-serif", velkost: 72, vaha: 700, farba: farby.ink },
  podtitulky: { rodina: "sans-serif", velkost: 64, vaha: 800, farba: farby.ink },
  peciatka: { rodina: "sans-serif", velkost: 44, vaha: 900, farba: farby.stamp },
  zdroj: { rodina: "sans-serif", velkost: 26, vaha: 500, farba: farby.ink },
  seria: { rodina: "sans-serif", velkost: 32, vaha: 700, farba: farby.accent1 },
} as const;

// STYL.md §7 – pohyb (ZÁSTUPNÉ)
export const pohyb = {
  easing: Easing.bezier(0.45, 0, 0.55, 1),
  // Dĺžka nábehu/zániku textových vrstiev v snímkach.
  nabehTextu: 6,
} as const;

// STYL.md §6 – parametre kamery K1–K6 (hodnoty K2 sú zo STYL.md, ostatné ZÁSTUPNÉ)
export const kamera = {
  k2: { od: 1.0, do: 1.1 },
  k3: { posunPx: [30, 80, 160] as const, presah: 1.2 }, // posun zadnej/strednej/prednej vrstvy
  k4: { mierka: 1.25, posunPodielVysky: 0.1 },
  k6: { od: 1.25, do: 1.0 },
} as const;
