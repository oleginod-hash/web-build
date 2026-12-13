import React from "react";
import { BankaFasada, KopaPenazi, KopkaPenazi, Mrakodrap, Restauracia, Ucebnica, Zeriav, Zmluva } from "./objekty";
import { Javisko, Mesto, Trezor, Zakulisie } from "./pozadia";
import { ClovekSediaci, Dav } from "./postavy";

// Knižnica kresieb (STYL.md §4). V scena.json sa používajú ako asset "kresba:<id>".
// Pozadia vyplnia rám 1080×1920; objekty majú pomer strán, výška = šírka / pomer.
type Zaznam = { komponent: React.FC; pozadie: true } | { komponent: React.FC; pozadie: false; pomer: number };

export const KRESBY: Record<string, Zaznam> = {
  javisko: { komponent: Javisko, pozadie: true },
  trezor: { komponent: Trezor, pozadie: true },
  zakulisie: { komponent: Zakulisie, pozadie: true },
  mesto: { komponent: Mesto, pozadie: true },
  "kopka-penazi": { komponent: KopkaPenazi, pozadie: false, pomer: 200 / 150 },
  "kopa-penazi": { komponent: KopaPenazi, pozadie: false, pomer: 420 / 330 },
  restauracia: { komponent: Restauracia, pozadie: false, pomer: 1 },
  ucebnica: { komponent: Ucebnica, pozadie: false, pomer: 400 / 260 },
  "banka-fasada": { komponent: BankaFasada, pozadie: false, pomer: 300 / 280 },
  mrakodrap: { komponent: Mrakodrap, pozadie: false, pomer: 160 / 520 },
  zeriav: { komponent: Zeriav, pozadie: false, pomer: 360 / 440 },
  zmluva: { komponent: Zmluva, pozadie: false, pomer: 220 / 280 },
  "dav-s-penazmi": { komponent: () => <Dav ruky="nesie" />, pozadie: false, pomer: 520 / 260 },
  "dav-prazdne-ruky": { komponent: () => <Dav ruky="prazdne" />, pozadie: false, pomer: 520 / 260 },
  "clovek-sediaci": { komponent: ClovekSediaci, pozadie: false, pomer: 220 / 200 },
};

export const ID_KRESIEB = Object.keys(KRESBY);
export const PREFIX_KRESBY = "kresba:";
export const idKresby = (asset: string) => (asset.startsWith(PREFIX_KRESBY) ? asset.slice(PREFIX_KRESBY.length) : null);

/** Vykreslí kresbu. Objekt dostane výšku podľa pomeru strán, pozadie vyplní rodiča. */
export const Kresba: React.FC<{ id: string; sirka?: number }> = ({ id, sirka }) => {
  const z = KRESBY[id];
  if (!z) throw new Error(`Neznáma kresba: ${id}`);
  const K = z.komponent;
  if (z.pozadie) {
    return (
      <div style={{ position: "absolute", inset: 0 }}>
        <K />
      </div>
    );
  }
  const w = sirka ?? 300;
  return (
    <div style={{ width: w, height: w / z.pomer }}>
      <K />
    </div>
  );
};
