import { art, frame, swing } from "../config/loot";
import { expect, test } from "vitest";
import { Game } from "../core/game";
import { hit } from "../core/hit";
import { cast, update } from "../core/skills";
import { Input, P, angle, dist, empty } from "../core/model";
import { agents, Ecd, LOAD, Qcd } from "../config/agents";
import { coreRules, formats, gain, orbs } from "../config/core";
import { rules } from "../config/rules";
import { ramps, solids, useMap } from "../config/maps";
// 規則測試使用未經平衡的基準值
[art, frame, swing].forEach((l) => l.fill(1));
gain.fill(1); // 驗證規格基準值，不含個別平衡係數
// 把要塞的障礙全部移除，只留地板，當作淨空的測試場
useMap("citadel"); solids.splice(0, solids.length, { x: 0, z: 0, w: 50, h: 50, b: -1, t: 0, k: "ground" }); ramps.splice(0); useMap("forge"); useMap("citadel");
/** 兩隊各兩人；0 與 2 為甲隊，1 與 3 為乙隊。放在工坊 A 區空地 */
const field = (a: number, b = 1, c = 9, d = 3) => {
  const g = new Game({ ...rules, ...coreRules, ...formats.core4, map: "citadel", size: 2, bots: 0, seed: 3 }, [a, b, c, d], 4); g.phase = "play"; g.time = 100; g.fx = [];
  const x = 0, z = 20; g.ps.forEach((p, i) => { Object.assign(p, { x: x + (i > 1 ? 4 : 0), y: 0, z: z - (i === 1 ? 3 : 0), ground: true, yaw: i ? Math.PI : 0, pitch: 0 }); p.load = 3; p.orb = 9; p.t.safe = 0; }); g.ps[2].dead = g.ps[3].dead = -1;
  const [p, q] = g.ps; return { g, p, q, x, z, run: (sec: number, i: Partial<Input> = {}, j: Partial<Input> = {}) => { for (let n = 0; n < sec * 60; n++) g.step({ 0: { ...empty(p.yaw), pitch: p.pitch, ...i }, 1: { ...empty(q.yaw), ...j } }); } };
};
const tough = (q: P) => { q.hp = q.max = 9999; };
test("核心死鬥生命兩倍、奪寶維持原值；Q 上限三發並有施放間隔，E 為短冷卻", () => {
  const { g, p, run } = field(6); expect(p.max).toBe(agents[6].hp * 2); expect(new Game({ ...rules, size: 1 }, [6, 1]).ps[0].max).toBe(agents[6].hp); expect(LOAD).toBe(3);
  run(0.05, { act: "Q" }); expect(p.load).toBe(2); expect(p.cd.Q).toBeGreaterThan(Qcd[6] - 0.2); run(1); run(0.05, { act: "Q" }); expect(p.load).toBe(2); run(3.2); run(0.05, { act: "Q" }); expect(p.load).toBe(1);
  run(1.5); run(0.05, { act: "E" }); expect(p.cd.E).toBeGreaterThan(Ecd[6] - 0.3); Ecd.forEach((v) => { expect(v).toBeGreaterThanOrEqual(11); expect(v).toBeLessThanOrEqual(20); }); void g;
});
test("右鋭：引爆流血重置 E；大招鎖定、減傷、側閃可躲前四刀但躲不掉最後一刀", () => {
  const a = field(0); tough(a.q); a.p.cd.E = 9; a.q.bleed = 2; a.q.t.bleed = 5; hit(a.g, a.p, a.q, 84, true, "whip"); expect(a.p.cd.E).toBe(0);
  const s = field(0); tough(s.q); s.q.z = s.z - 9; s.run(0.05, { act: "R" }); expect(s.p.orb).toBe(0); s.run(0.4); expect(dist(s.p, s.q)).toBeLessThan(2.3); expect(s.p.t.ward).toBeGreaterThan(0);
  const at = { x: s.p.x, z: s.p.z }, h = s.q.hp; s.run(0.8, { x: 1, yaw: 2 }); expect(Math.hypot(s.p.x - at.x, s.p.z - at.z)).toBeLessThan(0.6);
  s.q.x += 6; const y = s.p.yaw; s.run(0.55); expect(s.q.hp).toBe(h); expect(s.p.yaw).toBeCloseTo(y); s.run(0.6); expect(h - s.q.hp).toBeGreaterThan(95); expect(h - s.q.hp).toBeLessThan(120); s.run(0.4); expect(s.p.t.bind).toBe(0);
  const n = field(0); n.q.t.cloak = 9; n.q.z = n.z - 12; n.run(0.05, { act: "R" }); expect(n.p.orb).toBe(9);
});
test("鑫鎧：山崩帶著本體前進，撞牆加重；反射觸發護盾；巨劍留下掩體", () => {
  const { g, p, q, run } = field(1, 0); tough(q); const z = p.z; run(0.05, { act: "E" }); run(1.2); expect(z - p.z).toBeGreaterThan(4); expect(q.st.taken).toBeGreaterThan(70);
  const w = field(1, 0); tough(w.q); for (let i = 0; i < 40 && Math.abs(w.q.z - w.z) < 40; i++) w.q.z -= 0.0; w.g.fx.push({ kind: "wall", x: w.q.x, y: 0, z: w.q.z - 1.3, yaw: 0, pitch: 0, r: 0.6, life: 9, damage: 0, b: false, speed: 0, owner: 3, hp: 0, hits: [], stage: 0, time: 0, wait: 0, period: 0, vy: 0 }); w.run(0.05, { act: "E" }); w.run(0.7); expect(w.q.st.taken).toBeGreaterThan(120); expect(w.g.fx.some((f) => f.kind === "wall")).toBe(false);
  const r = field(1, 2); r.p.cd.E = 9; r.run(0.05, { act: "Q" }); r.run(0.5); r.run(0.05, {}, { act: "A" }); r.run(0.3); expect(r.p.shield).toBeGreaterThan(20); expect(r.p.cd.E).toBeLessThan(5.5);
  const t = field(1, 0); tough(t.q); t.q.z = t.z - 4.6; t.run(0.05, { act: "R" }); t.run(1.4); expect(t.g.fx.filter((f) => f.kind === "pillar").length).toBeGreaterThanOrEqual(3); expect(Math.round(t.q.st.taken)).toBe(193); t.run(4); expect(t.g.fx.some((f) => f.kind === "pillar")).toBe(false);
});
test("衛亭：炸藥桶靠近自爆、普攻強化引爆；大招命中就繼續，五發落空才停", () => {
  const n = field(2, 0); tough(n.q); n.q.z = n.z - 12; n.p.pitch = -0.2; n.run(0.05, { act: "E" }); n.run(1.6); const b = n.g.fx.find((f) => f.kind === "barrel")!; expect(b).toBeTruthy(); Object.assign(n.q, { x: b.x + 1.5, z: b.z }); n.run(0.1); expect(n.q.st.taken).toBeGreaterThan(70); expect(n.q.st.taken).toBeLessThan(95);
  const s = field(2, 0); tough(s.q); s.p.pitch = -0.2; s.q.z = s.z - 18; s.run(0.05, { act: "E" }); s.run(1.5); const e = s.g.fx.find((f) => f.kind === "barrel")!; Object.assign(s.q, { x: e.x + 5, z: e.z }); s.p.pitch = Math.atan2(e.y + 0.55 - 1.47, dist(s.p, e)); s.p.yaw = angle(s.p, e); s.run(0.05, { act: "A" }); s.run(0.3); expect(s.q.st.taken).toBeGreaterThan(100); expect(s.p.t.tag).toBeGreaterThan(0);
  const r = field(2, 0); tough(r.q); r.q.z = r.z - 8; r.p.pitch = -0.05; r.run(0.05, { act: "R" }); r.run(4.5); expect(r.q.st.taken).toBeGreaterThan(400); expect(r.g.fx.some((f) => f.kind === "siege")).toBe(true); r.q.x += 20; r.run(4); expect(r.g.fx.some((f) => f.kind === "siege")).toBe(false);
});
test("城礫：隕石撞上自己的岩牆噴出熔岩；釘陣緩速", () => {
  const c = field(3, 0); tough(c.q); c.q.z = c.z - 6; c.run(0.05, { act: "Q" }); c.run(1); expect(c.g.fx.some((f) => f.kind === "wall")).toBe(true); const h = c.q.st.taken; c.run(0.05, { act: "E" }); c.run(1.1); expect(c.g.fx.filter((f) => f.kind === "wall").length).toBeLessThan(5); expect(c.q.st.taken - h).toBeGreaterThan(60);
  const s = field(3, 0); tough(s.q); s.p.pitch = -0.46; s.run(0.05, { act: "R" }); s.run(1); expect(s.q.t.chill).toBeGreaterThan(0); expect(s.q.frost).toBe(0.35); expect(s.p.cd.E).toBe(0);
});
test("釋弘：天鎖拉回一次、末響延長沉默、黑洞對被拉住的人滿傷、普攻追加", () => {
  const n = field(4, 0); tough(n.q); n.p.pitch = -0.46; n.run(0.05, { act: "Q" }); n.run(0.6); const f = n.g.fx.find((e) => e.kind === "net")!; expect(n.q.t.hooked).toBeGreaterThan(0); const was = n.q.st.taken; Object.assign(n.q, { x: f.x + 5.2, z: f.z }); n.run(0.05); expect(dist(n.q, f)).toBeLessThan(0.6); expect(n.q.st.taken - was).toBeGreaterThan(24); Object.assign(n.q, { x: f.x + 5.2, z: f.z }); n.run(0.05); expect(dist(n.q, f)).toBeGreaterThan(4);
  n.q.t.hooked = 1; hit(n.g, n.p, n.q, 46, false, "chime"); expect(n.q.t.mute).toBe(1.6);
  const a = field(4, 0), b = field(4, 0); tough(a.q); tough(b.q); b.q.t.slow = 1; b.p.cd.E = 5; hit(a.g, a.p, a.q, 22, true, "basic"); hit(b.g, b.p, b.q, 22, true, "basic"); expect(b.q.st.taken - a.q.st.taken).toBeCloseTo(15, 0); expect(b.p.cd.E).toBe(4);
});
test("雨槐：普攻治療血量最低的隊友；聖域撞牆定身", () => {
  const { g, p, q } = field(5); const m = g.ps[2]; Object.assign(m, { dead: 0, x: p.x + 2, z: p.z, hp: 50 }); p.cd.E = 9; hit(g, p, q, 14, true, "basic"); expect(m.hp).toBeCloseTo(50 + 12 * g.r.mend); expect(p.cd.E).toBe(8); hit(g, p, q, 14, true, "basic"); expect(p.cd.E).toBe(8);
  const w = field(5, 0); tough(w.q); w.p.pitch = -0.6; for (const x of [-1.2, 0, 1.2]) w.g.fx.push({ kind: "wall", x: w.q.x + x, y: 0, z: w.q.z - 1.2, yaw: 0, pitch: 0, r: 0.6, life: 9, damage: 0, b: false, speed: 0, owner: 0, hp: 0, hits: [], stage: 0, time: 0, wait: 0, period: 0, vy: 0 }); w.run(0.05, { act: "E" }); w.run(0.6); expect(w.q.st.taken).toBeGreaterThan(40); expect(w.q.t.root).toBeGreaterThan(0);
});
test("炳漢：旋轉可移動並留下火海；躍擊引爆自己的火海", () => {
  const { g, p, q, run } = field(6, 0); tough(q); q.z = p.z - 2; const x = p.x; run(0.05, { act: "R" }); run(1.2); const at = p.x; run(1.5, { x: 1 }); expect(p.x - at).toBeGreaterThan(3); expect(g.fx.some((f) => f.kind === "fire")).toBe(true); expect(q.st.taken).toBeGreaterThan(120); void x;
  const a = field(6, 0); tough(a.q); a.q.z = a.z - 5.5; a.g.fx.push({ kind: "fire", x: a.x, y: 0, z: a.z - 5.5, yaw: 0, pitch: 0, r: 2.6, life: 9, damage: 0, b: false, speed: 0, owner: 0, hp: 0, hits: [], stage: 0, time: 0, wait: 0, period: 99, vy: 0 }); a.run(0.05, { act: "E" }); a.run(1.5); expect(a.q.st.taken).toBeGreaterThan(145); expect(a.g.fx.some((f) => f.kind === "fire")).toBe(false);
});
test("雁序：操控靈鷹、本體不動且無敵，撞人引爆並返回", () => {
  const { g, p, q, run } = field(7, 0); tough(q); q.z = p.z - 14; const at = { x: p.x, z: p.z }; run(0.05, { act: "Q", pitch: 0.02 }); run(0.5, { pitch: 0.02 }); expect(p.t.scout).toBeGreaterThan(0); expect(hit(g, q, p, 50, false, "basic")).toBe(false);
  const f = g.fx.find((e) => e.kind === "hawk")!, y = f.yaw; run(0.2, { yaw: 1, x: 1, pitch: 0 }); expect(f.yaw).toBeGreaterThan(y + 0.3); expect(dist(p, at as never)).toBeLessThan(0.1); expect(p.yaw).toBeCloseTo(0);
  f.yaw = angle(f, q); f.y = 1.1; f.pitch = 0; const o = f.yaw; run(1.2, { yaw: o, pitch: 0 }); expect(p.t.scout).toBe(0); expect(q.st.taken).toBeGreaterThan(38); expect(q.t.mark).toBeGreaterThan(3); expect(q.t.slow).toBeGreaterThan(0.5);
  const s = field(7, 0); s.run(0.05, { act: "Q", pitch: 0.3 }); s.run(0.5, { pitch: 0.3 }); s.run(0.05, { act: "A" }); expect(s.p.t.scout).toBe(0); expect(s.p.t.safe).toBeGreaterThan(0.8);
});
test("彥帛：浪刃後突刺加傷並回血翻倍；滿盾縮短 E；水路加速", () => {
  const a = field(8, 0), b = field(8, 0); for (const s of [a, b]) { tough(s.q); s.p.hp = 100; } b.q.t.wet = 2; hit(a.g, a.p, a.q, 95, true, "surge"); hit(b.g, b.p, b.q, 95, true, "surge"); expect(b.q.st.taken - a.q.st.taken).toBeCloseTo(30, 0); expect(b.p.hp - 100).toBeCloseTo((a.p.hp - 100) * 2);
  const t = field(8, 0); t.p.cd.E = 9; for (let i = 0; i < 4; i++) hit(t.g, t.p, t.q, 10, true, "basic"); expect(t.p.cd.E).toBe(6);
  const r = field(8, 0); r.q.dead = -1; r.g.ps[3].dead = 0; r.run(0.05, { act: "R" }); r.run(1.6); r.run(0.3, { z: -1 }); expect(r.p.t.stream).toBeGreaterThan(0);
});
test("盟煦：致盲重置 E 並強化普攻；護盾加速，被打爆時反震", () => {
  const { p, q, run } = field(9, 0); tough(q); p.cd.E = 9; q.z = p.z - 18; run(0.05, { act: "Q", pitch: 0.05 }); run(1.3, { pitch: 0.05 }); expect(q.t.blind).toBeGreaterThan(0); expect(p.cd.E).toBe(0); expect(p.t.tag).toBeGreaterThan(0);
  const s = field(9, 0); tough(s.q); s.q.z = s.z - 2.5; s.run(0.05, { act: "E" }); s.run(0.6); expect(s.p.shield).toBeCloseTo(50 * s.g.r.mend); expect(s.p.t.halo).toBeGreaterThan(4); hit(s.g, s.q, s.p, 100, false, "basic"); s.run(0.1); expect(s.p.shield).toBe(0); expect(s.q.st.taken).toBeGreaterThan(28);
});
test("官儀：符陣三個、觸發重置 E、位移後攻速加倍", () => {
  const { g, p, q } = field(10, 0); q.dead = -1; for (let i = 0; i < 4; i++) { p.pitch = -0.5 - i * 0.05; p.load = 3; p.cd.Q = p.t.lock = 0; cast(g, p, "Q"); for (let j = 0; j < 40; j++) update(g, 1 / 60); } expect(g.fx.filter((f) => f.kind === "seal")).toHaveLength(3);
  p.cd.E = 9; const f = g.fx.find((e) => e.kind === "seal")!; Object.assign(q, { dead: 0, x: f.x, z: f.z, y: 0 }); update(g, 1 / 60); expect(q.t.root).toBeGreaterThan(1); expect(p.cd.E).toBe(0);
  const s = field(10, 0); s.q.dead = -1; s.g.ps[3].dead = 0; s.p.pitch = -0.4; s.run(0.05, { act: "E" }); s.run(0.6); expect(s.p.t.haste).toBeGreaterThan(2); s.p.cd.A = 0; cast(s.g, s.p, "A"); const fast = s.p.cd.A; s.p.t.haste = 0; cast(s.g, s.p, "A"); expect(s.p.cd.A).toBeCloseTo(fast * 2);
});
test("勇智：衝鋒把人推到終點，對靈狼目標更遠；孤狼戰吼加成", () => {
  const { p, q, run } = field(11, 0); tough(q); p.cd.E = 9; const z = p.z, qz = q.z; run(0.05, { act: "Q" }); run(1.1); expect(q.st.taken).toBeGreaterThan(85); expect(qz - q.z).toBeGreaterThan(3); expect(p.cd.E).toBeLessThan(6); void z;
  const s = field(11, 0); s.q.dead = -1; s.g.ps[3].dead = 0; s.run(0.05); s.run(0.05, { act: "E" }); s.run(0.6); expect(s.p.st.lone).toBe(1); expect(s.p.t.swift).toBeGreaterThan(4); expect(s.p.t.frenzy).toBeGreaterThan(4);
});
test("凱輒：背後加傷、擊殺重置 E、藤網內被樹根打中時擊飛更久", () => {
  const a = field(12, 0), b = field(12, 0); for (const s of [a, b]) tough(s.q); b.q.yaw = 0; hit(a.g, a.p, a.q, 47, true, "basic"); hit(b.g, b.p, b.q, 47, true, "basic"); expect(b.q.st.taken / a.q.st.taken).toBeCloseTo(1.6);
  b.p.cd.E = 15; b.q.hp = 1; hit(b.g, b.p, b.q, 47, true, "basic"); expect(b.p.cd.E).toBe(0);
  const r = field(12, 0); tough(r.q); r.p.pitch = -0.46; r.run(0.05, { act: "Q" }); r.run(0.7); r.p.cd.E = 15; hit(r.g, r.p, r.q, 193, false, "roots"); expect(r.q.t.air).toBe(1); expect(r.p.cd.E).toBe(0);
});
test("助攻也會重置右鋭與凱輒的 E", () => {
  const { g, p, q } = field(6, 1, 0); const m = g.ps[2]; Object.assign(m, { dead: 0 }); m.cd.E = 12; q.assist[m.id] = g.tick; q.hp = 1; hit(g, p, q, 50, false, "slam"); expect(m.cd.E).toBe(0); void orbs;
});
