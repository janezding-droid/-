import { K } from "../config/street";
import { agents, gait } from "../config/agents";
import { edge } from "../config/core";
import { push } from "./hit";
import { shift } from "./move";
import { blocked, ray } from "./world";
import { pace } from "./mirage";
import { burst } from "./street1";
import { Effect, Game, Kit, P, V, add, angle, chest, clear, cone, dent, dir, dist, dist3, eye, floorAt, foes, hit, level, mates, offset, pick, raze, reveal, sight, strip, wrap } from "./streetkit";
/** 第三批：裳婷、哨虞、哨騎、鼎渝 */
const own = (g: Game, p: P, k: string) => g.fx.filter((f) => f.owner === p.id && f.kind === k && f.life > 0);
const follow = (p: P, f: Effect) => { f.x = p.x; f.y = p.y; f.z = p.z; };
const shades = (g: Game, p: P) => own(g, p, "echo").filter((f) => f.stage > 0);
/** 殘影移動：沿 pitch 欄位記錄的行進方向走，貼地、會滑牆。回傳實際走了幾成 */
function stroll(g: Game, f: Effect, head: number, speed: number, dt: number) {
  const b = { x: f.x, y: f.y, z: f.z, ground: true } as P, d = dir(head); shift(b, d.x * speed * dt, d.z * speed * dt, g.fx);
  const got = Math.hypot(b.x - f.x, b.z - f.z), y = floorAt(b.x, b.z, b.y, g.fx); f.x = b.x; f.z = b.z; f.y = y >= b.y ? y : Math.max(y, b.y - 9 * dt); f.pitch = head; f.speed = got / dt; return speed ? got / (speed * dt) : 1;
}
/** 持續型範圍也會吹散殘影 */
const lingering = ["fire", "sunfall", "spikes", "flock", "bagua", "cyclone", "miasma", "cage", "volley", "bramble", "sanctum", "flurry"];
/** 換位：與殘影交換位置，兩處都閃一下，對手分不出哪邊是本人 */
function trade(g: Game, p: P) {
  const l = shades(g, p); if (!l.length || g.tick - p.mem < 36) return;
  const f = pick(p, l, 60, 3.2, (e) => ({ x: e.x, y: e.y + 1.1, z: e.z })) ?? l[0], a = { x: p.x, y: p.y, z: p.z }, b = { x: f.x, y: f.y, z: f.z }; if (blocked(b.x, b.y, b.z, g.fx, 0.38)) return;
  p.mem = g.tick; Object.assign(p, b, { vy: 0, ground: true }); Object.assign(f, a); f.vy = 0; g.emit("blink", p, p, 0, "R", a); g.emit("blink", p, p, 0, "R", b);
}
/** 看起來像本人的揮擊：傷害為本體普攻的四分之一 */
function mimic(g: Game, p: P, f: Effect) {
  const r = gait[p.a].range; g.emit("flick", p, p, 0, "shade", { x: f.x, y: f.y + 1.1, z: f.z });
  for (const q of foes(g, p)) if (dist(f, q) < r && level(f, q, 3) && (dist(f, q) < 0.7 || Math.cos(angle(f, q) - f.yaw) > 0.35) && clear({ x: f.x, y: f.y + 1.2, z: f.z }, chest(q), g.fx)) hit(g, p, q, f.damage, true, "shade");
}
/** 找一個站得下的位置 */
const room = (g: Game, list: V[], near_: V) => { for (const v of list) { const y = floorAt(v.x, v.z, near_.y + 0.4, g.fx); if (Math.abs(y - near_.y) < 1.2 && !blocked(v.x, y, v.z, g.fx, 0.4) && clear({ ...near_, y: near_.y + 1 }, { ...v, y: y + 1 }, g.fx)) return { x: v.x, y, z: v.z }; } return undefined; };
export const carrying = (g: Game, p: P) => p.bag > 0 || (g.core.st === "carry" && g.core.by === p.id);
export const kits: Record<number, Kit> = {
  // 裳婷：殘影的 yaw＝面向、pitch＝行進方向、speed＝目前速度、period＞0＝正在揮刀、vy＝揮刀倒數、stage 0＝綾幕 1–3＝大招
  19: {
    Q: ({ g, p, y }) => { for (const f of own(g, p, "echo")) if (!f.stage) f.life = 0; const v = offset(p, y, 0.5), e = add(g, p, "echo", blocked(v.x, p.y, v.z, g.fx, 0.4) ? p : v, 0.55, K.echo, 0, false, 0, y); e.hp = 1; e.pitch = y; },
    E: ({ bolt }) => { bolt("silk", 0.3, 48, K.silk); },
    R: ({ g, p, y }) => { for (let j = 1; j < 4; j++) { const e = add(g, p, "echo", p, 0.55, K.shades, 0, false, 0, y); e.hp = 1; e.stage = j; e.pitch = y + (j * Math.PI) / 2; } p.again = "R"; p.t.again = K.shades; p.mem = -999; },
    again: (g, p, k) => {
      if (k === "R") return trade(g, p);
      const f = own(g, p, "thread")[0]; p.t.again = 0; if (!f || blocked(f.x, f.y, f.z, g.fx, 0.38)) return;
      const a = { x: p.x, y: p.y, z: p.z }; f.life = 0; Object.assign(p, { x: f.x, y: f.y, z: f.z, vx: 0, vy: 0, vz: 0, ground: true }); p.t.rush = p.t.lock = 0; g.emit("blink", p, p, 0, "E", a); g.emit("blink", p);
    },
    // 綾帶用完後，若殘影還在就接回換位
    tick: (g, p) => { if (p.t.again) return; const l = shades(g, p); if (l.length) { p.again = "R"; p.t.again = l[0].life; } },
    ends: {
      silk: (g, p, f) => {
        if (p.dead || p.t.air || p.t.mute || p.t.root || f.life < 0) return void (p.cd.E = Math.max(0, p.cd.E - 5)); // 什麼都沒碰到：退還部分冷卻
        const o = { x: p.x, y: p.y, z: p.z }, l0 = dist(p, f), d = dir(angle(p, f)), l = Math.max(0, l0 - (f.hits.length ? 1.2 : 0.55)), y = floorAt(f.x - d.x * 0.6, f.z - d.z * 0.6, f.y, g.fx, 0.3, 0.05), up = Math.max(0, Math.min(4.2, (f.y - y < 1.7 ? y : f.y - 1.1) - p.y)), t = Math.max(0.12, Math.max(l, up * 1.6) / 34);
        add(g, p, "thread", o, 0.8, K.back + t, 0); p.again = "E"; p.t.again = K.back + t; p.vx = (d.x * l) / t; p.vz = (d.z * l) / t; if (up > 0.3 || !p.ground) { p.vy = up / t + 10.5 * t; p.ground = false; } p.t.rush = t; add(g, p, "silkline", f, 0.3, t); g.emit("dash", p);
      },
    },
    steps: {
      thread: (_g, p, f) => { if (p.dead) f.life = 0; },
      silkline: (_g, p, f) => { if (p.dead || p.t.air) { f.life = 0; return; } if (f.life <= 0 && p.t.rush < 0.05) { p.t.rush = 0; p.vx *= 0.15; p.vz *= 0.15; } },
      echo: (g, p, f, dt) => {
        if (p.dead) { f.life = 0; return; }
        const zap = g.fx.find((e) => lingering.includes(e.kind) && e.life > 0 && g.ps[e.owner].team !== p.team && dist(e, f) < e.r && Math.abs(e.y - f.y) < 2.4 && e.time > 0.1); if (zap) { dent(g, f, g.ps[zap.owner], 1); return; }
        if (!f.stage) {
          // 撞牆就往較空曠的一側轉，不會原地踏步
          if (stroll(g, f, f.yaw, pace(p), dt) < 0.4) { const o = { x: f.x, y: f.y + 0.9, z: f.z }, far = (a: number) => ray(o, dir(f.yaw + a), 12, g.fx).t; let b = 0, s = -1; for (const a of [0.6, -0.6, 1.2, -1.2, 1.8, -1.8, 2.6, -2.6]) { const n = far(a) - Math.abs(a) * 0.8; if (n > s) { s = n; b = a; } } f.yaw = wrap(f.yaw + b); }
          return;
        }
        const w = g.fx.find((e) => e.kind === "castA" && e.owner === p.id && e.time <= dt * 1.5); if (w) { f.vy = Math.max(dt, w.life); f.period = 0.45; f.damage = (w.damage * 0.25 * g.r.ttk * edge[p.weapon]) / g.r.power; }
        // 圍著對手散開：以本人相對敵人的方位，各隔九十度
        const q = foes(g, p).filter((e) => !e.t.cloak && dist3(e, p) < 15).sort((a, b) => dist(a, p) - dist(b, p))[0], c: V = q ?? offset(p, p.yaw, 3.2), a = angle(c, p) + (f.stage * Math.PI) / 2, r = q ? Math.max(1.7, Math.min(5, dist(p, q))) : 2.6, v = offset(c, a, r), l = dist(f, v);
        f.yaw = q ? angle(f, q) : p.yaw; stroll(g, f, l > 0.3 ? angle(f, v) : f.pitch, l > 0.3 ? Math.min(pace(p) * 1.15, l / dt) : 0, dt);
        if (f.vy > 0 && (f.vy -= dt) <= 0) { f.vy = 0; mimic(g, p, f); }
      },
    },
  },
  // 哨虞
  20: {
    Q: ({ bolt }) => { bolt("chirp", 0.2, 62, 62); },
    E: ({ g, p, f, field }) => { for (const e of own(g, p, "sentry")) e.life = 0; field("sentry", f, K.sentry, 60); },
    R: ({ g, p, n, y, ground }) => { add(g, p, "volley", ground(offset(p, y, 0.6)), 1.8, 2.1, n, false, 0, y); },
    plus: (_g, p, q, basic) => { if (!basic || !q.t.seen) return 0; q.t.seen = Math.min(2.5, q.t.seen + 0.8); void p; return K.perch; },
    ends: { chirp: (g, p, f) => { const q = g.ps[f.hits[0]], y = q ? floorAt(q.x, q.z, q.y + 0.3, g.fx) : f.y; add(g, p, "chirper", q ? { x: q.x, y, z: q.z } : f, 0.4, 3.2).hp = 25; } },
    steps: {
      chirper: (g, p, f) => { if (f.stage > 1 || f.time < 0.35 + f.stage * 1.5) return; f.stage++; g.emit("chirp", p, p, 0, "chirper", f); for (const q of foes(g, p)) if (dist3(q, f) < K.chirp) reveal(g, p, q, 1); },
      sentry: (g, p, f) => { if (f.time < 0.6) return; const q = foes(g, p).find((q) => !q.t.cloak && dist(q, f) < f.r && Math.abs(q.y - f.y) < 3.2); if (!q) return; f.life = 0; reveal(g, p, q, 1); g.emit("chirp", p, q, 0, "sentry", f); },
      volley: (g, p, f) => {
        if (f.stage > 2) return;
        // 波次之間朝顯形的敵人轉動，每波最多十二度
        if (f.stage && f.time > 0.3 + (f.stage - 1) * 0.7 + 0.1 && f.vy < f.stage) { f.vy = f.stage; const q = foes(g, p).filter((q) => q.t.seen && dist(q, f) < K.volley && Math.abs(wrap(angle(f, q) - f.yaw)) < 0.6).sort((a, b) => dist(a, f) - dist(b, f))[0]; if (q) f.yaw = wrap(f.yaw + Math.max(-0.21, Math.min(0.21, wrap(angle(f, q) - f.yaw)))); }
        if (f.time < 0.3 + f.stage * 0.7) return; f.stage++; g.emit("slam", p, p, f.stage, "volley", offset(f, f.yaw, 10)); raze(g, p, f, f.damage, (e) => strip(f, f.yaw, e, K.volley, f.r + 0.3) && Math.abs(e.y - f.y) < 5);
        for (const q of foes(g, p)) if (strip(f, f.yaw, q, K.volley, f.r + 0.25) && Math.abs(q.y - f.y) < 5) { const c = chest(q); if (clear(c, { x: c.x, y: c.y + 7, z: c.z }, g.fx) || clear({ x: f.x, y: f.y + 2.2, z: f.z }, c, g.fx)) hit(g, p, q, f.damage, false, "volley"); }
      },
    },
  },
  // 哨騎
  21: {
    Q: ({ g, p, n, b, y, field }) => {
      const all = own(g, p, "campflag").some((f) => dist(f, p) < 4), w = field("whistle", p, 14, 0.45, 0); w.stage = all ? 1 : 0; // 站在軍旗旁：號音傳向四面八方
      for (const m of mates(g, p)) if (m === p || (dist(m, p) < 14 && level(p, m, 4) && (all || dist(m, p) < 3 || Math.cos(angle(p, m) - y) > 0.7))) { m.t.swift = Math.max(m.t.swift, K.march); if (m !== p) { m.t.orders = K.march; m.by.orders = p.id; } g.emit("mend", p, m); }
      for (const q of cone(g, p, y, 14, all ? -2 : 0.75)) if (hit(g, p, q, n, b, "whistle")) push(g, q, p, 1.2);
    },
    can: (g, p, k) => k !== "E" || !carrying(g, p),
    E: ({ g, p, field }) => { for (const e of own(g, p, "campflag")) e.life = 0; field("campflag", p, 3, K.camp).hp = 80; p.again = "E"; p.t.again = K.camp; },
    R: ({ g, p, field }) => { field("rallywave", p, 15, 0.9); for (const m of mates(g, p)) if (dist3(m, p) < 15) { m.t.rally = K.rally; m.t.slow = m.t.chill = m.t.root = m.t.mute = 0; if (m !== p) { m.t.orders = K.rally; m.by.orders = p.id; } g.emit("aegis", m); } },
    again: (g, p) => { if (p.t.channel || carrying(g, p) || !own(g, p, "campflag").length || p.t.again > K.camp - 0.3) return; p.t.channel = 0.6; add(g, p, "muster", p, 3, 0.6); g.emit("warn", p, p, 0, "E"); },
    tick: (g, p) => { if (p.t.again && !own(g, p, "campflag").length) p.t.again = 0; },
    steps: {
      hornblast: (g, p, f) => burst(g, p, f, (q) => { push(g, q, f, 2.5); q.t.slow = Math.max(q.t.slow, 1.5); }),
      campflag: (_g, p, f) => { if (p.dead) f.life = Math.min(f.life, 0.1); if (p.t.channel) f.life = Math.max(f.life, 0.1); },
      muster: (g, p, f) => {
        follow(p, f); if (p.dead || p.t.air || (p.t.mute && !p.t.rally) || p.t.gag) { f.life = 0; p.t.channel = 0; p.t.again = 0; return; } if (f.life > 0) return; p.t.channel = p.t.again = 0;
        const c = own(g, p, "campflag")[0]; if (!c) return; const crew = mates(g, p).filter((m) => m === p || (dist3(m, p) < 3 && !carrying(g, m) && !m.bar)), from = { x: p.x, y: p.y, z: p.z };
        crew.forEach((m, i) => { const v = room(g, [0, 1, 2, 3, 4, 5, 6, 7].map((j) => offset(c, i * 2.1 + j * 0.785, m === p ? 0.8 : 1.5)), c) ?? { x: c.x, y: c.y, z: c.z }; Object.assign(m, v, { vx: 0, vy: 0, vz: 0, ground: true }); m.t.rush = 0; g.emit("blink", m); });
        c.life = 0; add(g, p, "hornblast", c, 5, 0.3, 45); g.emit("recall", p, p, crew.length, "campflag", c); g.emit("blink", p, p, 0, "E", from);
      },
    },
  },
  // 鼎渝
  25: {
    Q: ({ p, field }) => { p.t.stance = K.stance; field("stance", p, 1.4, K.stance); },
    E: ({ p, y, n, b, field }) => { const d = dir(y); p.vx = d.x * 25; p.vz = d.z * 25; p.t.rush = 0.24; field("vortex", p, 1.5, 0.24, n, b); },
    R: ({ p, field }) => { p.t.twin = K.twin; p.cd.B = 0; field("twin", p, 1.5, K.twin); },
    plus: (_g, p, _q, basic) => { if (!basic || !p.t.flow || !p.gauge) return 0; p.gauge = 0; return K.flow; },
    swing: (g, p) => { if (!p.t.twin) return; const o = eye(p); o.y -= 0.35; add(g, p, "blade", o, 0.75, 9 / 30, agents[25].skills.R.damage, true, 30, p.yaw, 0, p.pitch).stage = p.stage; g.emit("shot", p, p, p.stage, "blade"); },
    ends: {
      // 擋下攻擊：滑到對手身後，稍後補上一刀。超過十二公尺只得到急流
      stance: (g, p) => {
        const q = g.ps[p.by.riptide]; for (const f of own(g, p, "stance")) { f.life = 0; f.stage = 1; } p.t.flow = 3; p.gauge = 1; p.cd.E = 0; p.t.lock = 0; p.st.parry++; g.emit("parry", p, q, 0, "stance"); if (!q || q.dead || dist3(p, q) > 12 || Math.abs(p.y - q.y) > 3) return;
        const back = angle(p, q), v = room(g, [0, 0.5, -0.5, 1, -1, 1.6, -1.6].map((a) => offset(q, back + a, 1.6)), q); if (!v) return; const a = { x: p.x, y: p.y, z: p.z };
        Object.assign(p, v, { vx: 0, vy: 0, vz: 0, ground: true }); p.yaw = angle(p, q); p.pitch = 0; p.t.bind = 0.2; p.t.safe = 0.12; q.t.lock = Math.max(q.t.lock, 0.3); const e = add(g, p, "riptide", p, 3.2, 0.4, agents[25].skills.Q.damage, false, 0, p.yaw); e.stage = 0; e.period = q.id; e.vy = Math.hypot(v.x - a.x, v.z - a.z); g.emit("dash", p);
      },
    },
    steps: {
      stance: (_g, p, f) => { follow(p, f); f.yaw = p.yaw; if (p.dead || p.t.air || p.t.mute) { f.life = 0; p.t.stance = 0; return; } if (f.life <= 0 && !f.stage) p.t.lock = Math.max(p.t.lock, 0.5); },
      riptide: (g, p, f) => { if (f.hits.length || f.time < 0.16) return; f.hits.push(1); g.emit("slash", p, p, 5, "riptide"); for (const q of foes(g, p)) if (dist(p, q) < f.r && level(p, q, 3) && Math.cos(angle(p, q) - f.yaw) > 0.2 && sight(p, q, g.fx)) hit(g, p, q, f.damage, false, "riptide"); },
      vortex: (g, p, f) => {
        if (p.dead || p.t.air || p.t.mute) return void (f.life = 0); const d = dir(f.yaw); p.vx = d.x * 25; p.vz = d.z * 25; follow(p, f);
        for (const q of foes(g, p)) if (!f.hits.includes(q.id) && level(p, q) && dist(p, q) < f.r + 0.2) { f.hits.push(q.id); if (!hit(g, p, q, f.damage, f.b, "vortex") && q.t.counter) { f.life = 0; } }
        if (f.life <= 0) { p.t.rush = 0; p.vx *= 0.3; p.vz *= 0.3; }
      },
      twin: (_g, p, f) => { follow(p, f); if (p.dead) f.life = 0; },
    },
  },
};
