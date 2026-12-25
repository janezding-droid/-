import { Game } from "../core/game";
import { mirages } from "../core/mirage";
import { rules } from "../config/rules";
import { coreRules, coreSetup, formats } from "../config/core";
import { expect, test } from "vitest";
import { hit } from "../core/hit";
import { K } from "../config/street";
import { agents } from "../config/agents";
import { dist, angle } from "../core/model";
import { full } from "../core/street4";
import { isBuild } from "../core/streetkit";
import { inert, steps } from "../core/street";
import { pack, unpack } from "../net/room";
import { dmg, field, put, tough } from "./field";
import { errand, inkveil, reflex, wish } from "../ai/street";
const soul = (g: ReturnType<typeof field>["g"], owner: ReturnType<typeof field>["p"], id: number, x: number, z: number) => { const f = put(g, owner, "soul", x, z, 0); f.life = 12; f.r = 1.3; f.stage = id; f.time = 0.5; return f; };
// ── 緻璞
test("緻璞：玉片把下一次大傷害減半後碎裂；小傷害累積會先打碎；碎裂縮短自己的 E", () => {
  const { g, p, q, m, run } = field(18, 1); Object.assign(m, { dead: 0, x: p.x, z: p.z - 8 }); tough(m); q.x = 40; run(0.05, { act: "Q" }); run(0.6); expect(m.t.jade).toBeGreaterThan(7); p.cd.E = 10; hit(g, q, m, 100, false, "x"); expect(m.st.taken).toBeCloseTo(50, 0); expect(m.t.jade).toBe(0); expect(p.cd.E).toBeCloseTo(7); hit(g, q, m, 100, false, "x"); expect(m.st.taken).toBeCloseTo(150, 0);
  const b = field(18, 1); Object.assign(b.m, { dead: 0 }); tough(b.m); b.m.t.jade = 8; b.m.by.jade = 0; hit(b.g, b.q, b.m, 30, false, "x"); expect(b.m.t.jade).toBeGreaterThan(0); hit(b.g, b.q, b.m, 30, false, "x"); expect(b.m.t.jade).toBe(0); expect(b.m.st.taken).toBeCloseTo(60, 0);
});
test("緻璞：沒對準隊友時玉片留在地上給我方撿，敵人撿不走", () => {
  const { g, p, q, m, run } = field(18, 1); q.x = 40; run(0.05, { act: "Q", pitch: -0.3 }); run(0.6); const f = g.fx.find((f) => f.kind === "jadechip")!; expect(f).toBeTruthy(); Object.assign(q, { x: f.x, z: f.z }); run(0.4); expect(f.life).toBeGreaterThan(0); q.x = 40; Object.assign(m, { dead: 0, x: f.x, z: f.z }); run(0.1); expect(f.life).toBeLessThanOrEqual(0); expect(m.t.jade).toBeGreaterThan(7); void p;
});
test("緻璞：指著友方構造物會修復並延長，不超過原本上限；沒有目標時立起擋子彈的玉屏", () => {
  const { g, p, q, run } = field(18, 2); q.x = 40; const f = put(g, p, "beacon", p.x, p.z - 6, 60); f.hp = 10; f.life = 5; run(0.05, { act: "E" }); run(0.6); expect(f.hp).toBe(full.beacon); expect(f.life).toBeGreaterThan(10); expect(g.fx.some((e) => e.kind === "screen")).toBe(false);
  const b = field(18, 2); b.q.z = b.p.z - 12; b.run(0.05, { act: "E" }); b.run(0.6); const s = b.g.fx.find((e) => e.kind === "screen")!; expect(s.hp).toBe(K.screen); b.p.cd.E = 10; b.run(0.05, {}, { act: "A" }); b.run(0.4); expect(b.p.st.taken).toBe(0); expect(s.hp).toBeLessThan(K.screen); expect(b.p.cd.E).toBeLessThan(7.1);
  for (const k of Object.keys(full)) { const e = put(b.g, b.p, k, 0, 0, full[k]); expect(isBuild(e), k).toBe(true); }
});
test("緻璞：玉碎留下 25 生命並震傷敵人，同一人每回合只觸發一次；五秒後失效", () => {
  const { g, p, q, m, run } = field(18, 1); tough(q); Object.assign(m, { dead: 0, x: q.x + 1.5, z: q.z }); run(0.05, { act: "R" }); run(1); expect(m.t.vow).toBeGreaterThan(3.5); hit(g, q, m, 9999, false, "x"); expect(m.dead).toBe(0); expect(m.hp).toBe(25); run(0.2); expect(Math.round(q.st.taken)).toBe(60); m.t.safe = 0; m.t.vow = 5; hit(g, q, m, 9999, false, "x"); expect(m.dead).not.toBe(0);
  const b = field(18, 1); b.run(0.05, { act: "R" }); b.run(6.2); hit(b.g, b.q, b.p, 9999, false, "x"); expect(b.p.dead).not.toBe(0);
});
// ── 辛符
test("辛符：看得見的敵人放三次 Q 或 E 就得到護盾並重置 E；隔牆不算；普攻不算", () => {
  const { p, q, run } = field(23, 2); p.cd.E = 9; for (let i = 0; i < 3; i++) { q.cd.Q = q.cd.E = q.t.lock = 0; q.load = 3; run(0.05, {}, { act: "Q" }); if (i === 2) expect(p.shield).toBeGreaterThan(30); run(0.7); } expect(p.cd.E).toBe(0); expect(p.gauge).toBe(0);
  const b = field(23, 2); for (const x of [-1.2, 0, 1.2]) put(b.g, b.p, "wall", x, b.p.z - 1.5, 0).r = 0.6; b.run(0.05, {}, { act: "Q" }); expect(b.p.gauge).toBe(0); const c = field(23, 2); c.run(0.05, {}, { act: "A" }); expect(c.p.gauge).toBe(0);
});
test("辛符：墨漬落地造成傷害，敵人在裡面施法變慢並顯形", () => {
  const { g, p, q, run } = field(23, 5); tough(q); q.z = p.z - 8; p.pitch = -0.19; run(0.05, { act: "Q" }); run(0.7); expect(Math.round(q.st.taken)).toBe(dmg(23, "Q")); const f = g.fx.find((e) => e.kind === "inkpool")!; expect(dist(f, q)).toBeLessThan(3); run(0.02, {}, { act: "Q" }); const c = g.fx.find((e) => e.kind === "castQ" && e.owner === q.id)!; expect(c.life + c.time).toBeCloseTo(agents[5].skills.Q.wind + K.blot, 1); expect(q.t.seen).toBeGreaterThan(1.5);
});
test("辛符：改寫讓飛行物掉頭、範圍技能易主；普攻與大招無效；一次只搶一個", () => {
  const { g, p, q, run } = field(23, 4); tough(q); q.z = p.z - 12; run(0.05, { act: "E" }, { act: "E" }); for (let i = 0; i < 90 && !g.events.some((e) => e.kind === "rewrite"); i++) run(1 / 60); const e = g.fx.filter((f) => ["sound", "chime"].includes(f.kind) && f.owner === p.id); expect(e).toHaveLength(1); expect(Math.cos(e[0].yaw - angle(e[0], q))).toBeGreaterThan(0.95); run(1.2); expect(q.st.taken).toBeGreaterThan(20);
  const b = field(23, 5); tough(b.p); b.q.z = b.p.z - 6; b.run(0.05, { act: "E" }); b.run(0.5); const s = put(b.g, b.q, "sanctum", b.p.x, b.p.z, 0); s.life = 4; s.damage = 30; b.run(0.05); expect(s.owner).toBe(b.p.id);
  const c = field(23, 2); tough(c.p); c.q.z = c.p.z - 6; c.run(0.05, { act: "E" }); c.run(0.5); c.run(0.05, {}, { act: "A" }); c.run(0.3); expect(c.p.st.taken).toBeGreaterThan(50); const d = field(23, 9); tough(d.p); d.run(0.05, { act: "E" }); d.run(0.5); const u = put(d.g, d.q, "sunfall", d.p.x, d.p.z, 0); d.run(0.1); expect(u.owner).toBe(d.q.id);
  const h = field(23, 26); tough(h.p); h.q.z = h.p.z - 9; h.run(0.05, { act: "E" }); h.run(0.2); h.run(0.05, {}, { act: "Q" }); h.run(1); expect(h.p.st.taken).toBe(0); expect(h.p.z).toBeCloseTo(20, 1);
});
test("辛符：天書封住 E 與 R 五秒，充能不會消失；看不見敵人時不能放", () => {
  const { g, p, q, run } = field(23, 1); tough(q); q.orb = 9; run(0.05, { act: "R" }); run(1.4); expect(Math.round(q.st.taken)).toBe(dmg(23, "R")); expect(q.t.gag).toBeGreaterThan(4); run(0.05, {}, { act: "R" }); expect(g.fx.some((f) => f.kind === "castR" && f.owner === 1)).toBe(false); expect(q.orb).toBe(9); run(0.05, {}, { act: "E" }); expect(q.cd.E).toBe(0); run(0.5); run(0.05, {}, { act: "Q" }); expect(q.load).toBe(2);
  const b = field(23, 1); for (const x of [-1.2, 0, 1.2]) put(b.g, b.p, "wall", x, b.p.z - 1.5, 0).r = 0.6; b.run(0.05, { act: "R" }); expect(b.p.orb).toBe(9);
});
// ── 彙靈
test("彙靈：鎖魂把敵人拉近一半；陣旗內拉不動", () => {
  const { p, q, run } = field(26, 1); tough(q); q.z = p.z - 12; run(0.05, { act: "Q" }); run(1.2); expect(q.st.taken).toBeGreaterThan(dmg(26, "Q") - 1); expect(dist(p, q)).toBeGreaterThan(5); expect(dist(p, q)).toBeLessThan(7.2);
  const b = field(26, 24); tough(b.q); b.q.z = b.p.z - 12; put(b.g, b.q, "banner", b.q.x, b.q.z, 120).r = 5; b.run(0.05, { act: "Q" }); b.run(1.2); expect(dist(b.p, b.q)).toBeGreaterThan(11);
});
test("彙靈：分魂替隊友承擔四成並再減傷；離太遠會斷", () => {
  const { g, p, q, m, run } = field(26, 1); Object.assign(m, { dead: 0, x: 2, z: p.z - 4 }); tough(m); q.x = 40; run(0.05, { act: "E" }); run(0.6); expect(m.t.bond).toBeGreaterThan(4); const h = p.hp; hit(g, q, m, 100, false, "x"); expect(m.st.taken).toBeCloseTo(60, 0); expect(h - p.hp).toBeCloseTo(30, 0); m.z -= 20; run(0.05); expect(m.t.bond).toBe(0);
  const n = field(26, 1); n.run(0.05, { act: "E" }); expect(n.p.cd.E).toBe(0);
});
test("彙靈：有人陣亡就留下魂火，吸收回血並重置 E；對手踩半秒可以熄滅", () => {
  const { g, p, q, n, run } = field(26, 1); p.hp = 100; p.cd.E = 9; Object.assign(n, { dead: 0, x: p.x + 6, z: p.z, hp: 1 }); hit(g, p, n, 99, false, "x"); const f = g.fx.find((e) => e.kind === "soul")!; expect(f.stage).toBe(3); run(0.5); p.x += 6; run(0.05); expect(p.hp).toBeGreaterThan(120); expect(p.cd.E).toBeLessThan(0.1); expect(f.life).toBeLessThanOrEqual(0);
  const s = soul(g, p, 2, q.x, q.z); run(0.3); expect(s.life).toBeGreaterThan(0); run(0.4); expect(s.life).toBeLessThanOrEqual(0); expect(field(1, 2).g.fx.some((e) => e.kind === "soul")).toBe(false);
});
test("彙靈：引導三秒讓隊友半血復活，每回合一次；沉默會打斷；大招就緒時不會吸掉隊友的魂火", () => {
  const { g, p, q, m, run } = field(26, 1); q.x = 40; p.hp = 100; const f = soul(g, p, 2, p.x + 1, p.z); run(0.3); expect(f.life).toBeGreaterThan(0); run(0.05, { act: "R" }); run(1); expect(p.t.channel).toBeGreaterThan(2); expect(g.fx.some((e) => e.kind === "rite")).toBe(true); run(3.2); expect(m.dead).toBe(0); expect(m.hp).toBe(Math.round(m.max / 2)); expect(dist(m, p)).toBeLessThan(2); expect(p.once & 2).toBe(2); p.orb = 9; m.dead = -1; soul(g, p, 2, p.x + 2, p.z); run(0.05, { act: "R" }); expect(p.orb).toBe(9);
  const b = field(26, 1); b.q.x = 40; soul(b.g, b.p, 2, b.p.x + 1, b.p.z); b.run(0.05, { act: "R" }); b.run(1.5); b.p.t.mute = 0.5; b.run(3); expect(b.m.dead).toBe(-1); expect(b.p.once & 2).toBe(0); expect(b.p.t.channel).toBe(0);
  const c = unpack(pack(g)); expect(c.ps[0].once).toBe(p.once); expect(c.fx.length).toBe(g.fx.length);
});
test("第四批 AI 會使用三個技能；會去牽魂、踩熄魂火，看見墨幕時不送技能", () => {
  for (const a of [18, 23, 26]) { const got = new Set<string>(); for (let i = 0; i < 400; i++) { const { g, p, q, m } = field(a, 0); Object.assign(m, { dead: 0, x: 2, z: p.z - 2, hp: i % 2 ? 60 : 200 }); m.t.combat = 2; q.z = p.z - 2 - (i % 14); p.t.combat = 2; g.tick = i % 3 ? i : 0; if (i % 2) Object.assign(put(g, q, "castQ", q.x, q.z, 0), { time: 0.3 }); if (a === 26 && i % 3 === 0) { m.dead = -1; soul(g, p, 2, p.x + 1, p.z); const r = reflex(g, p, undefined, 0.6); if (r) got.add(r); } for (const k of ["Q", "E", "R"]) { const w = wish(g, p, q, { d: dist(p, q), foes: [q], hurt: 0.65, key: true, gate: i % 40 === 0, can: (x) => k === x }); if (w) got.add(w); } } expect([...got].sort().join(""), agents[a].name).toBe("EQR"); }
  const { g, p, q } = field(26, 1); const f = soul(g, p, 2, p.x + 8, p.z); expect(errand(g, p)).toBe(f); f.x = q.x + 3; f.z = q.z; expect(errand(g, q)).toBe(f); p.once = 2; expect(errand(g, q)).toBeUndefined(); const r = put(g, p, "rewrite", p.x, p.z, 0); r.time = 0.1; expect(inkveil(g, q)).toBe(false); r.time = 0.3; expect(inkveil(g, q)).toBe(true);
});
test("街區特務的每個效果都有自己的更新流程，或列為不造成傷害", () => {
  for (let a = 13; a < 30; a++) for (const k of ["Q", "E", "R"] as const) { const { g, p, q, m, run } = field(a, 1); tough(q); g.core.st = "drop"; Object.assign(m, { dead: 0, x: 2, z: p.z - 1 }); if (a === 26 && k === "R") { m.dead = -1; soul(g, p, 2, p.x + 1, p.z); } if (a === 27) put(g, p, "beacon", p.x, p.z - 5, 60); if (a === 22) put(g, p, "spear", p.x, p.z - 5, 0); const seen = new Set<string>(); run(0.03, { act: k }); for (let i = 0; i < 260; i++) { run(1 / 60); for (const f of g.fx) if (f.owner === 0 && !f.speed && !f.kind.startsWith("cast")) seen.add(f.kind); } for (const n of seen) expect(steps[n] || inert.includes(n) || ["spear", "cavalry"].includes(n), `${agents[a].name} ${k}：${n}`).toBeTruthy(); expect(g.events.some((e) => e.kind === "hit" && e.n === 0 && e.id === 0), `${agents[a].name} ${k} 出現零傷害命中`).toBe(false); }
});
test("三十名特務混戰：快照兩端的狀態與效果一致，且沒有無效數值", () => {
  for (const base of [0, 10, 20]) {
    const g = new Game({ ...rules, ...coreRules, ...formats.core4, ...coreSetup(5), size: 5, bots: 0, ai: 2, seed: 31 + base, prep: 0.1 }, Array.from({ length: 10 }, (_, i) => base + ((i * 3) % 10)), 0); let old: Game | undefined; g.ps.forEach((p) => { p.load = 3; });
    for (let i = 0; i < 60 * 45 && g.phase !== "end"; i++) { g.step(); if (i % 60 === 0) for (const p of g.ps) if (!p.dead) p.orb = 9; if (i % 30) continue; const c: Game = (old = unpack(pack(g, i % 60 === 0), old)); expect(c.fx.length).toBe(g.fx.length); g.fx.forEach((f, j) => { for (const k of ["owner", "stage", "hp", "yaw", "vy", "r", "life", "x", "y", "z"] as const) expect(c.fx[j][k], f.kind + "." + k).toBeCloseTo(f[k], 2); }); g.ps.forEach((p, j) => { for (const k of Object.keys(p.t) as (keyof typeof p.t)[]) expect(c.ps[j].t[k], p.a + "." + k).toBeCloseTo(p.t[k], 2); expect([c.ps[j].gauge, c.ps[j].doom, c.ps[j].again, c.ps[j].once].map((v) => (typeof v === "number" ? Math.round(v * 100) : v))).toEqual([p.gauge, p.doom, p.again, p.once].map((v) => (typeof v === "number" ? Math.round(v * 100) : v))); for (const v of [p.x, p.y, p.z, p.hp, p.yaw]) expect(Number.isFinite(v)).toBe(true); }); expect(mirages(c).map((m) => m.id)).toEqual(mirages(g).map((m) => m.id)); }
  }
}, 60000);
