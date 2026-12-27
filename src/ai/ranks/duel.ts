import { spacing, cadence } from "./spacing";
import { coordinate, crossfire } from "./squad";
import { specialist, rescue, reserve } from "./execution";
import { readBeat, type Rhythm } from "./tempo";
import { clock, signal, targetBonus, position } from "./tactics";
import { chain, place, type Plan } from "./chains";
import { agents, gait, throwRange } from "../../config/agents";
import type { Game } from "../../core/game";
import { crowd } from "../../core/mirage";
import { angle, dist, dir, eye, lift, wrap, type Input, type P, type V } from "../../core/model";
import { clear, sight, blocked, floorAt } from "../../core/world";
const clamp = (n: number, l: number, h: number) => Math.min(h, Math.max(l, n));
type Sample = { x: number; z: number; vx: number; vz: number };
type Model = { history: Sample[]; cost: number[] };
export function memory() {
  return {
    motion: cadence(),
    book: new Map<number, Rhythm>(),
    models: new Map<number, Model>(),
    lock: -1,
    /** 與目前目標的距離，沒有目標時為 99 */
    gap: 99,
    frame: -1,
    aim: 0,
    tilt: 0,
    step: 1,
    switchAt: 0,
    guard: 0,
    seen: 0,
    strafe: undefined as number | undefined,
    recalc: 0,
    until: 0,
    plan: undefined as Plan | undefined,
    issued: -99,
  };
}
type Mind = ReturnType<typeof memory>;
// Compare four motion hypotheses with the actual position after 0.2 s.
// Only score uninterrupted visible history. Never learn from a hidden target.
function offsets(s: Sample, t: number, dx: number, dz: number) {
  return [
    [0, 0],
    [s.vx * t, s.vz * t],
    [dx * t, dz * t],
    [s.vx * Math.min(0.11, t), s.vz * Math.min(0.11, t)],
  ];
}
function forecast(m: Mind, q: P, t: number) {
  let model = m.models.get(q.id);
  if (!model) {
    model = { history: [], cost: [0.42, 0.25, 0.32, 0.34] };
    m.models.set(q.id, model);
  }
  const { history: h, cost: c } = model;
  const { x, z, vx, vz } = q;
  h.push({ x, z, vx, vz });
  if (h.length > 19) h.shift();
  if (h.length === 19) {
    const a = h[6],
      b = h[0];
    offsets(a, 0.2, (a.x - b.x) * 10, (a.z - b.z) * 10).forEach(([u, v], n) => {
      c[n] = 0.91 * c[n] + 0.09 * Math.min(2.5, Math.hypot(a.x + u - x, a.z + v - z));
    });
  }
  const s = h[Math.max(0, h.length - 7)];
  let X = 0,
    Z = 0,
    S = 0;
  offsets(q, t, h.length > 6 ? (x - s.x) * 10 : vx, h.length > 6 ? (z - s.z) * 10 : vz).forEach(
    ([u, v], n) => {
      const w = Math.exp(-c[n] * 6);
      S += w;
      X += w * u;
      Z += w * v;
    },
  );
  if (q.t.root > t || q.t.air > t) return { x, z };
  return { x: x + X / S, z: z + Z / S };
}
// Simulate intent already in the input pipeline, including reverse braking.
function origin(p: P, queue: Input[], g: Game) {
  let { x, z, vx, vz } = p;
  const speed = agents[p.a].speed * (p.t.slow ? 0.52 : p.t.speed ? 1.18 : 1);
  for (let j = 0; j < queue.length; j++) {
    const i = queue[j],
      len = Math.hypot(i.x, i.z),
      k = speed / Math.max(1, len);
    const ax = i.x * k - vx,
      az = i.z * k - vz;
    const rate = !p.ground ? 16 : len < 0.05 ? 88 : i.x * vx + i.z * vz < 0 ? 150 : 64;
    const f = Math.min(1, rate / g.r.hz / (Math.hypot(ax, az) || 1));
    if (p.t.dodge <= j / g.r.hz) {
      vx += ax * f;
      vz += az * f;
    }
    x += vx / g.r.hz;
    z += vz / g.r.hz;
  }
  if (blocked(x, p.y, z, g.fx)) {
    x = p.x;
    z = p.z;
  }
  return { x, z, y: p.y + 1.47 + (p.ground ? 0 : Math.max(-0.6, p.vy * 0.15 - 0.24)) };
}
function focus(g: Game, p: P, m: Mind, advanced: boolean, alert: boolean) {
  let best: P | undefined,
    score = Infinity;
  for (const q of crowd(g)) {
    if (q.team === p.team || q.dead || q.t.scout) continue;
    const d = dist(p, q),
      a = Math.abs(wrap(angle(p, q) - p.yaw));
    if (d > 60 || (q.t.cloak && d > 5) || (d > 4 && a > 1.14 && !q.t.mark && !(alert && g.tick - (p.assist[q.id] ?? -999) < 50)) || !sight(p, q, g.fx)) continue;
    const value =
      -(advanced ? targetBonus(g, p, q) : 0) +
      d * 0.52 +
      a * 3 +
      (advanced ? (9 * (q.hp + q.shield + q.armor)) / 480 : (6 * q.hp) / q.max) +
      (q.id === m.lock ? -3 : 0) -
      (q.bag || q.use ? 9 : 0) -
      (d < 5 && !gait[q.a].speed ? 7 : 0) +
      (q.t.safe ? 12 : 0);
    if (value < score) {
      score = value;
      best = q;
    }
  }
  return best;
}
// Closest approach in the horizontal plane, checked against the vertical capsule.
function danger(g: Game, p: P, q: P, o: V) {
  let first = 0.48,
    guard = false;
  for (const f of g.fx) {
    if (f.life <= 0 || f.hits.includes(p.id) || g.ps[f.owner].team === p.team) continue;
    let eta = Infinity;
    if (f.speed && f.damage > 0) {
      const r = dir(f.yaw, f.pitch);
      const x = o.x - f.x,
        z = o.z - f.z;
      const t = (x * r.x + z * r.z) / ((r.x * r.x + r.z * r.z) * f.speed || 1);
      if (t < 0.105 || t > Math.min(first, f.life)) continue;
      const y = f.y + (r.y * f.speed + f.vy) * t;
      if (
        Math.hypot(x - r.x * f.speed * t, z - r.z * f.speed * t, y - clamp(y, p.y + 0.3, p.y + 1.55)) >
        f.r + 0.63
      )
        continue;
      if (!clear(f, { ...o, y }, g.fx)) continue;
      eta = t;
    } else if (f.owner === q.id && f.kind === "castA") {
      const w = gait[q.a],
        d = dist(o, q);
      if (d > w.range + 0.75 || Math.cos(angle(q, p) - q.yaw) < (w.speed ? 0.91 : 0.1)) continue;
      eta = f.life + (w.speed ? d / w.speed : 0);
    } else if (f.kind.startsWith("cast") && f.damage > 0 && dist(o, f) < f.r + 0.45) eta = f.life;
    if (eta > 0.06 && eta < first) {
      first = eta;
      guard = f.b;
    }
  }
  if (first >= 0.48) return;
  if (guard && p.cd.B <= 0.14 && first < 0.37) return "B";
  if (p.cd.D <= 0.14 && first < 0.3 && first > 0.135) return "D";
}
// Evaluate short strafes against return fire, ledges, and the line back to the target.
function footwork(g: Game, p: P, q: P, i: Input, m: Mind, d: number, wanted: number) {
  const a = angle(p, q);
  const step = clamp((d - wanted) * 0.38, -0.92, 0.95);
  if (g.tick >= m.switchAt) {
    let best = -Infinity;
    for (const sign of [-1, 1]) {
      const b = a + sign * Math.acos(step),
        v = dir(b);
      const x = p.x + v.x * 1.9,
        z = p.z + v.z * 1.9,
        y = floorAt(x, z, p.y, g.fx);
      if (Math.abs(y - p.y) > 0.75 || blocked(x, y, z, g.fx)) continue;
      const open = clear({ x, y: y + 1.45, z }, eye(q), g.fx);
      const exposure = Math.abs(wrap(angle(q, { x, z }) - q.yaw));
      const score = exposure + (open ? (p.cd.A > 0.43 ? -0.4 : 0.8) : 0) + (m.step === sign ? -0.14 : 0);
      if (score > best) {
        best = score;
        m.step = sign;
      }
    }
    m.switchAt = g.tick + 13 + ((g.tick + p.id * 5) % 11);
  }
  const v = dir(a + m.step * Math.acos(step));
  i.x = v.x;
  i.z = v.z;
}
// Lower tiers share the controller. Each gains recognition, prediction,
// defensive timing, then joint planning. No rank depends on scores or on
// the opponent's assigned level.
const ability = [
  // acquisition ticks, lead, target height, angular error, max turn/tick, decision interval, defense, combo interval
  [99, 0.079, 1.02, 0.262, 0.04, 24, 0.03, 630],
  [54, 0.265, 1.04, 0.1463, 0.073, 14, 0.13, 291],
  [35, 0.435, 1.09, 0.0916, 0.103, 10, 0.26, 179],
  [24, 0.589, 1.2, 0.058, 0.136, 6, 0.43, 113],
  [13, 0.78, 1.37, 0.029, 0.181, 4, 0.68, 55],
  [6, 0.92, 1.51, 0.012, 0.214, 3, 0.87, 27],
  [2, 0.985, 1.58, 0.0045, 0.237, 2, 0.97, 15],
  [0, 1, 1.6, 0, 0.245, 1, 1, 12],
  [0, 1, 1.6, 0, 0.255, 1, 1, 12],
  [0, 1, 1.6, 0, 0.27, 1, 1, 12],
];
export function duel(g: Game, p: P, i: Input, m: Mind, queue: Input[], k: number, lag = 0.15) {
  m.gap = 99;
  if (g.phase !== "play" || p.t.blind > 0.3 || p.t.scout || p.t.channel) return;
  const [acquire, lead, height, error, turn, interval, defend, comboGap] = ability[k];
  const pro = k >= 5,
    top = k >= 6;
  // 大師以上：剛被誰打到，即使對方在視野外也會轉身應戰。奪寶以交付為重，不分心
  const q = focus(g, p, m, pro, k >= 4 && g.r.core);
  if (pro) {
    if (clock(g, p, i, q) || i.use) return;
    if (q) signal(g, p, q);
  } else if (i.use || p.use) return;
  if (top && rescue(g, p, i, q)) return;
  if (top && coordinate(g, p, q, i)) return;
  if (!q) return;
  m.gap = dist(p, q);
  if (m.lock !== q.id || m.frame !== g.tick - 1) {
    m.models.get(q.id)?.history.splice(0);
    m.plan = undefined;
    m.recalc = 0;
    m.aim = p.yaw;
    m.tilt = p.pitch;
    m.lock = q.id;
    m.seen = g.tick;
  }
  m.frame = g.tick;
  const age = g.tick - m.seen;
  // Before acquisition the stock navigation and the rank's original combat
  // decisions remain in control, including the original novice timing.
  if (age < acquire) return;
  const w = gait[p.a],
    ranged = !!w.speed;
  const o = pro ? origin(p, queue, g) : { ...eye(p), y: p.y + 1.47 };
  const d = dist(o, q),
    fly = ranged ? Math.min(0.9, d / w.speed) : 0;
  const target = forecast(m, q, (lag + fly) * lead);
  const gravity = p.a === 3 ? 5.5 * fly * fly - 2.2 * fly : p.a === 12 ? 2 * fly * fly : 0;
  const point = {
    ...target,
    y:
      q.y +
      (p.a === 3 ? 1.02 : height) +
      gravity * lead +
      (q.ground ? 0 : clamp(q.vy * (lag + fly) - 11 * (lag + fly) ** 2, -0.5, 0.95) * lead),
  };
  const yaw = angle(o, point) + error * Math.sin(0.069 * g.tick + 1.8 * p.id),
    pitch = lift(o, point) + error * 0.56 * Math.cos(0.041 * g.tick + p.id);
  m.aim = wrap(m.aim + clamp(wrap(yaw - m.aim), -turn, turn));
  m.tilt += clamp(pitch - m.tilt, -turn, turn);
  const rhythm = pro ? readBeat(g, p, q, m.book) : undefined;
  const defense =
    danger(g, p, q, o) ??
    (rhythm?.parry && p.cd.B <= 0.14 ? "B" : rhythm?.evade && p.cd.D <= 0.14 ? "D" : undefined);
  const swing = w.chain[p.t.chain ? p.combo % w.chain.length : 0];
  const inRange = d < w.range - 0.15;
  const alreadySwinging = g.fx.some((f) => f.owner === p.id && f.kind === "castA" && f.life > 0.14);
  const canFinish = q.hp + q.shield + q.armor < swing.damage * (ranged ? 2.1 : 1.15);
  const tempo =
    pro &&
    inRange &&
    (alreadySwinging ||
      (p.cd.A <= 0.19 &&
        !q.t.block &&
        !q.t.stance &&
        (canFinish || (ranged && d < 15) || (p.t.chain && p.combo % w.chain.length === w.chain.length - 1))));
  const skill = i.act === "E" || i.act === "Q" || i.act === "R";
  const window = (age + p.id) % interval === 0;
  if (
    defense &&
    window &&
    g.tick >= m.guard &&
    p.t.lock < 0.26 &&
    !p.t.block &&
    !p.t.dodge &&
    (top || g.rand() < defend)
  ) {
    i.act = top && defense === "B" && p.a === 25 && p.load && !p.cd.Q && d < 5 ? "Q" : defense;
    m.guard = g.tick + 12;
    i.yaw = m.aim;
    i.pitch = m.tilt;
    if (defense === "D") footwork(g, p, q, i, m, d, d);
    return;
  }
  if (
    top &&
    p.t.counter &&
    inRange &&
    p.cd.A < 0.25 &&
    !q.t.stance &&
    q.t.block < 0.14 &&
    Math.abs(wrap(m.aim - yaw)) < 0.13
  ) {
    i.yaw = m.aim;
    i.pitch = m.tilt;
    i.act = "A";
    return;
  }
  if (pro) {
    if (m.recalc <= g.tick) {
      m.recalc = g.tick + (top ? (ranged ? 7 : 10) : 15);
      const desired = ranged
        ? !gait[q.a].speed
          ? top
            ? 16
            : 14
          : Math.min(top ? 10 : 6, w.range * 0.55)
        : w.range - 1.44;
      m.strafe = d < 24 ? position(g, p, q, desired, m.step) : undefined;
    }
    if (m.strafe !== undefined) {
      const v = dir(m.strafe);
      i.x = v.x;
      i.z = v.z;
    }
    if (top && !ranged) spacing(g, p, q, i, o, m.motion);
    if (top) crossfire(g, p, q, i);
  }
  if (top && specialist(g, p, q, i, o, m.aim, m.tilt, d)) return;
  if (i.act === "F") return;
  const active = g.fx.find(
    (f) => f.owner === p.id && f.kind.startsWith("cast") && f.kind !== "castA" && f.life > 0.14,
  );
  if (
    m.plan &&
    ((g.tick < m.until && g.tick - m.issued < 11) || (active && active.kind === "cast" + m.plan.k))
  ) {
    i.act = undefined;
    if (!throwRange[p.a + m.plan.k]) {
      place(g, p, q, o, i, m.plan);
      i.act = undefined;
    } else {
      i.yaw = m.aim;
      i.pitch = m.tilt;
    }
    return;
  }
  if (
    window &&
    g.tick - m.issued >= comboGap &&
    p.t.lock < 0.27 &&
    !p.t.bind &&
    !p.t.spin &&
    !p.t.rush &&
    !p.t.block &&
    !p.t.dodge &&
    Math.abs(wrap(yaw - m.aim)) < 0.2
  ) {
    const action = chain(g, p, q);
    const highValue =
      action &&
      (action.k === "R" ||
        action.k === "A" ||
        p.t.again ||
        (p.a === 0 && action.k === "Q") ||
        (p.a === 8 && q.t.wet) ||
        (p.a === 4 && q.t.hooked) ||
        (p.a === 22 && action.k === "E") ||
        (p.a === 25 && action.k === "Q") ||
        (p.a === 16 && q.t.poison) ||
        (p.a === 28 && q.doom >= 3));
    const commit =
      top && !ranged
        ? !!highValue ||
          !!(q.t.air || q.t.mute || q.t.root || q.t.lock > 0.36 || q.use) ||
          !inRange ||
          p.cd.A > 0.35
        : (!tempo || (highValue && !alreadySwinging)) &&
          !(ranged && d < 8 && q.hp < 0.25 * q.max && p.cd.A < 0.25);
    if (action && commit && place(g, p, q, o, i, action)) {
      m.issued = g.tick;
      m.plan = action;
      m.until =
        g.tick + Math.ceil((action.k === "A" ? w.chain[0].wind : agents[p.a].skills[action.k].wind) * 60);
      return;
    }
  }
  if (top) reserve(g, p, q, d, i);
  if (
    skill &&
    !(p.a === 26 && i.act === "R") &&
    !p.t.again &&
    pro &&
    (tempo || [0, 13, 19, 22, 26].includes(p.a))
  )
    i.act = undefined;
  if (i.act === "Q" || i.act === "E" || i.act === "R") return;
  if (k < 2) return;
  i.yaw = m.aim;
  i.pitch = m.tilt;
  if (k < 4) return;
  if (i.act === "B" || i.act === "D") i.act = undefined;
  const reach = dist(o, point);
  if (pro && m.strafe !== undefined) {
    if (ranged && d > 15 && p.cd.A < 0.15 && p.cd.A > 0.03) i.x = i.z = 0;
    if (!ranged && d > w.range + 1.8 && d < 8.4 && gait[q.a].speed && !p.cd.D && !q.t.block) {
      const v = dir(yaw);
      i.x = v.x;
      i.z = v.z;
      i.act = "D";
      return;
    }
  } else if (ranged && d < Math.min(w.range, 24)) {
    const wanted = gait[q.a].speed ? Math.min(13, w.range * 0.54) : Math.min(19, w.range * 0.76);
    footwork(g, p, q, i, m, d, wanted);
    if (d > 12 && p.cd.A <= 0.23 && p.cd.A > 0.045) i.x = i.z = 0;
  } else if (!ranged && d < 10) {
    const chase = dir(yaw);
    if (reach > w.range - 0.85) {
      i.x = chase.x;
      i.z = chase.z;
    } else footwork(g, p, q, i, m, d, w.range - 0.95);
    if (d > w.range + 1.4 && d < 8.5 && !p.cd.D && !q.t.block && gait[q.a].speed) {
      i.act = "D";
      return;
    }
  }
  const ready = p.cd.A < 0.24 && p.t.lock < 0.23;
  const safe = q.t.safe > lag + fly || q.t.stance || (q.t.block > lag - 0.01 + fly + swing.wind && swing.block);
  if (safe || Math.abs(wrap(yaw - m.aim)) > 0.16 || reach > w.range + (ranged ? 0 : 0.35)) {
    i.act = undefined;
    return;
  }
  if (ready && window) i.act = "A";
}
