// Kompozícia „Peniaze z ničoho“ a jej cover.
import React from "react";
import { AbsoluteFill, Audio, type CalculateMetadataFunction, Sequence, staticFile } from "remotion";
import text from "../../../../videa/secret-history-01/peniaze-z-nicoho/text.json";
import { casovanieVidea, kusyTitulkov, type Jazyk, type TextScena } from "../../casovanie";
import { farby, format, pismo } from "../../styl";
import { Peciatka, Seria, Titulok, Zdroj } from "../../zaklad/Stitky";
import { Papier } from "../../znaky/znaky";
import { SCENY, type Popisky } from "./sceny";

export type VideoProps = { jazyk: Jazyk; vo: string | null };

const sceny = text.sceny as TextScena[];
for (const sc of sceny) if (!SCENY[sc.id]) throw new Error(`Scéna ${sc.id} z text.json nemá obraz v sceny.tsx`);

export const vypocitajMetadata: CalculateMetadataFunction<VideoProps> = ({ props }) => ({
  durationInFrames: casovanieVidea(sceny, props.jazyk, format.fps).spolu,
});

export const PeniazeZNicoho: React.FC<VideoProps> = ({ jazyk, vo }) => {
  const cas = casovanieVidea(sceny, jazyk, format.fps);
  const popisky = text.popisky[jazyk] as Popisky;
  return (
    <AbsoluteFill style={{ background: farby.pozadie }}>
      {cas.sceny.map((sc) => {
        const Obraz = SCENY[sc.id];
        return (
          <Sequence key={sc.id} from={sc.od} durationInFrames={sc.trvanie} name={sc.id}>
            <Obraz sc={sc} popisky={popisky} />
            {sc.teoria ? <Peciatka text={popisky.teoria} /> : null}
            {sc.vety.flatMap(kusyTitulkov).map((k, i) => (
              <Sequence key={i} from={k.od} durationInFrames={Math.max(1, k.do - k.od)} name={k.text} layout="none">
                <Titulok text={k.text} />
              </Sequence>
            ))}
          </Sequence>
        );
      })}
      <Seria text={text.seria[jazyk]} />
      <Zdroj text={text.zdroj} />
      {vo ? <Audio src={staticFile(vo)} /> : null}
    </AbsoluteFill>
  );
};

export const Cover: React.FC<VideoProps> = ({ jazyk }) => (
  <AbsoluteFill style={{ background: farby.pozadie }}>
    <AbsoluteFill style={{ top: 330, alignItems: "center", padding: "0 80px" }}>
      <div
        style={{
          fontFamily: pismo.titul.rodina,
          fontSize: pismo.titul.velkost,
          color: pismo.titul.farba,
          textAlign: "center",
          lineHeight: 1.05,
        }}
      >
        {text.titul[jazyk]}
      </div>
    </AbsoluteFill>
    <AbsoluteFill>
      <svg viewBox={`0 0 ${format.sirka} ${format.vyska}`} width={format.sirka} height={format.vyska}>
        <Papier x={540} y={1330} m={4.2} kryty={false} />
      </svg>
    </AbsoluteFill>
    <Seria text={text.seria[jazyk]} />
    <Zdroj text={text.zdroj} />
  </AbsoluteFill>
);
