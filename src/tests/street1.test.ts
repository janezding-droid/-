import { expect, test } from "vitest";
import { add } from "../core/skills";
import { hit } from "../core/hit";
import { STARS } from "../core/street1";
import { K } from "../config/street";
import { agents } from "../config/agents";
import { dist } from "../core/model";
import { dmg, field, tough, put } from "./field";
import { wish } from "../ai/street";
// ── 貫成
test("貫成：摧毀構造物得護盾並縮短 E；蓄馬勢免疫緩速、對護盾加倍並加重擊退", () => {
  const { g, p, q } = field(13, 2); p.cd.E = 9; const f = put(g, q, "beacon", p.x, p.z - 2, 20); f.r = 0.7; hitBuild(g, p); expect(f.life).toBe(0); expect(p.shield).toBeGreaterThan(20); expect(p.cd.E).toBeCloseTo(5, 0);
  const s = field(13, 0); tough(s.q); s.run(0.05, { act: "Q" }); s.run(0.6); expect(s.p.t.steady).toBeGreaterThan(1.5); s.p.t.slow = 2; s.p.t.root = 2; s.run(0.05); expect(s.p.t.slow + s.p.t.root).toBe(0);
  const a = field(13, 0), b = field(13, 0); for (const x of [a, b]) { tough(x.q); x.q.shield = 200; x.q.t.shield = 9; } b.p.t.steady = 2; hit(a.g, a.p, a.q, 40, true, "basic"); hit(b.g, b.p, b.q, 40, true, "basic"); expect((200 - b.q.shield) / (200 - a.q.shield)).toBeCloseTo(2, 1); expect(b.q.z).toBeLessThan(a.q.z - 2); expect(b.p.t.steady).toBe(0);
});
test("貫成：衝鋒十二公尺，窗口內可轉向再衝，第二段後有空檔；可被格擋", () => {
  const { g, p, q, run } = field(13, 0); tough(q); q.z = p.z - 6; const z = p.z; put(g, q, "banner", p.x, p.z - 3, 120).r = 5; run(0.05, { act: "E" }); run(0.95); expect(z - p.z).toBeGreaterThan(8); expect(q.st.taken).toBeGreaterThan(58); expect(g.fx.some((f) => f.kind === "banner")).toBe(false);
  run(0.1); expect(p.t.again).toBeGreaterThan(0); const x = p.x; run(0.05, { act: "E", yaw: Math.PI / 2 }); run(0.32, { yaw: Math.PI / 2 }); expect(p.x - x).toBeGreaterThan(4.5); run(0.1); expect(p.t.lock).toBeGreaterThan(0.3); expect(p.t.again).toBe(0);
  const b = field(13, 0); b.run(0.05, { act: "E" }); b.run(0.35); b.run(0.4, {}, { act: "B" }); expect(b.q.st.taken).toBe(0); expect(b.q.st.parry).toBe(1);
});
test("貫成：萬騎五波往前推並踩碎構造物；橫向走開就不會再中", () => {
  const { g, p, q, run } = field(13, 0); tough(q); q.z = p.z - 8; const f = put(g, q, "knellbell", p.x + 1, p.z - 12, 100); f.r = 6; run(0.05, { act: "R" }); run(4); expect(q.st.taken).toBeGreaterThan(150); expect(q.z).toBeLessThan(p.z - 12); expect(f.life).toBe(0);
  const s = field(13, 0); tough(s.q); s.q.z = s.p.z - 8; s.run(0.05, { act: "R" }); s.run(1.4); const h = s.q.st.taken; s.q.x += 4; s.run(3); expect(s.q.st.taken - h).toBeLessThan(46);
});
// ── 勁樺
test("勁樺：受傷累積岳勢並轉成下一次 Q 或 E 的傷害；六秒沒受傷就歸零", () => {
  const a = field(15, 0), b = field(15, 0); for (const s of [a, b]) { tough(s.q); s.q.z = s.p.z - 4; } hit(b.g, b.q, b.p, 400, false, "x"); expect(b.p.gauge).toBeCloseTo(K.rage); for (const s of [a, b]) { s.run(0.05, { act: "E" }); s.run(0.6); } expect(b.q.st.taken - a.q.st.taken).toBeCloseTo(K.rage, 0); expect(b.p.gauge).toBe(0); expect(a.q.t.slow).toBeGreaterThan(0);
  hit(b.g, b.q, b.p, 100, false, "x"); expect(b.p.gauge).toBeGreaterThan(10); b.run(6.2); expect(b.p.gauge).toBe(0);
});
test("勁樺：架勢正面減傷、背後不減；提早震開只剩一半岳勢", () => {
  const a = field(15, 1); tough(a.p); a.run(0.05, { act: "Q" }); a.run(0.3); expect(a.p.t.brace).toBeGreaterThan(0.6); hit(a.g, a.q, a.p, 100, false, "x"); const at = a.p.z; expect(a.p.st.taken).toBeCloseTo(60, 0); a.run(0.3, { z: -1 }); expect(a.p.z).toBeCloseTo(at); a.q.z = a.p.z + 3; hit(a.g, a.q, a.p, 100, false, "x"); expect(a.p.st.taken).toBeCloseTo(160, 0);
  const b = field(15, 0); tough(b.q); b.q.z = b.p.z - 2.5; b.p.gauge = 40; b.p.t.rage = 6; b.run(0.05, { act: "Q" }); b.run(1.6); expect(b.q.st.taken).toBeCloseTo(dmg(15, "Q") + 40, 0); expect(dist(b.p, b.q)).toBeGreaterThan(4);
  const c = field(15, 0); tough(c.q); c.q.z = c.p.z - 2.5; c.p.gauge = 40; c.p.t.rage = 6; c.run(0.05, { act: "Q" }); c.run(0.5); c.run(0.05, { act: "Q" }); c.run(0.2); expect(c.q.st.taken).toBeCloseTo(dmg(15, "Q") + 20, 0);
});
test("勁樺：擲斧後空手，再按一次躍到斧旁拿回武器；不按則三秒後飛回", () => {
  const { g, p, q, run } = field(15, 0); tough(q); q.z = p.z - 9; p.pitch = -0.16; run(0.05, { act: "R" }); run(1.5); expect(q.st.taken).toBeGreaterThan(175); expect(p.t.bare).toBeGreaterThan(1); const axe = g.fx.find((f) => f.kind === "axe")!; run(0.05, { act: "R" }); run(0.8); expect(dist(p, axe)).toBeLessThan(3); expect(p.t.bare).toBe(0);
  const s = field(15, 0); tough(s.q); s.q.x += 20; s.p.pitch = -0.16; s.run(0.05, { act: "R" }); s.run(1.5); expect(s.p.t.bare).toBeGreaterThan(0); s.run(3.4); expect(s.p.t.bare).toBe(0);
});
// ── 鴻罡
test("鴻罡：七種命中各亮一星，重複同一招不會再亮；七星後追加並重置 E", () => {
  const { g, p, q } = field(17, 0); tough(q); p.stage = 0; hit(g, p, q, 10, true, "basic"); hit(g, p, q, 10, true, "basic"); expect(p.gauge).toBe(1); p.stage = 1; hit(g, p, q, 10, true, "basic"); p.stage = 2; hit(g, p, q, 10, true, "basic"); hit(g, p, q, 10, true, "palm"); hit(g, p, q, 10, false, "stride"); p.cd.D = 3; hit(g, p, q, 10, true, "basic"); p.ground = false; hit(g, p, q, 10, true, "basic"); expect(p.gauge).toBe(STARS);
  p.cd.E = 9; const h = q.st.taken; hit(g, p, q, 10, false, "palm"); expect(q.st.taken - h).toBeCloseTo(10 + K.seven, 0); expect(p.cd.E).toBe(0); expect(p.gauge).toBe(0);
  g.tick++; hit(g, p, q, 10, false, "palm"); expect(p.gauge).toBe(8); const s = field(17, 0); s.p.gauge = 3; s.p.t.star = 0.2; s.run(0.4); expect(s.p.gauge).toBe(0);
});
test("鴻罡：掌勁撞牆多亮一星；步罡最多三步；北斗依固定順序，走到已落過的格子就安全", () => {
  const a = field(17, 0); tough(a.q); for (const x of [-1.2, 0, 1.2]) put(a.g, a.p, "wall", a.q.x + x, a.q.z - 1.4, 0).r = 0.6; a.run(0.05, { act: "Q" }); a.run(0.5); expect(a.q.st.taken).toBeGreaterThan(44); expect(a.p.gauge.toString(2).replace(/0/g, "").length).toBe(2);
  const b = field(17, 0); b.q.dead = -1; b.g.ps[3].dead = 0; b.g.ps[3].x += 30; const z = b.p.z; b.run(0.05, { act: "E" }); b.run(0.5); expect(z - b.p.z).toBeGreaterThan(4); b.run(0.05, { act: "E" }); b.run(0.4); b.run(0.05, { act: "E" }); b.run(0.4); expect(z - b.p.z).toBeGreaterThan(12); expect(b.p.t.again).toBe(0); const e = b.p.z; b.run(0.05, { act: "E" }); b.run(0.4); expect(Math.abs(e - b.p.z)).toBeLessThan(1);
  const c = field(17, 0); tough(c.q); c.q.z = c.p.z - 8; c.p.pitch = -0.18; c.run(0.05, { act: "R" }); c.run(4.5); expect(c.q.st.taken).toBeGreaterThanOrEqual(36); expect(c.q.st.taken).toBeLessThan(36 * 5);
});
// ── 郡埕
test("郡埕：擲出的矛留在場上最多四支；站在矛旁打得更遠；號令沿途命中兩支定身、最多三支", () => {
  const { g, p, q, run } = field(22, 0); q.x += 30; for (let i = 0; i < 5; i++) { p.load = 3; p.cd.Q = p.t.lock = 0; run(0.05, { act: "Q", pitch: -0.2 - i * 0.05 }); run(0.8, { pitch: -0.2 }); } expect(g.fx.filter((f) => f.kind === "spear")).toHaveLength(K.spears);
  const a = field(22, 0); tough(a.q); a.q.z = a.p.z - 5.4; a.run(0.05, { act: "A" }); a.run(0.3); expect(a.q.st.taken).toBe(0); put(a.g, a.p, "spear", a.p.x, a.p.z - 1, 0).r = 0.4; a.run(0.3); a.q.z = a.p.z - 5.4; a.run(0.05, { act: "A" }); a.run(0.4); expect(a.q.st.taken).toBeGreaterThan(20);
  const s = field(22, 0); tough(s.q); s.q.z = s.p.z - 5; for (let i = 0; i < 4; i++) put(s.g, s.p, "spear", s.p.x + (i - 1.5) * 0.15, s.p.z - 9 - i * 0.4, 0).r = 0.4; s.run(0.05, { act: "E" }); s.run(1); expect(Math.round(s.q.st.taken)).toBe(105); expect(s.g.fx.some((f) => f.kind === "spear")).toBe(false);
  // 站開矛與他的連線就不會中
  const m = field(22, 0); tough(m.q); Object.assign(m.q, { x: m.p.x + 4, z: m.p.z - 5 }); for (let i = 0; i < 3; i++) put(m.g, m.p, "spear", m.p.x, m.p.z - 9 - i, 0).r = 0.4; m.run(0.05, { act: "E" }); m.run(1); expect(m.q.st.taken).toBe(0);
  const n = field(22, 0); n.run(0.05, { act: "E" }); expect(n.p.cd.E).toBe(0);
});
test("郡埕：矛牆推進十八公尺並留下有縫隙的矛柵，人可以從縫隙走過", () => {
  const { g, p, q, run } = field(22, 0); tough(q); q.z = p.z - 7; run(0.05, { act: "R" }); run(2.4); expect(q.st.taken).toBeGreaterThan(200); const f = g.fx.find((e) => e.kind === "palisade")!; expect(f).toBeTruthy(); Object.assign(q, { x: f.x + 0.875, z: f.z + 1.4 }); run(0.8, {}, { z: -1, yaw: 0 }); expect(q.z).toBeLessThan(f.z - 1);
  Object.assign(q, { x: f.x, z: f.z + 1.4, vx: 0, vz: 0 }); run(0.5, {}, { z: -1, yaw: 0 }); expect(q.z).toBeGreaterThan(f.z - 0.2);
});
// ── 陰嚎
test("陰嚎：喪鐘每兩秒一響並疊死期，可以打掉；低鳴對滿三層定身", () => {
  const { g, p, q, run } = field(28, 0); tough(q); p.pitch = -0.46; run(0.05, { act: "Q" }); run(2.7); expect(q.st.taken).toBeGreaterThan(19); expect(q.doom).toBe(1); run(4); expect(q.doom).toBe(3); expect(Math.round(q.st.taken)).toBe(dmg(28, "E"));
  p.cd.E = 0; q.z = p.z - 5; run(0.05, { act: "E" }); run(0.5); expect(q.t.root).toBeGreaterThan(0.2); expect(q.st.taken).toBeGreaterThan(115);
  const s = field(28, 0); tough(s.q); s.q.weapon = 2; s.p.pitch = -0.46; s.run(0.05, { act: "Q" }); s.run(0.6); const f = s.g.fx.find((e) => e.kind === "knellbell")!; Object.assign(s.q, { x: f.x, z: f.z - 2, yaw: Math.PI }); s.run(1.7, {}, { act: "A" }); expect(s.g.fx.some((e) => e.kind === "knellbell")).toBe(false); expect(s.q.st.taken).toBe(0);
});
test("陰嚎：送終倒數後打看得見的人，死期越多越痛；躲在掩體後完全沒事", () => {
  const a = field(28, 0); tough(a.q); a.q.doom = 3; a.q.t.doom = 8; a.q.z = a.p.z - 12; a.run(0.05, { act: "R" }); a.run(4.2); expect(Math.round(a.q.st.taken)).toBe(120 + 3 * K.toll);
  const b = field(28, 0); tough(b.q); b.q.z = b.p.z - 12; for (const x of [-1.2, 0, 1.2]) put(b.g, b.p, "wall", b.q.x + x, b.q.z + 1.6, 0).r = 0.6; b.run(0.05, { act: "R" }); b.run(4.2); expect(b.q.st.taken).toBe(0);
});
test("第一批 AI 會在合理時機使用三個技能", () => {
  for (const a of [13, 15, 17, 22, 28]) { const got = new Set<string>(); for (let i = 0; i < 400; i++) { const { g, p, q } = field(a, 0); q.z = p.z - 2 - (i % 12); q.doom = i % 4; if (a === 15) p.gauge = i % 40; g.tick = i; if (a === 22 && i % 2) for (const k of [0, 1]) put(g, p, "spear", q.x, q.z - 2 - k, 0); for (const k of ["Q", "E", "R", "QE"]) { const w = wish(g, p, q, { d: dist(p, q), foes: [q], hurt: 0.6, key: true, gate: i % 40 === 0, can: (x) => k.includes(x) }); if (w) got.add(w); } } expect([...got].sort().join(""), agents[a].name).toBe("EQR"); }
});
function hitBuild(g: ReturnType<typeof field>["g"], p: ReturnType<typeof field>["p"]) { const f = add(g, p, "basic", p, 4.4, 0.12, 25, true); void f; g.step({}); g.step({}); }
