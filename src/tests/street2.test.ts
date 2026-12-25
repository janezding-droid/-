import { expect, test } from "vitest";
import { heal, hit, guard } from "../core/hit";
import { cast } from "../core/skills";
import { K, marks } from "../config/street";
import { agents } from "../config/agents";
import { dist, angle } from "../core/model";
import { floorAt } from "../core/world";
import { links } from "../core/street2";
import { dmg, field, put, tough } from "./field";
import { wish } from "../ai/street";
import { hazard } from "../ai/street";
// ── 峻欽
test("峻欽：站定才有正面減傷，移動就消失，背後不減", () => {
  const { g, p, q, run } = field(14, 1); tough(p); hit(g, q, p, 100, false, "x"); expect(p.st.taken).toBeCloseTo(100, 0); run(0.8); const a = p.st.taken; hit(g, q, p, 100, false, "x"); expect(p.st.taken - a).toBeCloseTo(80, 0); run(0.3, { x: 1 }); const b = p.st.taken; hit(g, q, p, 100, false, "x"); expect(p.st.taken - b).toBeCloseTo(100, 0); run(1); q.z = p.z + 3; const c = p.st.taken; hit(g, q, p, 100, false, "x"); expect(p.st.taken - c).toBeCloseTo(100, 0);
});
test("峻欽：盾擊打斷施法並沉默；沒在施法的人不會被沉默", () => {
  const a = field(14, 4); tough(a.q); a.q.t.blind = 0; a.run(0.3); a.run(0.05, { act: "Q" }); a.run(0.12); a.run(0.05, {}, { act: "R" }); a.run(0.4); expect(a.q.st.taken).toBeGreaterThan(dmg(14, "Q") - 1); expect(a.q.t.mute).toBeGreaterThan(0.4); expect(a.q.t.mute).toBeLessThanOrEqual(0.8); a.run(1.5); expect(a.g.fx.some((f) => f.kind === "void")).toBe(false);
  const b = field(14, 4); tough(b.q); b.run(0.05, { act: "Q" }); b.run(0.6); expect(b.q.st.taken).toBeGreaterThan(dmg(14, "Q") - 1); expect(b.q.t.mute).toBe(0);
});
test("峻欽：盾牆跟著走、擋敵方子彈，隊友可射穿；期間不能攻擊，提早收回退冷卻；可被打掉、側面無效", () => {
  const { g, p, q, m, run } = field(14, 2, 2); tough(q); q.z = p.z - 12; Object.assign(m, { dead: 0, x: p.x, z: p.z + 2, yaw: 0, load: 0 }); run(0.05, { act: "E" }); run(0.6); const w = g.fx.find((f) => f.kind === "bulwark")!; expect(w).toBeTruthy(); const hp = w.hp; run(0.05, {}, { act: "A" }); run(0.4); expect(p.st.taken).toBe(0); expect(w.hp).toBeLessThan(hp);
  run(0.05, {}, {}, { act: "A" }); run(0.4); expect(q.st.taken).toBeGreaterThan(50); run(0.05, { act: "A" }); expect(p.cd.A).toBe(0); const x = w.x; run(0.5, { x: 1 }); expect(w.x - x).toBeGreaterThan(1); const cd = p.cd.E; run(0.05, { act: "E" }); expect(p.cd.E).toBeLessThan(cd - 4.8); expect(p.t.carry).toBe(0);
  const s = field(14, 2); s.q.z = s.p.z - 8; s.run(0.05, { act: "E" }); s.run(0.6); const b = s.g.fx.find((f) => f.kind === "bulwark")!; Object.assign(s.q, { x: s.p.x + 7, z: s.p.z, yaw: -Math.PI / 2 }); s.run(0.05, {}, { act: "A" }); s.run(0.4); expect(s.p.st.taken).toBeGreaterThan(50); b.hp = 10; Object.assign(s.q, { x: s.p.x, z: s.p.z - 7, yaw: Math.PI }); s.run(1, {}, { act: "A" }); expect(s.g.fx.some((f) => f.kind === "bulwark")).toBe(false); expect(s.p.t.carry).toBe(0);
});
test("峻欽：岩台震飛敵人、站得上去，十秒後消失；不會把人卡住，也不能蓋住已安裝的核心", () => {
  const { g, p, q, run } = field(14, 0); tough(q); q.z = p.z - 8; p.pitch = -0.19; run(0.05, { act: "R" }); run(1.2); const f = g.fx.find((e) => e.kind === "mesa")!; expect(q.st.taken).toBeGreaterThan(dmg(14, "R") - 2); expect(floorAt(f.x, f.z, 3, g.fx)).toBeCloseTo(f.vy); run(1.4); expect(q.y).toBeGreaterThan(f.vy - 0.1); run(9); expect(g.fx.some((e) => e.kind === "mesa")).toBe(false); expect(q.y).toBeLessThan(0.1);
  const c = field(14, 0); c.p.pitch = -0.19; Object.assign(c.g.core, { st: "live", t: 40, x: c.p.x, y: 0, z: c.p.z - 8 }); c.run(0.05, { act: "R" }); expect(c.p.orb).toBe(9);
});
// ── 茈菘
test("茈菘：連續三次普攻同一人才中毒；中毒持續扣血、治療與護盾減半、不疊加", () => {
  const { g, p, q, run } = field(16, 0); tough(q); for (let i = 0; i < 2; i++) hit(g, p, q, 10, true, "basic"); expect(q.t.poison).toBe(0); hit(g, p, q, 10, true, "basic"); expect(q.t.poison).toBeCloseTo(5); const a = q.st.taken; run(2); expect(q.st.taken - a).toBeCloseTo(K.poison * 2, 0); q.hp = 1000; heal(g, q, 100); expect(q.hp).toBeCloseTo(1000 + 50 * g.r.mend); guard(g, q, 40, 3); expect(q.shield).toBeCloseTo(20 * g.r.mend);
});
test("茈菘：藤種感應後噴發毒霧，隔牆不觸發，也可以打掉", () => {
  const { g, p, q, run } = field(16, 0); tough(q); q.z = p.z - 9; p.pitch = -0.25; run(0.05, { act: "Q" }); run(2.2); expect(q.t.poison).toBeGreaterThan(0); expect(g.fx.some((f) => f.kind === "miasma")).toBe(true);
  const b = field(16, 0); const s = put(b.g, b.p, "seed", 0, 10, 30); for (const x of [-1.2, 0, 1.2]) put(b.g, b.p, "wall", x, 12, 0).r = 0.6; Object.assign(b.q, { x: 0, z: 14 }); b.p.z = 40; b.run(1.5); expect(s.life).toBeGreaterThan(0); expect(s.stage).toBe(0);
  const c = field(16, 1); const t = put(c.g, c.p, "seed", 0, 10, 20); Object.assign(c.q, { x: 0, z: 12, yaw: 0 }); c.p.z = 40; c.run(0.5, {}, { act: "A" }); expect(t.life).toBe(0); expect(c.g.fx.some((f) => f.kind === "miasma")).toBe(false);
});
test("茈菘：藤線替穿過的隊友回血一次，讓敵人中毒緩速；藤環硬闖定身，衝刺技能可越過", () => {
  const { g, p, q, m, run } = field(16, 0); tough(q); p.pitch = -0.2; run(0.05, { act: "E" }); run(0.5); const f = g.fx.find((e) => e.kind === "vine")!; Object.assign(m, { dead: 0, x: f.x, z: f.z, hp: 100 }); Object.assign(q, { x: f.x + 0.3, z: f.z - 1 }); run(0.3); expect(m.hp).toBeCloseTo(100 + 25 * g.r.mend); expect(q.t.poison).toBeGreaterThan(0); expect(q.t.slow).toBeGreaterThan(0); run(0.5); expect(m.hp).toBeCloseTo(100 + 25 * g.r.mend);
  const c = field(16, 0); tough(c.q); c.q.z = c.p.z - 12; c.p.pitch = -0.128; c.run(0.05, { act: "R" }); c.run(6); expect(c.q.st.taken).toBeGreaterThan(dmg(16, "R") - 5); expect(c.q.st.taken).toBeLessThan(dmg(16, "R") + 6 * K.poison + 5); expect(c.q.t.root).toBe(0);
  for (const rush of [false, true]) { const r = field(16, 0); tough(r.q); const e = put(r.g, r.p, "cage", r.q.x, r.q.z, 0); Object.assign(e, { r: 6, life: 4.5, damage: 160 }); r.p.z = 40; r.run(0.2); if (rush) r.q.t.rush = 0.5; r.q.x += 6.4; const h = r.q.st.taken; r.run(0.04); expect(r.q.st.taken - h > 85).toBe(!rush); expect(r.q.t.root > 0.5).toBe(!rush); }
});
// ── 崇役
test("崇役：附近敵人越多減傷越高；帥令讓每名隊友的第一擊追加，只算一次", () => {
  const a = field(24, 1); tough(a.p); hit(a.g, a.q, a.p, 100, false, "x"); expect(a.p.st.taken).toBeCloseTo(95, 0); Object.assign(a.n, { dead: 0, x: a.p.x + 2, z: a.p.z }); hit(a.g, a.q, a.p, 100, false, "x"); expect(a.p.st.taken).toBeCloseTo(185, 0);
  const { g, p, q, m, run } = field(24, 1, 13); tough(q); Object.assign(m, { dead: 0 }); q.z = p.z - 10; run(0.05, { act: "Q" }); run(0.6); expect(q.t.decree).toBeGreaterThan(3); for (const [who, n] of [[p, 10 + K.decree], [p, 10], [m, 10 + K.decree], [m, 10]] as const) { const h = q.st.taken; hit(g, who, q, 10, false, "x"); expect(q.st.taken - h).toBeCloseTo(n, 0); }
  const n = field(24, 0); for (const x of [-1.2, 0, 1.2]) put(n.g, n.p, "wall", n.q.x + x, n.q.z + 1.4, 0).r = 0.6; n.run(0.05, { act: "Q" }); expect(n.p.load).toBe(3);
});
test("崇役：旗下敵人無法閃避、隊友不受擊退，旗子可打掉；陣地內外互打只剩四成", () => {
  const { g, p, q, run } = field(24, 1); tough(q); run(0.05, { act: "E" }); run(0.7); expect(q.t.nododge).toBeGreaterThan(0); run(0.05, {}, { act: "D" }); expect(q.t.dodge).toBe(0); const z = p.z; hit(g, q, p, 200, false, "crush"); expect(Math.abs(p.z - z)).toBeLessThan(0.3); const f = g.fx.find((e) => e.kind === "banner")!; f.hp = 20; q.yaw = angle(q, f); run(0.7, {}, { act: "A", yaw: angle(q, f) }); expect(f.life).toBeLessThanOrEqual(0); run(0.3); expect(q.t.nododge).toBe(0);
  const r = field(24, 0); tough(r.q); tough(r.p); r.run(0.05, { act: "R" }); r.run(1.2); expect(r.q.st.taken).toBeGreaterThan(dmg(24, "R") - 2); const h = r.q.st.taken; hit(r.g, r.p, r.q, 100, false, "x"); expect(r.q.st.taken - h).toBeCloseTo(100, 0); r.q.z = r.p.z - 9; const k = r.q.st.taken; hit(r.g, r.p, r.q, 100, false, "x"); expect(r.q.st.taken - k).toBeCloseTo(40, 0);
  // 前搖期間走出去就不會受到落地傷害
  const e = field(24, 0); tough(e.q); e.run(0.05, { act: "R" }); e.q.z = e.p.z - 7.6; e.run(1.2); expect(e.q.st.taken).toBe(0);
});
// ── 虹胤
test("虹胤：烽火台最多三座、可打掉；連線使穿過的人著火並顯形，太遠不連線", () => {
  const { g, p, q, run } = field(27, 1); q.x += 30; for (let i = 0; i < 4; i++) { p.load = 3; p.cd.Q = p.t.lock = 0; run(0.05, { act: "Q", pitch: -0.3 - i * 0.05 }); run(0.7); } expect(g.fx.filter((f) => f.kind === "beacon")).toHaveLength(K.beacons);
  const a = field(27, 1); tough(a.q); put(a.g, a.p, "beacon", -5, 10, 60); const far = put(a.g, a.p, "beacon", 5, 10, 60); a.p.z = 40; Object.assign(a.q, { x: 0, z: 10 }); a.run(0.2); expect(a.q.t.burn).toBeGreaterThan(1); expect(a.q.t.seen).toBeGreaterThan(1); a.run(1.2); expect(a.q.st.taken).toBeGreaterThan(15); far.x = 12; expect(links(a.g, a.p)).toHaveLength(0);
});
test("虹胤：沒有烽火台不能引爆；火浪朝瞄準方向；燎原同一人最多受兩波", () => {
  const n = field(27, 0); n.run(0.05, { act: "E" }); expect(n.p.cd.E).toBe(0);
  const { g, p, q, run } = field(27, 0); tough(q); put(g, p, "beacon", p.x, p.z - 4, 60); q.z = p.z - 10; run(0.05, { act: "E" }); run(1); expect(Math.round(q.st.taken)).toBe(dmg(27, "E")); expect(g.fx.some((f) => f.kind === "beacon")).toBe(false);
  const r = field(27, 0); tough(r.q); for (const x of [-2, 0, 2]) put(r.g, r.p, "beacon", r.q.x + x, r.q.z, 60); r.run(0.05, { act: "R" }); r.run(2.2); expect(Math.round(r.p.st.src[3])).toBe(dmg(27, "R", 2));
  // 第一波後離開範圍就只受一波
  const s = field(27, 0); tough(s.q); s.run(0.05, { act: "R" }); s.run(1); const h = s.q.st.taken; s.q.z = s.p.z - 9; s.run(1); expect(h).toBeGreaterThan(98); expect(s.q.st.taken).toBe(h);
});
// ── 鷹橡
test("鷹橡：網在兩牆之間拉滿、纏住一人後消失、可打掉；觸發後顯形並強化下一箭", () => {
  const { g, p, q, run } = field(29, 1); tough(q); for (const x of [-2.6, 2.6]) put(g, p, "wall", x, p.z - 6, 0).r = 0.6; q.z = p.z - 9; p.pitch = -0.255; run(0.05, { act: "Q" }); run(0.9); const f = g.fx.find((e) => e.kind === "snarenet")!; expect(f.r).toBeGreaterThan(1.7); expect(f.r).toBeLessThanOrEqual(2.5); run(0.9, {}, { z: 1 }); expect(f.life).toBeLessThanOrEqual(0); expect(q.t.root).toBeGreaterThan(0.1); expect(q.t.seen).toBeGreaterThan(2); expect(p.t.hunt).toBeGreaterThan(5); const h = q.st.taken; hit(g, p, q, 10, true, "basic"); hit(g, p, q, 10, true, "basic"); expect(q.st.taken - h).toBeCloseTo(20 * g.r.ttk * (marks[29]?.hit ?? 1) + 25, 0);
  const s = field(29, 1); const n = put(s.g, s.p, "snarenet", 0, s.q.z + 2, 80); n.r = 1.8; n.hp = 20; s.run(0.8, {}, { act: "A" }); expect(n.life).toBeLessThanOrEqual(0); expect(s.q.t.root).toBe(0);
});
test("鷹橡：捕獸夾同時一個、踩中定身、跳過就沒事；獵圍把人往中央推，從缺口可以逃出", () => {
  const { g, p, q, run } = field(29, 0); tough(q); const f = put(g, p, "jaw", q.x, q.z + 1.2, 0); Object.assign(f, { r: 0.8, damage: 40, time: 1 }); run(0.5, {}, { z: 1 }); expect(q.t.root).toBeGreaterThan(0.5); expect(q.st.taken).toBeGreaterThan(38);
  const j = field(29, 0); tough(j.q); Object.assign(put(j.g, j.p, "jaw", j.q.x, j.q.z + 1.5, 0), { r: 0.8, damage: 40, time: 1 }); j.run(0.05, {}, { z: 1, jump: true }); j.run(0.42, {}, { z: 1 }); expect(j.q.st.taken).toBe(0);
  const a = field(29, 0); tough(a.q); a.p.z = 40; const r = put(a.g, a.p, "hunt", 0, 10, 0); Object.assign(r, { r: 8, life: 4.3, damage: 155 }); Object.assign(a.q, { x: 5, z: 10 }); a.run(4.25, {}, { x: 1 }); expect(dist(a.q, r)).toBeLessThan(3.6); expect(Math.round(a.q.st.taken)).toBe(dmg(29, "R"));
  const b = field(29, 0); tough(b.q); b.p.z = 40; Object.assign(put(b.g, b.p, "hunt", 0, 10, 0), { r: 8, life: 4.3, damage: 155 }); Object.assign(b.q, { x: 0, z: 9 }); b.run(4.25, {}, { z: -1 }); expect(b.q.st.taken).toBe(0);
});
test("第二批 AI 會使用三個技能，也會離開毒霧、烽火與網圈", () => {
  for (const a of [14, 16, 24, 27, 29]) { const got = new Set<string>(); for (let i = 0; i < 400; i++) { const { g, p, q, m } = field(a, 0); Object.assign(m, { dead: 0 }); q.z = p.z - 2 - (i % 14); p.t.combat = 2; g.tick = i; if (a === 27 && i % 2) put(g, p, "beacon", q.x, q.z + 3, 60); for (const k of ["Q", "E", "R"]) { const w = wish(g, p, q, { d: dist(p, q), foes: [q], hurt: 0.55, key: true, gate: i % 40 === 0, can: (x) => k === x }); if (w) got.add(w); } } expect([...got].sort().join(""), agents[a].name).toBe("EQR"); }
  const { g, p, q } = field(16, 0); g.r.ai = 2; const f = put(g, p, "miasma", q.x, q.z + 1, 0); f.r = 3.5; f.time = 0.1; expect(hazard(g, q)).toBeUndefined(); let n = 0; for (let i = 0; i < 40; i++) { const e = put(g, p, "miasma", q.x, q.z + 1, 0); e.r = 3.5; e.time = 0.5; const h = hazard(g, q); if (h?.away !== undefined && Math.cos(h.away - angle(e, q)) > 0.9) n++; e.life = 0; } expect(n).toBeGreaterThan(20); void cast;
});
