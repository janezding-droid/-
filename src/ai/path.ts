import { V, current, onMap, spawns } from "../config/maps";
import { angle, dist, dist3 } from "../core/model";
import { blocked, floorAt, tops } from "../core/world";
/** 三維導航：每公尺取樣所有可站立面（含夾層、屋頂、地下道），斜坡雙向，高處落下為單向。 */
export let nodes: V[] = [];
type Edge = { to: number; cost: number };
type Net = { nodes: V[]; lone: Uint8Array; columns: Map<number, number[]>; back: Edge[][]; next: Edge[][]; flat: { at: Int32Array; to: Int32Array; cost: Float32Array }; fields: Map<number, Float32Array> };
const nets = new Map<string, Net>(), key = (x: number, z: number) => (x + 60) * 128 + z + 60;
let columns: Net["columns"], next: Edge[][], fields: Net["fields"], lone: Uint8Array, flat: Net["flat"];
/** 以角色實際的碰撞半徑與踏階規則試走一段直線；回傳抵達高度，走不通為 undefined */
export function walk(a: V, b: { x: number; z: number }, drop = false, r = 0.45) {
  const d = Math.hypot(b.x - a.x, b.z - a.z), n = Math.max(1, Math.ceil(d / 0.25));
  let y = a.y;
  for (let j = 1; j <= n; j++) {
    const x = a.x + ((b.x - a.x) * j) / n, z = a.z + ((b.z - a.z) * j) / n;
    if (blocked(x, y, z, [], r, undefined, 0.46)) return undefined;
    const f = floorAt(x, z, y, [], 0.46);
    if (f < y - 0.4) { if (!drop) return undefined; if (j === n) return f; } else y = f;
  }
  return y;
}
function build(): Net {
  const nodes: V[] = [], columns: Net["columns"] = new Map();
  for (let x = -51; x <= 51; x++)
    for (let z = -51; z <= 51; z++) {
      const hs = new Set(tops(x, z).map((y) => Math.round(y * 100) / 100));
      const ids: number[] = [];
      for (const y of hs) if (Math.abs(floorAt(x, z, y, [], 0.02) - y) < 0.02 && !blocked(x, y, z, [], 0.44)) { ids.push(nodes.length); nodes.push({ x, y, z }); }
      if (ids.length) columns.set(key(x, z), ids);
    }
  const back: Edge[][] = nodes.map(() => []), next: Edge[][] = nodes.map(() => []);
  nodes.forEach((a, i) => {
    for (let dx = -1; dx <= 1; dx++)
      for (let dz = -1; dz <= 1; dz++) {
        if (!dx && !dz) continue;
        for (const j of columns.get(key(a.x + dx, a.z + dz)) ?? []) {
          const b = nodes[j], dy = b.y - a.y, l = Math.hypot(dx, dz);
          if (dy > 0.75 || dy < -4.6) continue;
          const drop = dy < -0.75; if (drop && dx && dz) continue;
          const y = walk(a, b, drop); if (y === undefined || Math.abs(y - b.y) > 0.3) continue;
          const cost = l + (drop ? 2.5 : Math.abs(dy) * 0.3);
          next[i].push({ to: j, cost }); back[j].push({ to: i, cost });
        }
      }
  });
  // 標出孤立站位（掩體頂、夾縫）：從出生點走不到、或走不回來的都算，定位時避開
  const walkable = (e: Edge[][]) => { const on = new Uint8Array(nodes.length), at = spawns[0][0]; let s = 0; nodes.forEach((v, i) => { if (dist3(v, at) < dist3(nodes[s], at)) s = i; }); const q = [s]; on[s] = 1; while (q.length) for (const k of e[q.pop()!]) if (!on[k.to]) { on[k.to] = 1; q.push(k.to); } return on; };
  const go = walkable(next), home = walkable(back), lone = new Uint8Array(nodes.length).map((_, i) => (go[i] && home[i] ? 0 : 1));
  // 反向邊攤平成連續陣列，距離場計算較快
  const at = new Int32Array(nodes.length + 1), n = back.reduce((a, l) => a + l.length, 0), flat = { at, to: new Int32Array(n), cost: new Float32Array(n) }; let k = 0;
  back.forEach((l, i) => { at[i] = k; for (const e of l) { flat.to[k] = e.to; flat.cost[k++] = e.cost; } }); at[nodes.length] = k;
  return { nodes, lone, flat, columns, back, next, fields: new Map() };
}
onMap(() => { let n = nets.get(current); if (!n) nets.set(current, (n = build())); ({ nodes, lone, flat, columns, next, fields } = n); });
export function locate(v: V) {
  let best = -1, d = Infinity;
  for (let x = Math.round(v.x) - 1; x <= Math.round(v.x) + 1; x++)
    for (let z = Math.round(v.z) - 1; z <= Math.round(v.z) + 1; z++)
      for (const i of columns.get(key(x, z)) ?? []) { const n = nodes[i], c = Math.hypot(n.x - v.x, n.z - v.z) + Math.abs(n.y - v.y) * 2.5 + lone[i] * 1.2; if (c < d) { d = c; best = i; } }
  return best;
}
/** 保留的距離場組數；離線模擬可調高 */
export const keep = { n: 160 };
/** 反向距離場，同目標共用並保留最近使用的 160 組 */
export function field(target: number) {
  let a = fields.get(target);
  if (a) { fields.delete(target); fields.set(target, a); return a; }
  a = new Float32Array(nodes.length).fill(1e6);
  a[target] = 0;
  let open = [target];
  while (open.length) {
    const more: number[] = [];
    for (const i of open) for (let k = flat.at[i], end = flat.at[i + 1], base = a[i]; k < end; k++) { const c = base + flat.cost[k], j = flat.to[k]; if (c < a[j] - 1e-4) { a[j] = c; more.push(j); } }
    open = more;
  }
  fields.set(target, a);
  if (fields.size > keep.n) fields.delete(fields.keys().next().value!);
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
  for (const q of t) { const y = walk(p, q); if (y !== undefined && Math.abs(y - q.y) < 0.5) v = q; else if (q !== t[0]) break; }
  return angle(p, v);
}
