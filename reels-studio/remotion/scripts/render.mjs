// Použitie (z priečinka remotion/):
//   node scripts/render.mjs <scena.json> <sk|en> <výstup.mp4> [--animatik] [--cover=<cover.png>] [prepínače remotion]
// Príklady:
//   node scripts/render.mjs ../videa/_test/scena.json sk ../videa/_test/test-sk.mp4
//   node scripts/render.mjs ../videa/x/reel-01/scena.json sk ../videa/x/reel-01/animatik-sk.mp4 --animatik
// --animatik: chýbajúce assety nahradí kartou s popisom záberu a chýbajúci voiceover/zvuk vynechá.
// Bez neho render skončí, ak niečo chýba. Cesty sú relatívne k aktuálnemu priečinku.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const remotionDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const animatik = args.includes("--animatik");
const coverArg = args.find((a) => a.startsWith("--cover="))?.slice("--cover=".length);
const [scenaArg, jazyk, vystupArg, ...dalsie] = args.filter((a) => a !== "--animatik" && !a.startsWith("--cover="));

if (!scenaArg || !vystupArg || (jazyk !== "sk" && jazyk !== "en")) {
  console.error("Použitie: node scripts/render.mjs <scena.json> <sk|en> <výstup.mp4> [--animatik] [--cover=<cover.png>] [prepínače remotion]");
  process.exit(2);
}

const scenaCesta = path.resolve(scenaArg);
const vystup = path.resolve(vystupArg);
let scena;
try {
  scena = JSON.parse(fs.readFileSync(scenaCesta, "utf8"));
} catch (e) {
  console.error(`Nedá sa načítať ${scenaCesta}: ${e.message}`);
  process.exit(1);
}

const sync = spawnSync(process.execPath, [path.join(remotionDir, "scripts", "sync-public.mjs")], { stdio: "inherit" });
if (sync.status !== 0) process.exit(sync.status ?? 1);

// Súbory, ktoré render potrebuje (validáciu štruktúry robí šablóna).
const potrebne = new Set();
for (const z of scena.zabery ?? []) {
  if (z.asset) potrebne.add(z.asset);
  for (const v of z.vrstvy ?? []) potrebne.add(v.asset);
  for (const o of z.objekty ?? []) potrebne.add(o.asset);
}
for (const p of scena.prechody ?? []) if (p.zvuk) potrebne.add(p.zvuk);
if (scena.vo?.[jazyk]) potrebne.add(scena.vo[jazyk]);
if (coverArg) for (const k of ["pozadie", "obraz"]) if (scena.cover?.[k]) potrebne.add(scena.cover[k]);
// "kresba:<id>" nie je súbor, kreslí ju knižnica remotion/src/kresba.
const chybajuce = [...potrebne].filter(
  (p) => typeof p === "string" && !p.startsWith("kresba:") && !fs.existsSync(path.join(remotionDir, "public", p)),
);

if (chybajuce.length > 0) {
  console.error(`${animatik ? "Animatik – nahradené zástupnými kartami" : "Chýbajúce súbory"} (cesty v public/, zdroj je ../assets alebo ../videa):`);
  for (const p of chybajuce) console.error(`  - ${p}`);
  if (!animatik) process.exit(1);
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "reel-"));
const props = path.join(tmp, "props.json");
fs.writeFileSync(props, JSON.stringify({ ...scena, jazyk, chybajuce: animatik ? chybajuce : [] }));
const cli = path.join(remotionDir, "node_modules", "@remotion", "cli", "remotion-cli.js");
const spusti = (prikaz, kompozicia, ciel) => {
  fs.mkdirSync(path.dirname(ciel), { recursive: true });
  const r = spawnSync(process.execPath, [cli, prikaz, kompozicia, ciel, `--props=${props}`, ...dalsie], {
    cwd: remotionDir,
    stdio: "inherit",
  });
  return r.status ?? 1;
};

let status = spusti("render", "Reel", vystup);
if (status === 0 && coverArg) status = spusti("still", "Cover", path.resolve(coverArg));
fs.rmSync(tmp, { recursive: true, force: true });
process.exit(status);
