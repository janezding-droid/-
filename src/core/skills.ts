import { marks } from "../config/core";
import type { Game } from "./game";
import { agents, areaOf, gait, Qcd, spread, throwRange, SIEGE } from "../config/agents";
import { P, V, Effect, angle, body, chest, dir, dist, dist3, eye, lift, near, offset, wrap, EYE } from "./model";
import { bulwark, cut, guard, hit, heal, launch, push } from "./hit";
import { shift } from "./move";
import { has } from "../config/shop";
import { bearing } from "../ai/path";
import { blocked, clear, floorAt, ray, sight } from "./world";
import { can, ends, inert, inked, release as unleash, span, steps, swung } from "./street";
import { crowd } from "./mirage";
import { dent, isBuild, raze, reached, swept } from "./streetkit";
export function add(g: Game, p: P, kind: string, v: V, r: number, life: number, damage = 0, b = false, speed = 0, yaw = p.yaw, wait = 0, pitch = 0) {
  const e: Effect = { kind, x: v.x, y: v.y, z: v.z, yaw, pitch, r, life, damage, b, speed, owner: p.id, hp: 0, hits: [], stage: 0, time: 0, wait, period: 0, vy: 0 };
  g.fx.push(e);
  return e;
}
/** 視線射向真實地面或高台的落點。預覽與施放共用此函式，兩者必定一致。 */
export function aimPoint(p: P, key: string, fx: Effect[], yaw = p.yaw, pitch = p.pitch): V {
  const max = throwRange[key] ?? 0, o = eye(p), d = dir(yaw, pitch), flat = Math.max(0.05, Math.hypot(d.x, d.z)), h = ray(o, d, max / flat, fx);
  const back = h.hit ? (h.n.y > 0.5 ? 0 : 0.5) : 0, t = Math.max(0, h.t - back / flat), v = { x: o.x + d.x * t, y: o.y + d.y * t, z: o.z + d.z * t };
  // 落在牆面或空中時垂直投影到下方最近的地面
  if (!h.hit || h.n.y <= 0.5) v.y = floorAt(v.x, v.z, v.y, fx, 0.05, 0.05);
  return v;
}
/** 右鋭大招的鎖定對象：準星附近、看得見、二十二公尺內 */
export function prey(g: Game, p: P, yaw = p.yaw, pitch = p.pitch) {
  let best: P | undefined, s = 0.42;
  for (const q of g.ps) {
    if (q.dead || q.team === p.team || q.t.safe || (q.t.cloak && dist3(p, q) > 5) || dist3(p, q) > 22) continue;
    const a = Math.hypot(wrap(angle(p, q) - yaw), (lift(eye(p), chest(q)) - pitch) * 0.6); if (a < s && sight(p, q, g.fx)) { s = a; best = q; }
  }
  return best;
}
/** 瞬移到目標面前；四周被擋時改找最近的空位 */
function appear(g: Game, p: P, q: P) {
  const base = angle(q, p);
  for (const r of [1.7, 1.3, 2.1]) for (const a of [0, 0.5, -0.5, 1, -1, 1.7, -1.7, 2.5, -2.5, 3.14]) {
    const v = offset(q, base + a, r), y = floorAt(v.x, v.z, q.y + 0.3, g.fx); if (Math.abs(y - q.y) > 1.2 || blocked(v.x, y, v.z, g.fx) || !clear({ ...v, y: y + 1 }, chest(q), g.fx)) continue;
    Object.assign(p, { x: v.x, y, z: v.z, vx: 0, vy: 0, vz: 0, ground: true }); break;
  }
  p.yaw = angle(p, q); p.pitch = 0; g.emit("blink", p);
}
/** 靈鷹轉向：限制角速度，只能改方向不能停下 */
export function steer(f: Effect, yaw: number, pitch: number, dt: number) { const m = 2.8 * dt, a = wrap(yaw - f.yaw); f.yaw = wrap(f.yaw + Math.max(-m, Math.min(m, a))); f.pitch += Math.max(-m, Math.min(m, Math.max(-1.1, Math.min(1.1, pitch)) - f.pitch)); }
/** 施放；條件不足（例如沒有可鎖定的目標）時回傳 false，不消耗資源 */
export function cast(g: Game, p: P, k: "A" | "Q" | "E" | "R") {
  const t = p.t, aimed = p.a === 0 && k === "R" ? prey(g, p) : undefined;
  if (p.a === 0 && k === "R") { if (!aimed) return false; p.prey = aimed.id; }
  if (p.a > 12 && k !== "A" && !can(g, p, k)) return false;
  t.safe = 0; t.cloak = 0; t.combat = g.r.combat;
  if (k === "A") {
    const w = gait[p.a], n = t.chain ? p.combo % w.chain.length : 0, b = w.chain[n], q = (t.buff ? 0.8 : 1) * (t.flow ? 0.75 : 1) * (t.haste ? 0.5 : t.frenzy ? 1 / 1.4 : 1);
    p.cd.A = b.gap * q * (g.r.core ? (marks[p.a]?.gap ?? 1) : 1); t.lock = b.wind + 0.05; t.chain = b.gap + 0.45;
    p.stage = n; p.combo = n + 1; p.anim = "Attack_" + ((w.chain.length > 1 ? n : 0) + 1);
    g.emit("swing", p, p, n, k);
    const f = add(g, p, "castA", p, 0.3, b.wind, b.damage * (t.bare ? 0.55 : 1), b.block);
    f.stage = n;
    return true;
  }
  const s = agents[p.a].skills[k];
  p.st.cast["QER".indexOf(k)]++;
  if (!g.r.core) p.cd[k] = s.cd;
  else if (k === "Q") { p.load--; p.cd.Q = Qcd[p.a]; } else if (k === "E") p.cd.E = s.cd; else p.orb = 0;
  const wind = s.wind + inked(g, p, k); // 站在墨漬裡施法會變慢
  t.lock = wind + 0.12;
  p.anim = { Q: "Skill_Q", E: "Skill_E", R: "Ult_Cast" }[k];
  if (has(p, "overload")) { t.charge = 4; p.cd.A = 0; }
  g.emit(k === "R" ? "ult" : "warn", p, p, 0, k);
  const key = p.a + k, target = key in throwRange;
  add(g, p, "cast" + k, target ? aimPoint(p, key, g.fx) : p, areaOf[key] ?? 1, wind, s.damage, s.blockable).stage = p.a;
  return true;
}
function release(g: Game, p: P, f: Effect) {
  const k = f.kind.slice(-1), y = p.yaw, u = p.pitch, n = f.damage, b = f.b, o = eye(p);
  o.y -= 0.08;
  const bolt = (kind: string, r: number, speed: number, range: number, d = n, block = b, yaw = y, pitch = u, wait = 0) => add(g, p, kind, o, r, range / speed, d, block, speed, yaw, wait, pitch);
  const field = (kind: string, v: V, r: number, t: number, d = n, block = b) => add(g, p, kind, v, r, t, d, block, 0, y, 0, u);
  const ground = (v: V) => ({ ...v, y: floorAt(v.x, v.z, p.y + 0.3, g.fx, 0.5) });
  if (k === "A") {
    p.st.shot++;
    const w = gait[p.a], kind = "basic";
    if (!w.speed) { field(kind, p, span(g, p, w.range), 0.12).stage = f.stage; swung(g, p); }
    else {
      // 移動中開火會散射：在圓錐內均勻分布
      const m = spread(p.a, p.vx, p.vz, p.ground), q = m ? Math.sqrt(g.rand()) * m : 0, c = m ? g.rand() * 6.2832 : 0;
      const e = bolt(kind, w.r, w.speed, w.range, n, b, y + (Math.cos(c) * q) / Math.max(0.3, Math.cos(u)), u + Math.sin(c) * q); e.stage = f.stage; if (p.a === 3) e.vy = 2.2; }
    return;
  }
  const line = (kind: string, yaw: number, n0: number, count: number, gap: number, wait: number, r: number, t: number, pass: boolean) => { for (let j = 0; j < count; j++) { const v = ground(offset(p, yaw, n0 + j * gap)); if (!pass && !clear({ ...o, y: p.y + 0.9 }, { ...v, y: v.y + 0.9 }, g.fx)) break; const e = field(kind, v, r, t); e.wait = 0.001 + j * wait; e.yaw = yaw; e.stage = j; } };
  if (p.a > 12) return unleash({ g, p, f, n, b, y, u, o, bolt, field, ground }, k as "Q");
  switch (p.a + k) {
    case "6Q": field("ember", p, 1, 0.55); break;
    case "6E": p.vy = 8.2; p.ground = false; p.t.rush = 0.7; { const d = dir(y); p.vx = d.x * 10.5; p.vz = d.z * 10.5; } field("leap", p, 0.8, 1.6); break;
    case "6R": p.t.spin = 3; field("cyclone", p, 4.5, 3); break;
    case "7Q": { const e = bolt("hawk", 0.6, 13, 130); e.hp = 100; p.t.scout = 10.2; p.t.safe = 10.2; g.emit("scout", p); break; }
    case "7E": field("smoke", f, 4.2, 7); break;
    case "7R": field("flock", f, 5.5, 3.2); break;
    case "8Q": add(g, p, "wave", ground(offset(p, y, 1)), 1.9, 18 / 15, n, b, 15); break;
    case "8E": { const d = dir(y); p.vx = d.x * 25; p.vz = d.z * 25; p.t.rush = 0.36; field("surge", p, 1.7, 0.36); break; }
    case "8R": add(g, p, "tide", ground(offset(p, y, 2)), 3.4, 30 / 13, n, b, 13); break;
    case "9Q": bolt("flare", 0.2, 22, 15).vy = 3; break;
    case "9E": for (const q of g.ps) if (!q.dead && q.team === p.team && dist(p, q) < 8) { guard(g, q, 50, 5); q.t.halo = 5; q.halo = p.id; p.st.heal += 20; g.emit("aegis", q); } field("corona", p, 8, 0.8); break;
    case "9R": field("sunfall", f, 4.6, 4.6); break;
    case "10Q": { const own = g.fx.filter((e) => e.owner === p.id && e.kind === "seal"); if (own.length > 2) own[0].life = 0; field("seal", f, 2.2, 60).hp = 30; break; }
    case "10E": {
      const from = { x: p.x, y: p.y, z: p.z }; let v: V = f;
      for (let j = 0; j < 12 && blocked(v.x, v.y, v.z, g.fx, 0.45); j++) { const m = 1 - (j + 1) / 12; v = { x: p.x + (f.x - p.x) * m, y: f.y, z: p.z + (f.z - p.z) * m }; v.y = floorAt(v.x, v.z, Math.max(f.y, p.y) + 0.3, g.fx); }
      field("glyph", from, 1.4, 0.8); if (!blocked(v.x, v.y, v.z, g.fx, 0.42)) { p.x = v.x; p.y = v.y; p.z = v.z; p.vy = 0; p.ground = false; } field("glyph", p, 1.4, 0.8); p.t.haste = 3; g.emit("blink", p); break;
    }
    case "10R": field("bagua", f, 6.5, 5); break;
    case "11Q": {
      // 前方有被靈狼咬中的敵人時，衝鋒距離延長到二十公尺
      const d = dir(y), far = g.ps.some((q) => !q.dead && q.team !== p.team && q.t.prey && dist(p, q) < 21 && Math.abs(wrap(angle(p, q) - y)) < 0.35) ? 20 : 15;
      p.vx = d.x * 23; p.vz = d.z * 23; p.t.rush = far / 23; field("charge", p, 1.6, far / 23); break;
    }
    case "11E": field("howl", p, 9, 0.8); for (const q of g.ps) if (!q.dead && dist(p, q) < 9 && Math.abs(q.y - p.y) < 3) { if (q.team === p.team) { q.t.speed = 5; q.t.buff = 5; if (q === p && p.st.lone) { p.t.swift = p.t.frenzy = 5; p.t.speed = 0; } } else if (sight(p, q, g.fx)) q.t.slow = 1.8; } break;
    case "11R": for (const j of [-1, 0, 1]) { const e = add(g, p, "wolf", ground(offset(p, y + j * 0.6, 1.4)), 0.9, 4.5, n, b, 12, y + j * 0.4); e.stage = j + 1; } break;
    case "12Q": field("bramble", f, 3.6, 10); break;
    case "12E": p.t.cloak = 4; field("glade", p, 1.6, 0.8); break;
    case "12R": line("roots", y, 3, 13, 2.5, 0.07, 1.7, 0.42, true); break;
    case "0Q": field("whip", p, 6.4, 0.24); break;
    case "0E": bolt("ring", 0.55, 24, 70, n, true); break;
    case "0R": { const q = g.ps[p.prey]; if (!q || q.dead) break; appear(g, p, q); p.t.bind = p.t.ward = 2.1; field("flurry", p, 4.2, 2.1); break; }
    case "1Q": field("swords", p, 3.4, 2.6); break;
    case "1E": { const e = add(g, p, "ram", p, 2.1, 24 / 17, n, b); p.t.rush = 24 / 17; e.vy = 0; break; }
    case "1R": { let shared: number[] | undefined; for (let j = 0; j < 4; j++) { const e = field("quake", ground(offset(p, y + (j * Math.PI) / 2, 4.6)), 4.7, 0.38); if (shared) e.hits = shared; else shared = e.hits; } break; }
    case "2Q": {
      const own = g.fx.filter((e) => e.owner === p.id && e.kind === "tower" && e.life > 0); if (own.length > 1) own[0].life = 0;
      const v = ground(offset(p, y, 1.5));
      field("tower", blocked(v.x, v.y, v.z, g.fx, 0.4, 1, 0.3) ? { ...p } : v, 0.7, 30).hp = 120;
      break;
    }
    case "2E": field("barrel", f, 0.6, 5).hp = 35; break;
    case "2R": field("siege", p, 1, 14); break;
    case "3Q":
      field("spike", p, 5.4, 0.2);
      for (let j = -2; j <= 2; j++) { const v = ground(offset(p, y + j * 0.36, 3.1)); if (!blocked(v.x, v.y, v.z, g.fx, 0.5, 2, 0.5) && !g.ps.some((q) => !q.dead && dist3(q, v) < 1.2)) field("wall", v, 0.6, 5.5); }
      break;
    case "3E": add(g, p, "meteor", ground(offset(p, y, 1)), 0.95, 34 / 17, n, b, 17); break;
    case "3R": field("spikes", f, 6, 2.6); break;
    case "4Q": field("net", f, 4.2, 2.2); break;
    case "4E": for (let j = 0; j < 3; j++) bolt(j === 2 ? "chime" : "sound", 1 + j * 0.45, 26, 34, [23, 31, 46][j], b, y, u, j * 0.24).stage = j; break;
    case "4R": field("void", f, 1, 3.5); break;
    case "5Q": field("flag", p, 6, 5); break;
    case "5E": field("sanctum", f, 5.4, 4.5); break;
    case "5R": field("stasis", f, 5.4, 3.5);
  }
}
/** 一次結算的範圍技能 */
const blasts = ["slam", "blast", "lava", "quake", "roots", "hawkblast", "dragonblast"];
const piercing = ["wave", "tide", "dragon", "sound", "chime"];
function destroy(g: Game, f: Effect, p: P, q: P, n: number, melee: boolean) {
  void melee; void isBuild;
  if (f.kind !== "hawk") return dent(g, f, p, n);
  f.hp -= n; if (f.hp <= 0) { f.life = 0; land(g, q, f); }
}
/** 貼地招式：沿地形起伏推進，遇牆停下 */
export function roll(g: Game, p: P, f: Effect, dt: number) {
  const v = offset(f, f.yaw, f.speed * dt);
  if (blocked(v.x, f.y, v.z, g.fx, 0.35, 0.9, 0.65)) return false;
  const y = floorAt(v.x, v.z, f.y, g.fx, 0.65);
  f.x = v.x; f.z = v.z; f.y = Math.max(y, f.y - 9 * dt);
  return true;
}
function projectile(g: Game, p: P, f: Effect, dt: number) {
  const crawl = ["meteor", "wave", "tide", "wolf"].includes(f.kind), steps = crawl ? 1 : Math.max(1, Math.ceil((f.speed * dt) / 0.7)), h = dt / steps;
  for (let s = 0; s < steps && f.life > 0; s++) {
    if (f.kind === "wolf" && f.period <= 0) {
      const q = near(f, g.ps.filter((a) => !a.dead && a.team !== p.team && !a.t.cloak && dist(a, f) < 30)); f.period = 0.1;
      if (q) { const w = bearing(f, q) - f.yaw, a = Math.atan2(Math.sin(w), Math.cos(w)); f.yaw += Math.max(-0.5, Math.min(0.5, a)); }
    }
    if (f.kind === "dragon") {
      // 小幅偏折：朝前方小夾角內最近的敵人修正，每秒最多約四十度
      const q = near(f, g.ps.filter((a) => !a.dead && a.team !== p.team && !a.t.cloak && !f.hits.includes(a.id) && dist3(a, f) < 30 && Math.abs(wrap(angle(f, a) - f.yaw)) < 0.16)), m = 0.7 * h * (f.speed / 62);
      if (q) { f.yaw += Math.max(-m, Math.min(m, wrap(angle(f, q) - f.yaw))); f.pitch += Math.max(-m, Math.min(m, lift(f, chest(q)) - f.pitch)); }
    }
    if (crawl) { if (!roll(g, p, f, h)) { if (f.kind === "meteor") molten(g, p, f); if (f.kind === "wolf") f.yaw += 0.7; else f.life = 0; } }
    else {
      const d = dir(f.yaw, f.pitch), v = { x: d.x * f.speed, y: d.y * f.speed + f.vy, z: d.z * f.speed }, l = Math.hypot(v.x, v.y, v.z);
      if ((f.kind === "basic" && p.a === 3) || f.kind === "flare") f.vy -= 11 * h; else if (f.kind === "basic" && p.a === 12) f.vy -= 4 * h;
      const w = ray(f, { x: v.x / l, y: v.y / l, z: v.z / l }, l * h, g.fx);
      f.x += (v.x / l) * w.t; f.y += (v.y / l) * w.t; f.z += (v.z / l) * w.t;
      if (w.hit) {
        if (f.kind === "ring" && f.stage++ < 5) {
          const k = 2 * (d.x * w.n.x + d.y * w.n.y + d.z * w.n.z), o = { x: d.x - k * w.n.x, y: d.y - k * w.n.y, z: d.z - k * w.n.z };
          f.yaw = Math.atan2(o.x, -o.z); f.pitch = Math.asin(Math.max(-1, Math.min(1, o.y))); f.damage *= 1.2; f.hits = [];
          f.x += w.n.x * 0.05; f.y += w.n.y * 0.05; f.z += w.n.z * 0.05;
          g.emit("ricochet", p, p, 0, f.kind, f);
          continue;
        }
        f.life = 0; g.emit("impact", p, p, 0, f.kind, f);
      }
    }
    strike(g, p, f);
    if (f.kind === "hawk" && f.stage === 9) f.life = 0;
  }
  if (f.kind === "tide" && f.period <= 0 && f.life > 0) { add(g, p, "stream", { x: f.x, y: f.y, z: f.z }, 3.4, 3); f.period = 0.22; }
  if (f.kind === "meteor" && f.period <= 0 && f.life > 0) { add(g, p, "fire", f, 1, 3, 10); f.period = 0.13; }
  if (f.life <= 0) {
    ends[f.kind]?.(g, p, f);
    if (f.kind === "hawk") land(g, p, f);
    if (f.kind === "dragon") spent(g, p, f);
    if (f.kind === "flare") {
      g.emit("flash", p, p, 0, "Q", f); add(g, p, "dazzle", f, 3, 0.3);
      for (const q of g.ps) { if (q.dead || q.a === 9 || (q.team === p.team && q !== p)) continue; const d = dist3(eye(q), f), v = dir(q.yaw, q.pitch), e = eye(q), c = ((f.x - e.x) * v.x + (f.y - e.y) * v.y + (f.z - e.z) * v.z) / (d || 1); if (d < 28 && c > 0.2 && clear(e, { ...f, y: f.y + 0.05 }, g.fx)) { q.t.blind = 1.9 * (1 - d / 60); if (q !== p) { q.assist[p.id] = g.tick; g.emit("blinded", p, q); p.cd.E = 0; p.t.tag = 12; } } }
    }
    if (f.kind === "meteor") for (const a of [-0.65, 0, 0.65]) add(g, p, "shard", { ...f, y: f.y + 0.7 }, 0.35, 0.6, 18, true, 15, f.yaw + Math.PI + a);
    if (f.kind === "basic" && p.a === 3) add(g, p, "splash", f, 2.6, 0.14, 27, false).hits.push(...f.hits);
  }
}
/** 熔岩撞上自己的岩牆：炸碎岩牆，向前噴出扇形破片並留下強化火區 */
function molten(g: Game, p: P, f: Effect) {
  const w = near(f, g.fx.filter((w) => w.kind === "wall" && w.owner === p.id && w.life > 0 && dist(w, f) < 2)); if (!w) return; // 取最近的一面，否則正中的牆會留著擋住熔岩
  for (const o of g.fx) if (o.kind === "wall" && o.owner === p.id && dist(o, w) < 1.6) o.life = 0;
  add(g, p, "lava", { ...f }, 6, 0.24, 65, false, 0, f.yaw); add(g, p, "fire", offset(f, f.yaw, 2.6), 3.2, 4, 14); g.emit("boom", p, p, 0, "meteor", f);
}
/** 靈鷹結束：引爆、回到本體並短暫無敵 */
function land(g: Game, p: P, f: Effect) { add(g, p, "hawkblast", { ...f, y: f.y - 0.6 }, 4, 0.16, f.damage || 40); g.emit("impact", p, p, 0, "hawk", f); if (!p.dead) { p.t.scout = 0; p.t.safe = 1; p.t.lock = 0.3; } }
/** 巨弩結算：沒命中任何人就記一次失手，用完失手次數時引爆末發 */
function spent(g: Game, p: P, f: Effect) {
  const s = g.fx.find((e) => e.kind === "siege" && e.owner === p.id && e.life > 0); if (f.hits.some((h) => h >= 0) || !s) return;
  if (++s.stage >= SIEGE.miss) { s.life = 0; add(g, p, "dragonblast", f, 2.6, 0.16, 45); g.emit("boom", p, p, 0, "dragon", f); }
}
/** 引爆炸藥桶；strong 為被十字弩射中的強化版 */
function boom(g: Game, p: P, f: Effect, strong: boolean) {
  f.life = 0; const r = strong ? 6.5 : 4; add(g, p, "blast", f, r, 0.16, strong ? 105 : 75).stage = strong ? 2 : 1; add(g, p, "fire", f, r * 0.8, 3, 15); g.emit("boom", p, p, strong ? 1 : 0, "barrel", f);
  for (const w of g.fx) if (w.kind === "barrel" && w !== f && w.life > 0 && w.owner === p.id && dist3(f, w) < r) boom(g, p, w, strong);
}
function strike(g: Game, p: P, f: Effect) {
  if (f.kind === "flare") return;
  if (f.kind === "hawk") { if (g.ps.some((q) => !q.dead && q.team !== p.team && !q.t.safe && body(q, f) < f.r + 0.4)) f.life = 0; return; }
  if (p.a === 2 && (f.kind === "basic" || f.kind === "dragon")) for (const e of g.fx) if (e.kind === "barrel" && e.owner === p.id && e.life > 0 && dist3(f, { ...e, y: e.y + 0.55 }) < 0.85 + f.r) { boom(g, p, e, true); if (f.kind === "basic") { f.life = 0; return; } }
  if (p.a === 29 && f.kind === "basic" && f.stage !== 7 && g.fx.some((e) => e.kind === "snarenet" && e.owner === p.id && e.life > 0 && reached(e, f, f.r))) { f.stage = 7; g.emit("ricochet", p, p, 0, "netarrow", f); }
  const low = ["meteor", "wave", "tide", "wolf"].includes(f.kind), c = low ? { ...f, y: f.y + 0.8 } : f;
  for (const e of g.fx) {
    const q = g.ps[e.owner];
    if (e.life <= 0 || e === f || q.team === p.team) continue;
    if (["swords", "void"].includes(e.kind) && dist3(c, { ...e, y: e.y + 1.1 }) < e.r) {
      if (e.kind === "swords" && f.kind !== "reflect") { const m = chest(p); add(g, q, "reflect", c, 0.4, 1.6, 44, true, 34, angle(c, m), 0, lift(c, m)); g.emit("ricochet", q, q, 0, "reflect", c); bulwark(g, q); }
      f.life = 0;
      return;
    }
    if (e.hp > 0 && reached(e, c, f.r)) { destroy(g, e, p, q, f.damage, false); f.life = 0; g.emit("impact", p, p, 0, f.kind, c); return; }
  }
  for (const q of g.ps) {
    if (q.dead || q.team === p.team || f.hits.includes(q.id) || body(q, c) > f.r + 0.4) continue;
    const ok = hit(g, p, q, f.damage, f.b, f.kind, ((f.kind === "basic" && p.a !== 3) || f.kind === "dragon") && c.y > q.y + 1.42);
    f.hits.push(q.id);
    if (f.kind === "bolt") add(g, p, "blast", q, 2.2, 0.14, 8).hits.push(q.id);
    if (f.kind === "ring" && ok && f.stage++ < 5) {
      const n = near(f, g.ps.filter((a) => !a.dead && a.team !== p.team && a !== q && dist(a, f) < 16));
      if (n) { f.yaw = angle(f, n); f.pitch = lift(f, chest(n)); } else f.yaw += Math.PI;
      f.damage *= 1.2; f.hits = [q.id];
      break;
    }
    if (!piercing.includes(f.kind)) { f.life = 0; break; }
  }
}
/** 鑫鎧的山崩與勇智的突襲：本體向前推進。山崩把人撞飛（撞牆加重），突襲把沿途的人一併推走 */
function barge(g: Game, p: P, f: Effect, dt: number) {
  const ram = f.kind === "ram", v = ram ? 17 : 23, d = dir(ram ? p.yaw : f.yaw), went = Math.hypot(p.vx, p.vz), crush = (q: P) => { if (hit(g, p, q, 50, false, "crush")) { launch(g, p, q, 1.1); g.emit("impact", p, q, 0, "crush", chest(q)); } };
  const end = () => { f.life = 0; p.t.rush = 0; p.vx *= 0.25; p.vz *= 0.25; };
  if (p.t.air || p.t.mute || (f.time > 0.12 && went < v * 0.35)) end(); else { p.vx = d.x * v; p.vz = d.z * v; }
  if (ram) for (const w of g.fx) if (w.kind === "wall" && w.life > 0 && dist(w, offset(p, p.yaw, 1)) < 2.7) { w.life = 0; f.stage = 1; for (const q of g.ps) if (!q.dead && q.team !== p.team && dist(q, w) < 3 && !f.hits.includes(500 + q.id)) { f.hits.push(500 + q.id); crush(q); } }
  for (const q of g.ps) {
    if (q.dead || q.team === p.team) continue;
    if (!ram && f.hits.includes(q.id)) { shift(q, d.x * went * dt, d.z * went * dt, g.fx); q.t.air = Math.max(q.t.air, 0.1); q.vx = q.vz = 0; if (f.life <= 0) launch(g, p, q, 0.6); continue; }
    if (f.hits.includes(q.id) || f.hits.includes(-10 - q.id) || !within(f, q) || (dist(p, q) > 0.8 && Math.cos(angle(p, q) - f.yaw) < 0)) continue;
    const ok = hit(g, p, q, f.damage, f.b, f.kind); f.hits.push(ok ? q.id : -10 - q.id);
    if (!ok) { if (q.t.counter) end(); continue; }
    if (!ram) { if (f.hits.filter((h) => h >= 0).length === 1) cut(p, 3); if (f.life <= 0) launch(g, p, q, 0.6); continue; }
    // 往前推三公尺，中途被擋下就是撞牆
    const x = q.x, z = q.z; shift(q, d.x * 3, d.z * 3, g.fx); if (Math.hypot(q.x - x, q.z - z) < 2.4) crush(q); else launch(g, p, q, 0.55);
  }
  if (f.life <= 0) end();
}
/** 右鋭大招：五段連斬，前四刀只砍面前，最後一刀追上目標必中 */
function flurry(g: Game, p: P, f: Effect) {
  const q = g.ps[p.prey], stop = () => { f.life = 0; p.t.bind = p.t.ward = 0; p.prey = -1; };
  if (p.t.air) return stop();
  p.t.lock = Math.max(p.t.lock, 0.12);
  if (f.stage < 4 && f.time >= 1 + f.stage * 0.2) {
    const n = f.stage++ ? 40 : 80; g.emit("slash", p, p, f.stage, "flurry");
    for (const e of g.ps) if (!e.dead && e.team !== p.team && within(f, e) && (dist(p, e) < 0.6 || Math.cos(angle(p, e) - p.yaw) > 0.45) && sight(p, e, g.fx)) hit(g, p, e, n, false, "flurry");
  } else if (f.stage === 4 && f.time >= 1.8) {
    f.stage = 5; if (q && !q.dead && !q.t.safe && dist3(p, q) < 40) { appear(g, p, q); hit(g, p, q, 100, false, "finale"); } g.emit("slash", p, p, 5, "flurry"); f.life = Math.min(f.life, 0.25); p.t.bind = p.t.ward = 0.2;
  }
}
/** 立體範圍：同一樓層才算命中，避免隔層傷害 */
const within = (f: Effect, q: V, tall = 2.5) => dist(f, q) <= f.r && q.y > f.y - 1.5 && q.y < f.y + tall;
export function update(g: Game, dt: number) {
  for (const f of [...g.fx]) {
    if (f.life <= 0) continue;
    if (f.wait > 0) {
      f.wait -= dt;
      // 連發彈體在離膛瞬間才鎖定當下視線
      if (f.wait <= 0 && f.speed && !steps[f.kind]) { const p = g.ps[f.owner]; if (p.dead) f.life = 0; else { Object.assign(f, eye(p)); f.y -= 0.08; f.yaw = p.yaw; f.pitch = p.pitch; g.emit("shot", p, p, f.stage, f.kind); } }
      continue;
    }
    const p = g.ps[f.owner], k = f.kind;
    f.life -= dt; f.time += dt; f.period -= dt;
    if (k.startsWith("cast")) {
      if (p.dead || (p.t.mute && !p.t.rally) || p.t.air) { f.life = 0; continue; }
      if (!(p.a + k.slice(-1) in throwRange)) { f.x = p.x; f.y = p.y; f.z = p.z; f.yaw = p.yaw; }
      if (f.life <= 0) { release(g, p, f); g.emit("release", p, p, f.stage, k.slice(-1)); }
      continue;
    }
    if (steps[k]) { steps[k](g, p, f, dt); continue; }
    if (f.speed) { projectile(g, p, f, dt); continue; }
    if (k === "smoke") {
      for (const q of g.ps) if (!q.dead && f.time > 0.3 && within(f, q, 3.4)) { if (q === p) q.t.speed = Math.max(q.t.speed, 1.6); else if (q.team !== p.team) { if (!q.t.mark) g.emit("mark", p, q); q.t.mark = Math.max(q.t.mark, 5); } }
      continue;
    }
    if (["wall", "gate", "dazzle", "glyph", "pillar"].includes(k) || inert.includes(k)) continue;
    if (k === "stream") { if (!p.dead && within(f, p, 1.4)) p.t.stream = 0.15; continue; }
    const worn = ["corona", "howl", "glade", "leap", "surge", "charge", "ram", "flurry", "cyclone", "siege"].includes(k);
    if (worn) { if (p.dead) { f.life = 0; continue; } f.x = p.x; f.y = p.y; f.z = p.z; }
    if (k === "corona" || k === "howl" || k === "glade") continue;
    if (k === "leap") {
      if (p.ground && f.time > 0.15) {
        f.life = 0; p.t.rush = 0; p.vx = p.vz = 0; const lit = g.fx.filter((e) => e.kind === "fire" && e.owner === p.id && e.life > 0 && dist(e, p) < e.r + 1.2);
        for (const e of lit) e.life = 0; add(g, p, "slam", p, 4.4, 0.2, f.damage + (lit.length ? 45 : 0)).stage = lit.length ? 1 : 0; g.emit("slam", p); if (lit.length) g.emit("boom", p, p, 0, "slam", p);
      }
      continue;
    }
    if (k === "ram" || k === "charge") { barge(g, p, f, dt); continue; }
    if (k === "flurry") { flurry(g, p, f); continue; }
    if (k === "cyclone") {
      if (p.t.air || p.t.mute) { f.life = 0; p.t.spin = 0; continue; }
      p.t.combat = g.r.combat; p.t.root = p.t.slow = 0;
      if (f.period <= 1e-6 && f.stage < 10) { f.period += 0.3; if (f.stage++ % 2 === 0) add(g, p, "fire", { x: p.x, y: p.y, z: p.z }, 1.7, 2.5, 16); for (const q of g.ps) if (!q.dead && q.team !== p.team && within(f, q) && sight(p, q, g.fx)) hit(g, p, q, f.damage || 32, false, k); }
      continue;
    }
    if (k === "siege") {
      if (p.t.air || p.t.mute) continue; p.t.lock = Math.max(p.t.lock, 0.14);
      if (f.period <= 0) { f.period = SIEGE.gap; const o = eye(p); o.y -= 0.08; const e = add(g, p, "dragon", o, 1.1, 75 / 62, SIEGE.hit, false, 62, p.yaw, 0, p.pitch); e.stage = f.stage; const d = dir(p.yaw); p.vx -= d.x * 2.4; p.vz -= d.z * 2.4; g.emit("shot", p, p, f.stage, "dragon"); }
      continue;
    }
    if (k === "seal") {
      const q = f.time > 0.8 && g.ps.find((q) => !q.dead && q.team !== p.team && !q.t.dodge && within(f, q) && dist(f, q) < f.r);
      if (q) { f.life = 0; const e = add(g, p, "snare", f, 3, 1.7); e.hits = [q.id]; hit(g, p, q, f.damage, false, "seal"); q.t.mark = 3; q.t.root = 1.5; p.cd.E = 0; g.emit("snare", p, q); }
      continue;
    }
    if (k === "flag" || k === "swords") { if (p.dead) { f.life = 0; continue; } f.x = p.x; f.y = p.y; f.z = p.z; }
    if (k === "swords") continue;
    if (k === "tower") {
      const m = { ...f, y: f.y + 1.3 }, q = near(f, crowd(g).filter((q) => !q.dead && q.team !== p.team && dist3(q, f) < 20 && clear(m, chest(q), g.fx)));
      if (q && f.period <= 0) {
        for (let j = 0; j < 3; j++) add(g, p, "bolt", m, 0.22, 0.8, 16, true, 30, angle(f, q), 0.02 + j * 0.13, lift(m, chest(q))).hits = [];
        f.yaw = angle(f, q); f.period = 2.4;
      }
      continue;
    }
    if (k === "barrel") { if (f.life <= 0 || (f.time > 0.6 && g.ps.some((q) => !q.dead && q.team !== p.team && !q.t.safe && dist3(q, f) < 2))) boom(g, p, f, false); continue; }
    if (k === "decoy") { if (f.life <= 0) { add(g, p, "decoyburst", f, 3.2, 0.14, 34); g.emit("boom", p, p, 0, k, f); } continue; }
    if (k === "ember") f.r = 1 + f.time * 10;
    if (k === "sunfall") { const q = near(f, g.ps.filter((q) => !q.dead && q.team !== p.team && dist(q, f) < 9)); if (q && f.time > 0.9) { const a = angle(f, q), d = Math.min(dist(f, q), 1.7 * (q.t.blind ? 1.35 : 1) * dt); f.x += Math.sin(a) * d; f.z -= Math.cos(a) * d; } }
    if (k === "ember" && f.life <= 0) add(g, p, "fire", f, 2.6, 3, 16);
    if (k === "void") f.r = 1.1 + f.time * 1.45;
    if (k === "spikes") f.r = f.stage % 2 ? 3.6 : 6 - f.time * 0.6;
    const pulse = f.period <= 0;
    if (pulse) { f.period = { fire: 0.5, spikes: 0.5, flock: 0.4, sunfall: 0.45, bramble: 0.5 }[k] ?? 1; f.stage += ["basic", "whip", "quake", "spike", "roots", "slam", "blast"].includes(k) ? 0 : 1; }
    // 天鎖：試圖離開的人被拉回中心一次
    if (k === "net") for (const id of f.hits.filter((h) => h >= 0 && h < 1000)) { const q = g.ps[id]; if (q.dead || q.t.safe || dist(f, q) <= f.r || dist(f, q) > f.r + 6 || f.hits.includes(1000 + id) || f.life <= 0) continue; f.hits.push(1000 + id); const y = floorAt(f.x, f.z, f.y + 0.3, g.fx); if (!blocked(f.x, y, f.z, g.fx)) { Object.assign(q, { x: f.x, y, z: f.z, vx: 0, vz: 0 }); q.t.rush = q.t.dodge = 0; } hit(g, p, q, 25, false, "yank"); g.emit("snare", p, q); }
    if (k === "quake" && f.life <= 0) { if (!blocked(f.x, f.y, f.z, g.fx, 0.5, 1.6, 0.5)) add(g, p, "pillar", f, 0.5, 3.5); }
    const swing = k === "basic" || k === "whip" || k === "spike";
    if (swing) { f.x = p.x; f.y = p.y; f.z = p.z; if (pulse) for (const w of g.fx) if (w.hp > 0 && g.ps[w.owner].team !== p.team && (w.r > 1 || w.kind === "echo" ? swept(w, f, f.r - 0.4) : dist3(w, f) < f.r)) destroy(g, w, p, g.ps[w.owner], f.damage, true); }
    // 範圍技能也會波及構造物，每個效果結算一次
    if (blasts.includes(k) && !f.hits.includes(-999)) { f.hits.push(-999); raze(g, p, f, f.damage, (e) => swept(e, f, f.r)); }
    for (const q of g.ps) {
      if (q.dead || !within(f, q, k === "void" ? 5 : k === "basic" ? 3 : 2.6)) continue;
      const ally = q.team === p.team;
      if (k === "flag") {
        if (ally) { if (pulse) heal(g, q, 32, p); q.t.buff = 0.15; } else q.t.weak = 0.15;
        continue;
      }
      if (k === "stasis") {
        if (f.life <= 0) { if (ally) heal(g, q, f.damage * 0.55, p); else hit(g, p, q, f.damage * 0.7, false, k); }
        continue;
      }
      if (ally) continue;
      if (k === "snare") { q.t.slow = 0.2; if (!f.hits.includes(q.id)) { f.hits.push(q.id); q.t.root = Math.max(q.t.root, 0.7); } continue; }
      if (k === "flock") { q.t.slow = 0.2; q.t.mark = 1; if (pulse) hit(g, p, q, f.damage / 8, false, k); continue; }
      if (k === "bagua") { q.t.seal = 0.15; if (pulse && f.stage <= 5) hit(g, p, q, f.damage / 5, false, k); continue; }
      if (k === "sunfall") { if (pulse && f.time > 0.9) hit(g, p, q, f.damage / 8, false, k); continue; }
      if (k === "bramble") { q.t.slow = 0.2; if (pulse && q.y - f.y < 0.9) hit(g, p, q, f.damage / 10, false, k); continue; }
      if (k === "sanctum") {
        q.t.slow = 0.2; const fresh = !f.hits.includes(q.id) && f.time < 0.4;
        if (fresh) { f.hits.push(q.id); if (hit(g, p, q, f.damage, false, k) && push(g, q, f, 2.2) < 0.7) { q.t.root = Math.max(q.t.root, 1); g.emit("snare", p, q); } } else if (pulse) push(g, q, f, 1.7);
        continue;
      }
      if (k === "void") {
        q.t.jam = 0.06; push(g, q, f, -dt * 2.4);
        if (f.life <= 0) hit(g, p, q, f.damage * (q.t.mute || q.t.hooked ? 1 : Math.max(0.5, 1 - (dist(f, q) / f.r) * 0.5)), false, k); else if (pulse && f.time > 0.5) hit(g, p, q, 15, false, k);
        continue;
      }
      if (k === "fire" || k === "spikes") {
        // 離地跳躍可避開地面傷害
        if (pulse && q.y - f.y < 0.9 && (k === "fire" || f.stage <= 5)) hit(g, p, q, k === "fire" ? f.damage : f.damage / 5, false, k);
        continue;
      }
      if (k === "net" && f.hits.includes(q.id)) { push(g, q, f, -dt * 2.2); q.t.slow = 0.12; q.t.hooked = 0.12; continue; }
      if (f.hits.includes(q.id) || f.hits.includes(-10 - q.id)) continue;
      if (swing) {
        const o = { x: p.x, y: p.y + EYE, z: p.z }, d = dir(p.yaw, k === "basic" ? p.pitch : 0), m = { x: q.x, y: Math.max(q.y + 0.4, Math.min(q.y + 1.6, o.y + d.y * dist(o, q))), z: q.z }, l = dist3(o, m) || 1;
        const face = ((m.x - o.x) * d.x + (m.y - o.y) * d.y + (m.z - o.z) * d.z) / l;
        if (k !== "whip" && dist(o, q) > 0.6 && face < (k === "basic" ? 0.5 : 0.2)) continue;
        if (k === "basic" && l > f.r + 0.4) continue;
        if (k === "whip") { const a = angle(f, q) - p.yaw; if (Math.min(Math.abs(Math.sin(a)), Math.abs(Math.cos(a))) * dist(f, q) > 1.25) continue; }
        if (!sight(p, q, g.fx)) continue;
      } else if (k === "ember" && (dist(f, q) < f.r - 1.6 || !clear({ ...f, y: f.y + 0.9 }, chest(q), g.fx))) continue;
      else if (k === "lava" && Math.cos(angle(f, q) - f.yaw) < 0.5 && dist(f, q) > 0.6) continue;
      else if (["slam", "blast", "splash", "riposte", "decoyburst", "burst", "lava", "aura", "hawkblast", "dragonblast"].includes(k) && !clear({ ...f, y: f.y + 0.6 }, chest(q), g.fx) && dist(f, q) > 0.8) continue;
      f.hits.push(hit(g, p, q, f.damage, f.b, k === "decoyburst" ? "decoy" : k === "blast" ? (f.stage ? "barrel" : "bolt") : k) ? q.id : -10 - q.id);
      if (k === "slam" && f.stage && f.hits.includes(q.id)) launch(g, p, q, 0.9);
    }
  }
  g.fx = g.fx.filter((f) => f.life > 0);
}
