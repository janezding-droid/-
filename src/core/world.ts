import { Box, onMap, ramps, solids, V, limit } from "../config/maps";
import type { Effect } from "./model";
/** 三維碰撞：軸對齊方體與斜面柱。所有高度、視線、彈道都由同一份資料判定。 */
export const TALL = 1.78, RADIUS = 0.42, STEP = 0.5;
const CELL = 4, W = 28; let all: Box[] = [], grid: Box[][] = [];
const cell = (v: number) => Math.max(0, Math.min(W - 1, Math.floor((v + 56) / CELL)));
onMap(() => {
  all = [...solids, ...ramps]; grid = Array.from({ length: W * W }, () => []);
  for (const b of all) for (let i = cell(b.x - b.w - 1); i <= cell(b.x + b.w + 1); i++)
    for (let j = cell(b.z - b.h - 1); j <= cell(b.z + b.h + 1); j++) grid[i * W + j].push(b);
});
const none: Box[] = [];
/** 臨時地形（岩障）轉為碰撞方體 */
export const extra = (fx: Effect[]): Box[] => {
  let out = none;
  for (const e of fx) if ((e.kind === "wall" || e.kind === "gate" || e.kind === "pillar") && e.life > 0 && !(e.wait > 0)) (out === none ? (out = []) : out).push(e.kind === "pillar" ? { x: e.x, z: e.z, w: 0.5, h: 0.5, b: e.y - 0.4, t: e.y + 3 } : e.kind === "wall" ? { x: e.x, z: e.z, w: 0.6, h: 0.6, b: e.y - 0.4, t: e.y + 2.3 } : { x: e.x, z: e.z, w: e.r, h: e.vy, b: -1, t: 9 });
  return out;
};
const cap = (v: number, m: number) => Math.max(-m, Math.min(m, v));
export function top(b: Box, x: number, z: number) {
  if (b.dx === undefined) return b.t;
  const u = b.dx ? (cap(x - b.x, b.w) * b.dx) / b.w : (cap(z - b.z, b.h) * b.dz!) / b.h;
  return b.b + ((b.t - b.b) * (u + 1)) / 2;
}
const near = (x: number, z: number) => grid[cell(x) * W + cell(z)];
export function floorAt(x: number, z: number, feet: number, fx: Effect[] = [], step = STEP, r = 0.24) {
  let best = -3.2;
  const test = (b: Box) => {
    if (Math.abs(x - b.x) > b.w + r || Math.abs(z - b.z) > b.h + r) return;
    const t = top(b, x, z);
    if (t <= feet + step && t > best) best = t;
  };
  near(x, z).forEach(test);
  extra(fx).forEach(test);
  return best;
}
export function blocked(x: number, y: number, z: number, fx: Effect[] = [], r = RADIUS, tall = TALL, step = STEP) {
  if (Math.abs(x) > limit || Math.abs(z) > limit) return true;
  const test = (b: Box) => {
    const dx = x - b.x, dz = z - b.z;
    if (Math.hypot(Math.max(0, Math.abs(dx) - b.w), Math.max(0, Math.abs(dz) - b.h)) >= r) return false;
    return b.b < y + tall && top(b, x, z) > y + step;
  };
  return near(x, z).some(test) || extra(fx).some(test);
}
/** 射線對場景：回傳距離與法線。d 需為單位向量。 */
export function ray(o: V, d: V, max: number, fx: Effect[] = []) {
  let t = max, n: V = { x: 0, y: 1, z: 0 };
  const test = (b: Box) => {
    let lo = 0, hi = t, ax = 0, sg = 0;
    const cut = (p: number, v: number, a: number, c: number, axis: number) => {
      if (Math.abs(v) < 1e-9) return p >= a && p <= c;
      let u = (a - p) / v, w = (c - p) / v, s = -1;
      if (u > w) { [u, w] = [w, u]; s = 1; }
      if (u > lo) { lo = u; ax = axis; sg = s; }
      if (w < hi) hi = w;
      return lo <= hi;
    };
    if (!cut(o.x, d.x, b.x - b.w, b.x + b.w, 0) || !cut(o.z, d.z, b.z - b.h, b.z + b.h, 2) || !cut(o.y, d.y, b.b, b.t, 1)) return;
    let normal: V = { x: ax === 0 ? sg : 0, y: ax === 1 ? sg : 0, z: ax === 2 ? sg : 0 };
    if (b.dx !== undefined) {
      const kx = (b.dx * (b.t - b.b)) / (2 * b.w), kz = (b.dz! * (b.t - b.b)) / (2 * b.h), mid = (b.b + b.t) / 2;
      const f = o.y - mid - (o.x - b.x) * kx - (o.z - b.z) * kz, v = d.y - d.x * kx - d.z * kz;
      if (f > 0) {
        if (v >= 0) return;
        const u = -f / v;
        if (u > lo) { lo = u; const l = Math.hypot(kx, 1, kz); normal = { x: -kx / l, y: 1 / l, z: -kz / l }; }
      } else if (v > 0) hi = Math.min(hi, -f / v);
      if (lo > hi) return;
    }
    if (lo < t && lo > 0) { t = lo; n = normal; }
  };
  all.forEach(test);
  extra(fx).forEach(test);
  return { t, n, hit: t < max };
}
export function clear(a: V, b: V, fx: Effect[] = []) {
  const x = b.x - a.x, y = b.y - a.y, z = b.z - a.z, l = Math.hypot(x, y, z);
  return l < 0.05 || !ray(a, { x: x / l, y: y / l, z: z / l }, l - 0.02, fx).hit;
}
/** 視線是否穿過羽障煙幕 */
export function fogged(a: V, b: V, fx: Effect[]) {
  for (const f of fx) {
    if (f.kind !== "smoke" || f.wait > 0) continue;
    const x = b.x - a.x, y = b.y - a.y, z = b.z - a.z, l = x * x + y * y + z * z || 1, c = { x: f.x, y: f.y + 1.3, z: f.z }, u = Math.max(0, Math.min(1, ((c.x - a.x) * x + (c.y - a.y) * y + (c.z - a.z) * z) / l));
    if (Math.hypot(a.x + x * u - c.x, a.y + y * u - c.y, a.z + z * u - c.z) < f.r * 0.88) return true;
  }
  return false;
}
/** 角色之間的視線：胸口或頭部任一可見即可 */
export const sight = (a: V, b: V, fx: Effect[] = []) => {
  const o = { x: a.x, y: a.y + 1.55, z: a.z };
  if (fogged(o, { x: b.x, y: b.y + 1.2, z: b.z }, fx)) return false;
  return clear(o, { x: b.x, y: b.y + 1.05, z: b.z }, fx) || clear(o, { x: b.x, y: b.y + 1.62, z: b.z }, fx);
};
/** 腳下材質，供腳步聲選擇 */
export function surface(x: number, z: number, y: number) {
  let k = "stone", best = -9;
  for (const b of near(x, z)) if (Math.abs(x - b.x) <= b.w + 0.2 && Math.abs(z - b.z) <= b.h + 0.2) { const t = top(b, x, z); if (t <= y + 0.3 && t > best) { best = t; k = b.k ?? "ramp"; } }
  return ["deck", "container", "crate", "ramp"].includes(k) ? "metal" : k === "tunnel" ? "wet" : k === "planter" ? "soft" : "stone";
}
