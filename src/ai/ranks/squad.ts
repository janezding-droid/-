import type { Game } from "../../core/game";
import { angle, dist, dir, wrap, chest, type P, type V, type Input } from "../../core/model";
import { siteOf } from "../../config/maps";
import { gait } from "../../config/agents";
import { bearing } from "../path";
import { clear } from "../../core/world";
type Contact = V & { frame: number; from: number; target: number; urgent: number };
type Radio = { leg: number; log: Map<number, Contact>; lead: number; until: number };
const boards = new WeakMap<Game, Radio[]>();
function board(g: Game, p: P) {
  let list = boards.get(g);
  if (!list) {
    list = [];
    boards.set(g, list);
  }
  const old = list[p.team];
  if (old && old.leg === g.leg) return old;
  return (list[p.team] = { leg: g.leg, log: new Map(), lead: -1, until: 0 });
}
// The escort sees a reported position, not the hidden opponent. Messages
// expire quickly. Keep the caller stable to prevent the entire team oscillating.
export function coordinate(g: Game, p: P, q: P | undefined, i: Input) {
  if (!g.r.core || g.r.size < 2 || p.use || i.use || p.t.channel || p.t.scout || p.t.blind > 0.3)
    return false;
  const c = g.core,
    attack = p.team === g.attack,
    b = board(g, p);
  const allies = g.ps.filter((a) => a !== p && !a.dead && a.team === p.team);
  if (!allies.length) return false;
  if (q) {
    const urgency = (q.use ? 9 : 0) + (q.t.decree ? 3 : 0) + (q.t.root ? 2 : 0) + 3 * (1 - q.hp / q.max);
    b.log.set(q.id, { frame: g.tick, x: q.x, y: q.y, z: q.z, from: p.id, target: q.id, urgent: urgency });
    if (b.until < g.tick || q.use || urgency > (b.log.get(b.lead)?.urgent ?? 0) + 2) {
      b.lead = q.id;
      b.until = g.tick + 42;
    }
  }
  const nearby = allies.filter((a) => dist(p, a) < 10);
  const walk = (v: V, stop: number, look = true) => {
    if (dist(p, v) < stop) return false;
    const a = bearing(p, v),
      d = dir(a);
    if (!Number.isFinite(a)) return false;
    i.x = d.x;
    i.z = d.z;
    if (look && !i.act) {
      i.yaw = wrap(p.yaw + Math.max(-0.19, Math.min(0.19, wrap(a - p.yaw))));
      i.pitch = 0;
    }
    return true;
  };
  const call = b.log.get(b.lead);
  const recent = call && g.tick - call.frame < 77 && call.from !== p.id;
  if (
    attack &&
    c.st === "carry" &&
    p.id === c.by &&
    p.ground &&
    siteOf(p) >= 0 &&
    nearby.length &&
    (!q || (dist(q, p) > 17 && nearby.length > 1))
  ) {
    i.use = true;
    i.act = undefined;
    i.jump = false;
    i.x = i.z = 0;
    return true;
  }
  if (q) return false;
  if (c.st === "live") {
    const defuser = allies.find((a) => a.use);
    if (!attack && defuser && recent && dist(call, c) < 21 && dist(p, call) > 7) return walk(call, 6);
    if (attack && recent && dist(call, c) < 9 && dist(p, c) > 10) return walk(call, 5);
    return false;
  }
  if (attack && c.st === "drop") return false;
  if (recent && dist(p, call) < 28 && dist(p, call) > 7 && g.time > 12) {
    const carrier = attack && p.id === c.by;
    if (carrier && siteOf(call) !== c.plan) return false;
    if (!attack || !carrier) {
      const friendsAt = allies.filter((a) => dist(a, call) < 12).length;
      if (friendsAt < 2 || call.urgent > 3) return walk(call, 5);
    }
  }
  if (attack && c.st === "carry" && p.id !== c.by) {
    const partner = g.ps[c.by];
    if (!partner || partner.dead) return false;
    const far = dist(partner, p);
    if (far > 16 && g.time < g.r.duration - 9 && !allies.some((a) => a !== partner && dist(a, partner) < 9)) {
      const closest = allies.filter((a) => a !== partner).every((a) => dist(a, partner) > far);
      if (closest) return walk(partner, 6);
    }
  }
  return false;
}
export function crossfire(g: Game, p: P, q: P, i: Input) {
  if (
    !g.r.core ||
    g.r.size < 2 ||
    p.t.rush ||
    p.t.dodge ||
    i.use ||
    i.act === "D" ||
    p.t.carry ||
    p.t.channel
  )
    return;
  const friends = g.ps.filter((a) => a.team === p.team && a !== p && !a.dead && dist(a, p) < 5);
  if (!friends.length) return;
  if (!gait[p.a].speed || dist(p, q) < 5) return;
  const crowded = friends.find((a) => dist(a, p) < 2.4 && Math.abs(wrap(angle(q, a) - angle(q, p))) < 0.22);
  if (crowded) {
    const side = wrap(angle(q, p) - angle(q, crowded)) > 0 ? 1 : -1;
    const v = dir(angle(p, q) - side * 1.55);
    if (clear(chest(p), { x: p.x + v.x * 1.6, y: p.y + 1.1, z: p.z + v.z * 1.6 }, g.fx)) {
      i.x = v.x;
      i.z = v.z;
    }
  }
}
