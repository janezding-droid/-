import { agents } from "../config/agents";
import { has } from "../config/shop";
import type { Rules } from "../config/rules";
import { P, Input, Effect, dir } from "./model";
import { blocked, floorAt, press } from "./world";
export { sight } from "./world";
/** 水平位移，逐軸滑牆，撞上斜牆則順著牆面滑行，並容許跨上半公尺內的台階 */
export function shift(p: P, x: number, z: number, fx: Effect[]) {
  const n = Math.max(1, Math.ceil(Math.hypot(x, z) / 0.2));
  for (let j = 0; j < n; j++) {
    const ox = p.x, oz = p.z;
    for (const axis of ["x", "z"] as const) {
      const v = p[axis] + (axis === "x" ? x : z) / n, a = axis === "x" ? v : p.x, b = axis === "z" ? v : p.z;
      if (!blocked(a, p.y, b, fx)) p[axis] = v;
    }
    const dx = x / n, dz = z / n, got = (p.x - ox) * dx + (p.z - oz) * dz, l = dx * dx + dz * dz;
    if (got < l * 0.98) { const q = press(ox + dx, p.y, oz + dz); if (q && (q.x - ox) * dx + (q.z - oz) * dz > got + l * 0.02 && Math.hypot(q.x - ox, q.z - oz) < Math.sqrt(l) * 1.05 && !blocked(q.x, p.y, q.z, fx)) { p.x = q.x; p.z = q.z; } }
    if (p.ground) {
      const f = floorAt(p.x, p.z, p.y, fx);
      if (f >= p.y - 0.4) p.y = f;
    }
  }
}
/** 防卡死：身體已陷入台階、斜坡側面或牆角時，退到最近的可站位置；四周皆滿則抬高。與正常貼牆滑行無關。 */
export function unstick(p: P, fx: Effect[]) {
  if (!blocked(p.x, p.y, p.z, fx)) return false;
  for (let r = 0.04; r < 0.9; r += 0.04) for (let j = 0; j < 16; j++) {
    const x = p.x + Math.cos(j * 0.3927) * r, z = p.z + Math.sin(j * 0.3927) * r;
    if (!blocked(x, p.y, z, fx)) { p.x = x; p.z = z; return true; }
  }
  for (let h = 0.1; h < 2.6; h += 0.1) if (!blocked(p.x, p.y + h, p.z, fx)) { p.y += h; p.ground = false; p.vy = 0; return true; }
  for (let r = 0.9; r < 3; r += 0.1) for (let j = 0; j < 16; j++) { const x = p.x + Math.cos(j * 0.3927) * r, z = p.z + Math.sin(j * 0.3927) * r; if (!blocked(x, p.y, z, fx)) { p.x = x; p.z = z; return true; } }
  return false;
}
export function sprinting(p: P, i: Input) {
  const f = dir(p.yaw);
  return !p.t.combat && !p.t.scout && p.ground && (!p.bag || has(p, "magnet")) && i.x * f.x + i.z * f.z > 0.7;
}
export function move(p: P, i: Input, fx: Effect[], r: Rules, dt: number) {
  const t = p.t, held = t.air > 0 || t.mute > 0;
  if (t.brace || t.channel) { p.vx = p.vz = 0; i = { ...i, x: 0, z: 0, jump: false }; }
  if (t.bind || t.scout) { p.vx = p.vz = 0; i = { ...i, x: 0, z: 0, jump: false, yaw: p.yaw, pitch: p.pitch }; }
  if (!held) { p.yaw = i.yaw; p.pitch = Math.max(-1.45, Math.min(1.45, i.pitch)); }
  if (!held && !t.dodge && !t.rush) {
    const k = Math.max(1, Math.hypot(i.x, i.z));
    const s = (agents[p.a].speed * (t.speed ? 1.18 : 1) * (t.slow ? 0.52 : 1) * (t.chill && !t.slow ? 1 - p.frost : 1) * (t.swift ? 1.25 : 1) * (t.halo ? 1.15 : 1) * (t.stream ? 1.3 : 1) * (t.rally ? 1.2 : 1) * (t.carry ? 0.72 : 1) * (t.cloak && p.a === 12 ? 1.15 : 1) * (t.root ? 0.12 : 1) * (p.a === 11 && p.st.lone && !t.swift ? 1.06 : 1) * (t.block ? 0.55 : 1) * (t.lock > 0.12 && !t.spin ? 0.82 : 1) * (sprinting(p, i) ? r.sprint : 1)) / k;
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
  const ox = p.x, oz = p.z;
  shift(p, p.vx * dt, p.vz * dt, fx);
  // 撞牆的那一軸立即歸零，避免空中或衝刺後黏在牆上
  if (Math.abs(p.vx) > 1 && Math.abs(p.x - ox) < Math.abs(p.vx) * dt * 0.1) p.vx = 0;
  if (Math.abs(p.vz) > 1 && Math.abs(p.z - oz) < Math.abs(p.vz) * dt * 0.1) p.vz = 0;
  const f = floorAt(p.x, p.z, p.y, fx);
  if (p.ground && f < p.y - 0.4) { p.ground = false; p.vy = 0; t.coyote = 0.1; }
  if (!p.ground) {
    p.vy = Math.max(-26, p.vy - r.gravity * dt);
    const y = p.y + p.vy * dt;
    if (p.vy > 0 && blocked(p.x, y, p.z, fx, 0.3)) p.vy = 0;
    else p.y = y;
    if (p.vy <= 0 && p.y <= f) { p.y = f; p.vy = 0; p.ground = true; p.jumps = 0; }
  }
  unstick(p, fx);
}
