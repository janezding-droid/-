import { Box, onMap, ramps, solids, V, limit } from "../config/maps";
import type { Effect } from "./model";
/** 三維碰撞：軸對齊方體與斜面柱。所有高度、視線、彈道都由同一份資料判定。 */
export const TALL = 1.78, RADIUS = 0.42, STEP = 0.5;
const CELL = 4, W = 28;
/** 編譯後的碰撞體。外框（ex ez）供快速排除；e 為凸多邊形各邊的外法線與距離，v 為頂點；g 為斜面 y = gx·x + gz·z + g0 */
type Shape = { x: number; z: number; ex: number; ez: number; b: number; t: number; k: string | undefined; e: number[][] | undefined; v: number[][] | undefined; g: [number, number, number] | undefined; mark: number };
export function shape(b: Box): Shape {
  const s: Shape = { x: b.x, z: b.z, ex: b.w, ez: b.h, b: b.b, t: b.t, k: b.k, e: undefined, v: undefined, g: undefined, mark: 0 }, c = Math.cos(b.a ?? 0), n = Math.sin(b.a ?? 0);
  if (b.p || b.a) {
    let v = b.p ?? [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [b.x + i * b.w * c - j * b.h * n, b.z + i * b.w * n + j * b.h * c]);
    if (v.reduce((q, p, i) => q + p[0] * v[(i + 1) % v.length][1] - v[(i + 1) % v.length][0] * p[1], 0) < 0) v = [...v].reverse();
    const X = v.map((p) => p[0]), Z = v.map((p) => p[1]), x0 = Math.min(...X), x1 = Math.max(...X), z0 = Math.min(...Z), z1 = Math.max(...Z);
    s.v = v; s.x = (x0 + x1) / 2; s.z = (z0 + z1) / 2; s.ex = (x1 - x0) / 2; s.ez = (z1 - z0) / 2;
    s.e = v.map((p, i) => { const q = v[(i + 1) % v.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = (q[1] - p[1]) / l, nz = (p[0] - q[0]) / l; return [nx, nz, nx * p[0] + nz * p[1]]; });
  }
  if (b.dx !== undefined) {
    // 上坡方向轉到世界座標；坡長取該方向的全長
    const ux = b.dx * c - b.dz! * n, uz = b.dx * n + b.dz! * c, d = (s.v ?? [[b.x - b.w, b.z - b.h], [b.x + b.w, b.z + b.h], [b.x - b.w, b.z + b.h], [b.x + b.w, b.z - b.h]]).map((p) => p[0] * ux + p[1] * uz), lo = Math.min(...d), k = (b.t - b.b) / (Math.max(...d) - lo);
    s.g = [ux * k, uz * k, b.b - lo * k];
  }
  return s;
}
let all: Shape[] = [], grid: Shape[][] = [], stamp = 0;
const cell = (v: number) => Math.max(0, Math.min(W - 1, Math.floor((v + 56) / CELL)));
onMap(() => {
  all = [...solids, ...ramps].map(shape); grid = Array.from({ length: W * W }, () => []);
  for (const b of all) for (let i = cell(b.x - b.ex - 1); i <= cell(b.x + b.ex + 1); i++)
    for (let j = cell(b.z - b.ez - 1); j <= cell(b.z + b.ez + 1); j++) grid[i * W + j].push(b);
});
const none: Shape[] = [];
/** 臨時地形的額外碰撞：矛柵只擋人、不擋子彈與視線；岩台可站立 */
const cached = new WeakMap<Effect, Shape[]>();
export const POSTS = 1.75;
function built(e: Effect): Shape[] {
  let l = cached.get(e); if (l) return l;
  if (e.kind === "palisade") { const c = Math.cos(e.yaw), s = Math.sin(e.yaw), n = Math.floor(e.vy / POSTS); l = Array.from({ length: n * 2 + 1 }, (_, j) => cube(e.x + c * (j - n) * POSTS, e.z + s * (j - n) * POSTS, 0.14, 0.14, e.y - 1, e.y + 2)); }
  else l = [shape({ x: e.x, z: e.z, w: e.r, h: e.r, b: e.y - 0.6, t: e.y + e.vy, k: "mesa", p: Array.from({ length: 8 }, (_, j) => [e.x + Math.cos((j + 0.5) * 0.7854) * e.r, e.z + Math.sin((j + 0.5) * 0.7854) * e.r]) })];
  cached.set(e, l); return l;
}
const cube = (x: number, z: number, w: number, h: number, b: number, t: number): Shape => ({ x, z, ex: w, ez: h, b, t, k: undefined, e: undefined, v: undefined, g: undefined, mark: 0 });
const solid: Record<string, number> = { palisade: 1, mesa: 2, pillar: 3, wall: 4, gate: 5 };
/** 臨時地形（岩障、閘門、石柱）轉為碰撞方體 */
export const extra = (fx: Effect[], walk = true): Shape[] => {
  let out = none;
  for (const e of fx) {
    const k = solid[e.kind]; if (!k || e.life <= 0) continue;
    if (k < 3) { if (k === 2 || walk) { if (out === none) out = []; out.push(...built(e)); } }
    else if (!(e.wait > 0)) { if (out === none) out = []; out.push(k === 3 ? cube(e.x, e.z, 0.5, 0.5, e.y - 0.4, e.y + 3) : k === 4 ? cube(e.x, e.z, 0.6, 0.6, e.y - 0.4, e.y + 2.3) : cube(e.x, e.z, e.r, e.vy, -3, 12)); }
  }
  return out;
};
const top = (s: Shape, x: number, z: number) => (s.g ? Math.max(s.b, Math.min(s.t, s.g[0] * x + s.g[1] * z + s.g[2])) : s.t);
/** 水平距離小於 r 即視為接觸；多邊形以各邊與頂點計算，不會在尖角外多出一塊 */
function touch(s: Shape, x: number, z: number, r: number) {
  const dx = Math.max(0, Math.abs(x - s.x) - s.ex), dz = Math.max(0, Math.abs(z - s.z) - s.ez);
  if (dx * dx + dz * dz >= r * r) return false;
  if (!s.e) return true;
  let out = false;
  for (const e of s.e) { const d = e[0] * x + e[1] * z - e[2]; if (d >= r) return false; if (d > 0) out = true; }
  if (!out) return true;
  const v = s.v!;
  for (let i = 0; i < v.length; i++) { const a = v[i], b = v[(i + 1) % v.length], ux = b[0] - a[0], uz = b[1] - a[1], u = Math.max(0, Math.min(1, ((x - a[0]) * ux + (z - a[1]) * uz) / (ux * ux + uz * uz))), qx = a[0] + ux * u - x, qz = a[1] + uz * u - z; if (qx * qx + qz * qz < r * r) return true; }
  return false;
}
const near = (x: number, z: number) => grid[cell(x) * W + cell(z)];
/** 某一點上方所有可能的站立高度，供導航取樣 */
export const tops = (x: number, z: number) => near(x, z).filter((s) => s.t < 9 && touch(s, x, z, 0.2)).map((s) => top(s, x, z));
export function floorAt(x: number, z: number, feet: number, fx: Effect[] = [], step = STEP, r = 0.24) {
  let best = -4.2;
  const test = (b: Shape) => { if (b.b > feet + step || !touch(b, x, z, r + 1e-6)) return; const t = top(b, x, z); if (t <= feet + step && t > best) best = t; };
  for (const b of near(x, z)) test(b);
  for (const b of extra(fx)) test(b);
  return best;
}
export function blocked(x: number, y: number, z: number, fx: Effect[] = [], r = RADIUS, tall = TALL, step = STEP) {
  if (Math.abs(x) > limit || Math.abs(z) > limit) return true;
  const test = (b: Shape) => b.b < y + tall && b.t > y + step && touch(b, x, z, r) && top(b, x, z) > y + step;
  for (const b of near(x, z)) if (test(b)) return true;
  for (const b of extra(fx)) if (test(b)) return true;
  return false;
}
/** 撞上斜牆時沿牆面推回：回傳不再陷入斜面的位置；沒有碰到斜面則為 undefined */
export function press(x: number, y: number, z: number, r = RADIUS) {
  let hit = false;
  for (let k = 0; k < 3; k++) {
    let on = false;
    for (const b of near(x, z)) {
      if (!b.v || !(b.b < y + TALL && b.t > y + STEP && touch(b, x, z, r) && top(b, x, z) > y + STEP)) continue;
      let d = Infinity, nx = 0, nz = 0;
      for (let i = 0; i < b.v.length; i++) { const p = b.v[i], q = b.v[(i + 1) % b.v.length], ux = q[0] - p[0], uz = q[1] - p[1], u = Math.max(0, Math.min(1, ((x - p[0]) * ux + (z - p[1]) * uz) / (ux * ux + uz * uz))), ax = x - p[0] - ux * u, az = z - p[1] - uz * u, l = Math.hypot(ax, az); if (l < d) { d = l; nx = ax; nz = az; } }
      if (d < 1e-6 || b.e!.every((e) => e[0] * x + e[1] * z < e[2])) return undefined;
      const m = (r - d + 1e-4) / d; x += nx * m; z += nz * m; on = hit = true;
    }
    if (!on) break;
  }
  return hit ? { x, z } : undefined;
}
/** 射線對場景：回傳距離與法線。d 需為單位向量。只檢查射線經過的格子，由近到遠，命中後提早結束。 */
export function ray(o: V, d: V, max: number, fx: Effect[] = [], any = false) {
  let t = max, n: V = { x: 0, y: 1, z: 0 };
  const test = (b: Shape) => {
    let lo = 0, hi = t, nx = 0, ny = 0, nz = 0;
    const cut = (f: number, v: number, a: number, h: number, c: number) => {
      if (Math.abs(v) < 1e-9) return f <= 0;
      const u = -f / v;
      if (v < 0) { if (u > lo) { lo = u; nx = a; ny = h; nz = c; } } else if (u < hi) hi = u;
      return lo <= hi;
    };
    if (!cut(o.y - b.t, d.y, 0, 1, 0) || !cut(b.b - o.y, -d.y, 0, -1, 0)) return;
    if (!cut(o.x - b.x - b.ex, d.x, 1, 0, 0) || !cut(b.x - b.ex - o.x, -d.x, -1, 0, 0) || !cut(o.z - b.z - b.ez, d.z, 0, 0, 1) || !cut(b.z - b.ez - o.z, -d.z, 0, 0, -1)) return;
    if (b.e) for (const e of b.e) if (!cut(e[0] * o.x + e[1] * o.z - e[2], e[0] * d.x + e[1] * d.z, e[0], 0, e[1])) return;
    if (b.g) { const l = Math.hypot(b.g[0], 1, b.g[1]); if (!cut(o.y - b.g[0] * o.x - b.g[1] * o.z - b.g[2], d.y - b.g[0] * d.x - b.g[1] * d.z, -b.g[0] / l, 1 / l, -b.g[1] / l)) return; }
    if (lo < t && lo > 0) { t = lo; n = { x: nx, y: ny, z: nz }; }
  };
  for (const b of extra(fx, false)) { test(b); if (any && t < max) return { t, n, hit: true }; }
  if (Math.abs(o.x) >= 56 || Math.abs(o.z) >= 56) { for (const b of all) test(b); return { t, n, hit: t < max }; }
  const id = ++stamp, sx = d.x > 0 ? 1 : -1, sz = d.z > 0 ? 1 : -1, ax = Math.abs(d.x) < 1e-9 ? Infinity : CELL / Math.abs(d.x), az = Math.abs(d.z) < 1e-9 ? Infinity : CELL / Math.abs(d.z);
  let i = Math.floor((o.x + 56) / CELL), j = Math.floor((o.z + 56) / CELL), u = ax === Infinity ? Infinity : ((d.x > 0 ? (i + 1) * CELL - 56 - o.x : o.x - i * CELL + 56) / Math.abs(d.x)), v = az === Infinity ? Infinity : ((d.z > 0 ? (j + 1) * CELL - 56 - o.z : o.z - j * CELL + 56) / Math.abs(d.z));
  for (let at = 0; at <= t && i >= 0 && j >= 0 && i < W && j < W; ) {
    for (const b of grid[i * W + j]) if (b.mark !== id) { b.mark = id; test(b); if (any && t < max) return { t, n, hit: true }; }
    if (u < v) { at = u; u += ax; i += sx; } else { at = v; v += az; j += sz; }
  }
  return { t, n, hit: t < max };
}
export function clear(a: V, b: V, fx: Effect[] = []) {
  const x = b.x - a.x, y = b.y - a.y, z = b.z - a.z, l = Math.hypot(x, y, z);
  return l < 0.05 || !ray(a, { x: x / l, y: y / l, z: z / l }, l - 0.02, fx, true).hit;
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
  for (const b of near(x, z)) if (touch(b, x, z, 0.2)) { const t = top(b, x, z); if (t <= y + 0.3 && t > best) { best = t; k = b.k ?? "ramp"; } }
  return ["deck", "container", "crate", "ramp"].includes(k) ? "metal" : k === "tunnel" ? "wet" : k === "planter" ? "soft" : "stone";
}
