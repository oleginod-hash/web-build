import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  intervalSnimok,
  jeVideo,
  transformaciaKamery,
  type Jazyk,
  type Objekt as ObjektData,
  type Transformacia,
  type Umiestnenie,
  type Zaber as ZaberData,
} from "../logika";
import { farby, kamera, papier, pohyb } from "../styl";
import { Kresba, idKresby } from "../kresba";
import { TextovaVrstva } from "./TextovaVrstva";

const transform = (t: Transformacia) => `translate(${t.posunX}px, ${t.posunY}px) scale(${t.mierka})`;

const stylUmiestnenia = (u: Umiestnenie): React.CSSProperties => ({
  position: "absolute",
  left: u.x - u.sirka / 2,
  top: u.y,
  width: u.sirka,
  transform: "translateY(-50%)",
});

/** Animatik: namiesto chýbajúceho súboru papierová karta s popisom. */
const Zastupny: React.FC<{ nadpis: string; popis?: string; subor: string; maly?: boolean }> = ({ nadpis, popis, subor, maly }) => (
  <div
    style={{
      width: maly ? "100%" : 820,
      minHeight: maly ? 160 : undefined,
      background: maly ? farby.accent2 : farby.bgLight,
      color: farby.ink,
      borderRadius: 16,
      padding: maly ? 18 : 36,
      boxShadow: papier.tienVrstvy,
      fontFamily: "sans-serif",
      textAlign: "center",
      boxSizing: "border-box",
    }}
  >
    <div style={{ fontSize: maly ? 26 : 40, fontWeight: 800, color: farby.stamp }}>{nadpis}</div>
    {popis ? <div style={{ fontSize: maly ? 24 : 38, marginTop: 12, lineHeight: 1.25 }}>{popis}</div> : null}
    <div style={{ fontSize: maly ? 18 : 24, marginTop: 10, opacity: 0.7, wordBreak: "break-all" }}>{subor}</div>
  </div>
);

/** Obrázok/video: bez umiestnenia vyplní rám, s umiestnením leží na danom mieste s tieňom papiera. */
const Media: React.FC<{ asset: string; umiestnenie?: Umiestnenie; chyba: boolean; nadpis: string; popis?: string }> = ({
  asset,
  umiestnenie,
  chyba,
  nadpis,
  popis,
}) => {
  const kresba = idKresby(asset);
  if (umiestnenie) {
    return (
      <div style={stylUmiestnenia(umiestnenie)}>
        {kresba ? (
          <Kresba id={kresba} sirka={umiestnenie.sirka} />
        ) : chyba ? (
          <Zastupny nadpis={nadpis} popis={popis} subor={asset} maly />
        ) : (
          <Img src={staticFile(asset)} style={{ width: "100%", filter: `drop-shadow(${papier.tienVrstvy})` }} />
        )}
      </div>
    );
  }
  if (kresba) return <Kresba id={kresba} />;
  if (chyba) {
    return (
      <AbsoluteFill style={{ background: farby.bgDark, alignItems: "center", justifyContent: "center" }}>
        <Zastupny nadpis={nadpis} popis={popis} subor={asset} />
      </AbsoluteFill>
    );
  }
  const plne: React.CSSProperties = { width: "100%", height: "100%", objectFit: "cover" };
  // Zvuk AI klipu sa nepoužíva, zvuk nesie voiceover.
  return jeVideo(asset) ? <OffthreadVideo src={staticFile(asset)} muted style={plne} /> : <Img src={staticFile(asset)} style={plne} />;
};

/** Papierový objekt: pružený nábeh (STYL.md §7), voliteľný presun s easingom. */
const ObjektObsah: React.FC<{ objekt: ObjektData; chyba: boolean }> = ({ objekt, chyba }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const nabeh = spring({ frame, fps, config: pohyb.spring });
  const t = pohyb.easing(interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], { extrapolateRight: "clamp" }));
  const x = interpolate(t, [0, 1], [objekt.x, objekt.doX ?? objekt.x]);
  const y = interpolate(t, [0, 1], [objekt.y, objekt.doY ?? objekt.y]);
  return (
    <div
      style={{
        ...stylUmiestnenia({ x, y, sirka: objekt.sirka }),
        transform: `translateY(-50%) translateY(${(1 - nabeh) * 60}px) scale(${0.85 + 0.15 * nabeh})`,
        opacity: Math.min(1, nabeh * 1.5),
      }}
    >
      {idKresby(objekt.asset) ? (
        <Kresba id={idKresby(objekt.asset)!} sirka={objekt.sirka} />
      ) : chyba ? (
        <Zastupny nadpis="objekt" subor={objekt.asset} maly />
      ) : (
        <Img src={staticFile(objekt.asset)} style={{ width: "100%", filter: `drop-shadow(${papier.tienVrstvy})` }} />
      )}
    </div>
  );
};

const Objekty: React.FC<{ objekty: ObjektData[]; chybajuce: readonly string[] }> = ({ objekty, chybajuce }) => {
  const { fps, durationInFrames } = useVideoConfig();
  return (
    <>
      {objekty.map((o, i) => {
        const { od, trvanie } = intervalSnimok(o.zaciatok ?? 0, o.koniec ?? durationInFrames / fps, fps);
        return (
          <Sequence key={i} from={od} durationInFrames={trvanie} layout="none" name={`objekt: ${o.asset}`}>
            <ObjektObsah objekt={o} chyba={chybajuce.includes(o.asset)} />
          </Sequence>
        );
      })}
    </>
  );
};

/** Jeden záber. Vnútri <Sequence>, teda snímka 0 = začiatok záberu. */
export const Zaber: React.FC<{ zaber: ZaberData; jazyk: Jazyk; chybajuce: readonly string[] }> = ({ zaber, jazyk, chybajuce }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, height } = useVideoConfig();
  const linearne = durationInFrames > 1 ? frame / (durationInFrames - 1) : 0;
  const t = pohyb.easing(Math.min(1, Math.max(0, linearne)));
  const objekty = zaber.objekty ?? [];

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {zaber.kamera === "K3" && zaber.vrstvy ? (
        [...zaber.vrstvy]
          .sort((a, b) => a.hlbka - b.hlbka)
          .map((v) => (
            <AbsoluteFill key={v.hlbka} style={{ transform: transform(transformaciaKamery("K3", t, kamera, height, v.hlbka)) }}>
              <Media
                asset={v.asset}
                umiestnenie={v.umiestnenie}
                chyba={chybajuce.includes(v.asset)}
                nadpis={`${zaber.id} · K3 · vrstva ${v.hlbka}`}
                popis={v.hlbka === 0 ? zaber.popis : undefined}
              />
              {/* Objekty patria do prednej vrstvy a hýbu sa s ňou. */}
              {v.hlbka === 2 ? <Objekty objekty={objekty} chybajuce={chybajuce} /> : null}
            </AbsoluteFill>
          ))
      ) : zaber.asset ? (
        <AbsoluteFill style={{ transform: transform(transformaciaKamery(zaber.kamera, t, kamera, height)) }}>
          <Media
            asset={zaber.asset}
            chyba={chybajuce.includes(zaber.asset)}
            nadpis={`${zaber.id} · ${zaber.typ} · ${zaber.kamera}`}
            popis={zaber.popis}
          />
          <Objekty objekty={objekty} chybajuce={chybajuce} />
        </AbsoluteFill>
      ) : null}
      {(zaber.texty ?? []).map((text, i) => (
        <TextovaVrstva key={i} text={text} jazyk={jazyk} />
      ))}
    </AbsoluteFill>
  );
};
