import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig, type CalculateMetadataFunction } from "remotion";
import { ID_KRESIEB } from "./kresba";
import { PapierDefs, Zrno } from "./kresba/papier";
import { Opona } from "./komponenty/Opona";
import { Peciatka, Podtitulok, StitkySerieAZdroja } from "./komponenty/Stitky";
import { Zaber } from "./komponenty/Zaber";
import { DLZKA_OPONY_S, intervalSnimok, textSerie, textZdroja, validujScenu, type Jazyk } from "./logika";
import { farby, format } from "./styl";

// Props = obsah scena.json (+ voliteľne jazyk). Validuje sa v calculateMetadata aj pri vykreslení.
export type ReelProps = Record<string, unknown> & { jazyk?: Jazyk };

export const vypocitajMetadata: CalculateMetadataFunction<ReelProps> = ({ props }) => {
  const scena = validujScenu(props, ID_KRESIEB);
  return { durationInFrames: Math.max(1, Math.ceil(scena.trvanie * format.fps - 1e-6)) };
};

export const Reel: React.FC<ReelProps> = (props) => {
  const { fps } = useVideoConfig();
  const scena = validujScenu(props, ID_KRESIEB);
  const jazyk = scena.jazyk;
  const vo = scena.vo[jazyk];

  return (
    <AbsoluteFill style={{ backgroundColor: farby.bgDark }}>
      <PapierDefs />
      {scena.zabery.map((z) => {
        const { od, trvanie } = intervalSnimok(z.zaciatok, z.koniec, fps);
        return (
          <Sequence key={z.id} from={od} durationInFrames={trvanie} name={`${z.id} ${z.kamera}`}>
            <Zaber zaber={z} jazyk={jazyk} chybajuce={scena.chybajuce} />
          </Sequence>
        );
      })}

      <Zrno />

      {scena.prechody.map((p, i) => {
        const { od, trvanie } = intervalSnimok(p.zaciatok, p.zaciatok + DLZKA_OPONY_S, fps);
        return (
          <Sequence key={`o${i}`} from={od} durationInFrames={trvanie} name="opona">
            <Opona />
            {p.zvuk && !scena.chybajuce.includes(p.zvuk) ? <Audio src={staticFile(p.zvuk)} /> : null}
          </Sequence>
        );
      })}

      <StitkySerieAZdroja seria={textSerie(scena, jazyk)} zdroj={textZdroja(scena, jazyk)} />

      {scena.peciatky.map((p, i) => {
        const { od, trvanie } = intervalSnimok(p.zaciatok, p.koniec, fps);
        return (
          <Sequence key={`p${i}`} from={od} durationInFrames={trvanie} name={`pečiatka ${p.typ}`}>
            <Peciatka typ={p.typ} jazyk={jazyk} />
          </Sequence>
        );
      })}

      {scena.podtitulky[jazyk].map((t, i) => {
        const { od, trvanie } = intervalSnimok(t.zaciatok, t.koniec, fps);
        return (
          <Sequence key={`t${i}`} from={od} durationInFrames={trvanie} name={`titulok ${i + 1}`}>
            <Podtitulok text={t.text} />
          </Sequence>
        );
      })}

      {vo && !scena.chybajuce.includes(vo) ? <Audio src={staticFile(vo)} /> : null}
    </AbsoluteFill>
  );
};
