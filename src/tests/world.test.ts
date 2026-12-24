import { expect, test } from "vitest";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { caches, exits, holds, meds, ramps, solids, spawns, tact, useMap } from "../config/maps";
import { blocked, clear, floorAt, ray, sight } from "../core/world";
import { field, locate, nodes } from "../ai/path";
import { player, empty, dir, Input } from "../core/model";
import { move } from "../core/move";
import { rules } from "../config/rules";
import { aimPoint } from "../core/skills";
const at = (x: number, y: number, z: number, a = 0) => Object.assign(player(0, a, 0), { x, y, z });
const run = (p: ReturnType<typeof at>, i: Partial<Input>, n: number) => { for (let j = 0; j < n; j++) move(p, { ...empty(p.yaw), ...i }, [], rules, 1 / 60); return p; };
test("碰撞資料與 GLB 內 COL_ 節點一致", () => {
  const b = gunzipSync(readFileSync("public/assets/models/maps/urban_arena.bin")), j = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString());
  const n = j.nodes.filter((n: { name?: string }) => n.name?.startsWith("COL_"));
  expect(n.length).toBe(solids.length + ramps.length);
  for (const e of n) {
    const [x, y, z] = e.translation ?? [0, 0, 0], h = e.scale[1];
    expect([...solids, ...ramps].some((s) => Math.abs(s.x - x) < 0.01 && Math.abs(s.z - z) < 0.01 && Math.abs(s.t - y - h) < 0.01 && Math.abs(s.b - y + h) < 0.01), e.name).toBe(true);
  }
});
test("場地至少 100 m，互動點全在可站立面且彼此可達", () => {
  expect(!blocked(-50.9, 0, 45) && !blocked(50.9, 0, 45)).toBe(true);
  const all = [...exits, ...caches, ...meds, ...spawns.flat()];
  for (const v of all) { expect(blocked(v.x, v.y, v.z), JSON.stringify(v)).toBe(false); expect(floorAt(v.x, v.z, v.y)).toBeCloseTo(v.y, 1); }
  for (const goal of all) { const f = field(locate(goal)); for (const s of all) expect(f[locate(s)], JSON.stringify([s, goal])).toBeLessThan(400); }
  expect(nodes.filter((n) => n.y > 3.5).length).toBeGreaterThan(500);
  expect(nodes.filter((n) => n.y < -1).length).toBeGreaterThan(80);
});
test("夾層與下方地面是兩個高度，不可穿越高台", () => {
  expect(floorAt(11, 0, 4)).toBe(4); expect(floorAt(11, 0, 0)).toBe(0);
  expect(blocked(37, 0, 0)).toBe(true); expect(blocked(38, 4, 0)).toBe(false);
  expect(clear({ x: 11, y: 5.5, z: 0 }, { x: 11, y: 1, z: 0 })).toBe(false);
});
test("斜坡能走上高台，走出邊緣會墜落並著地", () => {
  const p = run(at(3, 0.3, 9.5), { x: 1 }, 100); expect(p.y).toBeCloseTo(4, 1);
  const q = at(10, 4, 0); run(q, { z: 0, x: -1 }, 5);
  const e = at(38, 4, 0); run(e, { x: -1 }, 24); expect(e.y).toBeGreaterThan(3.5);
  const f = at(37, 4, 12); run(f, { x: -1 }, 10); run(f, { x: -1 }, 90); expect(f.y).toBeLessThan(0.5);
});
test("跳躍可上 1.2 m 掩體，不能跳上 2.6 m 貨櫃", () => {
  const p = at(-11, 0, 23); run(p, { z: -1, jump: true }, 1); run(p, { z: -1 }, 32); expect(p.y).toBeCloseTo(1.2, 1);
  const q = at(22, 0, 11.5); run(q, { z: -1, jump: true }, 1); run(q, { z: -1 }, 60); expect(q.y).toBeCloseTo(0, 1);
});
test("急停：反向輸入 0.06 秒內歸零", () => {
  const p = run(at(0, 0, 40), { x: 1 }, 60); expect(p.vx).toBeGreaterThan(6);
  run(p, { x: -1 }, 4); expect(p.vx).toBeLessThanOrEqual(0.01);
});
test("射線命中斜面與地面，落點貼合高台", () => {
  const h = ray({ x: 5.75, y: 9, z: 9.5 }, { x: 0, y: -1, z: 0 }, 20); expect(9 - h.t).toBeCloseTo(2, 1); expect(h.n.y).toBeGreaterThan(0.8);
  const p = at(30, 0, 5, 3); p.yaw = Math.PI / 2; p.pitch = 0.45;
  const v = aimPoint(p, "3R", []); expect(Number.isFinite(v.x + v.y + v.z)).toBe(true);
  const q = at(46.4, 7, 0, 2); q.yaw = -Math.PI / 2; q.pitch = -0.5; const u = aimPoint(q, "2E", []); expect(floorAt(u.x, u.z, u.y)).toBeCloseTo(u.y, 1);
  expect(dir(0, Math.PI / 2).y).toBeCloseTo(1);
});
test("地形不再方正：三張場地都有斜牆或斜向量體、三種以上高度與下沉區", () => {
  for (const m of ["arena", "forge", "citadel"] as const) {
    useMap(m); const skew = [...solids, ...ramps].filter((b) => b.a || b.p), y = new Set(nodes.map((n) => Math.round(n.y * 2) / 2)); expect(skew.length / (solids.length + ramps.length), m).toBeGreaterThan(0.4);
    expect(y.size, m).toBeGreaterThan(5); expect(nodes.some((n) => n.y < -0.9), m).toBe(true); expect(nodes.filter((n) => n.y > 1).length / nodes.length, m).toBeGreaterThan(0.1);
  }
  useMap("arena");
});
test("斜向坡道、斜牆與多邊形平台：能走上去、擋得住人與彈道、法線朝外", () => {
  useMap("forge"); const r = ramps.find((b) => b.a && b.t > 2 && Math.abs(Math.sin(2 * b.a)) > 0.9)!, c = Math.cos(r.a!), s = Math.sin(r.a!), p = at(r.x - c * (r.w + 0.6), 0, r.z - s * (r.w + 0.6)); run(p, { x: c, z: s }, 90); expect(p.y).toBeCloseTo(r.t, 1);
  const w = solids.find((b) => b.k === "block" && b.p && b.p.length === 3 && b.x < -8 && b.x > -13 && b.z < -34)!, [, a, b] = w.p!, m = { x: (a[0] + b[0]) / 2, z: (a[1] + b[1]) / 2 }, l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = { x: Math.abs(b[1] - a[1]) / l, z: Math.abs(b[0] - a[0]) / l }, h = ray({ x: m.x + n.x * 3, y: 1, z: m.z + n.z * 3 }, { x: -n.x, y: 0, z: -n.z }, 9);
  expect(h.t).toBeCloseTo(3, 1); expect(h.n.x).toBeCloseTo(n.x, 2); expect(h.n.z).toBeCloseTo(n.z, 2); expect(blocked(m.x + n.x * 0.3, 0, m.z + n.z * 0.3)).toBe(true); expect(blocked(m.x + n.x * 0.6, 0, m.z + n.z * 0.6)).toBe(false);
  useMap("arena");
});
test("每個據點都有攻守雙方可用的高處架點，且看得到區內", () => {
  for (const m of ["forge", "citadel"] as const) { useMap(m); for (const [i, tags] of [[0, "Aa"], [1, "Bb"]] as const) for (const t of tags) { const l = holds.filter((h) => h.tag === t && h.high); expect(l.length, m + t).toBeGreaterThan(1); expect(l.some((h) => tact.plant[i].some((v) => sight(h, v))), m + t).toBe(true); } }
  useMap("arena");
});
test("貼著斜牆跑會順著牆面滑行，不會停住或穿牆", () => {
  useMap("forge"); const w = solids.find((b) => b.k === "block" && b.p && b.p.length === 3 && b.x < -8 && b.x > -13 && b.z < -34)!, [, a, b] = w.p!, m = { x: (a[0] + b[0]) / 2, z: (a[1] + b[1]) / 2 };
  const p = at(m.x + 1.2, 0, m.z + 1); run(p, { z: -1 }, 24); expect(p.x).toBeGreaterThan(m.x + 0.6); const x = p.x, z = p.z; const q = at(m.x + 1, 0, m.z + 1); run(q, { x: -1 }, 60); expect(q.z).toBeGreaterThan(m.z + 1.2); expect(blocked(q.x, q.y, q.z)).toBe(false); expect(Number.isFinite(x + z)).toBe(true);
  useMap("arena");
});
