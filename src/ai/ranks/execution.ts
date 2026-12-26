import type { Game } from "../../core/game";
import { gait } from "../../config/agents";
import { angle, dist, dir, lift, type Input, type P, type V } from "../../core/model";

import { grave, saving } from "../../core/street4";
import { locked } from "../../core/core";
import { bearing } from "../path";
import { crosses } from "./chains";
// Actions with a target different from the hostile player (bodies, allies,
// barricades) must retain their own aim throughout the cast.
export function rescue(g: Game, p: P, i: Input, q: P | undefined) {
  if (p.a !== 26 || !saving(g, p) || p.t.air || p.t.mute || p.t.channel || p.use || i.use) return false;
  const soul = grave(g, p, 11);
  if (!soul || (q && dist(p, q) < 11 && !(q.t.mute > 1 || q.t.air > 1))) return false;
  if (g.core.st === "live" && g.core.t < 8 && g.attack !== p.team) return false;
  if (dist(p, soul) > 2.35) {
    const path = dir(bearing(p, soul));
    i.x = path.x;
    i.z = path.z;
    i.act = undefined;
  } else {
    i.x = i.z = 0;
    i.act = "R";
    i.jump = false;
  }
  return true;
}
export function specialist(g: Game, p: P, q: P, i: Input, o: V, aim: number, tilt: number, d: number) {
  const mine = (kind: string) => g.fx.filter((f) => f.owner === p.id && f.kind === kind && f.life > 0.1);
  const can = (k: "Q" | "E" | "R") =>
    !locked(g, p, k) && p.cd[k] <= 0.14 && !p.t.seal && !p.t.mute && (!p.t.gag || k === "Q");
  const basic = p.cd.A < 0.19 && p.t.lock < 0.18 && !q.t.block && !q.t.stance;
  const look = (v: V) => {
    i.yaw = angle(o, v);
    i.pitch = lift(o, v);
  };
  const cast = mine("castA")[0];
  if (p.a === 2 && mine("siege").length) {
    const t = 0.15 + Math.min(d / 62, 0.5);
    look({ x: q.x + t * q.vx * 0.72, y: q.y + 1.62, z: q.z + t * q.vz * 0.72 });
    i.act = undefined;
    return true;
  }
  if (p.a === 6 && p.t.spin) {
    const v = dir(angle(p, q));
    i.x = v.x;
    i.z = v.z;
    i.yaw = aim;
    i.pitch = tilt;
    i.act = undefined;
    return true;
  }
  if (p.a === 6 && can("E") && d > 4 && d < 11 && p.t.lock < 0.2) {
    const fire = mine("fire").find(
      (f) => f.life > 1.2 && dist(q, f) < 4 && Math.abs(dist(o, f) - 7.35) < f.r + 0.8,
    );
    if (fire) {
      look(fire);
      i.act = "E";
      return true;
    }
  }
  if (p.a === 14 && p.t.carry) {
    const wall = mine("bulwark")[0];
    i.yaw = aim;
    i.pitch = tilt;
    i.act =
      can("Q") && wall && wall.time > 0.32 && d < 10 && (d < 4.6 || p.t.carry < 1.3 || wall.time > 0.9)
        ? "Q"
        : undefined;
    if (d > 5) {
      const v = dir(aim);
      i.x = v.x;
      i.z = v.z;
    }
    return true;
  }
  if (p.a === 15 && p.t.brace) {
    i.yaw = aim;
    i.pitch = tilt;
    i.act = d < 4.6 && p.t.brace < 0.31 && q.t.lock > 0.2 ? "Q" : undefined;
    return true;
  }
  if (p.a === 17 && basic && d < 3.7 && !p.t.rush && p.ground && !(p.gauge & 64)) {
    i.jump = true;
    i.act = "A";
    i.yaw = aim;
    i.pitch = tilt;
    return true;
  }
  if (p.a === 18 && basic && d < 12) {
    const f = mine("screen").find(
      (e) => dist(e, p) < 3 && e.time > 0.42 && Math.cos(angle(p, e) - aim) > 0.65,
    );
    if (f) {
      look({ ...f, y: f.y + 1 });
      i.act = "A";
      return true;
    }
  }
  if (p.a === 22 && can("E") && p.t.lock < 0.2) {
    const spears = mine("spear");
    const line = spears.filter((f) => crosses(p, f, q, 1.05));
    if (line.length && (!can("Q") || line.length > 1 || q.t.root || q.hp < 0.35 * q.max)) {
      i.act = "E";
      i.yaw = aim;
      i.pitch = tilt;
      return true;
    }
  }
  if (p.a === 25) {
    if (can("E") && d < 5.6 && cast && cast.life > 0.135 && (q.t.stance || q.t.block > 0.14)) {
      i.yaw = aim;
      i.pitch = tilt;
      i.act = "E";
      return true;
    }
    if (p.t.flow && p.gauge && basic && d < gait[p.a].range + 0.1) {
      i.act = "A";
      i.yaw = aim;
      i.pitch = tilt;
      return true;
    }
  }
  if (p.a === 28 && q.doom >= 3 && d < 8.5 && can("E") && !q.t.root && p.t.lock < 0.2) {
    i.act = "E";
    i.yaw = aim;
    i.pitch = tilt;
    return true;
  }
  if (p.a === 29 && basic && d > 5 && mine("snarenet").some((f) => crosses(o, q, f, 1.5))) {
    i.yaw = aim;
    i.pitch = tilt;
    i.act = "A";
    return true;
  }
  return false;
}
// In-range target: reserve the action buffer for a confirmed follow-up.
// Movement skills are withheld when an unconfirmed opener is still travelling.
export function reserve(g: Game, p: P, q: P, d: number, i: Input) {
  if (p.a === 8 && i.act === "E" && !q.t.wet && g.fx.some((f) => f.owner === p.id && f.kind === "wave"))
    i.act = undefined;
  if (p.a === 4 && i.act === "R" && !q.t.hooked && !q.t.mute && d > 10 && !q.use) i.act = undefined;
  if (p.a === 0 && i.act === "Q" && !q.bleed) i.act = undefined;
  if (
    p.a === 22 &&
    i.act === "E" &&
    !g.fx.some(
      (f) => f.owner === p.id && (f.kind === "palisade" || (f.kind === "spear" && crosses(p, f, q, 1.3))),
    )
  )
    i.act = undefined;
  if (
    p.a === 25 &&
    i.act === "Q" &&
    !g.fx.some((f) => f.owner === q.id && f.b && (f.kind.startsWith("cast") || f.speed))
  )
    i.act = undefined;
}
