import { bearing } from "./path";
import type { Game } from "../core/game";
import { agents } from "../config/agents";
import { exits } from "../config/maps";
import { angle, dist, near, P, offset, Input } from "../core/model";
import { solid, sight } from "../core/move";
export function decide(g: Game, p: P): Input {
  const leader = g.ps.find((q) => !q.bot && !q.dead && q.team === p.team);
  const reserve =
    leader && !leader.bag && p.team === g.attack && g.time > g.r.duration - 8
      ? near(leader, [...g.loot])
      : undefined;
  const enemy = near(
      p,
      g.ps.filter((q) => !q.dead && q.team !== p.team),
    ),
    loot = near(
      p,
      g.loot.filter((l) => l !== reserve && (p.team === g.attack || l.drop)),
    ),
    med =
      (!p.bag || p.hp < p.max * 0.23) &&
      p.hp < p.max * 0.55 &&
      near(
        p,
        g.packs.filter((m) => !m.cd),
      ),
    ex = exits[g.exit],
    atk = p.team === g.attack;
  const d = enemy ? dist(p, enemy) : 99,
    melee = p.a < 2,
    see = enemy && sight(p, enemy, g.fx);
  let goal =
    med ||
    (atk
      ? p.bag
        ? ex
        : loot
      : loot || (enemy?.bag && dist(enemy, ex) > 8 ? ex : enemy)) ||
    ex;
  if (leader?.bag && atk && !p.bag && !med)
    goal = offset(leader, angle(leader, ex), 1.9);
  p.intent = med
    ? "治療"
    : goal === ex
      ? atk
        ? "撤離"
        : "截擊"
      : goal === loot
        ? "拾取"
        : "追擊";
  if (
    see &&
    !med &&
    !p.bag &&
    melee &&
    d < 7 &&
    !(atk && p.bag && dist(p, ex) < 4)
  )
    goal = enemy!;
  let yaw = bearing(p, goal),
    aim = see ? angle(p, enemy!) : yaw;
  const out: Input = { yaw: aim, x: 0, z: 0, range: d };
  if (dist(p, goal) > (goal === enemy ? (melee ? 2 : 7) : 0.72)) {
    let turn = p.id % 2 ? 1 : -1;
    for (const a of [0, 0.55, -0.55, 1.1, -1.1, 1.58, -1.58, 2, -2])
      if (!solid(offset(p, yaw + a * turn, 0.94), g.fx, 0.49)) {
        yaw += a * turn;
        break;
      }
    out.x = Math.sin(yaw);
    out.z = -Math.cos(yaw);
  }
  if (
    g.r.rookie &&
    p.team === 1 &&
    (g.time > g.r.duration - 3 || g.tick % 42 < 17)
  )
    return out;
  if (p.bag && dist(p, ex) > 5 && !p.cd.D && !p.t.lock) out.act = "D";
  else if (!reserve || dist(p, reserve) > g.r.pickup) {
    if (loot && dist(p, loot) < g.r.pickup) out.act = "F";
    else if (
      (g.tick + p.id * 5) % 9 === 0 &&
      !p.cd.B &&
      g.fx.some(
        (f) => f.b && g.ps[f.owner].team !== p.team && dist(f, p) < f.r + 3.6,
      )
    )
      out.act = "B";
    else if (see && d < 16 && !p.t.lock) {
      const range = agents[p.a].range;
      out.act =
        !p.cd.R && d < 10
          ? "R"
          : !p.cd.Q && d < [6, 14, 14, 5, 11, 12][p.a]
            ? "Q"
            : !p.cd.E && d < (p.a === 5 ? 5 : 12)
              ? "E"
              : d < range
                ? "A"
                : undefined;
    }
  }
  return out;
}
