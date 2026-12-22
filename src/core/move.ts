import { walls, V } from "../config/maps";
import { agents } from "../config/agents";
import { mods } from "../config/shop";
import { P, Input, clamp, Effect, dist, offset, angle } from "./model";
export const blocks = (fx: Effect[]) => [
  ...walls,
  ...fx
    .filter((e) => e.kind === "wall" && e.life > 0)
    .map((e) => ({ ...e, w: 0.54, h: 0.54 })),
];
export const solid = (p: V, fx: Effect[], r = 0.1) =>
  Math.abs(p.x) > 17 - r ||
  Math.abs(p.z) > 17 - r ||
  blocks(fx).some(
    (b) =>
      Math.hypot(
        Math.max(0, Math.abs(p.x - b.x) - b.w),
        Math.max(0, Math.abs(p.z - b.z) - b.h),
      ) < r,
  );
export function sight(a: V, b: V, fx: Effect[]) {
  for (let j = 0.2; j < dist(a, b); j += 0.4)
    if (solid(offset(a, angle(a, b), j), fx)) return false;
  return true;
}
export function shift(p: P, x: number, z: number, fx: Effect[]) {
  for (const axis of ["x", "z"] as const) {
    const n = clamp(p[axis] + (axis === "x" ? x : z));
    if (!solid({ ...p, [axis]: n }, fx, 0.44)) p[axis] = n;
  }
}
export function move(p: P, i: Input, fx: Effect[], attack: number, dt: number) {
  const t = p.t,
    k = Math.max(1, Math.hypot(i.x, i.z)),
    s =
      (agents[p.a].speed *
        mods(p, attack).speed *
        (t.speed ? 1.15 : 1) *
        (t.slow ? 0.52 : 1) *
        (t.block ? 0.55 : 1)) /
      k;
  if (!t.air && !t.mute && !t.dodge) {
    p.yaw = i.yaw;
    p.range = Math.min(12, Math.max(1, i.range ?? 8));
    const a = 1 - Math.exp(-dt * 26);
    p.vx += (s * i.x - p.vx) * a;
    p.vz += (s * i.z - p.vz) * a;
  }
  if (!t.air && !t.mute) shift(p, p.vx * dt, p.vz * dt, fx);
}
