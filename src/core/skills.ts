import type { Game } from "./game";
import { agents } from "../config/agents";
import { mods } from "../config/shop";
import { P, dist, angle, near, offset, Effect, clamp } from "./model";
import { V } from "../config/maps";
import { hit, heal, push } from "./hit";
import { solid, sight } from "./move";
function add(
  g: Game,
  p: P,
  kind: string,
  v: V,
  r: number,
  life: number,
  damage = 0,
  b = false,
  speed = 0,
  yaw = p.yaw,
  wait = 0,
) {
  const e: Effect = {
    kind,
    x: v.x,
    z: v.z,
    yaw,
    r,
    life,
    damage,
    b,
    speed,
    owner: p.id,
    hp: 0,
    hits: [],
    stage: 0,
    time: 0,
    wait,
    period: 0,
  };
  g.fx.push(e);
  return e;
}
export function cast(g: Game, p: P, k: "A" | "Q" | "E" | "R") {
  const a = agents[p.a],
    s = k === "A" ? a.basicAttack : a.skills[k],
    m = mods(p, g.attack);
  p.cd[k] = s.cd * (k === "R" ? 1 : k === "A" ? (p.t.buff ? 0.78 : 1) : m.cd);
  p.t.safe = 0;
  p.t.lock = s.wind + 0.09;
  p.anim = { A: "Attack", Q: "Skill_Q", E: "Skill_E", R: "Ult_Cast" }[k];
  g.emit(k === "A" ? "swing" : k === "R" ? "ult" : "warn", p, p, 0, k);
  const target = ["2E", "3R", "4Q", "4R", "5E", "5R"].includes(p.a + k);
  const v = offset(p, p.yaw, target ? p.range : 0);
  const f = add(
    g,
    p,
    "cast" + k,
    { x: clamp(v.x), z: clamp(v.z) },
    target ? 3.7 : k === "A" ? 0.3 : 1,
    s.wind,
    s.damage,
    s.blockable,
  );
  f.stage = p.a;
}
function release(g: Game, p: P, f: Effect) {
  const k = f.kind.slice(-1),
    y = f.yaw,
    n = f.damage,
    b = f.b;
  const bolt = (
    kind: string,
    r: number,
    speed: number,
    d = n,
    dir = y,
    wait = 0,
    block = b,
    range = 20,
  ) => add(g, p, kind, p, r, range / speed, d, block, speed, dir, wait);
  const field = (kind: string, v: V, r: number, t: number, d = n, block = b) =>
    add(g, p, kind, v, r, t, d, block, 0, y);
  if (k === "A") {
    if (p.a < 2) field("basic", p, agents[p.a].range, 0.12);
    else
      bolt(
        "basic",
        p.a === 3 ? 0.52 : 0.29,
        21,
        n,
        y,
        0,
        true,
        agents[p.a].range,
      );
    return;
  }
  switch (p.a + k) {
    case "0Q":
      field("whip", p, 6, 0.21);
      break;
    case "0E":
      bolt("ring", 0.55, 15, n, y, 0, true, 38);
      break;
    case "0R":
      for (let j = 0; j < 2; j++)
        bolt("moon", 1.48, 21, n / 2, y + (j ? -0.05 : 0.05), j * 0.22, !j);
      break;
    case "1Q":
      field("swords", p, 3.1, 3.5);
      break;
    case "1E":
      bolt("ram", 2.1, 13);
      break;
    case "1R":
      for (const sign of [-1, 1])
        field("quake", offset(p, y, sign * 4.6), 4.55, 0.38);
      break;
    case "2Q": {
      for (const e of g.fx)
        if (e.owner === p.id && e.kind === "tower") e.life = 0;
      const v = offset(p, y, 1.3);
      field("tower", solid(v, g.fx) ? p : v, 0.67, 30).hp = 120;
      break;
    }
    case "2E":
      field("barrel", f, 0.6, 1.35).hp = 35;
      break;
    case "2R":
      for (let j = 0; j < 3; j++)
        bolt("dragon", 0.83, 27, 40, y, j * 0.21, !j).stage = j;
      break;
    case "3Q": {
      field("spike", p, 5.1, 0.19);
      for (let j = -2; j <= 2; j++) {
        const v = offset(p, y + j * 0.37, 2.9);
        if (!solid(v, g.fx, 0.48) && !g.ps.some((q) => dist(q, v) < 1.1))
          field("wall", v, 0.54, 5);
      }
      break;
    }
    case "3E":
      bolt("meteor", 0.72, 13);
      break;
    case "3R":
      field("spikes", f, 5, 2.45);
      break;
    case "4Q":
      field("net", f, 3.85, 2);
      break;
    case "4E":
      for (let j = 0; j < 3; j++)
        bolt(
          j === 2 ? "chime" : "sound",
          1 + j * 0.54,
          16,
          [15, 20, 30][j],
          y,
          j * 0.24,
        );
      break;
    case "4R":
      field("void", f, 1, 3.5);
      break;
    case "5Q":
      field("flag", p, 6, 4);
      break;
    case "5E":
      field("sanctum", f, 5, 4);
      break;
    case "5R":
      field("stasis", f, 5, 3.5);
  }
}
const piercing = ["ram", "moon", "dragon", "sound", "chime"];
function destroy(g: Game, f: Effect, p: P, q: P, n: number, melee: boolean) {
  f.hp -= n;
  if (melee && f.kind === "tower") hit(g, q, p, 18, false, "thorn");
  if (f.hp <= 0) f.life = 0;
}
function projectile(g: Game, p: P, f: Effect, dt: number) {
  const v = offset(f, f.yaw, dt * f.speed);
  if (f.kind === "ram")
    for (const w of g.fx) if (w.kind === "wall" && dist(w, v) < 2.6) w.life = 0;
  if (solid(v, g.fx)) {
    if (f.kind === "ring" && f.stage++ < 4) {
      f.yaw = solid({ x: v.x, z: f.z }, g.fx) ? -f.yaw : Math.PI - f.yaw;
      f.damage *= 1.25;
      f.hits = [];
      return;
    }
    f.life = 0;
  } else Object.assign(f, v);
  if (f.kind === "meteor" && f.period <= 0) {
    add(g, p, "fire", f, 0.82, 1.25, 5);
    f.period = 0.14;
  }
  for (const e of g.fx) {
    const q = g.ps[e.owner];
    if (e.life <= 0 || q.team === p.team) continue;
    if (dist(f, e) < e.r && ["swords", "void"].includes(e.kind)) {
      if (e.kind === "swords" && f.kind !== "reflect")
        add(g, q, "reflect", f, 0.43, 1, 55, true, 23, angle(f, p));
      f.life = 0;
      return;
    }
    if (e.hp > 0 && dist(f, e) < e.r + f.r) {
      destroy(g, e, p, q, f.damage, false);
      f.life = 0;
      break;
    }
  }
  for (const q of g.ps) {
    if (
      q.dead ||
      q.team === p.team ||
      f.hits.includes(q.id) ||
      dist(q, f) > f.r + 0.44
    )
      continue;
    const ok = hit(g, p, q, f.damage, f.b, f.kind);
    f.hits.push(q.id);
    if (f.kind === "bolt" || (f.kind === "dragon" && f.stage === 2)) {
      const burst = add(
        g,
        p,
        "blast",
        q,
        2.1,
        0.14,
        f.kind === "bolt" ? 7 : 30,
        false,
      );
      if (!ok || f.kind === "bolt") burst.hits.push(q.id);
    }
    if (f.kind === "ring" && ok && f.stage++ < 4) {
      const next = near(
        f,
        g.ps.filter((a) => !a.dead && a.team !== p.team && a !== q),
      );
      f.yaw = next ? angle(f, next) : f.yaw + Math.PI;
      f.damage *= 1.25;
      f.hits = [q.id];
      break;
    }
    if (!piercing.includes(f.kind) && !(f.kind === "basic" && p.a === 5)) {
      f.life = 0;
      break;
    }
  }
  if (f.life <= 0 && f.kind === "meteor")
    for (const a of [-0.65, 0, 0.65])
      add(g, p, "shard", f, 0.35, 0.55, 16, true, 13, f.yaw + Math.PI + a);
}
export function update(g: Game, dt: number) {
  for (const f of [...g.fx]) {
    if (f.life <= 0) continue;
    if (f.wait > 0) {
      f.wait -= dt;
      continue;
    }
    const p = g.ps[f.owner],
      k = f.kind;
    f.life -= dt;
    f.time += dt;
    f.period -= dt;
    if (k.startsWith("cast")) {
      if (f.life <= 0 && !p.dead && !p.t.mute && !p.t.air) release(g, p, f);
      continue;
    }
    if (f.speed) {
      projectile(g, p, f, dt);
      continue;
    }
    if (k === "wall") continue;
    if (k === "flag" || k === "swords") {
      if (p.dead) {
        f.life = 0;
        continue;
      }
      f.x = p.x;
      f.z = p.z;
    }
    if (k === "swords") continue;
    if (k === "tower") {
      const q = near(
        f,
        g.ps.filter(
          (q) =>
            !q.dead &&
            q.team !== p.team &&
            dist(q, f) < 14 &&
            sight(q, f, g.fx),
        ),
      );
      if (q && f.period <= 0) {
        for (let j = 0; j < 3; j++)
          add(g, p, "bolt", f, 0.24, 0.86, 16, true, 19, angle(f, q), j * 0.15);
        f.period = 2.4;
      }
      continue;
    }
    if (k === "barrel") {
      if (f.life <= 0) {
        add(g, p, "blast", f, 3.6, 0.14, 65);
        add(g, p, "fire", f, 3.5, 3, 12);
        for (const w of g.fx)
          if (w.kind === "barrel" && dist(f, w) < 4)
            w.life = Math.min(w.life, 0.02);
      }
      continue;
    }
    if (k === "void") f.r = 1.1 + f.time * 1.37;
    if (k === "spikes") f.r = f.stage % 2 ? 2.8 : 5 - f.time * 0.57;
    const pulse = f.period <= 0;
    if (pulse) {
      f.period = k === "fire" ? 0.5 : k === "spikes" ? 0.49 : 1;
      f.stage++;
    }
    if (k === "basic" || k === "whip" || k === "spike")
      for (const w of g.fx)
        if (w.hp && g.ps[w.owner].team !== p.team && dist(w, f) < f.r && pulse)
          destroy(g, w, p, g.ps[w.owner], f.damage, true);
    for (const q of g.ps) {
      if (q.dead || dist(f, q) > f.r) continue;
      const ally = q.team === p.team;
      if (k === "flag") {
        if (ally) {
          if (pulse) heal(g, q, 25);
          q.t.buff = 0.15;
        } else q.t.weak = 0.15;
        continue;
      }
      if (k === "stasis") {
        if (f.life <= 0) {
          if (ally) heal(g, q, f.damage * 0.55);
          else hit(g, p, q, f.damage * 0.7, false, k);
        }
        continue;
      }
      if (ally) continue;
      if (k === "sanctum") {
        q.t.slow = 0.2;
        if (pulse) push(g, q, f, 1.55);
        continue;
      }
      if (k === "void") {
        q.t.jam = 0.06;
        push(g, q, f, -dt * 2);
        if (f.life <= 0)
          hit(
            g,
            p,
            q,
            f.damage * Math.max(0.5, 1 - (dist(f, q) / f.r) * 0.5),
            false,
            k,
          );
        continue;
      }
      if (k === "fire" || k === "spikes") {
        if (pulse && (k === "fire" || f.stage <= 5))
          hit(g, p, q, k === "fire" ? f.damage : f.damage / 5, false, k);
        continue;
      }
      if (k === "net" && f.hits.includes(q.id)) {
        push(g, q, f, -dt * 1.8);
        continue;
      }
      if (f.hits.includes(q.id) || f.hits.includes(-10 - q.id)) continue;
      const a = angle(f, q) - f.yaw;
      if (
        (["basic", "spike"].includes(k) && Math.cos(a) < 0.18) ||
        (k === "whip" &&
          Math.min(Math.abs(Math.sin(a)), Math.abs(Math.cos(a))) * dist(f, q) >
            1.15)
      )
        continue;
      if (["basic", "whip"].includes(k) && !sight(f, q, g.fx)) continue;
      f.hits.push(hit(g, p, q, f.damage, f.b, k) ? q.id : -10 - q.id);
    }
  }
  g.fx = g.fx.filter((f) => f.life > 0);
}
