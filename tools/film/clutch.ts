/** 殘局導演：決勝局、核心已安裝、衛亭一打五。擬人操作與高手 AI 實際對戰，挑選符合條件的一場並輸出逐格輸入。
 *  用法：clutch.ts 起始種子 場數 輸出.json */
import { Game } from "../../src/core/game"; import { rules } from "../../src/config/rules"; import { coreRules, formats } from "../../src/config/core"; import { agents, melee } from "../../src/config/agents";
import { angle, chest, dir, dist, dist3, eye, Input, lift, P, V, wrap } from "../../src/core/model"; import { blocked, clear, floorAt, sight } from "../../src/core/world"; import { bearing } from "../../src/ai/path"; import { aimPoint } from "../../src/core/skills";
import { writeFileSync } from "node:fs";
export type Take = { seed: number; foes: number[]; start: V[]; hp: number; fuse: number; orbs: number[]; core: V };
const rng = (s: number) => () => { s = (Math.imul(1664525, s) + 1013904223) >>> 0; return s / 4294967296; };
export function setup(G: typeof Game, r: object, t: Take) {
  const g = new G({ ...r, size: 5, bots: 9, ai: 2, seed: t.seed, prep: 0.05 } as never, [t.foes[0], 2, t.foes[1], 5, t.foes[2], 1, t.foes[3], 8, t.foes[4], 10], 10);
  g.leg = 6; g.scores = [3, 3]; g.reset(); g.ps.forEach((p, i) => (p.bot = i !== 1)); while (g.phase === "prep") g.step({ 1: { x: 0, z: 0, yaw: Math.PI, pitch: 0 } });
  Object.assign(g.core, { st: "live", x: t.core.x, y: 0, z: t.core.z, t: t.fuse, site: 0, by: 0 }); g.time = t.fuse;
  g.ps.forEach((p, i) => { p.vx = p.vz = 0; if (i === 1) { p.x = 8.6; p.z = -25.4; p.yaw = Math.PI / 2; p.hp = t.hp; p.load = 1; p.orb = 7; p.weapon = 1; } else if (i % 2) { p.dead = -1; p.hp = 0; } else { const v = t.start[i / 2]; p.x = v.x; p.y = v.y; p.z = v.z; p.yaw = angle(p, g.core); p.armor = 25; p.load = 1; p.orb = t.orbs[i / 2]; } }); g.fx = [];
  return g;
}
const holds: V[] = [{ x: 28.6, y: 0, z: 4.6 }, { x: 32.4, y: 0, z: -6 }, { x: 15.2, y: 0, z: -5 }, { x: 25.8, y: 0, z: -5.4 }, { x: 9, y: 0, z: -11 }, { x: 31.8, y: 1.2, z: -16.6 }, { x: 20.5, y: 0, z: -9.6 }, { x: 28.6, y: 0, z: -10.8 }];
type Log = { x: number; z: number; yaw: number; pitch: number; act?: string; jump?: boolean; use?: boolean };
export function play(t: Take, s0: number) {
  const g = setup(Game, { ...rules, ...coreRules, ...formats.core4 }, t), p = g.ps[1], R = rng(s0), log: Log[] = [], kills: { t: number; k: string; head: boolean; a: number }[] = [], c = g.core, taken: Record<string, number> = {};
  let yaw = Math.PI / 2, pitch = 0, vy = 0, vp = 0, foe = -1, seen = 0, side = 1, cover: V | undefined, hold = 0, barrel = 0, turret = 0, ult = 0, phase = 0, tick = 0, min = p.hp, shots = 0, stuck = 0, nx = R() * 9, headPref = 0.45 + R() * 0.4, bait = 2 + Math.floor(R() * 2), seq = g.seq, aimT = 0, lx = p.x, lz = p.z, foeCast = 0, parry = 0;
  const W: V[] = [{ x: 18.4, y: 0, z: -24.4 }, { x: 19.2, y: 0, z: -21.6 }, { x: 18.9, y: 0, z: -18.6 }];
  while (g.phase === "play" && tick < 60 * 46) {
    const dt = 1 / 60, foes = g.ps.filter((q) => !q.dead && q.team === 0), o = eye(p), vis = foes.filter((q) => !(q.t.cloak && dist(q, p) > 5) && Math.cos(angle(p, q) - yaw) > 0.3 && sight(p, q, g.fx)), heard = foes.filter((q) => dist(q, p) < 11 && Math.hypot(q.vx, q.vz) > 4).sort((a, b) => dist(a, p) - dist(b, p))[0], hitBy = foes.filter((q) => g.tick - (p.assist[q.id] ?? -999) < 45)[0];
    const i: Input = { x: 0, z: 0, yaw, pitch }, go = (v: V, near = 0.5) => { if (dist(p, v) > near) { const a = bearing(p, v); i.x = Math.sin(a); i.z = -Math.cos(a); return a; } return undefined; };
    let look = yaw, tilt = 0, w = 6.5, z = 0.95, busy = p.t.lock > 0; const ready = p.cd.A < 0.03 && !busy;
    const target = vis.sort((a, b) => dist(a, p) + (a.id === foe ? -5 : 0) - (dist(b, p) + (b.id === foe ? -5 : 0)))[0]; if (target) { if (target.id !== foe) { foe = target.id; seen = 0; } seen += dt; } else { seen = 0; if (tick % 40 === 0) foe = -1; }
    const kc = kills.length, need = c.t < g.r.defuse - c.half + 1.2;
    if (barrel === 1 && p.cd.E < 1) barrel = 0;
    if (p.anim === "" ) void 0;
    // ── 決定動作
    if (ult > 0) { ult -= dt; const q = target ?? g.ps[foe]; if (q && !q.dead) { const l = dist3(p, q) / 62; look = angle(p, { ...q, x: q.x + q.vx * l * 0.8, z: q.z + q.vz * l * 0.8 }); tilt = lift(o, { ...q, y: q.y + 1.15 }); w = 13; } }
    else if (target && seen > 0.13) {
      const d = dist3(p, target), l = d / 88, v = { x: target.x + target.vx * l, y: target.y, z: target.z + target.vz * l }, head = headPref > 0.55 || target.hp + target.armor > 95, ty = head ? 1.57 : 1.15; look = angle(p, v); tilt = lift(o, { ...v, y: v.y + ty }); w = seen < 0.45 ? 21 : 16; z = 0.74;
      const err = Math.hypot(wrap(look - yaw) * Math.cos(tilt), tilt - pitch), pack = foes.filter((q) => q !== target && sight(p, q, g.fx) && Math.abs(wrap(angle(p, q) - angle(p, target))) < 0.2).length;
      if (p.cd.R <= 0 && p.orb >= 7 && kc >= 1 && kc <= 3 && d > 6 && err < 0.1 && seen > 0.22 && (pack || kc >= 2) && !busy) { i.act = "R"; ult = 1.25; }
      else if (ready && seen > 0.2 && err < (head ? 0.15 : 0.3) / d + 0.002 && Math.hypot(p.vx, p.vz) < 3.4) { i.act = "A"; shots++; aimT = 0; }
      const m = foes.find((q) => melee(q.a) && dist(p, q) < 5.4 && g.fx.some((f) => f.owner === q.id && f.kind.startsWith("cast") && f.b && f.life < 0.16)); if (m && p.cd.B <= 0 && R() < 0.5) { i.act = "B"; parry++; }
      // 裝填時退入掩體，準備好再拉出；急停開火
      if (!ready && p.cd.A > 0.3) {
        if (!cover) { let s = 9; for (let j = 0; j < 20; j++) { const a = j * 2.4, r = 0.9 + j * 0.14, q = { x: p.x + Math.cos(a) * r, y: p.y, z: p.z + Math.sin(a) * r }; if (blocked(q.x, q.y, q.z, g.fx, 0.5) || Math.abs(floorAt(q.x, q.z, q.y, g.fx) - p.y) > 0.4) continue; if (vis.every((e) => !clear(eye(e), chest(q), g.fx)) && r < s) { s = r; cover = q; } } }
        if (cover) go(cover, 0.25); else { const a = angle(p, target) + (Math.PI / 2) * side; i.x = Math.sin(a); i.z = -Math.cos(a); if (R() < 0.02) side *= -1; }
      } else { cover = undefined; if (d > 24) go(target); else if (err > 0.06) { const a = angle(p, target) + (Math.PI / 2) * side; i.x = Math.sin(a) * 0.8; i.z = -Math.cos(a) * 0.8; } }
      if (d < 5 && p.cd.D <= 0 && !ready && melee(target.a) && R() < 0.05) { i.act = "D"; const a = angle(target, p) + 0.8 * side; i.x = Math.sin(a); i.z = -Math.cos(a); }
    } else {
      cover = p.cd.A > 0.5 && cover ? cover : undefined;
      // 第一段：抵達門口，丟爆桶
      if (phase === 0) { const a = go(W[0], 0.6); look = a ?? Math.PI; if (dist(p, W[0]) < 4) look = angle(p, W[2]); if (a === undefined) phase = 1; }
      else if (phase === 1) {
        const e = foes.slice().sort((a, b) => dist(a, { x: 21, z: -9, y: 0 } as V as P) - dist(b, { x: 21, z: -9, y: 0 } as V as P))[0], q = e && dist(e, p) < 25 ? e : { x: 22, y: 0, z: -9 }; go(W[1], 0.4); look = angle(p, q); const D = dist(p, q); tilt = Math.atan2(q.y - o.y, D); w = 9; const a = aimPoint(p, "2E", g.fx, yaw, pitch);
        if (barrel === 0 && p.cd.E <= 0 && !busy && dist(a, q) < 3 && D < 24) { hold += dt; if (hold > 0.12) { i.act = "E"; barrel = 2; hold = 0; phase = 2; } } else if ((stuck += dt) > 2.4) { phase = 2; stuck = 0; }
      }
      else if (heard && !busy) { look = angle(p, heard); tilt = lift(o, chest(heard)); w = 11; if (p.bar === 0 && kc >= bait) go(c, 1.2); }
      else if (hitBy) { look = angle(p, hitBy); w = 15; }
      else if (turret === 0 && p.load > 0 && p.cd.Q <= 0 && !busy && (kc >= 1 || c.t < 20) && (p.z > -20.4 || dist(p, c) < 7)) { look = angle(p, c); w = 10; if (Math.abs(wrap(look - yaw)) < 0.4) { i.act = "Q"; turret = 1; } }
      else if (kc >= bait || !foes.length || need) {
        const far = dist3(p, c) > 1.5; if (far) { const a = go(c, 1.1); look = a ?? look; if (dist(p, c) < 5) look = angle(p, c); tilt = -0.12; } else { i.use = !busy; const nearest = foes.sort((a, b) => dist(a, p) - dist(b, p))[0]; look = nearest && p.bar < 2.6 ? angle(p, nearest) * 0 + angle(p, { x: 24 + 7 * Math.sin(tick * 0.012 + nx), z: 0 }) : angle(p, c); tilt = nearest ? -0.02 : -0.55; w = 5; }
      } else {
        // 推進清點：沿掩體往核心壓，準星先放在下一個轉角
        const v = phase === 2 ? W[2] : c, a = go(v, phase === 2 ? 0.5 : 3); if (a === undefined && phase === 2) phase = 3; const e = foes.slice().sort((x, y) => dist(x, p) - dist(y, p))[0]; look = e ? angle(p, e) + Math.sin(tick * 0.02 + nx) * 0.28 : a ?? look; w = 6; if (cover) go(cover, 0.3);
      }
    }
    // ── 擬人準星：帶過衝的二階彈簧加手部微顫
    const n1 = Math.sin(tick * 0.093 + nx) * 0.0016 + Math.sin(tick * 0.031 + nx * 3) * 0.0022, n2 = Math.sin(tick * 0.071 + nx * 2) * 0.0013; const ey = wrap(look + n1 - yaw), ep = tilt + n2 - pitch;
    vy += (w * w * ey - 2 * z * w * vy) * dt; vp += (w * w * ep - 2 * z * w * vp) * dt; vy = Math.max(-15, Math.min(15, vy)); yaw = wrap(yaw + vy * dt); pitch = Math.max(-1.3, Math.min(1.3, pitch + vp * dt)); i.yaw = yaw; i.pitch = pitch;
    // 起步與轉向的按鍵化（八方向）
    if (Math.hypot(i.x, i.z) > 0.2) { const a = Math.atan2(i.x, -i.z) - yaw, q = (Math.round(a / (Math.PI / 4)) * Math.PI) / 4 + yaw; i.x = Math.sin(q); i.z = -Math.cos(q); stuck = Math.hypot(p.x - lx, p.z - lz) < 0.01 && !busy ? stuck + dt : Math.max(0, stuck - dt); if (stuck > 0.4) { const e = q + side * 1.3; i.x = Math.sin(e); i.z = -Math.cos(e); if (stuck > 0.9) { side *= -1; stuck = 0; } } } lx = p.x; lz = p.z;
    log.push({ x: i.x, z: i.z, yaw, pitch, act: i.act, jump: i.jump, use: i.use }); g.step({ 1: i }); tick++; min = Math.min(min, p.hp);
    for (const e of g.events) if (e.seq > seq) { seq = e.seq; if (e.kind === "kill" && e.id === 1) kills.push({ t: tick / 60, k: e.source, head: g.events.some((x) => x.kind === "head" && x.id === 1 && x.target === e.target && x.tick === e.tick), a: g.ps[e.target].a }); if (["hit", "head", "crit", "counter"].includes(e.kind) && e.target === 1) taken[e.source] = (taken[e.source] ?? 0) + e.n; if (e.kind === "release" && e.id !== 1 && e.source !== "A") foeCast++; }
    if (p.dead) break;
  }
  return { t, s0, log, kills, min, left: c.t, off: c.st === "off", dur: tick / 60, taken, foeCast, cast: [turret, barrel, p.st.cast[2]], shots, parry, hp: p.hp, dead: !!p.dead };
}
if (typeof process !== "undefined" && process.argv?.[2] && !process.env.IN) {
  const [s, n] = process.argv.slice(2).map(Number); let best: ReturnType<typeof play> | undefined, top = -1e9; const stat = { ace: 0, off: 0 };
  for (let k = 0; k < n; k++) {
    const R = rng(s * 7919 + k * 104729 + 1); for (let j = 0; j < 5; j++) R(); const pool = [0, 11, 9, 3, 6, 4, 12, 8, 10, 7].sort(() => R() - 0.5), h = holds.slice().sort(() => R() - 0.5);
    const t: Take = { seed: Math.floor(R() * 1e6), foes: pool.slice(0, 5), start: h.slice(0, 5), hp: 150 + Math.floor(R() * 45), fuse: 38, orbs: [0, 0, 0, 0, 0].map(() => (R() < 0.45 ? 8 : 2)), core: { x: 25.8, y: 0, z: -10.4 } }, o = play(t, Math.floor(R() * 1e6)); if (o.kills.length < 5) continue; stat.ace++; if (!o.off) continue; stat.off++;
    const src = o.kills.map((x) => x.k), has = (l: string[]) => src.some((x) => l.includes(x)), gaps = o.kills.slice(1).map((x, j) => x.t - o.kills[j].t), late = o.dur - o.kills[4].t;
    const score = (o.kills.filter((x) => x.head).length >= 1 ? 30 : 0) + Math.min(3, o.kills.filter((x) => x.head).length) * 6 + (has(["blast", "fire"]) ? 26 : 0) + (has(["dragon"]) ? 34 : 0) + (has(["bolt"]) ? 24 : 0) + (o.cast[0] ? 10 : -30) + (o.cast[2] ? 12 : -40) + (o.cast[1] ? 8 : -20) + Math.min(5, new Set(src).size) * 8 + (o.min < 70 ? 22 : 0) + (o.min < 35 ? 18 : 0) + (o.min < 18 ? 8 : 0) + Math.min(8, o.foeCast) * 6 + Math.min(4, Object.keys(o.taken).length) * 5 + Math.min(2, o.parry) * 4 + (o.t.foes.filter((a) => o.kills.length && a !== undefined).length ? 0 : 0) - Math.max(0, o.dur - 33) * 4 - Math.max(0, 25 - o.dur) * 5 - Math.max(0, late - 6.6) * 4 + (late < 5 ? 14 : 0) - gaps.filter((x) => x < 0.5).length * 5 - Math.max(0, gaps[3] > 9 ? 12 : 0) - Math.max(0, o.kills[0].t - 9) * 2;
    if (score > top) { top = score; best = o; console.log(k, "分", score.toFixed(0), "時長", o.dur.toFixed(1), "剩", o.left.toFixed(2), "最低血", o.min.toFixed(0), "敵技", o.foeCast, "受", JSON.stringify(o.taken), o.kills.map((x) => `${x.t.toFixed(1)}:${agents[x.a].name}/${x.k}${x.head ? "*" : ""}`).join(" ")); }
  }
  console.log(JSON.stringify(stat)); if (best) writeFileSync(process.argv[4], JSON.stringify({ ...best, score: top })); void dir;
}
