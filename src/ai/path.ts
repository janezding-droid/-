import { V, point } from "../config/maps";
import { dist, angle, offset } from "../core/model";
import { solid } from "../core/move";
// Reverse breadth-first fields are shared by bots pursuing the same objective.
const fields = new Map<number, Int16Array>();
const code = (v: V) => Math.round(v.x) + 16 + 33 * (16 + Math.round(v.z));
const pos = (i: number) => point((i % 33) - 16, Math.floor(i / 33) - 16);
const pass = Array.from({ length: 1089 }, (_, j) => !solid(pos(j), [], 0.48));
function field(target: number) {
  if (fields.has(target)) return fields.get(target)!;
  const a = new Int16Array(1089).fill(999),
    queue = [target];
  a[target] = 0;
  for (let j = 0; j < queue.length; j++) {
    const i = queue[j];
    for (const k of [i + 1, i - 1, i + 33, i - 33])
      if (pass[k] && a[k] === 999 && dist(pos(i), pos(k)) < 1.2) {
        a[k] = a[i] + 1;
        queue.push(k);
      }
  }
  fields.set(target, a);
  return a;
}
export function bearing(p: V, goal: V) {
  const yaw = angle(p, goal),
    d = dist(p, goal);
  let clear = true;
  for (let j = 0.25; j < d; j += 0.45)
    if (solid(offset(p, yaw, j), [], 0.46)) {
      clear = false;
      break;
    }
  if (clear) return yaw;
  const a = field(code(goal)),
    base = code(p);
  let best = Infinity,
    dir = yaw;
  for (const x of [-1, 0, 1])
    for (const z of [-1, 0, 1]) {
      const j = base + x + z * 33,
        v = pos(j);
      if (
        !pass[j] ||
        dist(v, p) > 2 ||
        dist(v, p) < 0.35 ||
        solid(offset(p, angle(p, v), 0.45), [], 0.44)
      )
        continue;
      const score = a[j] + dist(v, goal) * 0.08 + dist(v, p) * 0.23;
      if (score < best) {
        best = score;
        dir = angle(p, v);
      }
    }
  return dir;
}
