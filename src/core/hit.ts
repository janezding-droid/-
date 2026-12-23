import type { Game } from "./game";
import { P, angle, dir, dist } from "./model";
import { exits, V } from "../config/maps";
import { has } from "../config/shop";
import { reviveTime } from "../config/rules";
import { shift } from "./move";
import { add } from "./skills";
const slot: Record<string, number> = { basic: 0, splash: 0, whip: 1, reflect: 1, bolt: 1, spike: 1, net: 1, ring: 2, ram: 2, blast: 2, meteor: 2, shard: 2, sound: 2, chime: 2, moon: 3, quake: 3, dragon: 3, spikes: 3, void: 3, stasis: 3 };
export function heal(g: Game, p: P, n: number, by?: P) {
  if (p.dead || n <= 0) return;
  if (g.ps.some((q) => !q.dead && q.team === p.team && q.a === 5 && dist(q, p) <= 7)) { n += 12; p.t.speed = 2; }
  const was = p.hp;
  p.hp = Math.min(p.max, p.hp + n);
  if (by) by.st.heal += p.hp - was;
}
export const rooted = (g: Game, p: P) =>
  p.a === 3 && (dist(p, exits[g.exit]) <= g.r.radius || g.fx.some((f) => f.owner === p.id && ["wall", "fire", "spikes"].includes(f.kind) && dist(p, f) < f.r + 1));
export function push(g: Game, p: P, v: V, d: number) {
  if (rooted(g, p)) d *= 0.5;
  const w = dir(angle(v, p));
  shift(p, w.x * d, w.z * d, g.fx);
}
/** 格擋只對正面有效 */
export const guards = (q: P, p: V) => { const a = angle(q, p) - q.yaw; return q.t.block > 0 && (dist(p, q) < 0.4 || Math.cos(a) > -0.1); };
export function hit(g: Game, p: P, q: P, n: number, b: boolean, k: string, head = false) {
  if (q.t.safe || q.dead || q.team === p.team || (q.t.dodge && k !== "spike")) return false;
  const t = q.t, a = k === "basic", thorn = k === "thorn";
  if (b && guards(q, p)) {
    t.block = 0; t.counter = g.r.counter;
    q.cd.B *= 0.4; q.cd.Q = Math.max(0, q.cd.Q - 0.8);
    if (q.a === 1 && !a) { q.shield = 25; t.shield = 2; q.cd.E = Math.max(0, q.cd.E - 1.5); }
    if (has(q, "riposte")) add(g, q, "riposte", q, 4.2, 0.16, 32);
    if (dist(p, q) < 5) { p.t.lock = Math.max(p.t.lock, 0.55); p.t.combat = g.r.combat; }
    q.st.parry++;
    g.emit("parry", q, p, 0, k);
    return false;
  }
  let tag = head ? "head" : "hit";
  if (head) n *= g.r.head;
  if (k === "whip" && q.bleed) { n += 18 * q.bleed; heal(g, p, 12 * q.bleed); q.bleed = t.bleed = 0; tag = "burst"; }
  if (!thorn) {
    if (a && p.t.charge) { n *= 2; p.t.charge = 0; tag = "crit"; }
    if (p.t.counter) { n *= 1.4; p.t.counter = 0; tag = "counter"; }
    else if (p.t.buff && g.rand() < 0.24) { n *= 1.5; tag = "crit"; }
    n *= g.r.ttk * (t.weak ? 1.12 : 1) * (rooted(g, q) ? 0.88 : 1);
    if (p.a === 0) { if (a || k === "ring") { q.bleed = Math.min(3, q.bleed + 1); t.bleed = 6; } if (!a) t.weak = 2; }
    if (n > 0 && !["fire", "net"].includes(k)) push(g, q, p, Math.min(0.24, n * 0.003));
    const up = { quake: 1.1, ram: 0.55, riposte: 0.7 }[k];
    if (up) { t.air = up; q.vy = up * 9.5; q.ground = false; push(g, q, p, 1.6); }
    if (k === "chime") { t.mute = 1.2; t.weak = 2; }
    if (k === "decoy") t.slow = 1.6;
    if (k === "spike") { t.dodge = 0; q.vx = q.vz = 0; t.lock = 0.3; }
    for (const f of g.fx) if (f.kind === "stasis" && g.ps[f.owner].team === q.team && dist(f, q) < f.r) { f.damage += n; n *= 0.45; }
  }
  const absorbed = Math.min(n, q.shield);
  q.shield -= absorbed; q.st.soak += absorbed;
  n = Math.min(q.hp, n - absorbed);
  q.hp -= n;
  p.st.dmg += n; q.st.taken += n; p.st.src[k === "fire" ? 2 : (slot[k] ?? 4)] += n;
  if (a) { p.st.hit++; if (head) p.st.head++; }
  t.hit = 0.16; t.combat = p.t.combat = g.r.combat;
  q.assist[p.id] = g.tick;
  p.cd.R = Math.max(0, p.cd.R - n * g.r.chargePerDamage);
  if (k === "moon") heal(g, p, n * 0.2);
  if (a && has(p, "leech")) p.hp = Math.min(p.max, p.hp + n * 0.2);
  if (q.hp > 0 && q.hp < q.max * 0.3 && has(q, "aegis") && !q.cd.aegis) { q.shield = 80; t.shield = 4; q.cd.aegis = 25; g.emit("aegis", q); }
  g.emit(tag, p, q, Math.round(n), k);
  q.history = q.history.filter((x) => g.tick - x.tick <= g.r.hz * 3).slice(-11);
  q.history.push({ from: p.id, key: k, n: Math.round(n), tick: g.tick });
  if (q.hp <= 0) {
    q.deaths++;
    q.dead = q.team === g.attack ? (g.r.quick && g.time > g.r.suddenDeath ? g.r.attackRevive : -1) : reviveTime(q.deaths, g.r);
    p.kills++; p.gold += g.r.bounty; q.st.deaths++; q.st.streak = 0; p.st.best = Math.max(p.st.best, ++p.st.streak); if (q.bag) p.st.stop++;
    for (const m of g.ps) if (m !== p && m.team === p.team && q.assist[m.id] !== undefined && g.tick - q.assist[m.id] < 6 * g.r.hz) m.st.assist++;
    if (has(p, "echo")) p.cd.Q = p.cd.E = 0;
    g.emit("kill", p, q, Math.round(n), k);
    if (q.bag) g.loot.push({ x: q.x, y: q.y, z: q.z, value: q.bag, drop: true });
    q.bag = q.bar = 0;
    for (const ally of g.ps)
      if (ally.a === 0 && g.tick - q.assist[ally.id] < 5 * g.r.hz) for (const s of ["Q", "E"] as const) ally.cd[s] = Math.max(0, ally.cd[s] - 2);
  }
  if (a && p.a < 2 && q.a === 2) hit(g, q, p, 14, false, "thorn");
  return true;
}
