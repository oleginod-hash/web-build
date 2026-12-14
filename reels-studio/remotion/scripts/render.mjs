// Použitie (z priečinka remotion/):
//   node scripts/render.mjs <id-videa> <sk|en> <výstup.mp4> [--cover=<cover.png>] [prepínače remotion]
// Príklad:
//   node scripts/render.mjs peniaze-z-nicoho sk ../videa/secret-history-01/peniaze-z-nicoho/nahlad-sk.mp4 --cover=../videa/secret-history-01/peniaze-z-nicoho/cover-sk.png
// Voiceover sa pridá, ak existuje videa/**/<id-videa>/vo-<jazyk>.mp3; inak sa renderuje bez zvuku s odhadnutým časovaním.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const remotionDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const studioDir = path.resolve(remotionDir, "..");
const args = process.argv.slice(2);
const coverArg = args.find((a) => a.startsWith("--cover="))?.slice("--cover=".length);
const [id, jazyk, vystupArg, ...dalsie] = args.filter((a) => !a.startsWith("--cover="));

if (!id || !vystupArg || (jazyk !== "sk" && jazyk !== "en")) {
  console.error("Použitie: node scripts/render.mjs <id-videa> <sk|en> <výstup.mp4> [--cover=<cover.png>] [prepínače remotion]");
  process.exit(2);
}

const sync = spawnSync(process.execPath, [path.join(remotionDir, "scripts", "sync-public.mjs")], { stdio: "inherit" });
if (sync.status !== 0) process.exit(sync.status ?? 1);

const najdi = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const plna = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === id) return plna;
      const v = najdi(plna);
      if (v) return v;
    }
  }
  return null;
};
const priecinok = najdi(path.join(studioDir, "videa"));
if (!priecinok) {
  console.error(`Priečinok videa/**/${id} neexistuje.`);
  process.exit(1);
}
const voSubor = path.join(priecinok, `vo-${jazyk}.mp3`);
const vo = fs.existsSync(voSubor) ? path.relative(studioDir, voSubor).split(path.sep).join("/") : null;
console.log(vo ? `voiceover: ${vo}` : `voiceover ${path.relative(studioDir, voSubor)} chýba – render bez zvuku, časovanie je odhad`);

const props = JSON.stringify({ jazyk, vo });
const cli = path.join(remotionDir, "node_modules", "@remotion", "cli", "remotion-cli.js");
const spusti = (prikaz, kompozicia, ciel) => {
  fs.mkdirSync(path.dirname(ciel), { recursive: true });
  const r = spawnSync(process.execPath, [cli, prikaz, kompozicia, ciel, `--props=${props}`, ...dalsie], {
    cwd: remotionDir,
    stdio: "inherit",
  });
  return r.status ?? 1;
};

let status = spusti("render", id, path.resolve(vystupArg));
if (status === 0 && coverArg) status = spusti("still", `${id}-cover`, path.resolve(coverArg));
process.exit(status);
