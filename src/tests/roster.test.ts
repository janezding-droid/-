import { expect, test } from "vitest";
import { agents, areaOf, Ecd, gait, names, Qcd, throwRange } from "../config/agents";
import { charge, gain, orbs, trim } from "../config/core";
import { dossier, power, traits } from "../config/facts";
import { passive, raw } from "../config/streetfacts";
import * as S from "../config/street";
import { slots } from "../core/street";
import { drawn } from "../ui/icons";
import { names as sounds } from "../audio/sfx";
import { linger, art } from "../render/ultfx";
const ALL = 30, ok = (v: unknown) => typeof v === "number" && Number.isFinite(v);
test("以特務編號為索引的表都剛好三十筆，沒有 NaN 或 undefined", () => {
  for (const [k, l] of Object.entries({ agents, names, gait, Ecd, Qcd, charge, trim, gain, linger, art })) { expect(l.length, k).toBe(ALL); (l as unknown[]).forEach((v, i) => expect(v, `${k}[${i}]`).toBeDefined()); }
  for (const l of [Ecd, Qcd, charge, trim, gain, linger]) l.forEach((v) => expect(ok(v)).toBe(true));
  for (const [k, l] of Object.entries({ Qd: S.Qd, Ed: S.Ed, Rd: S.Rd, Ecd: S.Ecd, Qcd: S.Qcd, heavy: S.heavy, charge: S.charge, trim: S.trim, gain: S.gain, roster: S.roster, passive })) expect(l.length, "street." + k).toBe(17);
  expect(new Set(names).size).toBe(ALL); expect(names[0].codePointAt(1)).toBe(0x92ed);
});
test("每位特務的數值、資料卡、圖示與音效齊全", () => {
  for (const a of agents) {
    for (const v of [a.hp, a.speed, a.range, a.dps, a.skills.Q.cd, a.skills.E.cd, a.skills.R.cd, a.skills.Q.damage, a.skills.E.damage, a.skills.R.damage, a.skills.R.wind, orbs(a.id, 4), power(a.id, 50)]) expect(ok(v), a.name).toBe(true);
    expect(a.color).toMatch(/^#[0-9a-f]{6}$/); for (const g of gait[a.id].chain) expect(g.gap).toBeGreaterThan(g.wind);
    expect(JSON.stringify([dossier(a.id), dossier(a.id, false), traits(a.id)])).not.toMatch(/NaN|undefined|null/);
    for (const k of ["Q", "E", "R"]) { expect(drawn(a.id + k), a.id + k).toBe(true); expect(sounds, `cast_${a.id}${k}`).toContain(`cast_${a.id}${k}`); }
    expect(drawn("A" + a.id)).toBe(true); for (const n of ["ult_" + a.id, "swing_" + gait[a.id].sound, "impact_" + gait[a.id].sound, ...(gait[a.id].speed ? ["fire_" + gait[a.id].sound] : [])]) expect(sounds, n).toContain(n);
  }
  for (let a = S.FIRST; a < ALL; a++) for (const k of ["Q", "E", "R"]) expect(raw[a + k], a + k).toBeTruthy();
  for (const k of Object.keys(S.throwRange)) expect(ok(throwRange[k]) && ok(areaOf[k]), k).toBe(true);
  for (const k of Object.keys(slots)) if (k !== "signal" && k !== "chirp") expect(sounds, "hit_" + k).toContain("hit_" + k);
});
