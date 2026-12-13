import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  jeVideo,
  transformaciaKamery,
  type Jazyk,
  type Transformacia,
  type Zaber as ZaberData,
} from "../logika";
import { kamera, pohyb } from "../styl";
import { TextovaVrstva } from "./TextovaVrstva";

const Media: React.FC<{ asset: string; t: Transformacia }> = ({ asset, t }) => {
  const style: React.CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transform: `translate(${t.posunX}px, ${t.posunY}px) scale(${t.mierka})`,
  };
  const src = staticFile(asset);
  // Zvuk AI klipu sa nepoužíva, zvuk nesie voiceover.
  return jeVideo(asset) ? <OffthreadVideo src={src} muted style={style} /> : <Img src={src} style={style} />;
};

/** Jeden záber. Vnútri <Sequence>, teda snímka 0 = začiatok záberu. */
export const Zaber: React.FC<{ zaber: ZaberData; jazyk: Jazyk }> = ({ zaber, jazyk }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, height } = useVideoConfig();
  const linearne = durationInFrames > 1 ? frame / (durationInFrames - 1) : 0;
  const t = pohyb.easing(Math.min(1, Math.max(0, linearne)));

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {zaber.kamera === "K3" && zaber.vrstvy ? (
        [...zaber.vrstvy]
          .sort((a, b) => a.hlbka - b.hlbka)
          .map((v) => (
            <AbsoluteFill key={v.hlbka}>
              <Media asset={v.asset} t={transformaciaKamery("K3", t, kamera, height, v.hlbka)} />
            </AbsoluteFill>
          ))
      ) : zaber.asset ? (
        <Media asset={zaber.asset} t={transformaciaKamery(zaber.kamera, t, kamera, height)} />
      ) : null}
      {(zaber.texty ?? []).map((text, i) => (
        <TextovaVrstva key={i} text={text} jazyk={jazyk} />
      ))}
    </AbsoluteFill>
  );
};
