// Použitie (z priečinka remotion/):
//   node scripts/render.mjs <cesta k scena.json> <sk|en> <výstup.mp4> [ďalšie prepínače pre remotion render]
// Príklad:
//   node scripts/render.mjs ../videa/_test/scena.json sk ../videa/_test/test-sk.mp4
// Cesty sú relatívne k aktuálnemu priečinku.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const remotionDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [scenaArg, jazyk, vystupArg, ...dalsie] = process.argv.slice(2);

if (!scenaArg || !vystupArg || (jazyk !== "sk" && jazyk !== "en")) {
  console.error("Použitie: node scripts/render.mjs <scena.json> <sk|en> <výstup.mp4> [prepínače remotion]");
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

// Chýbajúce súbory nahlás pred renderom (validáciu štruktúry robí šablóna).
const potrebne = [];
for (const z of scena.zabery ?? []) {
  if (z.asset) potrebne.push(z.asset);
  for (const v of z.vrstvy ?? []) potrebne.push(v.asset);
}
if (scena.vo?.[jazyk]) potrebne.push(scena.vo[jazyk]);
const chybajuce = potrebne.filter((p) => typeof p === "string" && !fs.existsSync(path.join(remotionDir, "public", p)));
if (chybajuce.length > 0) {
  console.error("Chýbajúce súbory (cesty v public/, zdroj je ../assets alebo ../videa):");
  for (const p of chybajuce) console.error(`  - ${p}`);
  process.exit(1);
}

const props = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "reel-")), "props.json");
fs.writeFileSync(props, JSON.stringify({ ...scena, jazyk }));
fs.mkdirSync(path.dirname(vystup), { recursive: true });

const cli = path.join(remotionDir, "node_modules", "@remotion", "cli", "remotion-cli.js");
const r = spawnSync(process.execPath, [cli, "render", "Reel", vystup, `--props=${props}`, ...dalsie], {
  cwd: remotionDir,
  stdio: "inherit",
});
fs.rmSync(path.dirname(props), { recursive: true, force: true });
process.exit(r.status ?? 1);
