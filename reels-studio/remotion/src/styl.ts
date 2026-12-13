// Tokeny vizuálu. Jediné miesto, odkiaľ šablóny berú farby, písma, veľkosti a easing.
// Zdroj pravdy je styl/STYL.md – ZAMKNUTÉ 13. 12. 2026 (smer C „Papierové divadlo moci“).
// Zmena iba cez /zmen-styl.
import { loadFont } from "@remotion/fonts";
import { Easing, staticFile } from "remotion";

export const STYL_STAV: "ZASTUPNE" | "ZAMKNUTE" = "ZAMKNUTE";

// Písma sú v projekte (public/fonty, licencia OFL), render nepotrebuje internet.
// Rozsahy znakov sú zo služby Google Fonts; latin-ext obsahuje slovenskú diakritiku.
const LATIN =
  "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD";
const LATIN_EXT =
  "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF";
const ARCHIVO = "Archivo";
const ARCHIVO_BLACK = "Archivo Black";
// Archivo je variabilné písmo v jednom súbore; každá použitá hrúbka sa registruje zvlášť.
for (const [rodina, subor, vaha] of [
  [ARCHIVO, "Archivo", "600"],
  [ARCHIVO, "Archivo", "800"],
  [ARCHIVO_BLACK, "ArchivoBlack", "400"],
] as const) {
  loadFont({ family: rodina, url: staticFile(`fonty/${subor}-latin.woff2`), weight: vaha, unicodeRange: LATIN });
  loadFont({ family: rodina, url: staticFile(`fonty/${subor}-latin-ext.woff2`), weight: vaha, unicodeRange: LATIN_EXT });
}
const archivo = { fontFamily: ARCHIVO };
const archivoBlack = { fontFamily: ARCHIVO_BLACK };

// STYL.md §2 – formát
export const format = {
  sirka: 1080,
  vyska: 1920,
  fps: 30,
  bezpecnaZona: { hore: 150, dole: 170, bok: 60 },
} as const;

// STYL.md §3 – farby
export const farby = {
  bgDark: "#2B2522",
  bgLight: "#F2E8D5",
  ink: "#1E1A17",
  accent1: "#E3A72F",
  accent2: "#7E9A7A",
  stamp: "#B83A2E",
} as const;

// STYL.md §5 – písmo
export const pismo = {
  titulok: { rodina: archivoBlack.fontFamily, velkost: 104, vaha: 400, farba: farby.ink },
  textVObraze: { rodina: archivoBlack.fontFamily, velkost: 76, vaha: 400, farba: farby.ink },
  podtitulky: { rodina: archivo.fontFamily, velkost: 64, vaha: 800, farba: farby.bgLight },
  peciatka: { rodina: archivoBlack.fontFamily, velkost: 46, vaha: 400, farba: farby.stamp },
  zdroj: { rodina: archivo.fontFamily, velkost: 26, vaha: 600, farba: farby.bgLight },
  seria: { rodina: archivo.fontFamily, velkost: 32, vaha: 800, farba: farby.accent1 },
} as const;

// STYL.md §4 – papier: tieň pod vrstvou (svetlo zhora) a štítok pod textom
export const papier = {
  tienVrstvy: "0 6px 10px rgba(0, 0, 0, 0.35)",
  tienTextu: "0 3px 8px rgba(0, 0, 0, 0.55)",
  stitok: { farba: farby.bgLight, polomer: 14, odsadenie: "18px 34px" },
} as const;

// STYL.md §7 – pohyb
export const pohyb = {
  easing: Easing.bezier(0.45, 0, 0.55, 1),
  spring: { damping: 12, stiffness: 160, mass: 0.6, overshootClamping: false },
  nabehTextu: 6, // snímky
  opona: { zatiahni: 0.4, drz: 0.2, odhrn: 0.4 }, // sekundy, spolu 1 s
} as const;

// STYL.md §6 – parametre kamery K1–K6
export const kamera = {
  k2: { od: 1.0, do: 1.1 },
  k3: { posunPx: [30, 80, 160] as const, presah: 1.2 }, // posun zadnej/strednej/prednej vrstvy
  k4: { mierka: 1.25, posunPodielVysky: 0.1 },
  k6: { od: 1.25, do: 1.0 },
} as const;
