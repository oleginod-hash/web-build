// Obraz videa „Peniaze z ničoho“ (scenár: videa/secret-history-01/peniaze-z-nicoho/scenar.md).
// Každá scéna dostane svoje časovanie; pohyby sa viažu na začiatky viet (v(0), v(1), …).
import React from "react";
import { useCurrentFrame } from "remotion";
import type { CasovanaScena } from "../../casovanie";
import { presun, s, vstup } from "../../zaklad/animacia";
import { Popisok, Ram } from "../../zaklad/Ram";
import { Banka, Clovek, Kral, Krava, Mrakodrap, Papier, Robotnik, Trezor, Vrece, Zlato } from "../../znaky/znaky";
import { farby, rozlozenie } from "../../styl";

export type Popisky = Record<"italia" | "anglicko" | "zlato" | "sluby" | "cina" | "boe" | "teoria", string>;
export type ScenaProps = { sc: CasovanaScena; popisky: Popisky };

const ZEM = rozlozenie.zem;
const STRED = 540;

/** Začiatok i-tej vety scény (ak veta chýba, posledná). */
const zaciatokVety = (sc: CasovanaScena) => (i: number) => sc.vety[Math.min(i, sc.vety.length - 1)].od;

/** Krompáč: plynulý rytmus úderov, fáza posúva robotníkov voči sebe. */
const uder = (f: number, faza = 0) => (Math.sin((f + faza) / 5) + 1) / 2;

/** Výška oblúka pri hode medzi dvoma bodmi (t = 0…1). */
const oblúk = (t: number, vyska: number) => -Math.sin(Math.PI * t) * vyska;

const Papier1: React.FC<ScenaProps> = ({ sc }) => {
  const f = useCurrentFrame();
  const v = zaciatokVety(sc);
  const p = vstup(f, 0);
  const robotnici = [170, 370, 710, 910];
  return (
    <Ram trvanie={sc.trvanie}>
      <Papier x={STRED} y={900 + (1 - p) * 60} m={3 * p} />
      {robotnici.map((x, i) => {
        const r = vstup(f, v(2) + i * 4);
        return <Robotnik key={x} x={x} y={ZEM} m={0.85 * r} uder={uder(f, i * 7)} />;
      })}
    </Ram>
  );
};

const Trik: React.FC<ScenaProps> = ({ sc }) => {
  const f = useCurrentFrame();
  const v = zaciatokVety(sc);
  const t = presun(f, v(1), v(1) + s(1.6), 0, 1);
  const posunCasu = presun(f, v(1), sc.trvanie, 0, 700);
  return (
    <Ram trvanie={sc.trvanie}>
      {Array.from({ length: 16 }, (_, i) => {
        const x = ((i * 90 + posunCasu) % 1440) - 180;
        return <rect key={i} x={x} y={ZEM - 40} width={6} height={30} rx={3} fill={farby.tlmena} opacity={t} />;
      })}
      <Papier x={STRED - t * 320} y={900 + t * (ZEM - 60 - 900)} m={3 - t * 1.8} opacity={1 - presun(f, sc.trvanie - s(1), sc.trvanie, 0, 1)} />
    </Ram>
  );
};

const Vymena: React.FC<ScenaProps> = ({ sc }) => {
  const f = useCurrentFrame();
  const v = zaciatokVety(sc);
  const a = vstup(f, 0);
  const t = presun(f, v(1) + s(0.8), v(1) + s(2.2), 0, 1);
  return (
    <Ram trvanie={sc.trvanie}>
      <Clovek x={220} y={ZEM} m={a} />
      <Clovek x={860} y={ZEM} m={a} />
      <Krava x={400 + t * 300} y={ZEM + oblúk(t, 260)} m={0.9 * a} />
      <Vrece x={700 - t * 330} y={ZEM + oblúk(t, 200)} m={a} />
    </Ram>
  );
};

const BankaSc: React.FC<ScenaProps> = ({ sc }) => {
  const f = useCurrentFrame();
  const v = zaciatokVety(sc);
  const a = vstup(f, 0);
  const zlod = vstup(f, v(1) + s(0.6)) * (1 - presun(f, v(2) - s(0.3), v(2), 0, 1));
  const doBanky = presun(f, v(2), v(2) + s(1.4), 0, 1);
  const papier = vstup(f, v(2) + s(1.6));
  const pulz = 1 + 0.12 * Math.max(0, Math.sin(Math.PI * presun(f, v(3), v(3) + s(1), 0, 1)));
  const tehly = [0, 1, 2, 3, 4];
  return (
    <Ram trvanie={sc.trvanie}>
      <Banka x={800} y={ZEM} m={1.1 * vstup(f, s(0.2))} />
      <Clovek x={150} y={ZEM} m={a} />
      {tehly.map((i) => {
        const x0 = 250 + (i % 3) * 0 + (i < 3 ? (i - 1) * 85 + 60 : (i - 3.5) * 85 + 60);
        const y0 = ZEM - (i < 3 ? 0 : 32);
        return (
          <Zlato
            key={i}
            x={x0 + doBanky * (800 - x0)}
            y={y0 + doBanky * (ZEM - 60 - y0) + oblúk(doBanky, 120)}
            m={a * (1 - doBanky * 0.6)}
            opacity={1 - presun(f, v(2) + s(1.2), v(2) + s(1.5), 0, 1)}
          />
        );
      })}
      <Clovek x={540} y={ZEM} farba={farby.riziko} m={zlod} />
      <Papier x={150 + 120 * (1 - papier) + 0} y={1050} m={papier * 1.2 * pulz} />
    </Ram>
  );
};

const Cesta: React.FC<ScenaProps> = ({ sc, popisky }) => {
  const f = useCurrentFrame();
  const v = zaciatokVety(sc);
  const a = vstup(f, 0);
  const t = presun(f, v(0) + s(0.8), v(1) + s(0.6), 0, 1);
  const pulz = 1 + 0.1 * Math.max(0, Math.sin(Math.PI * presun(f, v(2), v(2) + s(0.9), 0, 1)));
  const zx = 300;
  const kx = 820;
  const bodyCesty = Array.from({ length: 24 }, (_, i) => i / 23);
  return (
    <Ram trvanie={sc.trvanie}>
      <Popisok x={zx} y={640} text={popisky.italia} opacity={a} />
      <Popisok x={kx} y={640} text={popisky.anglicko} opacity={a} />
      <Trezor x={zx} y={ZEM} w={300} h={200} opacity={a} />
      {[-90, 0, 90, -45, 45].map((dx, i) => (
        <Zlato key={i} x={zx + dx} y={ZEM - 14 - (i < 3 ? 0 : 34)} m={a * pulz} />
      ))}
      <Clovek x={kx} y={ZEM} m={a} />
      {bodyCesty.map((u) =>
        u <= t ? <circle key={u} cx={zx + u * (kx - zx)} cy={880 + oblúk(u, 160)} r={5} fill={farby.tlmena} /> : null,
      )}
      <Papier x={zx + t * (kx - zx)} y={880 + oblúk(t, 160) + 46} m={1.1 * vstup(f, s(0.4))} />
    </Ram>
  );
};

const ZNicoho: React.FC<ScenaProps> = ({ sc, popisky }) => {
  const f = useCurrentFrame();
  const v = zaciatokVety(sc);
  const a = vstup(f, 0);
  const dlznik = vstup(f, v(1)) * (1 - presun(f, v(3) + s(1.2), v(3) + s(1.6), 0, 1));
  const cisloZlata = vstup(f, v(4));
  const cisloSlubov = vstup(f, v(5));
  const pocetSlubov = Math.round(presun(f, v(5), v(5) + s(0.8), 5, 10));
  const pulzNove = 1 + 0.15 * Math.max(0, Math.sin(Math.PI * presun(f, v(6) + s(0.4), v(6) + s(1.4), 0, 1)));
  const tx = 250;
  const riadky = [0, 1, 2, 3, 4];
  return (
    <Ram trvanie={sc.trvanie}>
      <Trezor x={tx} y={ZEM} w={280} h={260} opacity={a} />
      {riadky.map((i) => (
        <Zlato key={i} x={tx} y={ZEM - 18 - i * 40} m={a} />
      ))}
      <Popisok x={tx} y={640} text={popisky.zlato} farba={farby.zlato} opacity={cisloZlata} />
      <Popisok x={tx} y={800} text="5" velkost={150} farba={farby.zlato} opacity={cisloZlata} />
      {riadky.map((i) => (
        <Papier key={`k${i}`} x={680} y={ZEM - i * 112} m={0.95 * vstup(f, i * 3)} />
      ))}
      {riadky.map((i) => (
        <Papier key={`n${i}`} x={860} y={ZEM - i * 112} m={0.95 * vstup(f, v(3) + i * 5) * pulzNove} kryty={false} />
      ))}
      <Popisok x={770} y={330} text={popisky.sluby} farba={farby.slub} opacity={cisloSlubov} />
      <Popisok x={770} y={490} text={String(pocetSlubov)} velkost={150} farba={farby.slub} opacity={cisloSlubov} />
      <Clovek x={500} y={ZEM} m={dlznik} />
    </Ram>
  );
};

const Riziko: React.FC<ScenaProps> = ({ sc }) => {
  const f = useCurrentFrame();
  const v = zaciatokVety(sc);
  const krach = presun(f, v(1), v(1) + s(0.6), 0, 1);
  const naspat = presun(f, v(2) - s(0.4), v(2), 0, 1);
  const pad = krach * (1 - naspat);
  const rad = presun(f, s(0.3), v(1), 0, 1);
  const kral = vstup(f, v(2) + s(0.2));
  const kralOdchod = presun(f, v(3) - s(1), v(3) + s(0.2), 0, 1);
  const siet = presun(f, v(3), v(3) + s(1.2), 0, 1);
  const centralna = vstup(f, v(4) + s(0.3));
  const mierkaBanky = 1 - siet * 0.45;
  const ludia = [-420, -330, -240, 240, 330, 420];
  const banky: Array<[number, number]> = [
    [190, ZEM],
    [890, ZEM],
    [300, 900],
    [780, 900],
  ];
  return (
    <Ram trvanie={sc.trvanie}>
      {banky.map(([bx, by], i) => (
        <line
          key={`l${i}`}
          x1={STRED}
          y1={ZEM - 100}
          x2={STRED + (bx - STRED) * siet}
          y2={ZEM - 100 + (by - 100 - (ZEM - 100)) * siet}
          stroke={farby.slub}
          strokeWidth={6}
          opacity={siet > 0 ? 1 : 0}
        />
      ))}
      {banky.map(([bx, by], i) => (
        <line key={`c${i}`} x1={STRED} y1={600} x2={bx} y2={by - 100} stroke={farby.slub} strokeWidth={6} opacity={centralna} />
      ))}
      <Banka x={STRED} y={ZEM + pad * 40} m={mierkaBanky} otocenie={pad * 5} farba={pad > 0.5 ? farby.riziko : farby.ink} />
      {banky.map(([bx, by], i) => (
        <Banka key={i} x={bx} y={by} m={0.55 * vstup(f, v(3) + i * 4)} />
      ))}
      <Banka x={STRED} y={640} m={0.75 * centralna} farba={farby.slub} />
      {ludia.map((dx, i) => {
        const x = STRED + dx * (1.6 - rad * 0.6);
        const viditelnost = 1 - naspat;
        return (
          <g key={i} opacity={viditelnost}>
            <Clovek x={x} y={ZEM} m={0.8} />
            <Papier x={x} y={ZEM - 140} m={0.6} farba={pad > 0.5 ? farby.riziko : farby.slub} />
          </g>
        );
      })}
      <g opacity={1 - kralOdchod}>
        <Kral x={360 - kralOdchod * 500} y={ZEM} m={kral} />
        <Papier x={360 - kralOdchod * 500} y={ZEM - 185} m={0.6 * kral} />
      </g>
    </Ram>
  );
};

const Dnes: React.FC<ScenaProps> = ({ sc, popisky }) => {
  const f = useCurrentFrame();
  const v = zaciatokVety(sc);
  const banka = vstup(f, 0);
  const rast = presun(f, v(1), v(1) + s(1.2), 0.75, 1.05);
  const sporitel = vstup(f, v(2)) * (1 - presun(f, v(3) - s(0.3), v(3), 0, 1));
  const preskrt = presun(f, v(2) + s(1), v(2) + s(1.4), 0, 1);
  const boe = vstup(f, v(4));
  const domy: Array<[number, number]> = [
    [520, 300],
    [650, 440],
    [780, 360],
    [910, 520],
  ];
  return (
    <Ram trvanie={sc.trvanie}>
      <Popisok x={230} y={760} text={popisky.cina} opacity={banka} />
      <Banka x={230} y={ZEM} m={rast * banka} />
      <g opacity={sporitel}>
        <Clovek x={560} y={ZEM} />
        <Papier x={620} y={ZEM - 60} m={0.6} />
        <line x1={480} y1={ZEM - 190} x2={680} y2={ZEM + 10} stroke={farby.riziko} strokeWidth={12} opacity={preskrt} />
        <line x1={680} y1={ZEM - 190} x2={480} y2={ZEM + 10} stroke={farby.riziko} strokeWidth={12} opacity={preskrt} />
      </g>
      <rect x={420} y={ZEM - 4} width={600 * presun(f, v(3), v(3) + s(2), 0, 1)} height={14} fill={farby.ink} />
      {domy.map(([x, h], i) => {
        const start = v(3) + i * s(0.5);
        const let_ = presun(f, start, start + s(0.6), 0, 1);
        const rastDomu = presun(f, start + s(0.6), start + s(1.2), 0, 1);
        return (
          <g key={x}>
            {let_ < 1 && let_ > 0 ? (
              <Papier x={230 + let_ * (x - 230)} y={ZEM - 260 + oblúk(let_, 200) + let_ * 250} m={0.7} kryty={false} />
            ) : null}
            {rastDomu > 0 ? <Mrakodrap x={x} y={ZEM - 4} sirka={110} vyska={h * rastDomu} /> : null}
          </g>
        );
      })}
      <g opacity={boe}>
        <Popisok x={STRED} y={420} text={popisky.boe} farba={farby.slub} velkost={46} />
        <rect x={STRED - 300} y={445} width={600} height={6} rx={3} fill={farby.slub} />
      </g>
    </Ram>
  );
};

const Otazka: React.FC<ScenaProps> = ({ sc }) => {
  const f = useCurrentFrame();
  const a = vstup(f, 0);
  const otaznik = vstup(f, s(1.5));
  const PERIODA = 50;
  return (
    <Ram trvanie={sc.trvanie}>
      {Array.from({ length: 10 }, (_, i) => {
        const t = ((f + i * (PERIODA / 10)) % PERIODA) / PERIODA;
        const x = 160 + ((i * 7) % 10) * 28;
        return <Papier key={i} x={x} y={320 + t * (ZEM - 320)} m={0.7 * a} kryty={false} opacity={1 - t * 0.6} />;
      })}
      <Clovek x={800} y={ZEM} m={1.1 * a} />
      <Popisok x={800} y={900} text="?" velkost={220} farba={farby.riziko} opacity={otaznik} />
    </Ram>
  );
};

const Odpoved: React.FC<ScenaProps> = ({ sc }) => {
  const f = useCurrentFrame();
  const v = zaciatokVety(sc);
  const vzacny = vstup(f, v(1)) * (1 - presun(f, v(2) - s(0.2), v(2), 0, 1));
  const dazd = presun(f, v(2), v(2) + s(0.5), 0, 1) * (1 - presun(f, v(5), v(5) + s(0.6), 0, 1));
  const necinny = presun(f, v(2) + s(0.6), v(2) + s(1.2), 0, 1) * (1 - presun(f, v(6), v(6) + s(0.5), 0, 1));
  const chudak = vstup(f, v(5) + s(0.4));
  const PERIODA = 45;
  return (
    <Ram trvanie={sc.trvanie}>
      <Papier x={STRED} y={720} m={1.4 * vzacny} />
      {Array.from({ length: 14 }, (_, i) => {
        const t = ((f + i * (PERIODA / 14) * 3) % PERIODA) / PERIODA;
        const x = 100 + ((i * 137) % 880);
        return <Papier key={i} x={x} y={280 + t * (ZEM - 280)} m={0.65} kryty={false} opacity={dazd * (1 - t * 0.5)} />;
      })}
      <Robotnik
        x={STRED + 160 * chudak}
        y={ZEM}
        m={1.1 * vstup(f, 0)}
        uder={necinny > 0.5 ? 0.15 : uder(f)}
        farba={necinny > 0.5 ? farby.tlmena : farby.ink}
        farbaNastroja={necinny > 0.5 ? farby.tlmena : farby.ink}
      />
      <Clovek x={250} y={ZEM} m={chudak} farba={farby.riziko} />
    </Ram>
  );
};

const Hodnota: React.FC<ScenaProps> = ({ sc }) => {
  const f = useCurrentFrame();
  const v = zaciatokVety(sc);
  const robotnici = [200, STRED, 880];
  const prazdnyTrezor = vstup(f, v(2)) * (1 - presun(f, v(3), v(3) + s(0.4), 0, 1));
  const zlata = presun(f, v(3), v(3) + s(0.8), 0, 1);
  const papier = vstup(f, v(3) + s(0.6));
  const viera = presun(f, v(4), v(4) + s(1), 0, 1);
  const PERIODA = 36;
  return (
    <Ram trvanie={sc.trvanie}>
      <Trezor x={STRED} y={880} w={260} h={200} opacity={prazdnyTrezor} />
      {robotnici.map((x, i) => (
        <g key={`v${i}`}>
          <line x1={x} y1={ZEM - 170} x2={STRED} y2={740} stroke={farby.slub} strokeWidth={5} opacity={viera} strokeDasharray="14 12" />
        </g>
      ))}
      {zlata > 0.5
        ? robotnici.map((x, i) =>
            Array.from({ length: 3 }, (_, j) => {
              const t = ((f + j * 12 + i * 5) % PERIODA) / PERIODA;
              return <circle key={`${i}-${j}`} cx={x + (STRED - x) * t} cy={ZEM - 170 + (760 - (ZEM - 170)) * t} r={9} fill={farby.zlato} opacity={1 - t * 0.3} />;
            }),
          )
        : null}
      <Papier x={STRED} y={800} m={1.8 * papier} />
      {robotnici.map((x, i) => (
        <Robotnik
          key={x}
          x={x}
          y={ZEM}
          m={0.95 * vstup(f, i * 4)}
          uder={uder(f, i * 9)}
          farbaNastroja={zlata > 0.5 ? farby.zlato : farby.ink}
        />
      ))}
    </Ram>
  );
};

const Koniec: React.FC<ScenaProps> = ({ sc }) => {
  const f = useCurrentFrame();
  return (
    <Ram trvanie={sc.trvanie}>
      <Papier x={STRED} y={900} m={3 * vstup(f, 0)} />
      <Popisok x={STRED} y={520} text="?" velkost={220} farba={farby.slub} opacity={vstup(f, s(0.6))} />
    </Ram>
  );
};

export const SCENY: Record<string, React.FC<ScenaProps>> = {
  papier: Papier1,
  trik: Trik,
  vymena: Vymena,
  banka: BankaSc,
  cesta: Cesta,
  "z-niceho": ZNicoho,
  riziko: Riziko,
  dnes: Dnes,
  otazka: Otazka,
  odpoved: Odpoved,
  hodnota: Hodnota,
  koniec: Koniec,
};
