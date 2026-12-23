import { expect, test } from "vitest";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { caches, exits, meds, ramps, solids, spawns } from "../config/maps";
import { blocked, clear, floorAt, ray } from "../core/world";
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
  const p = at(-9, 0, 21.2); run(p, { z: -1, jump: true }, 1); run(p, { z: -1 }, 32); expect(p.y).toBeCloseTo(1.2, 1);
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
