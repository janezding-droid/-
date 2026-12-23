import { marks } from "../config/core";
import type { Game } from "./game";
import { agents, areaOf, gait, throwRange } from "../config/agents";
import { P, V, Effect, angle, body, chest, dir, dist, dist3, eye, lift, near, offset, EYE } from "./model";
import { hit, heal, push } from "./hit";
import { has } from "../config/shop";
import { bearing } from "../ai/path";
import { blocked, clear, floorAt, ray, sight } from "./world";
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
export function cast(g: Game, p: P, k: "A" | "Q" | "E" | "R") {
  const t = p.t;
  t.safe = 0; t.cloak = 0; t.combat = g.r.combat;
  if (k === "A") {
    const w = gait[p.a], n = t.chain ? p.combo % w.chain.length : 0, b = w.chain[n], q = t.buff ? 0.8 : 1;
    p.cd.A = b.gap * q * (g.r.core ? (marks[p.a]?.gap ?? 1) : 1); t.lock = b.wind + 0.05; t.chain = b.gap + 0.45;
    p.stage = n; p.combo = n + 1; p.anim = "Attack_" + ((w.chain.length > 1 ? n : 0) + 1);
    g.emit("swing", p, p, n, k);
    const f = add(g, p, "castA", p, 0.3, b.wind, b.damage, b.block);
    f.stage = n;
    return;
  }
  const s = agents[p.a].skills[k];
  p.st.cast["QER".indexOf(k)]++;
  if (!g.r.core) p.cd[k] = s.cd;
  else if (k === "Q") { p.load--; p.cd.Q = 1; } else if (k === "E") p.cd.E = 40; else p.orb = 0;
  t.lock = s.wind + 0.12;
  p.anim = { Q: "Skill_Q", E: "Skill_E", R: "Ult_Cast" }[k];
  if (has(p, "overload")) { t.charge = 4; p.cd.A = 0; }
  g.emit(k === "R" ? "ult" : "warn", p, p, 0, k);
  const key = p.a + k, target = key in throwRange;
  add(g, p, "cast" + k, target ? aimPoint(p, key, g.fx) : p, areaOf[key] ?? 1, s.wind, s.damage, s.blockable).stage = p.a;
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
    if (!w.speed) field(kind, p, w.range, 0.12).stage = f.stage;
    else { const e = bolt(kind, w.r, w.speed, w.range); e.stage = f.stage; if (p.a === 3) e.vy = 2.2; }
    return;
  }
  const line = (kind: string, yaw: number, n0: number, count: number, gap: number, wait: number, r: number, t: number, pass: boolean) => { for (let j = 0; j < count; j++) { const v = ground(offset(p, yaw, n0 + j * gap)); if (!pass && !clear({ ...o, y: p.y + 0.9 }, { ...v, y: v.y + 0.9 }, g.fx)) break; const e = field(kind, v, r, t); e.wait = 0.001 + j * wait; e.yaw = yaw; e.stage = j; } };
  switch (p.a + k) {
    case "6Q": field("ember", p, 1, 0.55); break;
    case "6E": p.vy = 8.2; p.ground = false; p.t.rush = 0.7; { const d = dir(y); p.vx = d.x * 10.5; p.vz = d.z * 10.5; } field("leap", p, 0.8, 1.6); break;
    case "6R": for (let q = 0; q < 4; q++) line("erupt", y + (q * Math.PI) / 2, 2, 5, 2.5, 0.15, 1.9, 0.34, false); break;
    case "7Q": bolt("hawk", 0.6, 17, 42); break;
    case "7E": field("smoke", f, 3.8, 9.5); break;
    case "7R": field("flock", f, 5.5, 3.2); break;
    case "8Q": add(g, p, "wave", ground(offset(p, y, 1)), 1.9, 18 / 15, n, b, 15); break;
    case "8E": { const d = dir(y); p.vx = d.x * 25; p.vz = d.z * 25; p.t.rush = 0.36; field("surge", p, 1.7, 0.36); break; }
    case "8R": add(g, p, "tide", ground(offset(p, y, 2)), 3.4, 30 / 13, n, b, 13); break;
    case "9Q": bolt("flare", 0.2, 22, 15).vy = 3; break;
    case "9E": for (const q of g.ps) if (!q.dead && q.team === p.team && dist(p, q) < 8) { q.shield = Math.max(q.shield, 60); q.t.shield = 6; p.st.heal += 20; g.emit("aegis", q); } field("corona", p, 8, 0.8); break;
    case "9R": field("sunfall", f, 4.6, 4.6); break;
    case "10Q": { const own = g.fx.filter((e) => e.owner === p.id && e.kind === "seal"); if (own.length > 1) own[0].life = 0; field("seal", f, 2.2, 60).hp = 30; break; }
    case "10E": {
      const from = { x: p.x, y: p.y, z: p.z }; let v: V = f;
      for (let j = 0; j < 12 && blocked(v.x, v.y, v.z, g.fx, 0.45); j++) { const m = 1 - (j + 1) / 12; v = { x: p.x + (f.x - p.x) * m, y: f.y, z: p.z + (f.z - p.z) * m }; v.y = floorAt(v.x, v.z, Math.max(f.y, p.y) + 0.3, g.fx); }
      field("glyph", from, 1.4, 0.8); if (!blocked(v.x, v.y, v.z, g.fx, 0.42)) { p.x = v.x; p.y = v.y; p.z = v.z; p.vy = 0; p.ground = false; } field("glyph", p, 1.4, 0.8); g.emit("blink", p); break;
    }
    case "10R": field("bagua", f, 6.5, 5); break;
    case "11Q": { const d = dir(y); p.vx = d.x * 23; p.vz = d.z * 23; p.t.rush = 0.5; field("charge", p, 1.6, 0.5); break; }
    case "11E": field("howl", p, 9, 0.8); for (const q of g.ps) if (!q.dead && dist(p, q) < 9 && Math.abs(q.y - p.y) < 3) { if (q.team === p.team) { q.t.speed = 5; q.t.buff = 5; } else if (sight(p, q, g.fx)) q.t.slow = 1.8; } break;
    case "11R": for (const j of [-1, 0, 1]) { const e = add(g, p, "wolf", ground(offset(p, y + j * 0.6, 1.4)), 0.9, 4.5, n, b, 12, y + j * 0.4); e.stage = j + 1; } break;
    case "12Q": field("bramble", f, 3.6, 10); break;
    case "12E": p.t.cloak = 6; field("glade", p, 1.6, 0.8); break;
    case "12R": line("roots", y, 3, 13, 2.5, 0.07, 1.7, 0.42, true); break;
    case "0Q": field("whip", p, 6.4, 0.24); break;
    case "0E": bolt("ring", 0.55, 24, 70, n, true); break;
    case "0R": for (let j = 0; j < 2; j++) bolt("moon", 1.5, 32, 46, n / 2, !j, y + (j ? -0.04 : 0.04), u, j * 0.24).stage = j; break;
    case "1Q": field("swords", p, 3.4, 2.6); break;
    case "1E": Object.assign(add(g, p, "ram", ground(offset(p, y, 1)), 2.1, 24 / 17, n, b, 17), {}); break;
    case "1R": for (const s of [-1, 1]) field("quake", ground(offset(p, y, s * 4.6)), 4.7, 0.38); break;
    case "2Q": {
      for (const e of g.fx) if (e.owner === p.id && e.kind === "tower") e.life = 0;
      const v = ground(offset(p, y, 1.5));
      field("tower", blocked(v.x, v.y, v.z, g.fx, 0.4, 1, 0.3) ? { ...p } : v, 0.7, 30).hp = 120;
      break;
    }
    case "2E": field("barrel", f, 0.6, 1.2).hp = 35; break;
    case "2R": for (let j = 0; j < 3; j++) bolt("dragon", 0.7, 62, 75, 40, !j, y, u, j * 0.22).stage = j; break;
    case "3Q":
      field("spike", p, 5.4, 0.2);
      for (let j = -2; j <= 2; j++) { const v = ground(offset(p, y + j * 0.36, 3.1)); if (!blocked(v.x, v.y, v.z, g.fx, 0.5, 2, 0.5) && !g.ps.some((q) => !q.dead && dist3(q, v) < 1.2)) field("wall", v, 0.6, 5.5); }
      break;
    case "3E": add(g, p, "meteor", ground(offset(p, y, 1)), 0.95, 34 / 17, n, b, 17); break;
    case "3R": field("spikes", f, 5.4, 2.6); break;
    case "4Q": field("net", f, 4.2, 2.2); break;
    case "4E": for (let j = 0; j < 3; j++) bolt(j === 2 ? "chime" : "sound", 1 + j * 0.45, 26, 34, [15, 20, 30][j], b, y, u, j * 0.24).stage = j; break;
    case "4R": field("void", f, 1, 3.5); break;
    case "5Q": field("flag", p, 6, 5); break;
    case "5E": field("sanctum", f, 5.4, 4.5); break;
    case "5R": field("stasis", f, 5.4, 3.5);
  }
}
const piercing = ["wave", "tide", "ram", "moon", "dragon", "sound", "chime"];
function destroy(g: Game, f: Effect, p: P, q: P, n: number, melee: boolean) {
  f.hp -= n;
  if (melee && f.kind === "tower") hit(g, q, p, 14, false, "thorn");
  if (f.hp <= 0) f.life = 0;
}
/** 貼地招式：沿地形起伏推進，遇牆停下 */
function roll(g: Game, p: P, f: Effect, dt: number) {
  const v = offset(f, f.yaw, f.speed * dt);
  if (f.kind === "ram") for (const w of g.fx) if (w.kind === "wall" && dist(w, v) < 2.7) w.life = 0;
  if (blocked(v.x, f.y, v.z, g.fx, 0.35, 0.9, 0.65)) return false;
  const y = floorAt(v.x, v.z, f.y, g.fx, 0.65);
  f.x = v.x; f.z = v.z; f.y = Math.max(y, f.y - 9 * dt);
  return true;
}
function projectile(g: Game, p: P, f: Effect, dt: number) {
  const crawl = ["ram", "meteor", "wave", "tide", "wolf"].includes(f.kind), steps = crawl ? 1 : Math.max(1, Math.ceil((f.speed * dt) / 0.7)), h = dt / steps;
  for (let s = 0; s < steps && f.life > 0; s++) {
    if (f.kind === "wolf" && f.period <= 0) {
      const q = near(f, g.ps.filter((a) => !a.dead && a.team !== p.team && !a.t.cloak && dist(a, f) < 30)); f.period = 0.1;
      if (q) { const w = bearing(f, q) - f.yaw, a = Math.atan2(Math.sin(w), Math.cos(w)); f.yaw += Math.max(-0.5, Math.min(0.5, a)); }
    }
    if (f.kind === "hawk" && f.period <= 0) { f.period = 0.2; for (const q of g.ps) if (!q.dead && q.team !== p.team && dist3(q, f) < 12 && clear(f, chest(q), g.fx)) { if (!q.t.mark) g.emit("mark", p, q); q.t.mark = 4; q.t.cloak = 0; } }
    if (crawl) { if (!roll(g, p, f, h)) { if (f.kind === "wolf") f.yaw += 0.7; else f.life = 0; } }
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
  }
  if (f.kind === "meteor" && f.period <= 0 && f.life > 0) { add(g, p, "fire", f, 1, 1.4, 5); f.period = 0.13; }
  if (f.life <= 0) {
    if (f.kind === "flare") {
      g.emit("flash", p, p, 0, "Q", f); add(g, p, "dazzle", f, 3, 0.3);
      for (const q of g.ps) { if (q.dead || q.a === 9 || (q.team === p.team && q !== p)) continue; const d = dist3(eye(q), f), v = dir(q.yaw, q.pitch), e = eye(q), c = ((f.x - e.x) * v.x + (f.y - e.y) * v.y + (f.z - e.z) * v.z) / (d || 1); if (d < 28 && c > 0.2 && clear(e, { ...f, y: f.y + 0.05 }, g.fx)) { q.t.blind = 1.9 * (1 - d / 60); if (q !== p) { q.assist[p.id] = g.tick; g.emit("blinded", p, q); } } }
    }
    if (f.kind === "meteor") for (const a of [-0.65, 0, 0.65]) add(g, p, "shard", { ...f, y: f.y + 0.7 }, 0.35, 0.6, 16, true, 15, f.yaw + Math.PI + a);
    if (f.kind === "basic" && p.a === 3) add(g, p, "splash", f, 2.6, 0.14, 27, false).hits.push(...f.hits);
  }
}
function strike(g: Game, p: P, f: Effect) {
  if (f.kind === "hawk" || f.kind === "flare") return;
  const low = ["ram", "meteor", "wave", "tide", "wolf"].includes(f.kind), c = low ? { ...f, y: f.y + 0.8 } : f;
  for (const e of g.fx) {
    const q = g.ps[e.owner];
    if (e.life <= 0 || e === f || q.team === p.team) continue;
    if (["swords", "void"].includes(e.kind) && dist3(c, { ...e, y: e.y + 1.1 }) < e.r) {
      if (e.kind === "swords" && f.kind !== "reflect") { const m = chest(p); add(g, q, "reflect", c, 0.4, 1.6, 26, true, 34, angle(c, m), 0, lift(c, m)); g.emit("ricochet", q, q, 0, "reflect", c); }
      f.life = 0;
      return;
    }
    if (e.hp > 0 && dist3(c, { ...e, y: e.y + 0.7 }) < e.r + f.r + 0.2) { destroy(g, e, p, q, f.damage, false); f.life = 0; g.emit("impact", p, p, 0, f.kind, c); return; }
  }
  for (const q of g.ps) {
    if (q.dead || q.team === p.team || f.hits.includes(q.id) || body(q, c) > f.r + 0.4) continue;
    const ok = hit(g, p, q, f.damage, f.b, f.kind, f.kind === "basic" && p.a !== 3 && c.y > q.y + 1.42);
    f.hits.push(q.id);
    if (f.kind === "bolt" || (f.kind === "dragon" && f.stage === 2)) {
      const e = add(g, p, "blast", q, 2.2, 0.14, f.kind === "bolt" ? 7 : 30);
      if (!ok || f.kind === "bolt") e.hits.push(q.id);
    }
    if (f.kind === "ring" && ok && f.stage++ < 5) {
      const n = near(f, g.ps.filter((a) => !a.dead && a.team !== p.team && a !== q && dist(a, f) < 16));
      if (n) { f.yaw = angle(f, n); f.pitch = lift(f, chest(n)); } else f.yaw += Math.PI;
      f.damage *= 1.2; f.hits = [q.id];
      break;
    }
    if (!piercing.includes(f.kind)) { f.life = 0; break; }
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
      if (f.wait <= 0 && f.speed) { const p = g.ps[f.owner]; if (p.dead) f.life = 0; else { Object.assign(f, eye(p)); f.y -= 0.08; f.yaw = p.yaw; f.pitch = p.pitch; g.emit("shot", p, p, f.stage, f.kind); } }
      continue;
    }
    const p = g.ps[f.owner], k = f.kind;
    f.life -= dt; f.time += dt; f.period -= dt;
    if (k.startsWith("cast")) {
      if (p.dead || p.t.mute || p.t.air) { f.life = 0; continue; }
      if (!(p.a + k.slice(-1) in throwRange)) { f.x = p.x; f.y = p.y; f.z = p.z; f.yaw = p.yaw; }
      if (f.life <= 0) { release(g, p, f); g.emit("release", p, p, f.stage, k.slice(-1)); }
      continue;
    }
    if (f.speed) { projectile(g, p, f, dt); continue; }
    if (k === "wall" || k === "gate" || k === "smoke" || k === "dazzle" || k === "glyph") continue;
    if (["corona", "howl", "glade", "leap", "surge", "charge"].includes(k)) { if (p.dead) { f.life = 0; continue; } f.x = p.x; f.y = p.y; f.z = p.z; }
    if (k === "corona" || k === "howl" || k === "glade") continue;
    if (k === "leap") { if (p.ground && f.time > 0.15) { f.life = 0; p.t.rush = 0; p.vx = p.vz = 0; add(g, p, "slam", p, 4.4, 0.2, f.damage); g.emit("slam", p); } continue; }
    if (k === "seal") {
      const q = f.time > 0.8 && g.ps.find((q) => !q.dead && q.team !== p.team && !q.t.dodge && within(f, q) && dist(f, q) < f.r);
      if (q) { f.life = 0; const e = add(g, p, "snare", f, 3, 1.7); e.hits = [q.id]; hit(g, p, q, f.damage, false, "seal"); q.t.mark = 3; q.t.root = 1.5; g.emit("snare", p, q); }
      continue;
    }
    if (k === "flag" || k === "swords") { if (p.dead) { f.life = 0; continue; } f.x = p.x; f.y = p.y; f.z = p.z; }
    if (k === "swords") continue;
    if (k === "tower") {
      const m = { ...f, y: f.y + 1.3 }, q = near(f, g.ps.filter((q) => !q.dead && q.team !== p.team && dist3(q, f) < 20 && clear(m, chest(q), g.fx)));
      if (q && f.period <= 0) {
        for (let j = 0; j < 3; j++) add(g, p, "bolt", m, 0.22, 0.8, 13, true, 30, angle(f, q), 0.02 + j * 0.13, lift(m, chest(q))).hits = [];
        f.yaw = angle(f, q); f.period = 2.4;
      }
      continue;
    }
    if (k === "barrel") {
      if (f.life <= 0) {
        add(g, p, "blast", f, 4, 0.16, 65); add(g, p, "fire", f, 3.6, 3, 12); g.emit("boom", p, p, 0, k, f);
        for (const w of g.fx) if (w.kind === "barrel" && w !== f && dist3(f, w) < 4.2) w.life = Math.min(w.life, 0.02);
      }
      continue;
    }
    if (k === "decoy") { if (f.life <= 0) { add(g, p, "decoyburst", f, 3.2, 0.14, 34); g.emit("boom", p, p, 0, k, f); } continue; }
    if (k === "ember") f.r = 1 + f.time * 10;
    if (k === "sunfall") { const q = near(f, g.ps.filter((q) => !q.dead && q.team !== p.team && dist(q, f) < 9)); if (q && f.time > 0.9) { const a = angle(f, q), d = Math.min(dist(f, q), 1.7 * dt); f.x += Math.sin(a) * d; f.z -= Math.cos(a) * d; } }
    if (k === "ember" && f.life <= 0) add(g, p, "fire", f, 2.6, 2.4, 10);
    if (k === "void") f.r = 1.1 + f.time * 1.45;
    if (k === "spikes") f.r = f.stage % 2 ? 3.2 : 5.4 - f.time * 0.57;
    const pulse = f.period <= 0;
    if (pulse) { f.period = { fire: 0.5, spikes: 0.5, flock: 0.4, sunfall: 0.45, bramble: 0.5 }[k] ?? 1; f.stage += ["basic", "whip", "quake", "spike", "erupt", "roots"].includes(k) ? 0 : 1; }
    const swing = k === "basic" || k === "whip" || k === "spike";
    if (swing) { f.x = p.x; f.y = p.y; f.z = p.z; if (pulse) for (const w of g.fx) if (w.hp > 0 && g.ps[w.owner].team !== p.team && dist3(w, f) < f.r) destroy(g, w, p, g.ps[w.owner], f.damage, true); }
    for (const q of g.ps) {
      if (q.dead || !within(f, q, k === "void" ? 5 : k === "basic" ? 3 : 2.6)) continue;
      const ally = q.team === p.team;
      if (k === "flag") {
        if (ally) { if (pulse) heal(g, q, 20, p); q.t.buff = 0.15; } else q.t.weak = 0.15;
        continue;
      }
      if (k === "stasis") {
        if (f.life <= 0) { if (ally) heal(g, q, f.damage * 0.55, p); else hit(g, p, q, f.damage * 0.7, false, k); }
        continue;
      }
      if (ally) continue;
      if (k === "snare") { q.t.slow = 0.2; if (!f.hits.includes(q.id)) { f.hits.push(q.id); q.t.root = Math.max(q.t.root, 0.7); } continue; }
      if (k === "flock") { q.t.slow = 0.2; q.t.mark = 1; if (pulse) hit(g, p, q, f.damage / 8, false, k); continue; }
      if (k === "bagua") { q.t.seal = 0.15; if (pulse) hit(g, p, q, f.damage / 5, false, k); continue; }
      if (k === "sunfall") { if (pulse && f.time > 0.9) hit(g, p, q, f.damage / 8, false, k); continue; }
      if (k === "bramble") { q.t.slow = 0.2; if (pulse && q.y - f.y < 0.9) hit(g, p, q, f.damage / 10, false, k); continue; }
      if (k === "sanctum") { q.t.slow = 0.2; if (pulse) push(g, q, f, 1.7); continue; }
      if (k === "void") {
        q.t.jam = 0.06; push(g, q, f, -dt * 2.4);
        if (f.life <= 0) hit(g, p, q, f.damage * Math.max(0.5, 1 - (dist(f, q) / f.r) * 0.5), false, k);
        continue;
      }
      if (k === "fire" || k === "spikes") {
        // 離地跳躍可避開地面傷害
        if (pulse && q.y - f.y < 0.9 && (k === "fire" || f.stage <= 5)) hit(g, p, q, k === "fire" ? f.damage : f.damage / 5, false, k);
        continue;
      }
      if (k === "net" && f.hits.includes(q.id)) { push(g, q, f, -dt * 2.2); q.t.slow = 0.12; continue; }
      if (f.hits.includes(q.id) || f.hits.includes(-10 - q.id)) continue;
      if (swing) {
        const o = { x: p.x, y: p.y + EYE, z: p.z }, d = dir(p.yaw, k === "basic" ? p.pitch : 0), m = { x: q.x, y: Math.max(q.y + 0.4, Math.min(q.y + 1.6, o.y + d.y * dist(o, q))), z: q.z }, l = dist3(o, m) || 1;
        const face = ((m.x - o.x) * d.x + (m.y - o.y) * d.y + (m.z - o.z) * d.z) / l;
        if (k !== "whip" && dist(o, q) > 0.6 && face < (k === "basic" ? 0.5 : 0.2)) continue;
        if (k === "basic" && l > f.r + 0.4) continue;
        if (k === "whip") { const a = angle(f, q) - p.yaw; if (Math.min(Math.abs(Math.sin(a)), Math.abs(Math.cos(a))) * dist(f, q) > 1.25) continue; }
        if (!sight(p, q, g.fx)) continue;
      } else if (k === "ember" && (dist(f, q) < f.r - 1.6 || !clear({ ...f, y: f.y + 0.9 }, chest(q), g.fx))) continue;
      else if (["slam", "blast", "splash", "riposte", "decoyburst"].includes(k) && !clear({ ...f, y: f.y + 0.6 }, chest(q), g.fx) && dist(f, q) > 0.8) continue;
      f.hits.push(hit(g, p, q, f.damage, f.b, k === "decoyburst" ? "decoy" : k) ? q.id : -10 - q.id);
      if (k === "charge") { p.t.rush = 0; p.vx *= 0.2; p.vz *= 0.2; f.life = Math.min(f.life, 0.08); }
    }
  }
  g.fx = g.fx.filter((f) => f.life > 0);
}
