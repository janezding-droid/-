import type { Game } from "./game";
import { P, angle, offset, dist } from "./model";
import { exits, V } from "../config/maps";
import { mods } from "../config/shop";
import { reviveTime } from "../config/rules";
import { shift } from "./move";
export function heal(g: Game, p: P, n: number) {
  if (p.dead || n <= 0) return;
  if (
    g.ps.some(
      (q) => !q.dead && q.team === p.team && q.a === 5 && dist(q, p) <= 6,
    )
  ) {
    n += 20;
    p.t.speed = 2;
  }
  p.hp = Math.min(p.max, p.hp + n);
}
export const rooted = (g: Game, p: P) =>
  p.a === 3 &&
  (dist(p, exits[g.exit]) <= g.r.radius ||
    g.fx.some(
      (f) =>
        f.owner === p.id &&
        ["wall", "fire", "spikes"].includes(f.kind) &&
        dist(p, f) < f.r + 1,
    ));
export function push(g: Game, p: P, v: V, d: number) {
  if (rooted(g, p)) d *= 0.5;
  const dest = offset(p, angle(v, p), d),
    n = Math.ceil(Math.abs(d) / 0.18);
  const x = (dest.x - p.x) / n,
    z = (dest.z - p.z) / n;
  for (let j = 0; j < n; j++) shift(p, x, z, g.fx);
}
export function hit(g: Game, p: P, q: P, n: number, b: boolean, k: string) {
  if (q.t.safe || q.dead || q.team === p.team || (q.t.dodge && k !== "spike"))
    return false;
  const t = q.t,
    m = mods(q, g.attack),
    a = k === "basic",
    thorn = k === "thorn";
  if (b && t.block) {
    t.block = 0;
    t.counter = g.r.counter + m.window;
    q.cd.B *= 0.45;
    q.cd.Q = Math.max(0, q.cd.Q - 0.65);
    heal(g, q, m.heal);
    if (q.a === 1 && !a) {
      q.shield = 40;
      t.shield = 2;
      q.cd.E = Math.max(0, q.cd.E - 1.5);
    }
    g.emit("parry", q, p);
    return false;
  }
  let tag = "hit";
  if (k === "whip" && q.bleed) {
    n += 18 * q.bleed;
    heal(g, p, 12 * q.bleed);
    q.bleed = t.bleed = 0;
    tag = "burst";
  }
  if (!thorn) {
    if (p.t.counter) {
      n *= 1.35;
      p.t.counter = 0;
      tag = "counter";
    } else if (p.t.buff && g.rand() < 0.24) {
      n *= 1.5;
      tag = "crit";
    }
    n *=
      mods(p, g.attack).damage *
      g.r.ttk *
      (t.weak ? 1.1 : 1) *
      (rooted(g, q) ? 0.88 : 1);
    if (p.a === 0) {
      if (a || k === "ring") {
        q.bleed = Math.min(3, q.bleed + 1);
        t.bleed = 6;
      }
      if (!a) t.weak = 2;
    }
    if (n > 0 && k !== "fire" && k !== "net")
      push(g, q, p, Math.min(0.22, n * 0.003));
    if (k === "quake" || k === "ram") {
      t.air = k === "ram" ? 0.8 : 1.2;
      push(g, q, p, 1.6);
    }
    if (k === "chime") {
      t.mute = 1.2;
      t.weak = 2;
    }
    if (k === "spike") {
      t.dodge = 0;
      q.vx = q.vz = 0;
      t.lock = 0.3;
    }
    for (const f of g.fx)
      if (
        f.kind === "stasis" &&
        g.ps[f.owner].team === q.team &&
        dist(f, q) < f.r
      ) {
        f.damage += n;
        n *= 0.45;
      }
  }
  const absorbed = Math.min(n, q.shield);
  q.shield -= absorbed;
  n = Math.min(q.hp, n - absorbed);
  q.hp -= n;
  t.hit = 0.11;
  q.assist[p.id] = g.tick;
  p.cd.R = Math.max(0, p.cd.R - n * g.r.chargePerDamage);
  if (k === "moon") heal(g, p, n * 0.2);
  g.emit(tag, p, q, Math.round(n), k);
  q.history = q.history.filter((x) => g.tick - x.tick <= g.r.hz * 3).slice(-23);
  q.history.push({ from: p.id, key: k, n: Math.round(n), tick: g.tick });
  if (q.hp <= 0) {
    q.deaths++;
    q.dead =
      q.team === g.attack
        ? g.r.quick && g.time > g.r.suddenDeath
          ? g.r.attackRevive
          : -1
        : reviveTime(q.deaths, g.r);
    if (!q.dead) q.dead = 0.001;
    p.kills++;
    p.gold += g.r.bounty;
    g.emit("kill", p, q, Math.round(n), k);
    if (q.bag) g.loot.push({ x: q.x, z: q.z, value: q.bag, drop: true });
    q.bag = q.bar = 0;
    for (const ally of g.ps)
      if (ally.a === 0 && g.tick - q.assist[ally.id] < 5 * g.r.hz)
        for (const s of ["Q", "E"] as const)
          ally.cd[s] = Math.max(0, ally.cd[s] - 2);
  }
  if (a && p.a < 2 && q.a === 2) hit(g, q, p, 18, false, "thorn");
  return true;
}
