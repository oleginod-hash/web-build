// Testy čistej logiky bez Remotion: npm test
import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import {
  intervalSnimok,
  rozdelTitulok,
  textSerie,
  textZdroja,
  transformaciaKamery,
  validujScenu,
  type ParametreKamery,
} from "../src/logika.ts";

const p: ParametreKamery = {
  k2: { od: 1, do: 1.1 },
  k3: { posunPx: [30, 80, 160], presah: 1.2 },
  k4: { mierka: 1.25, posunPodielVysky: 0.1 },
  k6: { od: 1.25, do: 1 },
};
const testovacia = JSON.parse(fs.readFileSync(new URL("../../videa/_test/scena.json", import.meta.url), "utf8"));

test("testovacia scéna je platná", () => {
  const s = validujScenu(testovacia);
  assert.equal(s.zabery.length, 4);
  assert.equal(s.jazyk, "sk");
});

test("validácia zachytí chyby a vypíše všetky naraz", () => {
  const zla = structuredClone(testovacia);
  zla.zabery[0].kamera = "K9";
  zla.zabery[1].vrstvy.pop();
  zla.zabery[3].kamera = "K2";
  zla.zabery[2].zaciatok = 0.5;
  zla.zabery[0].asset = "../tajne.svg";
  zla.trvanie = Number.NaN;
  const sprava = (() => {
    try {
      validujScenu(zla);
      return "";
    } catch (e) {
      return (e as Error).message;
    }
  })();
  for (const kusok of ["K1–K6", "3 vrstvy", "AI záber smie mať iba K1 alebo K5", "prekrývajú", '".."', "trvanie"])
    assert.ok(sprava.includes(kusok), `chýba hlásenie: ${kusok}\n${sprava}`);
});

test("K5 mimo AI a AI bez videa sú chyba", () => {
  const zla = structuredClone(testovacia);
  zla.zabery[0].kamera = "K5";
  zla.zabery[3].asset = "_test/mriezka.svg";
  assert.throws(() => validujScenu(zla), /K5 \(orbit\) je iba pre typ AI[\s\S]*AI záber musí mať video klip/);
});

test("časovanie: susedné zábery bez diery a prekryvu", () => {
  for (const [x, y, z] of [[0, 0.75, 1.5], [1, 2, 3], [0.1, 0.2, 0.3333]]) {
    const a = intervalSnimok(x, y, 30);
    const b = intervalSnimok(y, z, 30);
    assert.equal(a.od + a.trvanie, b.od);
  }
  assert.deepEqual(intervalSnimok(0, 3, 30), { od: 0, trvanie: 90 });
});

test("kamera K1–K6", () => {
  assert.deepEqual(transformaciaKamery("K1", 0.5, p, 1920), { mierka: 1, posunX: 0, posunY: 0 });
  assert.equal(transformaciaKamery("K2", 0, p, 1920).mierka, 1);
  assert.ok(Math.abs(transformaciaKamery("K2", 1, p, 1920).mierka - 1.1) < 1e-9);
  assert.equal(transformaciaKamery("K3", 0, p, 1920, 2).posunX, 160);
  assert.equal(transformaciaKamery("K3", 1, p, 1920, 0).posunX, -30);
  assert.equal(transformaciaKamery("K4", 0, p, 1920).posunY, 192);
  assert.equal(transformaciaKamery("K4", 1, p, 1920).posunY, -192);
  assert.equal(transformaciaKamery("K6", 0, p, 1920).mierka, 1.25);
  assert.equal(transformaciaKamery("K6", 2, p, 1920).mierka, 1); // orez postupu
  assert.equal(transformaciaKamery("K2", Number.NaN, p, 1920).mierka, 1);
});

test("titulky, séria, zdroj", () => {
  assert.deepEqual(rozdelTitulok("toto je *test*"), [
    { text: "toto je ", kluc: false },
    { text: "test", kluc: true },
  ]);
  const s = validujScenu(testovacia);
  assert.equal(textSerie(s, "sk"), "TEST ŠABLÓNY · 1. časť");
  assert.equal(textSerie(s, "en"), "TEMPLATE TEST · Part 1");
  assert.equal(textZdroja(s, "sk"), "Prof. Jiang Xueqin · Predictive History · Test šablóny #1 · prednáška 1. 1. 2025");
});

test("kresby: známe id prejde, neznáme je chyba", () => {
  const s = structuredClone(testovacia);
  const i = s.zabery.findIndex((z: { kamera: string }) => z.kamera !== "K3" && z.kamera !== "K5");
  s.zabery[i].typ = "REMOTION";
  s.zabery[i].asset = "kresba:trezor";
  assert.doesNotThrow(() => validujScenu(s, ["trezor"]));
  s.zabery[i].asset = "kresba:drak";
  assert.throws(() => validujScenu(s, ["trezor"]), /neznáma kresba kresba:drak/);
});
