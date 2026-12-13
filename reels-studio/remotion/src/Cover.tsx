import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { PapierovyStitok } from "./komponenty/TextovaVrstva";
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

/** Cover podľa STYL.md §8: séria hore, titulok na krémovom štítku, Rozprávač vpravo dole. */
export const Cover: React.FC<ReelProps> = (props) => {
  const scena = validujScenu(props);
  const jazyk = scena.jazyk;
  const cover = scena.cover;
  const ok = (cesta?: string) => cesta !== undefined && !scena.chybajuce.includes(cesta);

  return (
    <AbsoluteFill style={{ backgroundColor: farby.bgDark }}>
      {ok(cover?.pozadie) ? (
        <Img src={staticFile(cover!.pozadie!)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      ) : (
        <OtvorenaOpona />
      )}
      <AbsoluteFill style={{ alignItems: "center", padding: `${hore + 40}px ${bok}px ${dole}px`, gap: 28 }}>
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
      {ok(cover?.postava) ? (
        <Img
          src={staticFile(cover!.postava!)}
          style={{ position: "absolute", right: bok, bottom: dole, height: 760, filter: `drop-shadow(${papier.tienVrstvy})` }}
        />
      ) : cover?.postava ? (
        <div
          style={{
            position: "absolute",
            right: bok,
            bottom: dole,
            width: 420,
            height: 640,
            borderRadius: 24,
            background: farby.accent2,
            color: farby.ink,
            fontFamily: "sans-serif",
            fontSize: 30,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: 24,
            boxShadow: papier.tienVrstvy,
          }}
        >
          Rozprávač
          <br />
          {cover.postava}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
