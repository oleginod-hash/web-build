import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { PapierovyStitok } from "./komponenty/TextovaVrstva";
import { Kresba, ID_KRESIEB, idKresby } from "./kresba";
import { PapierDefs, Zrno } from "./kresba/papier";
import { textSerie, validujScenu } from "./logika";
import type { ReelProps } from "./Reel";
import { farby, format, papier, pismo } from "./styl";

const { hore, dole, bok } = format.bezpecnaZona;

/** Bočné krídla otvorenej opony, ktoré rámujú cover, keď ešte nie je pozadie z Recraftu. */
const OtvorenaOpona: React.FC = () => (
  <>
    {(["left", "right"] as const).map((strana) => (
      <div
        key={strana}
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          [strana]: 0,
          width: 150,
          background: farby.stamp,
          boxShadow: papier.tienVrstvy,
        }}
      />
    ))}
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 110, background: farby.accent1, boxShadow: papier.tienVrstvy }} />
  </>
);

/** Cover podľa STYL.md §8: séria hore, titulok na krémovom štítku, pod ním hlavný obraz témy. */
export const Cover: React.FC<ReelProps> = (props) => {
  const scena = validujScenu(props, ID_KRESIEB);
  const jazyk = scena.jazyk;
  const cover = scena.cover;
  const ok = (cesta?: string) => cesta !== undefined && !scena.chybajuce.includes(cesta);
  const pozadieKresba = cover?.pozadie ? idKresby(cover.pozadie) : null;
  const obrazKresba = cover?.obraz ? idKresby(cover.obraz) : null;

  return (
    <AbsoluteFill style={{ backgroundColor: farby.bgDark }}>
      <PapierDefs />
      {pozadieKresba ? (
        <Kresba id={pozadieKresba} />
      ) : ok(cover?.pozadie) ? (
        <Img src={staticFile(cover!.pozadie!)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      ) : (
        <OtvorenaOpona />
      )}
      {cover?.obraz ? (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 1920 - 1300, display: "flex", justifyContent: "center" }}>
          {obrazKresba ? (
            <Kresba id={obrazKresba} sirka={640} />
          ) : ok(cover.obraz) ? (
            <Img src={staticFile(cover.obraz)} style={{ width: 640, filter: `drop-shadow(${papier.tienVrstvy})` }} />
          ) : null}
        </div>
      ) : null}
      <Zrno />
      <AbsoluteFill style={{ alignItems: "center", padding: `${hore + 70}px ${bok}px ${dole}px`, gap: 28 }}>
        <div
          style={{
            fontFamily: pismo.seria.rodina,
            fontSize: pismo.seria.velkost + 8,
            fontWeight: pismo.seria.vaha,
            color: pismo.seria.farba,
            letterSpacing: 1,
            textShadow: papier.tienTextu,
          }}
        >
          {textSerie(scena, jazyk)}
        </div>
        <PapierovyStitok text={cover ? cover.titulok[jazyk] : scena.seria.nazov[jazyk]} styl={pismo.titulok} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
