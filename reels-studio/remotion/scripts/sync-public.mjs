// Zrkadlí ../assets → public/assets a voiceovery z ../videa → public/videa,
// aby ich Remotion našiel cez staticFile("assets/…") a staticFile("videa/…").
// Kopíruje iba zmenené súbory (veľkosť + čas zmeny) a maže tie, ktoré v zdroji už nie sú.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const remotionDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const studioDir = path.resolve(remotionDir, "..");
const publicDir = path.join(remotionDir, "public");

const MEDIA = new Set([".png", ".jpg", ".jpeg", ".webp", ".svg", ".mp4", ".webm", ".mov", ".mp3", ".wav", ".m4a"]);
const AUDIO = new Set([".mp3", ".wav", ".m4a"]);

const zoznam = (koren, filter) => {
  const vysledok = [];
  if (!fs.existsSync(koren)) return vysledok;
  const prejdi = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.name.startsWith(".")) continue;
      const plna = path.join(dir, e.name);
      if (e.isDirectory()) prejdi(plna);
      else if (e.isFile() && filter(e.name)) vysledok.push(path.relative(koren, plna));
    }
  };
  prejdi(koren);
  return vysledok;
};

const zrkadli = (zdroj, ciel, filter) => {
  let skopirovane = 0;
  let zmazane = 0;
  const subory = zoznam(zdroj, filter);
  const ocakavane = new Set(subory);
  for (const rel of subory) {
    const z = path.join(zdroj, rel);
    const c = path.join(ciel, rel);
    const sz = fs.statSync(z);
    if (fs.existsSync(c)) {
      const sc = fs.statSync(c);
      if (sc.size === sz.size && Math.abs(sc.mtimeMs - sz.mtimeMs) < 1) continue;
    }
    fs.mkdirSync(path.dirname(c), { recursive: true });
    fs.copyFileSync(z, c);
    fs.utimesSync(c, sz.atime, sz.mtime);
    skopirovane++;
  }
  for (const rel of zoznam(ciel, () => true)) {
    if (!ocakavane.has(rel)) {
      fs.rmSync(path.join(ciel, rel));
      zmazane++;
    }
  }
  return { pocet: subory.length, skopirovane, zmazane };
};

const pripona = (n) => path.extname(n).toLowerCase();
const a = zrkadli(path.join(studioDir, "assets"), path.join(publicDir, "assets"), (n) => MEDIA.has(pripona(n)));
const v = zrkadli(path.join(studioDir, "videa"), path.join(publicDir, "videa"), (n) => AUDIO.has(pripona(n)));
console.log(
  `sync: assets ${a.pocet} súborov (${a.skopirovane} skopírovaných, ${a.zmazane} zmazaných), ` +
    `voiceovery ${v.pocet} (${v.skopirovane} skopírovaných, ${v.zmazane} zmazaných)`,
);
