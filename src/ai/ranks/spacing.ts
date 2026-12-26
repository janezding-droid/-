import { angle, dir, dist, eye, chest, type P, type V, type Input } from "../../core/model";
import { gait, agents } from "../../config/agents";
import type { Game } from "../../core/game";
import { blocked, floorAt, clear } from "../../core/world";
export const cadence = () => ({ until: 0, last: 1, command: 0 });
// Vary the side and duration of each crossing. Opponents face a changing
// lateral lead. A move towards cover gets a bonus only during the long
// recovery of a slow weapon.
export function spacing(g: Game, p: P, q: P, i: Input, o: V, mem: ReturnType<typeof cadence>) {
  const w = gait[p.a],
    enemy = gait[q.a],
    d = dist(o, q);
  if (d > 23 || p.t.rush || p.t.root || p.t.dodge || !p.ground || p.t.carry || p.t.channel) return;
  const a = angle(o, q);
  const eta = p.cd.A - 0.15;
  const side = q.vx * Math.cos(a) + q.vz * Math.sin(a);
  const approach = q.vz * Math.cos(a) - q.vx * Math.sin(a);
  const melee = !w.speed;
  if (mem.until <= g.tick) {
    const interval = melee ? 11 : 14;
    mem.until = g.tick + interval + ((p.id * 3 + g.tick * 7 + g.leg * 5) % 9);
    const speed = agents[p.a].speed;
    const ideal = melee
      ? eta > 0.18 && d < 5 && !enemy.speed
        ? w.range + 0.85
        : w.range - 1.15
      : enemy.speed
        ? 9.5
        : 16;
    const drive = Math.max(-1, Math.min(1, (d - ideal) * 0.33 - approach * 0.07));
    let best = -Infinity;
    for (const sign of [-1, 1]) {
      for (const plus of [0, 0.45, -0.45]) {
        const b = sign * Math.acos(Math.max(-1, Math.min(1, drive + plus)));
        const v = dir(a + b);
        const l = speed * 0.245,
          x = o.x + v.x * l,
          z = o.z + v.z * l;
        const y = floorAt(x, z, p.y, g.fx);
        if (y < p.y - 0.75 || y > p.y + 0.55 || blocked(x, y, z, g.fx)) continue;
        const to = { x, y, z };
        const gap = dist(to, q);
        const lateral = (v.x * Math.cos(a) + v.z * Math.sin(a)) * speed;
        const value =
          -Math.abs(gap - ideal) * (melee ? 1 : 0.56) +
          Math.min(2.6, Math.abs(lateral - side) * 0.15) +
          Math.abs(lateral) * 0.08 +
          (mem.last !== sign ? (melee ? 0.28 : 1.75) : 0) +
          (clear(eye(to), chest(q), g.fx) ? 0.3 : eta > 0.4 ? 1.2 : -3);
        if (value > best) {
          best = value;
          mem.command = b;
        }
      }
    }
    mem.last = Math.sign(mem.command);
  }
  const v = dir(a + mem.command);
  i.x = v.x;
  i.z = v.z;
}
