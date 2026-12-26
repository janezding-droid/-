import { agents, gait, throwRange } from "../../config/agents";
import { locked } from "../../core/core";
import type { Game } from "../../core/game";
import { dist, angle, lift, type P, type Input, type V } from "../../core/model";
import { clear, blocked, sight, floorAt } from "../../core/world";
import { aimPoint } from "../../core/skills";
import { stealable } from "../../core/street4";
type Key = "Q" | "E" | "R";
export type Plan = { k: Key | "A"; at?: V };
const point = (p: V, yaw: number, r: number) => ({
  x: p.x + r * Math.sin(yaw),
  y: p.y,
  z: p.z - r * Math.cos(yaw),
});
export function crosses(a: V, b: V, v: V, r: number) {
  const x = b.x - a.x,
    z = b.z - a.z,
    t = Math.max(0, Math.min(1, ((v.x - a.x) * x + (v.z - a.z) * z) / (x * x + z * z || 1)));
  return Math.hypot(v.x - a.x - t * x, v.z - a.z - t * z) < r;
}
// Prefer a confirmed status or a surviving construct over the intent to cast.
// End the sequence when the prerequisite is gone. A is a deliberate basic attack.
export function chain(g: Game, p: P, q: P): Plan | undefined {
  const a = p.a,
    d = dist(p, q),
    hp = p.hp / p.max,
    hurt = q.hp / q.max;
  const t = p.t,
    u = q.t,
    aim = angle(p, q),
    face = Math.cos(angle(q, p) - q.yaw) > 0.6;
  const control = u.root || u.air || u.mute || q.use,
    close = d < 5;
  const allies = g.ps
    .filter((x) => x !== p && !x.dead && x.team === p.team && dist(x, p) < 14 && sight(p, x, g.fx))
    .sort((x, y) => x.hp / x.max - y.hp / y.max);
  const ally = allies[0],
    need = ally && ally.hp < ally.max * 0.69;
  const group = g.ps.some(
    (x) => x !== q && x.team !== p.team && !x.dead && !x.t.cloak && dist(x, q) < 5 && sight(p, x, g.fx),
  );
  const own = (kind: string) => g.fx.filter((f) => f.kind === kind && f.owner === p.id && f.life > 0.12);
  const casting = g.fx.find((f) => f.owner === q.id && f.kind.startsWith("cast") && f.life > 0);
  const open = (k: Key) =>
    !t.mute &&
    !t.air &&
    !t.seal &&
    (k === "Q" || !t.gag) &&
    ((t.again > 0.15 && p.again === k) || (!locked(g, p, k) && p.cd[k] <= 0.14)) &&
    !(agents[a].skills[k].blockable && (u.stance || u.block > 0.15 + agents[a].skills[k].wind));
  const Q = open("Q"),
    E = open("E"),
    R = open("R"),
    basic = p.cd.A < 0.21;
  const Q1: Plan = { k: "Q" },
    E1: Plan = { k: "E" },
    R1: Plan = { k: "R" },
    A: Plan = { k: "A" };
  const wall = point(q, aim, 2.2);
  const pin = !clear({ ...q, y: q.y + 0.9 }, { ...wall, y: wall.y + 0.9 }, g.fx);
  const finish = control || hurt < 0.32 || group;
  switch (a) {
    case 0: // 右鋭：引爆後的 E 只在冷卻確實重置時使用。
      if (Q && d < 5.85 && q.bleed && (q.bleed >= 2 || hp < 0.38 || hurt < 0.22 || u.bleed < 1)) return Q1;
      if (E && d < 22 && !u.block && !own("ring").some((f) => f.time < 0.25)) return E1;
      if (R && d < 21 && (hp < 0.53 || d > 7 || finish)) return R1;
      break;
    case 1:
      if (Q && gait[q.a].speed && d < 18 && !own("swords").length) return Q1;
      if (E && d < 18 && d > 2.6 && (pin || d > 6 || u.air)) return E1;
      if (R && d < 6.4 && (pin || finish || q.t.lock > 0.16)) return R1;
      break;
    case 2: {
      const keg = own("barrel").find(
        (f) => dist(q, f) < 5.3 && clear({ ...p, y: p.y + 1.4 }, { ...f, y: f.y + 0.55 }, g.fx),
      );
      if (keg && basic) return { k: "A", at: { ...keg, y: keg.y + 0.55 } };
      if (t.tag && basic) return A;
      if (R && d < 40 && d > 6) return R1;
      if (E && d < 23 && (control || d < 11 || p.cd.A > 0.35)) return E1;
      if (Q && d < 22 && p.cd.A > 0.38 && own("tower").length < 2) return Q1;
      break;
    }
    case 3:
      if (E && (own("wall").some((f) => dist(p, f) < 6) || (d > 6 && d < 23))) return E1;
      if (Q && d < 5.1) return Q1;
      if (R && d < 23 && (finish || u.slow || close)) return R1;
      break;
    case 4:
      if (R && d < 27 && (u.hooked || u.mute || q.use)) return R1;
      if (E && d < 24 && (u.hooked || control || (!Q && !own("net").length))) return E1;
      if (Q && d < 25 && !u.hooked) return Q1;
      if (basic && (u.slow || u.mute || u.hooked)) return A;
      break;
    case 5:
      if (R && (hp < 0.48 || need) && d < 16) return { k: "R", at: need ? ally : p };
      if (Q && (hp < 0.84 || need || close)) return Q1;
      if (E && d < 20 && (close || pin || u.root)) return { k: "E", at: point(q, aim, -1.6) };
      break;
    case 6:
      if (basic && t.chain && p.combo % 3 === 2 && d < 4) return A;
      if (R && d < 5.3) return R1;
      if (Q && d < 5.6 && !own("cyclone").length) return Q1;
      if (E && d > 4.4 && d < 11 && (own("fire").some((f) => dist(f, q) < 5) || d > 7)) return E1;
      break;
    case 7:
      if (R && d < 29 && (group || control || u.mark || close)) return R1;
      if (E && d < 26 && !u.mark && (group || hp < 0.46 || q.use)) return E1;
      if (Q && d < 12 && hp < 0.34 && !q.use) return Q1;
      break;
    case 8:
      if (E && u.wet && d < 11) return E1;
      if (Q && d < 15 && !u.wet) return Q1;
      if (R && d < 23 && (group || d > 10 || control)) return R1;
      if (E && !own("wave").length && !Q && d > 5 && d < 9) return E1;
      break;
    case 9:
      if (R && d < 32 && (u.blind || control || group)) return R1;
      if (E && !t.halo && (hp < 0.87 || need || d < 12)) return E1;
      if (t.tag && basic) return A;
      if (Q && face && d < 15 && !u.blind) return Q1;
      break;
    case 10: {
      if (R && d < 23 && (control || group || d < 11)) return R1;
      if (Q && d < 13 && !u.root) return Q1;
      if (E && !t.haste && (d < 6 || hp < 0.45 || u.root)) {
        for (const side of [1, -1]) {
          const at = point(p, aim + side * 2, 5.5);
          at.y = floorAt(at.x, at.z, p.y, g.fx);
          if (!blocked(at.x, at.y, at.z, g.fx) && Math.abs(at.y - p.y) < 1 && sight(at, q, g.fx))
            return { k: "E", at };
        }
      }
      break;
    }
    case 11:
      if (Q && u.prey && d < 19.5) return Q1;
      if (R && d < 25 && !u.prey) return R1;
      if (E && d < 8.6) return E1;
      if (Q && d > 3.5 && d < 9.5) return Q1;
      break;
    case 12:
      if (R && d < 30 && (own("bramble").some((f) => dist(q, f) < f.r + 0.4) || control || group)) return R1;
      if (Q && d < 21 && !own("bramble").some((f) => dist(f, q) < 3)) return Q1;
      if (E && !t.cloak && hp < 0.44 && d < 13) return E1;
      break;
    case 13:
      if (t.again && p.again === "E" && E && d > 2 && d < 9 && !t.rush) return E1;
      if (Q && !t.steady && (q.shield || u.block || t.root || t.slow || (E && d > 5 && d < 15))) return Q1;
      if (E && !t.again && d > 3 && d < 14 && (t.steady || !Q)) return E1;
      if (R && d < 18 && (pin || group || control || d < 8)) return R1;
      break;
    case 14:
      if (t.carry) {
        if (Q && d < 10 && (d < 3.7 || own("bulwark").some((f) => f.time > 0.78))) return Q1;
        break;
      }
      if (Q && d < 3.8 && casting && casting.kind !== "castA") return Q1;
      if (E && gait[q.a].speed && d > 5 && d < 17 && Q) return E1;
      if (R && d < 19 && (finish || hp < 0.5)) return R1;
      break;
    case 15: {
      const axe = own("axe")[0];
      if (axe && R && p.again === "R" && dist(q, axe) < 5 && d > 4) return R1;
      if (t.brace) {
        if (Q && d < 5 && t.brace < 0.46) return Q1;
        break;
      }
      if (E && d < 13 && (p.gauge > 0 || close || control)) return E1;
      if (Q && close && face && (casting || hp < 0.5)) return Q1;
      if (R && !t.again && d > 5 && d < 21) return R1;
      break;
    }
    case 16:
      if (E && u.poison && d < 13.9 && !u.root) return { k: "E", at: point(q, aim, 1) };
      if (R && d < 21 && (group || control || (!u.poison && d < 12))) return R1;
      if (Q && d < 16 && !u.poison && !own("seed").length) return Q1;
      break;
    case 17:
      if (Q && d < 5.4 && (pin || !E || d < 3)) return Q1;
      if (E && !t.rush && d > 2.3 && d < 10) return E1;
      if (R && d < 15 && (control || group || pin)) return R1;
      break;
    case 18: {
      const screen = own("screen").find((f) => dist(f, p) < 3.3 && Math.cos(angle(p, f) - aim) > 0.68);
      if (R && (hp < 0.38 || (need && ally.hp < 0.4 * ally.max)) && !t.vow) return R1;
      if (Q && need && !ally.t.jade) return { k: "Q", at: { ...ally, y: ally.y + 1 } };
      if (screen && basic && screen.time > 0.48 && d < 13)
        return { k: "A", at: { ...screen, y: screen.y + 1 } };
      if (E && d > 4 && d < 17 && !screen) return E1;
      break;
    }
    case 19:
      if (t.again && p.again === "E" && E && hp < 0.36 && hurt > 0.35) return E1;
      if (t.again && p.again === "R" && R && hp < 0.45 && own("echo").length)
        return { k: "R", at: own("echo")[0] };
      if (R && !t.again && d < 9) return R1;
      if (Q && d > 6 && d < 18 && !own("echo").length) return Q1;
      if (E && !t.again && d > 4 && d < 11 && hp > 0.43) return E1;
      break;
    case 20:
      if (R && d < 27 && (u.seen || control || group)) return R1;
      if (Q && !u.seen && d < 32) return Q1;
      if (E && d < 8 && !u.seen) return E1;
      if (u.seen && basic) return A;
      break;
    case 21: {
      const flag = own("campflag")[0];
      const carrier = p.bag || (g.core.st === "carry" && g.core.by === p.id);
      if (E && !carrier && flag && dist(flag, p) > 7 && hp < 0.38 && !q.use) return E1;
      if (R && d < 18 && (t.root || t.slow || allies.length >= 2)) return R1;
      if (E && !carrier && !flag && d > 6 && d < 18) return E1;
      if (Q && d < 11 && (flag || close || need)) return Q1;
      break;
    }
    case 22: {
      const hooks = own("spear").filter((f) => crosses(f, p, q, 1.14));
      const fence = own("palisade").some((f) => crosses(f, p, q, 4));
      if (E && (fence || hooks.length >= 2 || (hooks.length && (control || hurt < 0.38 || !Q || !p.load))))
        return E1;
      if (R && d < 16 && Math.abs(p.y - q.y) < 1.4) return R1;
      if (Q && d < 21) return Q1;
      break;
    }
    case 23:
      if (
        E &&
        g.fx.some(
          (f) =>
            f.owner === q.id &&
            (f.kind === "castQ" || f.kind === "castE" || stealable(g, p, f)) &&
            dist(f, p) < 17,
        )
      )
        return E1;
      if (R && d < 24 && (own("inkpool").some((f) => dist(f, q) < f.r) || !Q || control)) return R1;
      if (Q && d < 21) return Q1;
      break;
    case 24:
      if (E && d < 5.8 && !u.nododge) return E1;
      if (Q && d < 19 && !u.decree) return Q1;
      if (R && d < 5.8 && (u.decree || group || hp < 0.42)) return R1;
      break;
    case 25:
      if (Q && d < 5 && face && casting?.b && casting.life > 0.13 && casting.life < 0.48 && !t.stance)
        return Q1;
      if (R && d < 8 && !t.twin) return R1;
      if (E && d < 6 && (u.block || t.flow || p.cd.A > 0.26 || d > 4.3)) return E1;
      break;
    case 26:
      if (Q && d > 4 && d < 14.5) return Q1;
      if (E && need && hp > 0.53 && !ally.t.bond) return { k: "E", at: { ...ally, y: ally.y + 1 } };
      break;
    case 27: {
      const lights = own("beacon");
      const near = lights.filter((f) => dist(f, q) < 5);
      if (R && (near.length >= 2 || (near.length && close) || (group && near.length))) return R1;
      if (Q && lights.length < 2 && d < 16)
        return { k: "Q", at: point(p, aim, Math.max(1, Math.min(11, d - 2))) };
      const b = lights.find((f) => dist(f, q) < 8.4 && Math.cos(angle(f, q) - aim) > 0.9);
      if (b && E) return { k: "E", at: { ...b, y: b.y + 1 } };
      break;
    }
    case 28:
      if (E && d < 9 && q.doom >= 3 && !u.root) return E1;
      if (R && d < 25 && (u.root || q.doom >= 2 || q.use || group)) return R1;
      if (Q && d < 12 && !own("knellbell").length) return Q1;
      if (E && close && hp < 0.38) return E1;
      break;
    case 29:
      if (R && d < 25 && (control || group || u.slow)) return R1;
      if (E && d < 8 && !own("jaw").length) return E1;
      if (Q && d > 5 && d < 26 && !own("snarenet").length)
        return { k: "Q", at: point(p, aim, Math.min(d * 0.48, 10)) };
      if (basic && own("snarenet").some((f) => crosses(p, q, f, 2))) return A;
  }
}
// Ground skills lock a point when cast, directional ones use the view at release.
export function place(g: Game, p: P, q: P, o: V, i: Input, plan: Plan) {
  const key = p.a + plan.k,
    ground = throwRange[key];
  const wind = plan.k === "A" ? 0 : agents[p.a].skills[plan.k].wind;
  const lead = Math.min(0.46, 0.15 + wind * 0.55);
  const v = plan.at ?? { x: q.x + q.vx * lead, y: q.y + (ground ? 0 : 1), z: q.z + q.vz * lead };
  const yaw = angle(o, v),
    pitch = lift(o, v);
  if (ground) {
    const end = aimPoint({ ...p, x: o.x, z: o.z, y: o.y - 1.47 }, key, g.fx, yaw, pitch);
    if (dist(end, v) > 2.4) return false;
  }
  i.yaw = yaw;
  i.pitch = pitch;
  i.act = plan.k;
  return true;
}
