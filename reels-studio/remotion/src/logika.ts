// Čistá logika bez React a bez Remotion: typy scény, validácia, časovanie, kamera.
// Testuje sa samostatne (scripts/test-logika.ts), preto tu nie sú žiadne importy.

export type Jazyk = "sk" | "en";
export const JAZYKY: readonly Jazyk[] = ["sk", "en"];

export type DvojjazycnyText = Record<Jazyk, string>;
export type KodKamery = "K1" | "K2" | "K3" | "K4" | "K5" | "K6";
export const KODY_KAMERY: readonly KodKamery[] = ["K1", "K2", "K3", "K4", "K5", "K6"];
export type TypZaberu = "REMOTION" | "AI" | "STATIC";
export type TypPeciatky = "TEORIA" | "PREDIKCIA" | "VYKLAD";
export type SablonaTextu = "nadpis" | "text";

/** Stred (x, y) a šírka v px rámu 1080×1920. Bez umiestnenia vyplní obrázok celý rám. */
export type Umiestnenie = { x: number; y: number; sirka: number };
export type Vrstva = { asset: string; hlbka: 0 | 1 | 2; umiestnenie?: Umiestnenie }; // 0 = zadná, 2 = predná
/** Papierový objekt alebo postava v zábere: príde s pruženým nábehom, voliteľne sa presunie do (doX, doY). Časy relatívne k záberu. */
export type Objekt = Umiestnenie & { asset: string; doX?: number; doY?: number; zaciatok?: number; koniec?: number };
export type TextVObraze = {
  sablona: SablonaTextu;
  text: DvojjazycnyText;
  zaciatok?: number; // s, relatívne k začiatku záberu
  koniec?: number;
};
export type Zaber = {
  id: string;
  zaciatok: number; // s, absolútne v reeli
  koniec: number;
  typ: TypZaberu;
  kamera: KodKamery;
  asset?: string;
  vrstvy?: Vrstva[];
  texty?: TextVObraze[];
  objekty?: Objekt[];
  popis?: string; // čo je v zábere; v animatiku sa ukáže namiesto chýbajúceho assetu
};
export type Titulok = { zaciatok: number; koniec: number; text: string };
export type Peciatka = { typ: TypPeciatky; zaciatok: number; koniec: number };
export type Prechod = { typ: "opona"; zaciatok: number; zvuk?: string }; // STYL.md §7, trvá 1 s
export type Cover = { titulok: DvojjazycnyText; pozadie?: string; obraz?: string };
export const DLZKA_OPONY_S = 1;

export type Scena = {
  verzia: 1;
  jazyk: Jazyk;
  trvanie: number; // s
  seria: { nazov: DvojjazycnyText; diel: number };
  zdroj: { datumPrednasky?: string };
  peciatky: Peciatka[];
  podtitulky: Record<Jazyk, Titulok[]>;
  vo: Partial<Record<Jazyk, string>>;
  zabery: Zaber[];
  prechody: Prechod[];
  cover?: Cover;
  /** Doplní iba render skript: assety, ktoré ešte neexistujú; v animatiku sa nahradia popisom záberu. */
  chybajuce: string[];
};

const VIDEO_PRIPONY = [".mp4", ".webm", ".mov"];
const OBRAZ_PRIPONY = [".png", ".jpg", ".jpeg", ".webp", ".svg"];
const AUDIO_PRIPONY = [".mp3", ".wav", ".m4a"];
export const MAX_TRVANIE_S = 180;

export const jeVideo = (cesta: string) =>
  VIDEO_PRIPONY.some((p) => cesta.toLowerCase().endsWith(p));
export const PREFIX_KRESBY = "kresba:";
/** Asset kreslený kódom (remotion/src/kresba), nie súbor. */
export const jeKresba = (asset: string) => asset.startsWith(PREFIX_KRESBY);
let znameKresby: ReadonlySet<string> = new Set();
const jeObraz = (cesta: string) =>
  jeKresba(cesta) ? znameKresby.has(cesta.slice(PREFIX_KRESBY.length)) : OBRAZ_PRIPONY.some((p) => cesta.toLowerCase().endsWith(p));
const jeAudio = (cesta: string) =>
  AUDIO_PRIPONY.some((p) => cesta.toLowerCase().endsWith(p));

// ---------- Validácia ----------

type Obj = Record<string, unknown>;
const jeObj = (v: unknown): v is Obj =>
  typeof v === "object" && v !== null && !Array.isArray(v);
const jeCislo = (v: unknown): v is number =>
  typeof v === "number" && Number.isFinite(v);
const jeText = (v: unknown): v is string => typeof v === "string" && v.length > 0;

const chybaCesty = (cesta: unknown): string | null => {
  if (!jeText(cesta)) return "chýba cesta";
  if (cesta.startsWith("/") || /^[a-zA-Z]:/.test(cesta)) return `cesta nesmie byť absolútna: ${cesta}`;
  if (cesta.split(/[\\/]/).includes("..")) return `cesta nesmie obsahovať "..": ${cesta}`;
  return null;
};

const overDvojjazycny = (v: unknown, kde: string, chyby: string[]) => {
  if (!jeObj(v)) {
    chyby.push(`${kde}: očakávam { sk, en }`);
    return;
  }
  for (const j of JAZYKY) if (!jeText(v[j])) chyby.push(`${kde}.${j}: chýba text`);
};

const overInterval = (
  z: unknown,
  k: unknown,
  max: number,
  kde: string,
  chyby: string[],
): boolean => {
  if (!jeCislo(z) || !jeCislo(k)) {
    chyby.push(`${kde}: zaciatok/koniec musia byť konečné čísla`);
    return false;
  }
  if (z < 0 || k <= z || k > max + 1e-6) {
    chyby.push(`${kde}: interval ${z}–${k} s je mimo 0–${max} s alebo prázdny`);
    return false;
  }
  return true;
};

const overUmiestnenie = (u: unknown, kde: string, chyby: string[]) => {
  if (!jeObj(u)) return chyby.push(`${kde}: očakávam { x, y, sirka }`);
  for (const k of ["x", "y"] as const)
    if (!jeCislo(u[k]) || (u[k] as number) < -2000 || (u[k] as number) > 4000) chyby.push(`${kde}.${k}: číslo v px (-2000 až 4000)`);
  if (!jeCislo(u.sirka) || (u.sirka as number) <= 0 || (u.sirka as number) > 4000) chyby.push(`${kde}.sirka: číslo v px (0 až 4000)`);
};

/**
 * Overí surový JSON scény. Vráti scénu s doplnenými predvolenými hodnotami, alebo vyhodí chybu so všetkými nájdenými problémami.
 * `kresby` = id kresieb, ktoré knižnica pozná (asset "kresba:<id>").
 */
export const validujScenu = (vstup: unknown, kresby: readonly string[] = []): Scena => {
  znameKresby = new Set(kresby);
  const chyby: string[] = [];
  if (!jeObj(vstup)) throw new Error("scena.json: koreň musí byť objekt");
  const s = vstup;

  if (s.verzia !== 1) chyby.push(`verzia: podporovaná je 1, je ${String(s.verzia)}`);
  const jazyk = s.jazyk ?? "sk";
  if (!JAZYKY.includes(jazyk as Jazyk)) chyby.push(`jazyk: "${String(jazyk)}" nie je sk ani en`);

  const trvanie = s.trvanie;
  if (!jeCislo(trvanie) || trvanie <= 0 || trvanie > MAX_TRVANIE_S) {
    chyby.push(`trvanie: musí byť číslo v (0, ${MAX_TRVANIE_S}] s`);
  }
  const max = jeCislo(trvanie) ? trvanie : 0;

  if (!jeObj(s.seria)) chyby.push("seria: chýba { nazov: { sk, en }, diel }");
  else {
    overDvojjazycny(s.seria.nazov, "seria.nazov", chyby);
    if (!Number.isInteger(s.seria.diel) || (s.seria.diel as number) < 1)
      chyby.push("seria.diel: celé číslo ≥ 1");
  }

  const zdroj = s.zdroj ?? {};
  if (!jeObj(zdroj)) chyby.push("zdroj: musí byť objekt");
  else if (zdroj.datumPrednasky !== undefined && !jeText(zdroj.datumPrednasky))
    chyby.push("zdroj.datumPrednasky: neprázdny text");

  const peciatky = s.peciatky ?? [];
  if (!Array.isArray(peciatky)) chyby.push("peciatky: musí byť pole");
  else
    peciatky.forEach((p, i) => {
      const kde = `peciatky[${i}]`;
      if (!jeObj(p)) return chyby.push(`${kde}: musí byť objekt`);
      if (!["TEORIA", "PREDIKCIA", "VYKLAD"].includes(p.typ as string))
        chyby.push(`${kde}.typ: TEORIA / PREDIKCIA / VYKLAD`);
      overInterval(p.zaciatok, p.koniec, max, kde, chyby);
    });

  const podtitulky = s.podtitulky ?? { sk: [], en: [] };
  if (!jeObj(podtitulky)) chyby.push("podtitulky: očakávam { sk: [...], en: [...] }");
  else
    for (const j of JAZYKY) {
      const zoznam = podtitulky[j] ?? [];
      if (!Array.isArray(zoznam)) {
        chyby.push(`podtitulky.${j}: musí byť pole`);
        continue;
      }
      zoznam.forEach((t, i) => {
        const kde = `podtitulky.${j}[${i}]`;
        if (!jeObj(t)) return chyby.push(`${kde}: musí byť objekt`);
        if (!jeText(t.text)) chyby.push(`${kde}.text: chýba`);
        overInterval(t.zaciatok, t.koniec, max, kde, chyby);
      });
    }

  const vo = s.vo ?? {};
  if (!jeObj(vo)) chyby.push("vo: musí byť objekt { sk?, en? }");
  else
    for (const j of JAZYKY) {
      if (vo[j] === undefined) continue;
      const ch = chybaCesty(vo[j]);
      if (ch) chyby.push(`vo.${j}: ${ch}`);
      else if (!jeAudio(vo[j] as string)) chyby.push(`vo.${j}: očakávam ${AUDIO_PRIPONY.join("/")}`);
    }

  if (!Array.isArray(s.zabery) || s.zabery.length === 0) chyby.push("zabery: aspoň jeden záber");
  else {
    const ids = new Set<string>();
    s.zabery.forEach((z, i) => {
      const kde = `zabery[${i}]`;
      if (!jeObj(z)) return chyby.push(`${kde}: musí byť objekt`);
      const id = jeText(z.id) ? z.id : `#${i}`;
      const k = `${kde} (${id})`;
      if (!jeText(z.id)) chyby.push(`${kde}.id: chýba`);
      else if (ids.has(z.id)) chyby.push(`${k}: duplicitné id`);
      else ids.add(z.id);
      const okInterval = overInterval(z.zaciatok, z.koniec, max, k, chyby);
      if (!["REMOTION", "AI", "STATIC"].includes(z.typ as string))
        chyby.push(`${k}.typ: REMOTION / AI / STATIC`);
      if (z.popis !== undefined && typeof z.popis !== "string") chyby.push(`${k}.popis: text`);
      if (!KODY_KAMERY.includes(z.kamera as KodKamery))
        chyby.push(`${k}.kamera: povolené sú iba K1–K6 (STYL.md §6)`);

      // STYL.md §6: K5 vzniká iba v AI klipe; AI klip ďalej Remotion nehýbe (K1 alebo K5).
      if (z.kamera === "K5" && z.typ !== "AI") chyby.push(`${k}: K5 (orbit) je iba pre typ AI`);
      if (z.typ === "AI" && z.kamera !== "K1" && z.kamera !== "K5")
        chyby.push(`${k}: AI záber smie mať iba K1 alebo K5`);

      if (z.kamera === "K3") {
        if (!Array.isArray(z.vrstvy) || z.vrstvy.length !== 3)
          chyby.push(`${k}: K3 (paralaxa) potrebuje presne 3 vrstvy (hlbka 0, 1, 2)`);
        else {
          const hlbky = z.vrstvy.map((v) => (jeObj(v) ? v.hlbka : undefined)).sort();
          if (hlbky.join(",") !== "0,1,2") chyby.push(`${k}.vrstvy: hĺbky musia byť 0, 1, 2`);
          z.vrstvy.forEach((v, vi) => {
            const ch = jeObj(v) ? chybaCesty(v.asset) : "musí byť objekt";
            if (jeObj(v) && v.umiestnenie !== undefined) overUmiestnenie(v.umiestnenie, `${k}.vrstvy[${vi}].umiestnenie`, chyby);
            if (ch) chyby.push(`${k}.vrstvy[${vi}]: ${ch}`);
            else if (!jeObraz((v as Obj).asset as string))
              chyby.push(`${k}.vrstvy[${vi}]: vrstva musí byť obrázok/SVG alebo známa kresba`);
          });
        }
        if (z.asset !== undefined) chyby.push(`${k}: K3 používa vrstvy, nie asset`);
      } else {
        const ch = chybaCesty(z.asset);
        if (ch) chyby.push(`${k}.asset: ${ch}`);
        else {
          const a = z.asset as string;
          if (z.typ === "AI" && !jeVideo(a)) chyby.push(`${k}: AI záber musí mať video klip`);
          if (z.typ !== "AI" && !jeObraz(a) && !jeVideo(a))
            chyby.push(`${k}.asset: ${jeKresba(a) ? "neznáma kresba" : "neznámy typ súboru"} ${a}`);
        }
        if (z.vrstvy !== undefined) chyby.push(`${k}: vrstvy sú iba pre K3`);
      }

      const objekty = z.objekty ?? [];
      if (!Array.isArray(objekty)) chyby.push(`${k}.objekty: musí byť pole`);
      else
        objekty.forEach((o, oi) => {
          const ko = `${k}.objekty[${oi}]`;
          if (!jeObj(o)) return chyby.push(`${ko}: musí byť objekt`);
          const ch = chybaCesty(o.asset);
          if (ch) chyby.push(`${ko}.asset: ${ch}`);
          else if (!jeObraz(o.asset as string)) chyby.push(`${ko}.asset: musí byť obrázok alebo známa kresba (${String(o.asset)})`);
          overUmiestnenie(o, ko, chyby);
          for (const kk of ["doX", "doY"] as const)
            if (o[kk] !== undefined && !jeCislo(o[kk])) chyby.push(`${ko}.${kk}: číslo v px`);
          if (okInterval && (o.zaciatok !== undefined || o.koniec !== undefined)) {
            const dlzka = (z.koniec as number) - (z.zaciatok as number);
            overInterval(o.zaciatok ?? 0, o.koniec ?? dlzka, dlzka, ko, chyby);
          }
        });
      if (z.typ === "AI" && Array.isArray(objekty) && objekty.length > 0)
        chyby.push(`${k}: AI záber nemá Remotion objekty (pohyb robí klip)`);

      const texty = z.texty ?? [];
      if (!Array.isArray(texty)) chyby.push(`${k}.texty: musí byť pole`);
      if (Array.isArray(texty) && okInterval) {
        const dlzka = (z.koniec as number) - (z.zaciatok as number);
        texty.forEach((t, ti) => {
          const kt = `${k}.texty[${ti}]`;
          if (!jeObj(t)) return chyby.push(`${kt}: musí byť objekt`);
          if (t.sablona !== "nadpis" && t.sablona !== "text") chyby.push(`${kt}.sablona: nadpis / text`);
          overDvojjazycny(t.text, `${kt}.text`, chyby);
          if (t.zaciatok !== undefined || t.koniec !== undefined)
            overInterval(t.zaciatok ?? 0, t.koniec ?? dlzka, dlzka, kt, chyby);
        });
      }
    });

    // Zábery sa nesmú prekrývať (medzery sú povolené, ukáže sa bg-dark).
    const zoradene = (s.zabery as Obj[])
      .filter((z) => jeObj(z) && jeCislo(z.zaciatok) && jeCislo(z.koniec))
      .sort((a, b) => (a.zaciatok as number) - (b.zaciatok as number));
    for (let i = 1; i < zoradene.length; i++) {
      if ((zoradene[i].zaciatok as number) < (zoradene[i - 1].koniec as number) - 1e-6)
        chyby.push(`zabery: ${String(zoradene[i - 1].id)} a ${String(zoradene[i].id)} sa prekrývajú`);
    }
  }

  const prechody = s.prechody ?? [];
  if (!Array.isArray(prechody)) chyby.push("prechody: musí byť pole");
  else
    prechody.forEach((p, i) => {
      const kde = `prechody[${i}]`;
      if (!jeObj(p)) return chyby.push(`${kde}: musí byť objekt`);
      if (p.typ !== "opona") chyby.push(`${kde}.typ: povolený je iba "opona" (STYL.md §7)`);
      overInterval(p.zaciatok, (p.zaciatok as number) + DLZKA_OPONY_S, max, kde, chyby);
      if (p.zvuk !== undefined) {
        const ch = chybaCesty(p.zvuk);
        if (ch) chyby.push(`${kde}.zvuk: ${ch}`);
        else if (!jeAudio(p.zvuk as string)) chyby.push(`${kde}.zvuk: očakávam ${AUDIO_PRIPONY.join("/")}`);
      }
    });

  const cover = s.cover;
  if (cover !== undefined) {
    if (!jeObj(cover)) chyby.push("cover: musí byť objekt");
    else {
      overDvojjazycny(cover.titulok, "cover.titulok", chyby);
      if (cover.postava !== undefined) chyby.push("cover.postava: pole sa už nepoužíva, použi cover.obraz");
      for (const k of ["pozadie", "obraz"] as const) {
        if (cover[k] === undefined) continue;
        const ch = chybaCesty(cover[k]);
        if (ch) chyby.push(`cover.${k}: ${ch}`);
        else if (!jeObraz(cover[k] as string)) chyby.push(`cover.${k}: musí byť obrázok alebo známa kresba`);
      }
    }
  }

  const chybajuce = s.chybajuce ?? [];
  if (!Array.isArray(chybajuce) || !chybajuce.every(jeText)) chyby.push("chybajuce: pole ciest");

  if (chyby.length > 0) throw new Error(`scena.json je neplatná:\n- ${chyby.join("\n- ")}`);

  return {
    verzia: 1,
    jazyk: jazyk as Jazyk,
    trvanie: trvanie as number,
    seria: s.seria as Scena["seria"],
    zdroj: zdroj as Scena["zdroj"],
    peciatky: peciatky as Peciatka[],
    podtitulky: {
      sk: ((podtitulky as Obj).sk ?? []) as Titulok[],
      en: ((podtitulky as Obj).en ?? []) as Titulok[],
    },
    vo: vo as Scena["vo"],
    zabery: s.zabery as Zaber[],
    prechody: prechody as Prechod[],
    cover: cover as Cover | undefined,
    chybajuce: chybajuce as string[],
  };
};

// ---------- Časovanie ----------

/** Sekundy → interval snímok. Obe hranice sa zaokrúhľujú rovnako, takže susedné zábery nemajú dieru ani prekryv. */
export const intervalSnimok = (zaciatok: number, koniec: number, fps: number) => {
  const od = Math.round(zaciatok * fps);
  const trvanie = Math.max(1, Math.round(koniec * fps) - od);
  return { od, trvanie };
};

// ---------- Kamera ----------

export type Transformacia = { mierka: number; posunX: number; posunY: number };

export type ParametreKamery = {
  k2: { od: number; do: number };
  k3: { posunPx: readonly [number, number, number]; presah: number };
  k4: { mierka: number; posunPodielVysky: number };
  k6: { od: number; do: number };
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const orez = (t: number) => (Number.isFinite(t) ? Math.min(1, Math.max(0, t)) : 0);

/**
 * Transformácia obrazu pre kód kamery. `t` je postup záberu 0–1 už po easingu.
 * Posuny sú v pixeloch voči rámu 1080×1920. K3 vracia posun pre danú hĺbku vrstvy.
 * K5 (orbit) robí AI klip, preto je tu rovnaký ako K1.
 */
export const transformaciaKamery = (
  kod: KodKamery,
  tVstup: number,
  p: ParametreKamery,
  vyskaRamu: number,
  hlbka: 0 | 1 | 2 = 0,
): Transformacia => {
  const t = orez(tVstup);
  switch (kod) {
    case "K1":
    case "K5":
      return { mierka: 1, posunX: 0, posunY: 0 };
    case "K2":
      return { mierka: lerp(p.k2.od, p.k2.do, t), posunX: 0, posunY: 0 };
    case "K3": {
      const a = p.k3.posunPx[hlbka];
      return { mierka: p.k3.presah, posunX: lerp(a, -a, t), posunY: 0 };
    }
    case "K4": {
      const a = p.k4.posunPodielVysky * vyskaRamu;
      // Kamera ide zhora nadol, obsah sa teda posúva nahor.
      return { mierka: p.k4.mierka, posunX: 0, posunY: lerp(a, -a, t) };
    }
    case "K6":
      return { mierka: lerp(p.k6.od, p.k6.do, t), posunX: 0, posunY: 0 };
  }
};

// ---------- Texty ----------

export type CastTitulku = { text: string; kluc: boolean };

/** Rozdelí titulok na časti; kľúčové slovo je v hviezdičkách: "toto je *kľúč*". */
export const rozdelTitulok = (text: string): CastTitulku[] => {
  const casti: CastTitulku[] = [];
  const re = /\*([^*]+)\*/g;
  let posledny = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (m.index > posledny) casti.push({ text: text.slice(posledny, m.index), kluc: false });
    casti.push({ text: m[1], kluc: true });
    posledny = m.index + m[0].length;
  }
  if (posledny < text.length) casti.push({ text: text.slice(posledny), kluc: false });
  return casti;
};

const NAZVY_PECIATOK: Record<TypPeciatky, DvojjazycnyText> = {
  TEORIA: { sk: "TEÓRIA", en: "THEORY" },
  PREDIKCIA: { sk: "PREDIKCIA", en: "PREDICTION" },
  VYKLAD: { sk: "VÝKLAD", en: "INTERPRETATION" },
};
export const textPeciatky = (typ: TypPeciatky, jazyk: Jazyk) => NAZVY_PECIATOK[typ][jazyk];

export const textSerie = (scena: Scena, jazyk: Jazyk) => {
  const nazov = scena.seria.nazov[jazyk].toUpperCase();
  return jazyk === "sk" ? `${nazov} · ${scena.seria.diel}. časť` : `${nazov} · Part ${scena.seria.diel}`;
};

/** CLAUDE.md pravidlo 4 a STYL.md §8; dátum prednášky podľa pravidla 3 (geopolitika). */
export const textZdroja = (scena: Scena, jazyk: Jazyk) => {
  const zaklad = `Prof. Jiang Xueqin · Predictive History · ${scena.seria.nazov[jazyk]} #${scena.seria.diel}`;
  const d = scena.zdroj.datumPrednasky;
  if (!d) return zaklad;
  return `${zaklad} · ${jazyk === "sk" ? "prednáška" : "lecture"} ${d}`;
};
