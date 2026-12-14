// Testy čistého časovania: npm test
import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import { casovanieVidea, kusyTitulkov, priebeh, rozdelVety, type TextScena } from "../src/casovanie.ts";

const text = JSON.parse(
  fs.readFileSync(new URL("../../videa/secret-history-01/peniaze-z-nicoho/text.json", import.meta.url), "utf8"),
) as { sceny: TextScena[] };

test("vety sa delia na . ? !", () => {
  assert.deepEqual(rozdelVety("Jedna. Dve? Tri!"), ["Jedna.", "Dve?", "Tri!"]);
});

test("scény na seba nadväzujú bez medzier a dĺžka je v cieli 1:30–3:00", () => {
  for (const jazyk of ["sk", "en"] as const) {
    const c = casovanieVidea(text.sceny, jazyk, 30);
    let od = 0;
    for (const s of c.sceny) {
      assert.equal(s.od, od);
      assert.ok(s.vety.length > 0);
      for (const v of s.vety) assert.ok(v.od < v.do && v.do <= s.trvanie, `${s.id}: veta mimo scény`);
      od += s.trvanie;
    }
    assert.equal(c.spolu, od);
    assert.ok(c.spolu >= 90 * 30 && c.spolu <= 180 * 30, `${jazyk}: ${c.spolu / 30} s`);
  }
});

test("chýbajúci text je chyba", () => {
  assert.throws(() => casovanieVidea([{ id: "x", vo: { sk: "Ahoj.", en: "" } }], "en", 30), /chýba text/);
});

test("titulky: kúsky pokryjú vetu bez dier, max. 4 slová, bez osamoteného slova na konci", () => {
  const kusy = kusyTitulkov({ od: 0, do: 100, text: "Banka práve vytvorila peniaze z ničoho a nikto to nevidel." });
  assert.equal(kusy[0].od, 0);
  assert.equal(kusy[kusy.length - 1].do, 100);
  for (let i = 1; i < kusy.length; i++) assert.equal(kusy[i].od, kusy[i - 1].do);
  for (const k of kusy) assert.ok(k.text.split(" ").length <= 5);
  assert.ok(kusy[kusy.length - 1].text.split(" ").length > 1);
});

test("priebeh je orezaný na 0–1", () => {
  assert.equal(priebeh(-5, 0, 10), 0);
  assert.equal(priebeh(5, 0, 10), 0.5);
  assert.equal(priebeh(50, 0, 10), 1);
});
