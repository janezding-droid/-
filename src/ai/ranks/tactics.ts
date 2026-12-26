import type { Game } from "../../core/game";
import { agents, gait } from "../../config/agents";
import { bearing } from "../path";
import { siteOf } from "../../config/maps";
import { dist, dist3, dir, wrap, angle, eye, chest, type Input, type P } from "../../core/model";
import { clear, sight, blocked, floorAt } from "../../core/world";
type Call = { id: number; time: number; leg: number; weight: number };
const calls = new WeakMap<Game, Map<number, Call>>();
export function targetBonus(g: Game, p: P, q: P) {
  const call = calls.get(g)?.get(p.team);
  return call && call.id === q.id && call.leg === g.leg && g.tick - call.time < 36 ? 4 : 0;
}
export function signal(g: Game, p: P, q: P) {
  let board = calls.get(g);
  if (!board) calls.set(g, (board = new Map()));
  const old = board.get(p.team),
    weight = Number(!!q.use) * 9 + Number(!!q.t.decree) * 4 + Number(!!q.t.root) * 2 + 4 * (1 - q.hp / q.max);
  if (!old || old.leg !== g.leg || g.tick - old.time >= 32 || weight > old.weight + 1)
    board.set(p.team, { id: q.id, time: g.tick, leg: g.leg, weight });
}
const go = (i: Input, a: number) => {
  const v = dir(a);
  i.x = v.x;
  i.z = v.z;
};
export function clock(g: Game, p: P, i: Input, q?: P) {
  if (!g.r.core || g.phase !== "play" || p.t.scout) return false;
  const c = g.core,
    atk = g.attack === p.team,
    r = g.r;
  const stop = () => {
    i.x = i.z = 0;
    i.act = undefined;
    i.jump = false;
    i.use = true;
    return true;
  };
  if (c.st === "carry" && atk && c.by === p.id && siteOf(p) >= 0 && p.ground) {
    const due = r.plant - p.bar + 0.35;
    if (g.time <= due + 0.48 || (p.use && p.bar > 1.85) || (!q && g.time < 9)) return stop();
    if (q && p.bar < 1.8 && g.time > due + 2) i.use = false;
  }
  if (c.st !== "live") return false;
  const range = dist3(p, c);
  const remain = r.defuse - Math.max(c.half, p.bar);
  if (atk) {
    // A complete defuse no longer fits. Deny the duel and preserve equipment.
    if (c.t < r.defuse / 2 - 0.22 && range < 13 && !p.t.root) {
      go(i, angle(c, p));
      return true;
    }
    if (q?.use && dist3(q, c) < 2.2 && dist(p, q) > gait[p.a].range - 0.45) {
      go(i, bearing(p, c));
      return true;
    }
    return false;
  }
  const allies = g.ps.filter((a) => a.team === p.team && !a.dead && a !== p);
  const other = allies.find((a) => a.use);
  if (other || (!p.use && allies.some((a) => dist3(a, c) + 0.8 < range))) return false;
  const cannotWait = c.t < remain + 0.68;
  if (range < 1.85 && p.ground) {
    const contested = q && !q.t.mute && !q.t.air;
    const holdHalf = p.use && p.bar > r.defuse / 2 - 0.46 && !c.half;
    const supported = allies.some((a) => dist(a, p) < 9 && (!q || sight(a, q, g.fx)));
    if (!contested || cannotWait || holdHalf || remain < 0.77 || (supported && p.hp > p.max * 0.65))
      return stop();
    if (q && c.t > remain + 1.2) i.use = false;
  } else if (c.t < remain + 0.85 + (range / agents[p.a].speed) * 1.3) {
    go(i, bearing(p, c));
    i.use = range < 2.6;
    if (range > 5 && !p.cd.D && clear(eye(p), { ...c, y: c.y + 1 }, g.fx)) i.act = "D";
    return true;
  }
  return false;
}
// Score candidate movement in world coordinates. Penalise leaving a teammate
// isolated, stepping off high ground or exposing several lines of attack at once.
export function position(g: Game, p: P, q: P, want: number, side: number) {
  const a = angle(p, q),
    d = dist(p, q),
    w = gait[p.a];
  const effects = g.fx.filter(
    (f) =>
      f.life > 0.16 &&
      g.ps[f.owner].team !== p.team &&
      dist(p, f) < f.r + 4 &&
      [
        "fire",
        "miasma",
        "bramble",
        "spikes",
        "void",
        "sanctum",
        "flock",
        "bagua",
        "knellbell",
        "sunfall",
        "inkpool",
        "dipper",
        "rallywave",
        "vowwave",
      ].includes(f.kind),
  );
  const foes = g.ps.filter(
    (x) => !x.dead && x.team !== p.team && x !== q && !x.t.cloak && dist(p, x) < 24 && sight(p, x, g.fx),
  );
  const friends = g.ps.filter((x) => !x.dead && x.team === p.team && x !== p && dist(p, x) < 8);
  let best = -Infinity,
    b = 0;
  for (const turn of [0, 0.56, -0.56, 1.12, -1.12, 1.57, -1.57, 2.04, -2.04, 2.6, -2.6, Math.PI]) {
    const v = dir(a + turn),
      r = 1.85,
      x = p.x + r * v.x,
      z = p.z + r * v.z,
      y = floorAt(x, z, p.y, g.fx);
    if (
      y < p.y - 1 ||
      y > p.y + 0.5 ||
      blocked(x, y, z, g.fx) ||
      blocked(p.x + 0.85 * v.x, p.y, p.z + 0.85 * v.z, g.fx)
    )
      continue;
    const to = { x, y, z },
      gap = dist(to, q),
      open = clear(eye(to), chest(q), g.fx);
    const angleGain = Math.abs(wrap(angle(q, to) - q.yaw));
    const cooling = p.cd.A > 0.42 || (p.hp < p.max * 0.3 && !!p.cd.A);
    let score =
      -(Math.abs(gap - want) - Math.abs(d - want)) * (w.speed ? 0.7 : 1.75) + Math.min(1, angleGain) * 1.65;
    if (!open) score += cooling && w.speed ? 2.7 : -3.8;
    if (gap < 5 && !gait[q.a].speed && w.speed) score -= 3;
    if (w.speed && Math.abs(Math.sin(turn)) > 0.72) score += 0.65;
    if (turn * side < 0) score += 0.29;
    for (const f of effects) score -= Math.min(4, Math.max(0, f.r + 0.75 - dist(f, to))) * 2.3;
    for (const e of foes) if (clear(eye(e), chest(to), g.fx)) score -= 1.7;
    for (const e of friends) if (dist(to, e) < 1.45) score -= 2;
    if (score > best) {
      best = score;
      b = a + turn;
    }
  }
  return best === -Infinity ? undefined : b;
}
