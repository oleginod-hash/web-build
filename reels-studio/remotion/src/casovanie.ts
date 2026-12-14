// Čisté časovanie videa z textu pre hlas (bez Remotion, testuje scripts/test-casovanie.ts).
// Kým nie je nahraný voiceover, dĺžky sa odhadujú z počtu znakov. Každý jazyk má vlastné časovanie,
// animácia sa viaže na začiatky viet, takže sedí s hlasom v oboch jazykoch.

export type Jazyk = "sk" | "en";

export type TextScena = { id: string; teoria?: boolean; vo: Record<Jazyk, string> };

export type CasovanaVeta = { od: number; do: number; text: string };
export type CasovanaScena = {
  id: string;
  teoria: boolean;
  od: number; // snímka v rámci videa
  trvanie: number; // snímky
  vety: CasovanaVeta[]; // snímky relatívne k začiatku scény
};
export type Casovanie = { sceny: CasovanaScena[]; spolu: number };

/** Odhad rýchlosti reči (znaky za sekundu vrátane medzier). Neoverené na skutočnom hlase. */
export const RYCHLOST_RECI: Record<Jazyk, number> = { sk: 13.5, en: 15 };
export const PAUZA_PO_VETE_S = 0.35;
export const NABEH_SCENY_S = 0.3;
export const DOBEH_SCENY_S = 0.6;

export const rozdelVety = (text: string): string[] =>
  text
    .trim()
    .split(/(?<=[.?!])\s+/)
    .map((v) => v.trim())
    .filter((v) => v.length > 0);

export const casovanieVidea = (sceny: readonly TextScena[], jazyk: Jazyk, fps: number): Casovanie => {
  if (!(fps > 0)) throw new Error(`fps musí byť kladné, je ${fps}`);
  const vysledok: CasovanaScena[] = [];
  let od = 0;
  for (const s of sceny) {
    const text = s.vo[jazyk];
    if (typeof text !== "string" || text.trim() === "") throw new Error(`scéna ${s.id}: chýba text pre ${jazyk}`);
    let t = NABEH_SCENY_S;
    const vety: CasovanaVeta[] = [];
    for (const veta of rozdelVety(text)) {
      const dlzka = veta.length / RYCHLOST_RECI[jazyk];
      vety.push({ od: Math.round(t * fps), do: Math.round((t + dlzka) * fps), text: veta });
      t += dlzka + PAUZA_PO_VETE_S;
    }
    const trvanie = Math.round((t - PAUZA_PO_VETE_S + DOBEH_SCENY_S) * fps);
    vysledok.push({ id: s.id, teoria: s.teoria === true, od, trvanie, vety });
    od += trvanie;
  }
  return { sceny: vysledok, spolu: od };
};

export const MAX_ZNAKOV_KUSU = 24;
export const MAX_SLOV_KUSU = 4;

/** Rozdelí vetu na kúsky titulkov (2–4 slová) a rozloží jej čas podľa počtu znakov. */
export const kusyTitulkov = (veta: CasovanaVeta): CasovanaVeta[] => {
  const slova = veta.text.split(/\s+/).filter(Boolean);
  const kusy: string[][] = [];
  for (const slovo of slova) {
    const posledny = kusy[kusy.length - 1];
    const dlzka = posledny ? posledny.join(" ").length + 1 + slovo.length : Infinity;
    if (posledny && posledny.length < MAX_SLOV_KUSU && dlzka <= MAX_ZNAKOV_KUSU) posledny.push(slovo);
    else kusy.push([slovo]);
  }
  // Osamotené posledné slovo pridá k predošlému kúsku.
  if (kusy.length > 1 && kusy[kusy.length - 1].length === 1) {
    const posledne = kusy.pop() as string[];
    kusy[kusy.length - 1].push(...posledne);
  }
  const texty = kusy.map((k) => k.join(" "));
  const spoluZnakov = texty.reduce((a, t) => a + t.length, 0);
  const trvanie = veta.do - veta.od;
  let pozicia = 0;
  return texty.map((text) => {
    const od = veta.od + Math.round((pozicia / spoluZnakov) * trvanie);
    pozicia += text.length;
    const doSn = veta.od + Math.round((pozicia / spoluZnakov) * trvanie);
    return { od, do: doSn, text };
  });
};

/** Lineárny priebeh 0→1 medzi snímkami a, b (mimo intervalu orezaný). */
export const priebeh = (snimka: number, a: number, b: number): number => {
  if (b <= a) return snimka >= a ? 1 : 0;
  return Math.min(1, Math.max(0, (snimka - a) / (b - a)));
};
