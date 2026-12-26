import { expect, test } from "vitest";
import { hit } from "../core/hit";
import { K } from "../config/street";
import { agents, gait } from "../config/agents";
import { dist, angle, player } from "../core/model";
import { crowd, mirages } from "../core/mirage";
import { pack, unpack, Room } from "../net/room";
import { decide } from "../ai/decide";
import { dmg, field, put, tough } from "./field";
import { wish, reflex, hush, hazard } from "../ai/street";
import { known } from "../ai/tactics";
// ── 裳婷
test("裳婷：閃避真的躲掉攻擊時閃避立刻就緒、E 縮短；持續傷害不算", () => {
  const { g, p, q, run } = field(19, 1); run(0.05, { act: "D" }); p.cd.E = 10; expect(p.cd.D).toBeGreaterThan(1); hit(g, q, p, 10, false, "fire"); expect(p.cd.D).toBeGreaterThan(1); hit(g, q, p, 50, true, "basic"); expect(p.cd.D).toBe(0); expect(p.cd.E).toBeCloseTo(6);
});
test("裳婷：殘影外觀與本人一致、往準星方向跑四秒、撞牆會轉向；擋下子彈並讓開槍的人顯形", () => {
  const { g, p, q, run } = field(19, 2); q.z = p.z - 20; p.yaw = Math.PI / 2; run(0.05, { act: "Q" }); run(1.4); const m = mirages(g)[0]; expect(m.a).toBe(19); expect(m.hp).toBe(p.hp); expect(m.id).toBeGreaterThan(99); expect(m.x - p.x).toBeGreaterThan(5); expect(Math.hypot(m.vx, m.vz)).toBeCloseTo(agents[19].speed, 0); expect(crowd(g)).toHaveLength(5);
  run(0.05, {}, { act: "A", yaw: angle(q, m), pitch: -0.03 }); run(0.5, {}, { yaw: angle(q, mirages(g)[0] ?? m) }); if (mirages(g).length) { const e = g.fx.find((f) => f.kind === "echo")!; Object.assign(q, { x: e.x, z: e.z - 4, yaw: Math.PI }); q.cd.A = 0; run(0.4, {}, { act: "A" }); } expect(mirages(g)).toHaveLength(0); expect(q.t.seen).toBeGreaterThan(2); expect(m.dead).toBe(1);
  const b = field(19, 1); b.q.x = 20; for (const x of [-1.2, 0, 1.2]) put(b.g, b.p, "wall", x, b.p.z - 4, 0).r = 0.6; b.run(0.05, { act: "Q" }); b.run(0.5); let far = 0, was = { x: 0, z: 0 }; for (let i = 0; i < 25; i++) { b.run(0.1); const e = mirages(b.g)[0]; far += dist(e, was as typeof e); was = { x: e.x, z: e.z }; } expect(far).toBeGreaterThan(12); b.run(2.2); expect(mirages(b.g)).toHaveLength(0);
});
test("裳婷：範圍技能一次清光殘影，持續區域也會吹散", () => {
  const { g, p, q, run } = field(19, 6); tough(p); run(0.05, { act: "R" }); run(1.2); expect(mirages(g)).toHaveLength(3); const f = put(g, q, "quake", p.x, p.z - 2, 0); f.r = 8; f.life = 0.3; f.damage = 50; run(0.1); expect(mirages(g)).toHaveLength(0);
  const b = field(19, 6); tough(b.p); b.run(0.05, { act: "R" }); b.run(1.2); Object.assign(put(b.g, b.q, "fire", b.p.x, b.p.z - 2, 0), { r: 8, time: 0.3 }); b.run(0.1); expect(mirages(b.g)).toHaveLength(0);
});
test("裳婷：綾帶把自己拉到敵人面前並可返回；碰到牆會拉過去；落空退還冷卻", () => {
  const { g, p, q, run } = field(19, 1); tough(q); q.z = p.z - 9; const z = p.z; run(0.05, { act: "E" }); run(0.75); expect(q.st.taken).toBeGreaterThan(dmg(19, "E") - 1); expect(dist(p, q)).toBeLessThan(2.4); run(0.05, { act: "E" }); expect(p.z).toBeCloseTo(z, 1); expect(p.t.again).toBe(0); expect(g.fx.some((f) => f.kind === "thread")).toBe(false);
  const w = field(19, 1); w.q.x = 30; for (const x of [-1.2, 0, 1.2]) put(w.g, w.p, "wall", x, w.p.z - 8, 0).r = 0.6; w.run(0.05, { act: "E" }); w.run(0.8); expect(w.p.z).toBeLessThan(20 - 5.5); w.run(3); expect(w.p.t.again).toBe(0); const n = field(19, 1); n.q.x = 30; n.run(0.05, { act: "E" }); n.run(0.8); expect(n.p.z).toBeCloseTo(20, 0); expect(n.p.cd.E).toBeLessThan(agents[19].skills.E.cd - 5);
});
test("裳婷：大招三道殘影散開並模仿普攻，各為本體四分之一；換位有間隔；人死殘影就散", () => {
  const { g, p, q, run } = field(19, 1); tough(q); tough(p); q.z = p.z - 2.2; run(0.05, { act: "R" }); run(1.9); const l = mirages(g); expect(l).toHaveLength(3); for (const m of l) for (const o of l) if (m !== o) expect(dist(m, o)).toBeGreaterThan(1.5);
  const s = p.st.src[3], b = p.st.src[0]; run(0.05, { act: "A" }); run(0.35); const a = p.st.src[0] - b, e = p.st.src[3] - s; expect(a).toBeGreaterThan(10); expect(e / a).toBeCloseTo(0.75, 1);
  const f = g.fx.find((f) => f.kind === "echo")!, at = { x: p.x, z: p.z }, to = { x: f.x, z: f.z }; run(0.02, { act: "R", yaw: angle(p, f) }); expect(dist(p, to as typeof p)).toBeLessThan(0.7); void at; const x = p.x; run(0.02, { act: "R" }); expect(Math.abs(p.x - x)).toBeLessThan(0.3); p.hp = 1; hit(g, q, p, 99, false, "x"); run(0.05); expect(mirages(g)).toHaveLength(0);
});
test("裳婷：AI 看不穿殘影，會把它當成敵人攻擊；快照兩端看到同樣的殘影，訪客端移動連續", () => {
  const { g, p, q } = field(19, 2); g.r.ai = 2; q.bot = true; p.x = 40; p.z = 45; const e = put(g, p, "echo", 0, 8, 1); Object.assign(e, { stage: 0, life: 4, r: 0.55 }); Object.assign(q, { x: 0, z: 22, yaw: 0 }); let shot = false; for (let i = 0; i < 150 && !shot; i++) { g.tick++; const o = decide(g, q); q.yaw = o.yaw; q.pitch = o.pitch; shot = o.act === "A"; } expect(shot).toBe(true); expect(Math.abs(q.yaw)).toBeLessThan(0.15); expect(known(g, q, 40)).toBeTruthy(); g.tick += 300; expect(() => known(g, q, 40)).not.toThrow();
  const c = unpack(pack(g)); expect(mirages(c)[0].id).toBe(mirages(g)[0].id); expect(mirages(c)[0].x).toBeCloseTo(mirages(g)[0].x, 2);
  const h = field(19, 1), guest = new Room(unpack(pack(h.g)), false, 1); h.run(0.05, { act: "Q" }); h.run(0.6); let big = 0, last: number | undefined; for (let i = 0; i < 120; i++) { h.run(1 / 60); if (i % 6 === 0) guest.receive(unpack(pack(h.g))); guest.step({ x: 0, z: 0, yaw: Math.PI, pitch: 0 }); const m = mirages(guest.game)[0]; if (m && last !== undefined && i > 12) big = Math.max(big, Math.abs(m.z - last)); last = m?.z; } expect(last).toBeDefined(); expect(big).toBeLessThan(0.32);
});
// ── 哨虞
test("哨虞：響哨箭兩次脈衝讓敵人隔牆顯形，可打掉；看不穿殘影；隊友打中顯形的人縮短 E", () => {
  const { g, p, q, m, run } = field(20, 1); tough(q); q.x = 5; put(g, p, "wall", 3, 10, 0).r = 0.6; const f = put(g, p, "chirper", 0, 12, 25); f.life = 3.2; p.x = 30; run(0.5); expect(q.t.seen).toBeGreaterThan(0.8); expect(f.stage).toBe(1); run(1); expect(q.t.seen).toBe(0); run(0.5); expect(q.t.seen).toBeGreaterThan(0.6); expect(q.t.mark).toBe(0); p.cd.E = 9; m.dead = 0; hit(g, m, q, 10, false, "x"); expect(p.cd.E).toBeCloseTo(7.5); hit(g, m, q, 10, false, "x"); expect(p.cd.E).toBeCloseTo(7.5);
  const b = field(20, 1); tough(b.q); b.q.z = b.p.z - 12; b.run(0.05, { act: "Q" }); b.run(0.75); expect(b.q.st.taken).toBeGreaterThan(dmg(20, "Q") - 1); const c = b.g.fx.find((f) => f.kind === "chirper")!; expect(c).toBeTruthy(); c.hp = 5; b.q.z -= 2; b.run(0.7, {}, { act: "A" }); expect(c.life).toBeLessThanOrEqual(0);
  const s = field(20, 19); put(s.g, s.p, "chirper", 0, 12, 25).life = 3; put(s.g, s.q, "echo", 1, 12, 1).life = 3; s.q.x = 40; s.run(0.6); expect(mirages(s.g)[0].t.seen).toBe(0);
});
test("哨虞：暗哨敵人看不見打不到，觸發一次即消失；箭雨三波之間可以走開", () => {
  const { g, p, q, run } = field(20, 1); q.z = p.z - 30; run(0.05, { act: "E", pitch: -0.3 }); run(1.4); const f = g.fx.find((f) => f.kind === "sentry")!; expect(f.hp).toBe(0); q.z = f.z - 6; run(0.05); expect(q.t.seen).toBeGreaterThan(0.8); expect(f.life).toBeLessThanOrEqual(0);
  const a = field(20, 1); tough(a.q); a.q.z = a.p.z - 15; a.run(0.05, { act: "R" }); a.run(3.4); expect(Math.round(a.q.st.taken)).toBe(dmg(20, "R", 3)); const b = field(20, 1); tough(b.q); b.q.z = b.p.z - 15; b.run(0.05, { act: "R" }); b.run(1.35); b.run(2, {}, { x: 1 }); expect(Math.round(b.q.st.taken)).toBeLessThanOrEqual(dmg(20, "R", 2)); expect(Math.round(b.q.st.taken)).toBeGreaterThan(60);
});
// ── 哨騎
test("哨騎：衝陣號加速隊友、傷害並輕推敵人；受增益的隊友命中縮短 E", () => {
  const { g, p, q, m, run } = field(21, 1); tough(q); Object.assign(m, { dead: 0, x: 1, z: p.z - 2 }); const z = q.z; run(0.05, { act: "Q" }); run(0.7); expect(q.st.taken).toBeGreaterThan(dmg(21, "Q") - 1); expect(q.z).toBeLessThan(z - 0.7); expect(m.t.swift).toBeGreaterThan(2); p.cd.E = 9; hit(g, m, q, 10, true, "basic"); hit(g, m, q, 10, true, "basic"); expect(p.cd.E).toBeCloseTo(8);
});
test("哨騎：收兵號把自己與身邊隊友帶回旗點；帶核心的人帶不走；引導可被打斷，旗子打掉就失效", () => {
  const go = (f?: (s: ReturnType<typeof field>) => void, g?: (s: ReturnType<typeof field>) => void) => { const s = field(21, 1); s.g.core.st = "drop"; tough(s.p); s.q.x = 40; Object.assign(s.m, { dead: 0, x: 1, z: s.p.z }); s.run(0.05, { act: "E" }); s.run(0.9); s.p.z -= 12; s.m.z -= 12; f?.(s); s.run(0.05, { act: "E" }); s.run(0.3); g?.(s); s.run(0.4); return s; };
  const a = go(); expect(a.p.z).toBeGreaterThan(18); expect(a.m.z).toBeGreaterThan(17); expect(dist(a.p, a.m)).toBeGreaterThan(0.8); const b = go((s) => { s.g.core.st = "carry"; s.g.core.by = 2; }); expect(b.p.z).toBeGreaterThan(18); expect(b.m.z).toBeLessThan(10); const c = go(undefined, (s) => (s.p.t.mute = 0.5)); expect(c.p.z).toBeLessThan(10); const d = go((s) => { for (const f of s.g.fx) if (f.kind === "campflag") f.life = 0; }); expect(d.p.z).toBeLessThan(10); const e = go((s) => { s.g.core.st = "carry"; s.g.core.by = 0; }); expect(e.p.z).toBeLessThan(10);
});
test("哨騎：戍堡衝陣解除並免疫緩速、定身、沉默，本身不造成傷害", () => {
  const { p, q, m, run } = field(21, 1); tough(q); Object.assign(m, { dead: 0, x: 3, z: p.z }); m.t.root = m.t.slow = 3; run(0.05, { act: "R" }); run(1); expect(m.t.rally).toBeGreaterThan(3); expect(m.t.root).toBe(0); m.t.mute = m.t.slow = 1; run(0.05); expect(m.t.mute).toBe(0); expect(m.t.slow).toBe(0); expect(q.st.taken).toBe(0);
});
// ── 鼎渝
test("鼎渝：格擋後普攻變快、第一擊更痛；逆流擋下可格擋攻擊並反斬，不可格擋的照樣受傷", () => {
  const { g, p, q, run } = field(25, 1); tough(q); p.t.block = 0.3; hit(g, q, p, 50, true, "basic"); expect(p.t.flow).toBeGreaterThan(2.9); p.t.counter = 0; hit(g, p, q, 10, true, "basic"); const a = q.st.taken; hit(g, p, q, 10, true, "basic"); expect(a - (q.st.taken - a)).toBeCloseTo(K.flow, 0); run(0.05, { act: "A" }); expect(p.cd.A).toBeLessThan(gait[25].chain[0].gap * 0.76);
  const b = field(25, 1); tough(b.q); b.run(0.05, { act: "Q" }); b.run(0.2); expect(b.p.t.stance).toBeGreaterThan(0.3); hit(b.g, b.q, b.p, 60, true, "basic"); expect(b.p.st.taken).toBe(0); b.run(0.5); expect(b.q.st.taken).toBeGreaterThan(dmg(25, "Q") - 1); expect(b.p.z).toBeLessThan(b.q.z);
  const c = field(25, 1); c.run(0.05, { act: "Q" }); c.run(0.2); hit(c.g, c.q, c.p, 60, false, "quake"); expect(c.p.st.taken).toBeGreaterThan(50); const d = field(25, 1); tough(d.q); d.run(0.05, { act: "Q" }); d.run(K.stance + 0.02); expect(d.q.st.taken).toBe(0); d.run(0.12); expect(d.p.t.lock).toBeGreaterThan(0.3); const e = field(25, 2); tough(e.q); e.q.z = e.p.z - 18; e.run(0.05, { act: "Q" }); e.run(0.2); hit(e.g, e.q, e.p, 60, true, "basic"); e.run(0.5); expect(e.q.st.taken).toBe(0); expect(e.p.t.flow).toBeGreaterThan(2);
});
test("鼎渝：渦旋步可取消普攻前搖；雙刀期間每刀附水刃，且可連續格擋", () => {
  const { g, p, q, run } = field(25, 1); tough(q); q.z = p.z - 4; run(0.02, { act: "A" }); expect(g.fx.some((f) => f.kind === "castA")).toBe(true); run(0.02, { act: "E" }); expect(g.fx.some((f) => f.kind === "castA")).toBe(false); run(0.5); expect(Math.round(q.st.taken)).toBe(dmg(25, "E"));
  const b = field(25, 1); tough(b.q); b.q.z = b.p.z - 7; b.run(0.05, { act: "R" }); b.run(0.9); b.run(0.05, { act: "A" }); b.run(0.5); expect(Math.round(b.q.st.taken)).toBe(dmg(25, "R")); b.run(0.05, { act: "B" }); hit(b.g, b.q, b.p, 10, true, "basic"); b.p.t.counter = 0; expect(b.p.cd.B).toBe(0);
});
test("第三批 AI 會使用三個技能，會收兵與換位，看見逆流架勢會停手，也會走出箭雨", () => {
  for (const a of [19, 20, 21, 25]) { const got = new Set<string>(); for (let i = 0; i < 400; i++) { const { g, p, q, m } = field(a, 0); Object.assign(m, { dead: 0 }); q.z = p.z - 2 - (i % 14); p.t.combat = i % 3 ? 2 : 0; g.tick = i; if (a === 25 && i % 2) Object.assign(put(g, q, "castA", q.x, q.z, 0), { b: true, time: 0.3 }); for (const k of ["Q", "E", "R"]) { const w = wish(g, p, q, { d: dist(p, q), foes: [q], hurt: 0.65, key: true, gate: i % 40 === 0, can: (x) => k === x }); if (w) got.add(w); } const r = reflex(g, p, i % 2 ? q : undefined, 0.6); if (r) got.add(r); } expect([...got].sort().join(""), agents[a].name).toBe("EQR"); }
  const s = field(21, 1); s.run(0.05, { act: "E" }); s.run(0.6); s.p.z -= 9; let back = false; for (let i = 0; i < 60; i++) { s.g.tick++; back ||= reflex(s.g, s.p, s.q, 0.3) === "E"; } expect(back).toBe(true);
  const t = field(25, 1); t.run(0.05, { act: "Q" }); t.run(0.16); expect(hush(t.g, t.p)).toBe(false); t.run(0.2); expect(hush(t.g, t.p)).toBe(true); const v = field(20, 1); v.g.r.ai = 2; let n = 0; for (let i = 0; i < 40; i++) { const e = put(v.g, v.p, "volley", 0.3, v.q.z + 5, 0); Object.assign(e, { r: 1.8, time: 0.3 }); if (hazard(v.g, v.q)?.away !== undefined) n++; e.life = 0; } expect(n).toBeGreaterThan(20); void player;
});
