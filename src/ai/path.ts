import { V, solids, ramps } from "../config/maps";
import { angle, dist, dist3 } from "../core/model";
import { blocked, clear, floorAt, top } from "../core/world";
/** 三維導航：每公尺取樣所有可站立面（含夾層、屋頂、地下道），斜坡雙向，高處落下為單向。 */
export const nodes: V[] = [];
const columns = new Map<number, number[]>(), key = (x: number, z: number) => (x + 60) * 128 + z + 60;
for (let x = -51; x <= 51; x++)
  for (let z = -51; z <= 51; z++) {
    const hs = new Set<number>();
    for (const b of [...solids, ...ramps]) if (Math.abs(x - b.x) <= b.w + 0.2 && Math.abs(z - b.z) <= b.h + 0.2 && b.t < 9) hs.add(Math.round(top(b, x, z) * 100) / 100);
    const ids: number[] = [];
    for (const y of hs) if (Math.abs(floorAt(x, z, y, [], 0.02) - y) < 0.02 && !blocked(x, y, z, [], 0.44)) { ids.push(nodes.length); nodes.push({ x, y, z }); }
    if (ids.length) columns.set(key(x, z), ids);
  }
type Edge = { to: number; cost: number };
const back: Edge[][] = nodes.map(() => []), next: Edge[][] = nodes.map(() => []);
nodes.forEach((a, i) => {
  for (let dx = -1; dx <= 1; dx++)
    for (let dz = -1; dz <= 1; dz++) {
      if (!dx && !dz) continue;
      for (const j of columns.get(key(a.x + dx, a.z + dz)) ?? []) {
        const b = nodes[j], dy = b.y - a.y, l = Math.hypot(dx, dz);
        if (dy > 0.75 || dy < -4.6) continue;
        const drop = dy < -0.75, y = drop ? a.y : Math.max(a.y, b.y) - 0.3;
        if (blocked(a.x + dx / 2, drop ? a.y : (a.y + b.y) / 2, a.z + dz / 2, [], 0.42) || (drop && (blocked(b.x, y, b.z, [], 0.42) || (dx && dz)))) continue;
        const cost = l + (drop ? 2.5 : Math.abs(dy) * 0.3);
        next[i].push({ to: j, cost }); back[j].push({ to: i, cost });
      }
    }
});
export function locate(v: V) {
  let best = -1, d = Infinity;
  for (let x = Math.round(v.x) - 1; x <= Math.round(v.x) + 1; x++)
    for (let z = Math.round(v.z) - 1; z <= Math.round(v.z) + 1; z++)
      for (const i of columns.get(key(x, z)) ?? []) { const n = nodes[i], c = Math.hypot(n.x - v.x, n.z - v.z) + Math.abs(n.y - v.y) * 2.5; if (c < d) { d = c; best = i; } }
  return best;
}
const fields = new Map<number, Float32Array>();
/** 反向距離場，同目標共用並保留最近使用的 40 組 */
export function field(target: number) {
  let a = fields.get(target);
  if (a) { fields.delete(target); fields.set(target, a); return a; }
  a = new Float32Array(nodes.length).fill(1e6);
  a[target] = 0;
  let open = [target];
  while (open.length) {
    const more: number[] = [];
    for (const i of open) for (const e of back[i]) { const c = a[i] + e.cost; if (c < a[e.to] - 1e-4) { a[e.to] = c; more.push(e.to); } }
    open = more;
  }
  fields.set(target, a);
  if (fields.size > 40) fields.delete(fields.keys().next().value!);
  return a;
}
export const travel = (p: V, goal: V) => { const a = locate(p), b = locate(goal); return a < 0 || b < 0 ? dist3(p, goal) : field(b)[a]; };
export function trail(p: V, goal: V, n = 24) {
  const end = locate(goal), out: V[] = [];
  let i = locate(p);
  if (end < 0 || i < 0) return [goal];
  const f = field(end);
  for (let j = 0; j < n && i !== end; j++) {
    let best = i;
    for (const e of next[i]) if (f[e.to] + e.cost * 0.001 < f[best]) best = e.to;
    if (best === i) break;
    i = best; out.push(nodes[i]);
  }
  if (i === end) out.push(goal);
  return out;
}
export function bearing(p: V, goal: V) {
  const t = trail(p, goal, 5);
  let v = t[0] ?? goal;
  for (const q of t) {
    if (Math.abs(q.y - p.y) > 0.9 && q !== t[0]) break;
    const lo = { x: p.x, y: p.y + 0.65, z: p.z }, s = (dist(p, q) || 1) / 0.42, ox = (q.z - p.z) / dist(p, q) / 2.3 || 0, oz = -(q.x - p.x) / dist(p, q) / 2.3 || 0;
    if (s && clear({ ...lo, x: lo.x + ox, z: lo.z + oz }, { x: q.x + ox, y: q.y + 0.65, z: q.z + oz }) && clear({ ...lo, x: lo.x - ox, z: lo.z - oz }, { x: q.x - ox, y: q.y + 0.65, z: q.z - oz }) && level(p, q)) v = q; else break;
  }
  return angle(p, v);
}
/** 直線途中不可有落差（地下道開口、平台邊緣） */
function level(p: V, q: V) {
  const d = dist(p, q);
  for (let j = 0.5; j < d; j += 0.5) { const u = j / d, y = p.y + (q.y - p.y) * u; if (Math.abs(floorAt(p.x + (q.x - p.x) * u, p.z + (q.z - p.z) * u, y + 0.2) - y) > 0.7) return false; }
  return true;
}
