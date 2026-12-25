import { expect, test } from "vitest";
import { hit } from "../core/hit";
import { K } from "../config/street";
import { dist, angle, chest } from "../core/model";
import { dmg, field, put, tough } from "./field";
import { reflex } from "../ai/street";
import { marks } from "../config/core";
test("貫成：打爆護盾也觸發破陣；蓄勢中衝鋒可以衝三段", () => {
  const { g, p, q } = field(13, 1); p.cd.E = 9; q.shield = 20; q.t.shield = 4; hit(g, p, q, 60, true, "basic"); expect(p.shield).toBeGreaterThan(0); expect(p.cd.E).toBeCloseTo(5);
  const go = (buff: boolean) => { const s = field(13, 1); s.q.x = 40; if (buff) { s.run(0.05, { act: "Q" }); s.run(0.6); } s.run(0.05, { act: "E" }); let n = 0, was = 0; for (let i = 0; i < 240; i++) { const o = s.p.t.again > 0; s.run(1 / 60, o ? { act: "E" } : {}); const c = s.g.fx.filter((f) => f.kind === "charger").length; if (c && !was) n++; was = c; } return n; }; expect(go(false)).toBe(2); expect(go(true)).toBe(3);
});
test("峻欽：舉盾時按 Q 推出盾牆，擋下的傷害加進去，並結束舉盾", () => {
  const go = (hurt: number) => { const s = field(14, 1); tough(s.q); s.q.z = s.p.z - 7; s.run(0.05, { act: "E" }); s.run(0.9); const f = s.g.fx.find((e) => e.kind === "bulwark")!; f.hp -= hurt; const n = s.p.load; s.run(0.05, { act: "Q" }); s.run(0.8); expect(s.p.t.carry).toBe(0); expect(s.p.load).toBe(n - 1); return s.q.st.taken; }; expect(Math.round(go(0))).toBe(dmg(14, "Q")); expect(Math.round(go(200))).toBe(dmg(14, "Q") + K.brunt);
});
test("茈菘：中毒的人碰到藤線會被纏住，沒中毒的不會", () => {
  for (const sick of [true, false]) { const { g, p, q, run } = field(16, 0); tough(q); const f = put(g, p, "vine", q.x, q.z, 0); f.vy = 3; if (sick) q.t.poison = 3; run(0.1); expect(q.t.root > 0.4).toBe(sick); run(0.8); expect(q.t.root).toBe(0); }
});
test("緻璞：敲碎自己的玉屏射出碎玉；離太遠敲不到", () => {
  const { g, p, q, run } = field(18, 1); tough(q); q.z = p.z - 9; run(0.05, { act: "E" }); run(0.8); run(0.05, { act: "A" }); run(0.7); expect(g.fx.some((f) => f.kind === "screen")).toBe(false); expect(q.st.taken).toBeGreaterThanOrEqual(K.shard - 1); const b = field(18, 1); const s = put(b.g, b.p, "screen", b.p.x, b.p.z - 5, K.screen); s.r = 1; b.run(0.05, { act: "A" }); b.run(0.4); expect(s.life).toBeGreaterThan(0); void chest;
});
test("哨虞：普攻打中顯形的敵人更痛並延長；箭雨朝顯形的人偏轉", () => {
  const { g, p, q } = field(20, 1); tough(q); hit(g, p, q, 10, true, "basic"); const a = q.st.taken; q.t.seen = 1; hit(g, p, q, 10, true, "basic"); expect(q.st.taken - 2 * a).toBeCloseTo(K.perch, 0); expect(q.t.seen).toBeCloseTo(1.8);
  const go = (seen: number) => { const s = field(20, 1); tough(s.q); s.q.z = s.p.z - 15; s.q.x = 3.6; s.run(0.05, { act: "R" }); s.run(0.9); s.q.t.seen = seen; s.run(2.6); return s.q.st.taken; }; expect(go(0)).toBe(0); expect(go(5)).toBeGreaterThan(dmg(20, "R") - 1);
});
test("哨騎：站在軍旗旁吹號是全方位；帶隊回到旗點會震開敵人", () => {
  const go = (flag: boolean) => { const s = field(21, 1); tough(s.q); s.q.z = s.p.z + 6; if (flag) { s.g.core.st = "drop"; put(s.g, s.p, "campflag", s.p.x + 1, s.p.z, 80); } s.run(0.05, { act: "Q" }); s.run(0.6); return s.q.st.taken; }; expect(go(false)).toBe(0); expect(go(true)).toBeGreaterThan(dmg(21, "Q") - 1);
  const s = field(21, 1); s.g.core.st = "drop"; tough(s.q); s.run(0.05, { act: "E" }); s.run(0.9); s.p.z -= 14; s.q.z = 22.5; s.run(0.05, { act: "E" }); s.run(0.9); expect(s.q.st.taken).toBeGreaterThan(40); expect(s.q.t.slow).toBeGreaterThan(0);
});
test("郡埕：矛柵可以收回；辛符：墨漬裡的人多封兩秒", () => {
  const { g, p, q, run } = field(22, 1); tough(q); const f = put(g, p, "palisade", p.x, p.z - 8, 0); f.vy = 3.5; run(0.05, { act: "E" }); run(1); expect(f.life).toBeLessThanOrEqual(0); expect(q.st.taken).toBeGreaterThan(dmg(22, "E") - 1);
  const go = (ink: boolean) => { const s = field(23, 1); tough(s.q); if (ink) put(s.g, s.p, "inkpool", s.q.x, s.q.z, 0).r = 3; s.run(0.05, { act: "R" }); s.run(1.4); return s.q.t.gag; }; expect(go(true) - go(false)).toBeCloseTo(2, 1);
});
test("崇役：戰旗裡每名隊友多響應一次；目標倒下時軍令轉移", () => {
  const { g, p, q, n } = field(24, 1); tough(q); q.t.decree = 4; q.by.decree = 0; const b = put(g, p, "banner", q.x, q.z, 120); b.r = 5; const got = [0, 0, 0].map(() => { const h = q.st.taken; hit(g, p, q, 10, false, "x"); return Math.round(q.st.taken - h); }); expect(got).toEqual([10 + K.decree, 10 + K.decree, 10]);
  Object.assign(n, { dead: 0, x: q.x + 3, z: q.z }); p.cd.E = 9; q.hp = 1; hit(g, p, q, 99, false, "x"); expect(n.t.decree).toBeGreaterThan(3); expect(p.cd.E).toBeCloseTo(5);
});
test("鼎渝：格擋重置渦旋步；彙靈：鉤過的人分擔一半傷害", () => {
  const a = field(25, 1); a.p.cd.E = 9; a.p.t.block = 0.3; hit(a.g, a.q, a.p, 20, true, "basic"); expect(a.p.cd.E).toBe(0);
  const { g, p, q, m, n } = field(26, 1); tough(m); Object.assign(m, { dead: 0, x: 2, z: p.z }); Object.assign(n, { dead: 0, x: 5, z: p.z - 6 }); m.t.bond = 5; m.by.bond = 0; q.t.fetter = 5; q.by.fetter = 0; const h = p.hp, k = q.hp; hit(g, n, m, 100, false, "x"); expect(h - p.hp).toBeCloseTo(15, 0); expect(k - q.hp).toBeGreaterThan(10);
});
test("鷹橡：穿過自己獵網的箭會纏住敵人", () => {
  const go = (net: boolean) => { const { g, p, q, run } = field(29, 1); tough(q); q.z = p.z - 12; if (net) put(g, p, "snarenet", p.x, p.z - 5, 80).r = 2; run(0.05, { act: "A" }); run(0.6); expect(q.st.taken).toBeGreaterThan(20); return q.t.slow; }; expect(go(true)).toBeGreaterThan(0.5); expect(go(false)).toBe(0); void marks; void dist; void angle;
});
test("AI 會推出盾牆與敲碎玉屏", () => {
  const a = field(14, 1); a.q.z = a.p.z - 6; a.p.t.carry = 2; let q = false; for (let i = 0; i < 20; i++) { a.g.tick++; q ||= reflex(a.g, a.p, a.q, 1) === "Q"; } expect(q).toBe(true); const b = field(18, 1); b.q.z = b.p.z - 8; const s = put(b.g, b.p, "screen", b.p.x, b.p.z - 1.6, 180); s.time = 1; expect(reflex(b.g, b.p, b.q, 1)).toBe("A");
});
