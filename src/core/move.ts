import { agents } from "../config/agents";
import { has } from "../config/shop";
import type { Rules } from "../config/rules";
import { P, Input, Effect, dir } from "./model";
import { blocked, floorAt } from "./world";
export { sight } from "./world";
/** 水平位移，逐軸滑牆，並容許跨上半公尺內的台階 */
export function shift(p: P, x: number, z: number, fx: Effect[]) {
  const n = Math.max(1, Math.ceil(Math.hypot(x, z) / 0.2));
  for (let j = 0; j < n; j++) {
    for (const axis of ["x", "z"] as const) {
      const v = p[axis] + (axis === "x" ? x : z) / n, a = axis === "x" ? v : p.x, b = axis === "z" ? v : p.z;
      if (!blocked(a, p.y, b, fx)) p[axis] = v;
    }
    if (p.ground) {
      const f = floorAt(p.x, p.z, p.y, fx);
      if (f >= p.y - 0.4) p.y = f;
    }
  }
}
export function sprinting(p: P, i: Input) {
  const f = dir(p.yaw);
  return !p.t.combat && p.ground && (!p.bag || has(p, "magnet")) && i.x * f.x + i.z * f.z > 0.7;
}
export function move(p: P, i: Input, fx: Effect[], r: Rules, dt: number) {
  const t = p.t, held = t.air > 0 || t.mute > 0;
  if (!held) { p.yaw = i.yaw; p.pitch = Math.max(-1.45, Math.min(1.45, i.pitch)); }
  if (!held && !t.dodge && !t.rush) {
    const k = Math.max(1, Math.hypot(i.x, i.z));
    const s = (agents[p.a].speed * (t.speed ? 1.18 : 1) * (t.slow ? 0.52 : 1) * (t.root ? 0.12 : 1) * (p.a === 11 && p.st.lone ? 1.06 : 1) * (t.block ? 0.55 : 1) * (t.lock > 0.12 ? 0.82 : 1) * (sprinting(p, i) ? r.sprint : 1)) / k;
    const dx = s * i.x - p.vx, dz = s * i.z - p.vz, l = Math.hypot(dx, dz), idle = Math.hypot(i.x, i.z) < 0.05;
    // 反向輸入急停，放開鍵短煞車，起步略緩；空中只保留少量操控
    const rate = !p.ground ? 16 : !idle && i.x * p.vx + i.z * p.vz < 0 ? 150 : idle ? 88 : 64;
    const m = l ? Math.min(1, (rate * dt) / l) : 0;
    p.vx += dx * m; p.vz += dz * m;
    if (i.jump) {
      if (p.ground || t.coyote) { p.vy = r.jump; p.ground = false; t.coyote = 0; p.jumps = 1; }
      else if (has(p, "double") && p.jumps < 2) { p.vy = r.jump * 0.95; p.jumps = 2; }
    }
  } else if (held) { p.vx *= 0.9; p.vz *= 0.9; }
  shift(p, p.vx * dt, p.vz * dt, fx);
  const f = floorAt(p.x, p.z, p.y, fx);
  if (p.ground && f < p.y - 0.4) { p.ground = false; p.vy = 0; t.coyote = 0.1; }
  if (!p.ground) {
    p.vy = Math.max(-26, p.vy - r.gravity * dt);
    const y = p.y + p.vy * dt;
    if (p.vy > 0 && blocked(p.x, y, p.z, fx, 0.3)) p.vy = 0;
    else p.y = y;
    if (p.vy <= 0 && p.y <= f) { p.y = f; p.vy = 0; p.ground = true; p.jumps = 0; }
  }
}
