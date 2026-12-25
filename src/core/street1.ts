import { Ed, K } from "../config/street";
import { launch, push } from "./hit";
import { roll } from "./skills";
import { Cast, Effect, Game, Kit, P, V, add, along, angle, chest, clear, cone, cut, dent, dir, dist, dist3, floorAt, foes, hit, isBuild, level, offset, omen, raze, reachTo, sight, strip, swept } from "./streetkit";
/** 第一批：貫成、勁樺、鴻罡、郡埕、陰嚎 */
const follow = (p: P, f: Effect) => { f.x = p.x; f.y = p.y; f.z = p.z; };
const fresh = (f: Effect, q: P) => !f.hits.includes(q.id) && !f.hits.includes(-10 - q.id);
/** 一次性的圓形爆裂：命中、波及構造物，可附加擊退或擊飛 */
export function burst(g: Game, p: P, f: Effect, extra?: (q: P) => void, wall = true) {
  if (f.stage) return; f.stage = 1; raze(g, p, f, f.damage, (e) => swept(e, f, f.r));
  for (const q of foes(g, p)) if (dist(f, q) <= f.r && level(f, q) && (!wall || dist(f, q) < 0.8 || clear({ x: f.x, y: f.y + 0.6, z: f.z }, chest(q), g.fx)) && hit(g, p, q, f.damage, f.b, f.kind)) extra?.(q);
}
/** 貼地前進的長排：沿地形推進，掃過的敵人各中一次 */
export function sweep(g: Game, p: P, f: Effect, dt: number, deep: number, smash: number, on: (q: P) => void) {
  const d = dir(f.yaw), x = f.x, z = f.z; if (!roll(g, p, f, dt)) f.life = 0;
  raze(g, p, f, smash, (e) => { const u = (e.x - f.x) * d.x + (e.z - f.z) * d.z; return Math.abs(u) < deep + 0.6 && Math.abs((e.x - f.x) * d.z - (e.z - f.z) * d.x) < f.r + 0.4 && Math.abs(e.y - f.y) < 3; });
  for (const q of foes(g, p)) { const u = (q.x - f.x) * d.x + (q.z - f.z) * d.z; if (fresh(f, q) && level(f, q) && Math.abs(u) < deep && Math.abs((q.x - f.x) * d.z - (q.z - f.z) * d.x) < f.r + 0.3) { const ok = hit(g, p, q, f.damage, f.b, f.kind); f.hits.push(ok ? q.id : -10 - q.id); if (ok) on(q); } }
  void x; void z;
}
/** 敵方岩牆一併撞碎 */
const crumble = (g: Game, p: P, v: V, r: number) => { for (const w of g.fx) if (w.kind === "wall" && w.life > 0 && g.ps[w.owner].team !== p.team && dist(w, v) < r) { w.life = 0; g.emit("break", p, p, 0, "wall", { x: w.x, y: w.y + 1, z: w.z }); } };
// ── 鴻罡：七星
export const STARS = 127;
const light = (p: P, bit: number) => { if (p.gauge & bit) return; p.gauge |= bit; p.t.star = 10; };
const spare = (p: P) => { for (const b of [1, 2, 4, 8, 16, 32, 64]) if (!(p.gauge & b)) return light(p, b); };
/** 北斗七點，相對落點、以施放方向為前方，單位為半徑 */
const plough = [[-0.78, 0.62], [-0.5, 0.2], [-0.1, 0.12], [0.18, -0.12], [0.1, -0.56], [0.58, -0.62], [0.76, -0.12]];
export const dipper = (f: { x: number; y: number; z: number; yaw: number; r: number }, j: number): V => { const [a, b] = plough[j], c = Math.cos(f.yaw), s = Math.sin(f.yaw); return { x: f.x + (a * c - b * s) * f.r * 0.86, y: f.y, z: f.z + (a * s + b * c) * f.r * 0.86 }; };
export const DIP = { first: 0.55, gap: 0.32, r: 2.6 };
function stride(g: Game, p: P) { const d = dir(p.yaw); p.vx = d.x * 28; p.vz = d.z * 28; p.t.rush = K.step / 28; const e = add(g, p, "stride", p, 1.3, K.step / 28, Ed[4], false); e.stage = 0; g.emit("dash", p); }
export const kits: Record<number, Kit> = {
  // 貫成
  13: {
    Q: ({ p, field }) => { p.t.steady = K.steady; field("steady", p, 1, K.steady); },
    E: ({ p, n, field }) => { p.gauge = 0; p.mem = p.t.steady ? 2 : 1; const t = K.dash1 / 20; p.t.rush = t; field("charger", p, 1.5, t, n); },
    R: ({ g, p, n, y, ground }) => { for (let j = 0; j < K.hooves; j++) add(g, p, "cavalry", ground(offset(p, y, 1.2)), 2.5, K.hoof / 19, n, false, 19, y, 0.001 + j * 0.38).stage = j; },
    again: (g, p) => { const t = K.dash2 / 20; p.t.again = 0; p.t.lock = 0; p.t.rush = t; add(g, p, "charger", p, 1.5, t, 40, true).stage = ++p.gauge; g.emit("dash", p); },
    after: (g, p, q, basic, k) => { if (p.t.steady && (basic || k === "charger")) { p.t.steady = 0; push(g, q, p, 3); for (const f of g.fx) if (f.kind === "steady" && f.owner === p.id) f.life = Math.min(f.life, 0.2); } },
    steps: {
      steady: (_g, p, f) => { if (p.dead || !p.t.steady) f.life = Math.min(f.life, 0.1); follow(p, f); },
      charger: (g, p, f) => {
        const d = dir(f.time < 0.05 ? (f.yaw = p.yaw) : f.yaw), went = Math.hypot(p.vx, p.vz), end = () => { f.life = 0; p.t.rush = 0; p.vx *= 0.2; p.vz *= 0.2; };
        if (p.dead || p.t.air || p.t.mute) return void (f.life = 0);
        p.vx = d.x * 20; p.vz = d.z * 20; follow(p, f); crumble(g, p, offset(p, f.yaw, 1), 1.9); raze(g, p, f, 999, (e) => swept(e, offset(p, f.yaw, 0.6), 1.2));
        for (const q of foes(g, p)) if (fresh(f, q) && level(p, q) && dist(p, q) < f.r + 0.3 && Math.cos(angle(p, q) - f.yaw) > -0.2) { const ok = hit(g, p, q, f.damage, f.b, "charger"); f.hits.push(ok ? q.id : -10 - q.id); if (ok) push(g, q, p, 1.4); else if (q.t.counter) { end(); p.t.lock = 0.4; return; } }
        if (f.time > 0.12 && went < 6) end();
        if (f.life <= 0) { end(); if (f.stage >= p.mem) p.t.lock = 0.6; else { p.again = "E"; p.t.again = K.again; } }
      },
      cavalry: (g, p, f, dt) => { if (p.dead && f.time < dt * 1.5) { f.life = 0; return; } const d = dir(f.yaw); crumble(g, p, f, 2.6); sweep(g, p, f, dt, 1, 999, (q) => push(g, q, { x: q.x - d.x, y: q.y, z: q.z - d.z }, 1.7)); },
    },
  },
  // 勁樺
  15: {
    Q: ({ p, field }) => { p.t.brace = K.brace; p.again = "Q"; p.t.again = K.brace; field("brace", p, 4, K.brace); },
    E: ({ g, p, n, y, b }) => { const v = reachTo(g, p, y, K.cleft), l = Math.max(1, dist(p, v)), e = add(g, p, "cleft", offset(p, y, l / 2), 1.1, 2, n + p.gauge, b, 0, y); e.y = (p.y + v.y) / 2; e.vy = l / 2; p.gauge = 0; },
    R: ({ g, p, f, n }) => { add(g, p, "axefly", f, 4.5, 0.5, n); p.t.bare = 0.5 + K.axe; },
    again: (g, p, k) => {
      if (k === "Q") { const f = g.fx.find((e) => e.kind === "brace" && e.owner === p.id && e.life > 0); if (f && f.time > 0.15) { p.gauge *= 0.5; f.life = 0.001; p.t.again = 0; } return; }
      const a = g.fx.find((e) => e.kind === "axe" && e.owner === p.id && e.life > 0); p.t.again = 0; if (!a) return;
      const l = dist(p, a), t = Math.max(0.3, Math.min(0.62, l / 26)), d = dir(angle(p, a)); p.vx = (d.x * l) / t; p.vz = (d.z * l) / t; p.vy = 21 * t * 0.5 + (a.y - p.y) / t; p.ground = false; p.t.rush = t; p.t.lock = Math.max(p.t.lock, t); a.life = Math.min(a.life, t); g.emit("dash", p);
    },
    tick: (_g, p) => { if (!p.t.rage) p.gauge = 0; },
    steps: {
      brace: (g, p, f) => { if (p.dead) return void (f.life = 0); follow(p, f); p.vx = p.vz = 0; if (p.t.air || p.t.mute) { f.life = 0; p.t.brace = p.t.again = 0; return; } if (f.life <= 0) { p.t.brace = p.t.again = 0; add(g, p, "burstshake", p, 4, 0.2, f.damage + p.gauge); p.gauge = 0; g.emit("slam", p); } },
      burstshake: (g, p, f) => burst(g, p, f, (q) => push(g, q, f, 3)),
      cleft: (g, p, f) => { const inside = (q: V) => along(q, f, f.vy); if (!f.stage) { f.stage = 1; raze(g, p, f, f.damage, (e) => inside(e).d < 1.5); for (const q of foes(g, p)) if (level(f, q, 3.2) && inside(q).d < f.r + 0.35) hit(g, p, q, f.damage, f.b, "cleft"); return; } for (const q of foes(g, p)) if (q.ground && level(f, q, 3.2) && inside(q).d < f.r) q.t.slow = 0.2; },
      axefly: (g, p, f) => { if (f.life > 0) return; add(g, p, "axefall", f, f.r, 0.22, f.damage); add(g, p, "axe", f, 0.6, K.axe); if (!p.dead) { p.again = "R"; p.t.again = K.axe; } g.emit("boom", p, p, 0, "axefall", f); },
      axefall: (g, p, f) => burst(g, p, f, (q) => launch(g, f, q, 0.5)),
      axe: (_g, p, f) => { if (f.life <= 0) { p.t.bare = 0; if (p.again === "R") p.t.again = 0; } },
    },
  },
  // 鴻罡
  17: {
    Q: ({ g, p, n, b, y, field }) => { field("palm", p, 6, 0.32, 0); raze(g, p, p as unknown as Effect, n, (e) => dist(p, e) < 6 && Math.cos(angle(p, e) - y) > 0.5); for (const q of cone(g, p, y, 6, 0.55)) if (hit(g, p, q, n, b, "palm") && push(g, q, p, 4) < 0.75) { spare(p); g.emit("impact", p, q, 0, "palm", chest(q)); } },
    E: ({ g, p, field }) => { stride(g, p); p.again = "E"; p.t.again = 4; field("steps", p, 1, 4).stage = 1; },
    R: ({ f, field, n }) => field("dipper", f, 7, DIP.first + 6 * DIP.gap + 0.5, n),
    again: (g, p) => { if (p.t.rush) return; const f = g.fx.find((e) => e.kind === "steps" && e.owner === p.id && e.life > 0); if (!f) return; stride(g, p); if (++f.stage >= K.steps) { f.life = 0; p.t.again = 0; } },
    tick: (_g, p) => { if (!p.t.star) p.gauge = 0; },
    plus: (g, p, _q, _b, k) => { if (p.gauge !== STARS || k === "poison") return 0; p.gauge = 0; p.t.star = 0; p.cd.E = 0; p.mem = g.tick; g.emit("aegis", p); return K.seven; },
    after: (g, p, _q, basic, k) => { if (p.mem === g.tick) return; if (basic) { if (!p.ground && !(p.gauge & 64)) light(p, 64); else if (p.cd.D > g.r.dodgeCD - 1.2 && !(p.gauge & 32)) light(p, 32); else light(p, 1 << p.stage); } else if (k === "palm") light(p, 8); else if (k === "stride") light(p, 16); },
    steps: {
      steps: (_g, p, f) => { if (p.dead) f.life = 0; follow(p, f); }, palm: (_g, p, f) => follow(p, f),
      stride: (g, p, f) => { if (p.dead || p.t.air || p.t.mute) return void (f.life = 0); follow(p, f); for (const q of foes(g, p)) if (fresh(f, q) && level(p, q) && dist(p, q) < f.r + 0.2) f.hits.push(hit(g, p, q, f.damage, false, "stride") ? q.id : -10 - q.id); if (f.life <= 0) { p.vx *= 0.3; p.vz *= 0.3; } },
      dipper: (g, p, f) => { while (f.stage < 7 && f.time >= DIP.first + f.stage * DIP.gap) { const v = dipper(f, f.stage++), y = floorAt(v.x, v.z, f.y + 1.2, g.fx, 0.5), e = add(g, p, "starfall", { ...v, y }, DIP.r, 0.24, f.damage); void e; } },
      starfall: (g, p, f) => { if (f.stage) return; f.stage = 1; raze(g, p, f, f.damage, (e) => swept(e, f, f.r)); for (const q of foes(g, p)) if (dist(f, q) <= f.r && level(f, q)) hit(g, p, q, f.damage, false, "dipper"); },
    },
  },
  // 郡埕
  22: {
    Q: ({ bolt }) => { bolt("javelin", 0.2, 50, 24); },
    can: (g, p, k) => k !== "E" || g.fx.some((f) => (f.kind === "spear" || f.kind === "palisade") && f.owner === p.id && f.life > 0),
    E: ({ g, p, n, b }) => { const tally: number[] = [];
      // 大招留下的矛柵也聽號令
      for (const f of g.fx.filter((f) => f.kind === "palisade" && f.owner === p.id && f.life > 0)) { f.life = 0; const s = dir(f.yaw + Math.PI / 2); for (let j = -2; j <= 2; j++) { const v = { x: f.x + s.x * j * 1.6, y: f.y + 1, z: f.z + s.z * j * 1.6 }; (add(g, p, "recall", v, 0.55, 2.4, n, b, 0, angle(v, p)) as Effect & { tally: number[] }).tally = tally; } }
      for (const f of g.fx) if (f.kind === "spear" && f.owner === p.id && f.life > 0) { f.life = 0; const e = add(g, p, "recall", { x: f.x, y: f.y + 1, z: f.z }, 0.55, 2.4, n, b, 0, angle(f, p)); (e as Effect & { tally: number[] }).tally = tally; } },
    R: ({ g, p, n, y, ground }) => { add(g, p, "phalanx", ground(offset(p, y, 1.4)), 3.5, 18 / 13, n, false, 13, y); },
    ends: { javelin: (g, p, f) => { const y = floorAt(f.x, f.z, f.y, g.fx, 0.1), own = g.fx.filter((e) => e.kind === "spear" && e.owner === p.id && e.life > 0); if (own.length >= K.spears) own[0].life = 0; add(g, p, "spear", { x: f.x, y, z: f.z }, 0.4, K.spear, 0, false, 0, f.yaw); } },
    steps: {
      spear: () => {}, palisade: () => {},
      recall: (g, p, f, dt) => {
        if (p.dead) return void (f.life = 0); const c = chest(p), l = dist3(f, c), s = 36 * dt; if (l < 1.1) return void (f.life = 0);
        const x = (c.x - f.x) / l, y = (c.y - f.y) / l, z = (c.z - f.z) / l; f.x += x * s; f.y += y * s; f.z += z * s; f.yaw = angle(f, c); f.pitch = Math.asin(Math.max(-1, Math.min(1, y)));
        const tally = ((f as Effect & { tally?: number[] }).tally ??= []);
        for (const q of foes(g, p)) if (fresh(f, q) && Math.hypot(q.x - f.x, q.z - f.z) < f.r + 0.4 && f.y > q.y && f.y < q.y + 2.1) { const m = tally.filter((i) => i === q.id).length; if (m >= 3) { f.hits.push(q.id); continue; } const ok = hit(g, p, q, f.damage, f.b, "recall"); f.hits.push(ok ? q.id : -10 - q.id); if (!ok) { if (q.t.counter) f.life = 0; continue; } tally.push(q.id); if (m === 1) { q.t.root = Math.max(q.t.root, 0.6); g.emit("snare", p, q); } }
      },
      phalanx: (g, p, f, dt) => { const d = dir(f.yaw); sweep(g, p, f, dt, 0.9, 210, (q) => push(g, q, { x: q.x - d.x, y: q.y, z: q.z - d.z }, 2.4)); if (f.life <= 0) add(g, p, "palisade", { x: f.x, y: f.y, z: f.z }, 0.3, 3, 0, false, 0, f.yaw).vy = f.r; },
    },
  },
  // 陰嚎
  28: {
    Q: ({ f, field, n }) => { field("knellbell", f, 6, K.bell + 0.2, n).hp = 100; },
    E: ({ g, p, n, b, y, field }) => { field("drone", p, 10, 0.5, 0); raze(g, p, p as unknown as Effect, n, (e) => dist(p, e) < 10 && Math.cos(angle(p, e) - y) > 0.6 && clear({ x: p.x, y: p.y + 1.4, z: p.z }, { x: e.x, y: e.y + 0.9, z: e.z }, g.fx)); for (const q of cone(g, p, y, 10, 0.68)) { const full = q.t.doom > 0 && q.doom >= 3; if (hit(g, p, q, n, b, "drone")) { push(g, q, p, 3); if (full) { q.t.root = Math.max(q.t.root, 0.5); g.emit("snare", p, q); } } } },
    R: ({ p, field, n }) => { field("signal", p, 30, K.knell, n); },
    after: (_g, p, q, _b, k) => { if (k === "toll" || k === "drone") omen(p, q); },
    steps: {
      drone: () => {},
      knellbell: (g, p, f) => { if (f.stage < 4 && f.time >= 2 * (f.stage + 1)) { f.stage++; g.emit("toll", p, p, f.stage, "toll", { x: f.x, y: f.y + 1, z: f.z }); for (const q of foes(g, p)) if (dist(f, q) < f.r && level(f, q, 3) && clear({ x: f.x, y: f.y + 1.2, z: f.z }, chest(q), g.fx)) hit(g, p, q, f.damage, false, "toll"); } },
      signal: (g, p, f) => { if (p.dead) return void (f.life = 0); follow(p, f); if (f.life > 0) return; g.emit("toll", p, p, 9, "knell"); for (const q of foes(g, p)) if (dist3(p, q) < f.r && sight(p, q, g.fx)) { hit(g, p, q, f.damage + (q.t.doom ? q.doom : 0) * K.toll, false, "knell"); q.t.doom = 0; q.doom = 0; } },
    },
  },
};
void cut; void dent; void isBuild; void strip;
