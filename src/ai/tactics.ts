import type { Game } from "../core/game";
import { current, gates, holds, siteOf, sites, tact, V } from "../config/maps";
import { angle, dist, dist3, P } from "../core/model";
import { clear } from "../core/world";
import { crowd } from "../core/mirage";
import { field, locate, nodes, trail, travel } from "./path";
import { gait } from "../config/agents";
import { policy } from "./brain";
/** 核心死鬥的團隊決策：進攻集結後齊攻，防守分區架槍、依情報回防，安裝後攻守互換。 */
export type Order = { goal: V; plan: string; face?: V; use?: boolean; hold?: boolean; post?: boolean; stop?: number; pace?: number; toss?: { k: "Q" | "E"; v: V } };
type Memo = { leg: number; go: boolean; turn: boolean; rush: boolean; seen: Map<number, { v: V; t: number }>[]; spot: Map<number, number>; post: Map<number, V>; lurk: Map<number, Nook> };
const memos = new WeakMap<Game, Memo>();
export function memo(g: Game) {
  let m = memos.get(g);
  if (!m || m.leg !== g.leg) memos.set(g, (m = { leg: g.leg, go: false, turn: false, rush: g.rand() < 0.5, seen: [new Map(), new Map()], spot: new Map(), post: new Map(), lurk: new Map() }));
  return m;
}
/** 隊友回報敵蹤 */
export const report = (g: Game, team: number, q: P) => { memo(g).seen[team].set(q.id, { v: { x: q.x, y: q.y, z: q.z }, t: g.tick }); };
/** 近戰守核心的位置：和核心同一層、就在敵人來路旁邊、遠處看不太到。來路由外圍各點實際走到核心的路線統計，沒人會經過的地方不會入選 */
type Nook = { v: V; look: V; s: number };
const nookCache = new Map<string, Nook[]>();
export function nooks(c: V): Nook[] {
  const at = locate(c), key = current + at, had = nookCache.get(key); if (had || at < 0) return had ?? [];
  const f = field(at), ring: V[] = [], routes: V[][] = []; let turn = 0;
  // 外圍取十四個方向，各找一個走路約二十公尺遠的地方
  for (let a = 0; a < 14; a++) { let best: V | undefined, d = 1; for (let i = turn++ % 3; i < nodes.length; i += 3) { const n = nodes[i]; if (f[i] < 17 || f[i] > 25) continue; const w = Math.abs(Math.atan2(Math.sin(Math.atan2(n.z - c.z, n.x - c.x) - a * 0.449), Math.cos(Math.atan2(n.z - c.z, n.x - c.x) - a * 0.449))) + Math.abs(f[i] - 21) * 0.02; if (w < d) { d = w; best = n; } } if (best) { ring.push(best); routes.push(trail(best, c, 60)); } }
  const l: Nook[] = [];
  nodes.forEach((n, i) => {
    if (Math.abs(n.y - c.y) > 1 || f[i] < 2.4 || f[i] > 9 || (Math.round(n.x) + Math.round(n.z)) % 2) return;
    let pass = 0, look: V | undefined; for (const r of routes) { const k = r.findIndex((v) => dist3(v, n) < 2.6); if (k >= 0) { pass++; look ??= r[Math.max(0, k - 4)]; } } if (!pass) return;
    const seen = ring.filter((v) => clear({ ...v, y: v.y + 1.5 }, { ...n, y: n.y + 1.1 })).length; l.push({ v: n, look: look!, s: pass / Math.max(1, routes.length) * 5 - (seen / Math.max(1, ring.length)) * 6 - Math.abs(f[i] - 5) * 0.12 });
  });
  l.sort((a, b) => b.s - a.s); const out: Nook[] = []; for (const n of l) if (out.length < 8 && out.every((o) => dist(o.v, n.v) > 2.6)) out.push(n); nookCache.set(key, out); return out;
}
/** 備戰：先在原地採買，再各自慢步走到閘門後方幾公尺的位置站定，不推擠空氣牆。 */
export function muster(g: Game, p: P): Order {
  const m = memo(g), o = tactics(g, p, undefined), k = Math.floor(p.id / 2), wait = g.r.prep > 8 ? 1.2 + ((k * 7 + g.leg * 3) % 5) * 1.1 : 0; let v = m.post.get(p.id);
  if (!v) {
    const way = [{ x: p.x, y: p.y, z: p.z }, ...trail(p, o.goal, 160)], shut = way.findIndex((a) => gates.some((e) => a.x > e.x0 - 0.8 && a.x < e.x1 + 0.8 && a.z > e.z0 - 0.8 && a.z < e.z1 + 0.8)), used = [...m.post.values()];
    if (shut < 0) v = { x: o.goal.x, y: o.goal.y, z: o.goal.z };
    else { v = way[0]; for (let i = Math.max(0, shut - 3 - (k % 2)); i > 0; i--) if (used.every((u) => dist(u, way[i]) > 1.7)) { v = way[i]; break; } }
    m.post.set(p.id, v);
  }
  return { goal: v, plan: "備戰", face: o.face ?? o.goal, stop: 0.6, hold: dist(p, v) < 0.8 || g.r.prep - g.time < wait, pace: 0.62 };
}
export function tactics(g: Game, p: P, foe: P | undefined): Order {
  // 練習場的人機對練：沒有核心可爭，直接找對手打
  if (g.r.range) { const q = g.ps.filter((q) => q.team !== p.team && !q.dead).sort((a, b) => dist(a, p) - dist(b, p))[0]; return q ? { goal: { x: q.x, y: q.y, z: q.z }, plan: "對練", face: { x: q.x, y: q.y, z: q.z }, stop: gait[p.a].speed ? 7 : 0.8 } : { goal: { x: p.x, y: p.y, z: p.z }, plan: "等待", stop: 1 }; }
  const T = policy(g, p), { stage, plant: plantAt, smoke } = tact, c = g.core, m = memo(g), atk = p.team === g.attack, mates = g.ps.filter((q) => q.team === p.team), alive = mates.filter((q) => !q.dead), i = mates.indexOf(p), intel = [...m.seen[p.team].entries()].filter(([id, e]) => !g.ps[id]?.dead && g.tick - e.t < 420).map(([, e]) => e.v);
  const spot = (tag: string, salt = 0, close = false) => { const l = holds.filter((h) => h.tag === tag), taken = alive.filter((q) => q !== p).map((q) => m.spot.get(q.id)); let k = m.spot.get(p.id); if (k === undefined || holds[k].tag !== tag) { const free = l.filter((h) => !taken.includes(holds.indexOf(h))), n = i * 5 + g.leg * 3 + salt, up = free.filter((h) => h.high), flat = free.filter((h) => !h.high), far = gait[p.a].speed > 0, want = far ? up : flat, pool = !far && flat.length ? flat : free, h = (close && free.length ? free.reduce((a, b) => (travel(p, b) < travel(p, a) ? b : a)) : want.length && ((n * 7) % 10) / 10 < (atk ? T.high : Math.max(T.high, 0.9)) ? want[n % want.length] : pool[n % pool.length]) ?? l[0]; k = holds.indexOf(h); m.spot.set(p.id, k); } return holds[k]; };
  const hold = (h: (typeof holds)[number], plan: string): Order => ({ goal: h, plan, face: { x: h.lx, y: (h.ly ?? h.y + 1.45) - 1.45, z: h.lz }, hold: dist(p, h) < 1.2, post: dist(p, h) < 2.8 && Math.abs(p.y - h.y) < 1.2, stop: 0.5 });
  // 敵方只剩一人：都過去收尾，近戰遠遠看見對方也不躲，不再守著空地。還沒有人纏住對方時，留離核心最近的一人看守。
  // 人數較多時不套用：實測離開站位去幫忙會被各個擊破
  if (g.phase === "play" && !(c.st === "carry" && c.by === p.id) && p.bar <= 0 && g.ps.filter((q) => !q.dead && q.team !== p.team).length === 1) {
    const hits = [...m.seen[p.team].entries()].filter(([id, e]) => !g.ps[id]?.dead && g.tick - e.t < 150).map(([id, e]) => ({ v: e.v, busy: alive.some((q) => q !== p && dist(q, e.v) < 20 && (g.tick - (g.ps[id]?.assist[q.id] ?? -999) < 150 || g.tick - (q.assist[id] ?? -999) < 150)), d: travel(p, e.v) })).sort((a, b) => a.d - b.d);
    const t = hits.find((h) => h.busy) ?? hits[0], first = c.st === "live" && alive.every((q) => q === p || travel(q, c) >= travel(p, c)), solve = !atk && c.st === "live" && first && !alive.some((q) => q !== p && q.bar > 0);
    if (t && !solve && (t.busy || !first) && t.d < 60) return { goal: t.v, plan: "支援", stop: gait[p.a].speed ? 3 : 0.8, face: t.v };
  }
  if (atk) {
    const s = c.st === "live" ? c.site : c.plan, tag = "ab"[s];
    if (c.st === "live") { if (g.ps.some((q) => !q.dead && q.team !== p.team && q.bar > 0) && dist(p, c) > 3) return { goal: c, plan: "阻止拆除", face: c, stop: 2.5 }; 
      if (!gait[p.a].speed) { let n = m.lurk.get(p.id); if (!n) { const used = alive.filter((q) => q !== p).map((q) => m.lurk.get(q.id)); n = nooks(c).filter((o) => !used.includes(o)).sort((a, b) => b.s - travel(p, b.v) * 0.04 - (a.s - travel(p, a.v) * 0.04))[0]; if (n) m.lurk.set(p.id, n); } if (n) return { goal: n.v, plan: "守住核心", face: n.look, hold: dist(p, n.v) < 1.2, post: dist(p, n.v) < 2.8, stop: 0.5 }; }
      const h = spot(tag); return { ...hold(h, "守住核心"), face: c }; }
    if (c.st === "drop") { const n = alive.reduce((a, q) => (travel(q, c) < travel(a, c) ? q : a)); if (n === p) return { goal: c, plan: "拾回核心", stop: 0.3 }; }
    const rank = alive.indexOf(p), post = stage[s][c.by === p.id ? 1 : (rank + (s ? 1 : 0)) % Math.min(5, Math.max(3, alive.length))], bots = alive.filter((q) => q.bot), ready = bots.filter((q) => g.time < g.r.duration - 6 && dist(q, stage[s][0]) < 12).length, human = alive.find((q) => !q.bot);
    if (!m.go && g.phase === "play" && (g.time < g.r.duration - 20 || ready >= Math.ceil(bots.length * T.push) || (human && siteOf(human) >= 0))) m.go = true;
    // 主攻受阻且人數吃緊時改打另一區
    if (!m.turn && m.go && c.st === "carry" && alive.length <= 3 && g.time > 42 && intel.filter((v) => siteOf(v) === s).length >= 2 && g.rand() < 0.02) { m.turn = true; m.go = false; c.plan = 1 - s; m.spot.clear(); }
    if (!m.go) return { goal: post, plan: "集結", face: { x: plantAt[s][0].x, y: 0, z: plantAt[s][0].z }, hold: dist(p, post) < 2.2, stop: 0.6 };
    if (c.by === p.id) { const v = plantAt[s][g.leg % 3], in_ = siteOf(p) === s; return { goal: v, plan: "安裝", stop: 0.4, use: in_ && (dist(p, v) < 0.9 || (g.time < 9 && siteOf(p) >= 0)) && (!foe || p.bar > 2) }; }
    const toss = p.a === 7 && !p.cd.E ? { k: "E" as const, v: smoke[s][g.leg % 3] } : p.a === 9 && !p.cd.Q && p.load > 0 && dist(p, stage[s][2]) < 7 ? { k: "Q" as const, v: { ...plantAt[s][0], y: 3 } } : undefined;
    const chase = intel.filter((v) => dist(v, p) < T.chase).sort((a, b) => dist(a, p) - dist(b, p))[0]; if (chase && !foe && rank % 2 === 0) return { goal: chase, plan: "清點", toss };
    return { ...hold(spot(tag), "推進"), toss };
  }
  if (c.st === "live") {
    const near = alive.reduce((a, q) => (travel(q, c) < travel(a, c) ? q : a)), close = alive.filter((q) => travel(q, c) < 17).length, far = Math.max(...alive.map((q) => travel(q, c))), push = close >= Math.ceil(alive.length * 0.6) || c.t < Math.max(24, far / 6 + g.r.defuse + 9), busy = alive.find((q) => q.bar > 0);
    if (!push) { const h = spot("AB"[c.site], 0, true); return dist(p, h) < 14 && travel(p, c) < 17 ? { goal: h, plan: "集結回防", face: c, hold: dist(p, h) < 3 } : { goal: c, plan: "回防" }; }
    if ((near === p && !busy) || busy === p) return { goal: c, plan: "拆除", stop: 0.9, use: dist3(p, c) < 1.6 && (!foe || p.bar > 4.2 || c.t < g.r.defuse + 1.5), face: intel[0] };
    const chase = intel.sort((a, b) => dist(a, p) - dist(b, p))[0]; return chase && dist(chase, c) < 24 ? { goal: chase, plan: "清點" } : { goal: dist(p, c) > 6 ? c : p, plan: "掩護拆除", face: intel[0] ?? c, hold: dist(p, c) <= 6 };
  }
  // 五人時兩名居中機動。任一區出現敵蹤就去支援並挑最近的站位，留一人看住另一區。每回合隨機採快速壓上（確認主攻後全員過去）或會合回防，讓對手猜不準
  const five = ["A", "B", "M", "M", g.leg % 2 ? "A" : "B"], three = ["A", "B", "M"], base = (alive.length > 3 ? five : three)[(alive.indexOf(p) + g.leg) % (alive.length > 3 ? 5 : 3)], heat = [0, 1].map((s) => intel.filter((v) => dist(v, { x: (sites[s].x0 + sites[s].x1) / 2, z: (sites[s].z0 + sites[s].z1) / 2, y: 0 }) < 21).length + (c.st === "carry" && siteOf(g.ps[c.by]) === s && intel.length ? 1 : 0));
  const hot = heat[0] > heat[1] ? "A" : heat[1] > heat[0] ? "B" : "", sure = m.rush && Math.max(...heat) >= Math.ceil(mates.length * 0.3), anchor = !sure && alive.indexOf(p) === (g.leg + 1) % alive.length, at = hot && !(anchor && base !== hot && base !== "M") ? hot : base, h = spot(at, 0, at === hot && g.phase === "play");
  // 人數明顯吃虧時不逐個送頭：退向趕來的隊友，會合後一起奪回
  if (g.phase === "play") {
    const many = intel.filter((v) => dist(v, p) < 22).length, pals = alive.filter((q) => dist(q, p) < 13), help = alive.filter((q) => !pals.includes(q)).sort((a, b) => travel(p, a) - travel(p, b))[0];
    if (many >= pals.length + (m.rush ? 2 : 1) && help && travel(p, help) < 60 && !(foe && dist(foe, p) < 7)) return { goal: help, plan: "退守", stop: 3 };
  }
  // 回防先會合：敵人比趕到的人多時，在據點外停下等隊友，不一個一個送進去
  if (!m.rush && g.phase === "play" && at === hot && !foe) {
    const l = travel(p, h), foes_ = Math.max(...heat), crew = alive.filter((q) => dist(q, p) < 12 || travel(q, h) < 9).length;
    if (l > 9 && l < 24 && crew < Math.min(alive.length, foes_)) return { goal: p, plan: "集結回防", face: { x: h.x, y: h.y, z: h.z }, hold: true, post: true };
  }
  const toss = g.phase === "play" && [10, 12].includes(p.a) && !p.cd.Q && p.load > 0 && dist(p, h) < 2.5 && g.time > 60 ? { k: "Q" as const, v: { x: p.x + (h.lx - p.x) * 0.55, y: 0, z: p.z + (h.lz - p.z) * 0.55 } } : undefined;
  return { ...hold(h, at === hot ? "回防" : "架點"), toss };
}
/** 四秒內隊伍見過、且離自己夠近的敵人位置 */
export function known(g: Game, p: P, r: number) {
  let best: V | undefined, d = r; for (const [id, e] of memo(g).seen[p.team]) { if (g.ps[id]?.dead || g.tick - e.t > 240) continue; const l = dist(p, e.v); if (l < d && l > 1.5) { d = l; best = e.v; } }
  return best;
}
/** 聽到的動靜：疾跑中的敵人在十三公尺內會被察覺方位 */
export const heard = (g: Game, p: P) => crowd(g).filter((q) => !q.dead && q.team !== p.team && q.a !== 7 && !q.t.cloak && Math.hypot(q.vx, q.vz) > 4 && dist(p, q) < 13).sort((a, b) => dist(a, p) - dist(b, p))[0];
export { angle };
