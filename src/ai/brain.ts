import type { Game } from "../core/game";
import { levelAt, levels, Policy, REACT } from "../config/ai";
import { gait, spread, throwRange } from "../config/agents";
import { locked } from "../core/core";
import { heard, known, Order, report, tactics } from "./tactics";
import { current, exits, V } from "../config/maps";
import { angle, chest, dir, dist, dist3, eye, Input, lift, near, P, wrap } from "../core/model";
import { clear, sight } from "../core/world";
import { crowd, mirages } from "../core/mirage";
import { muster } from "./tactics";
import { bearing, field, locate, nodes, travel } from "./path";
import { chore, errand, hazard, hush, inkveil, reflex, wish } from "./street";
/** 每名機器人的短期記憶：不隨快照同步，僅由房主端使用。 */
type Mind = { yaw: number; pitch: number; seen: number; foe: number; think: number; goal?: V; hide: number; cover?: V; side: number; plan: string; leg: number; lost?: V; wait: number; stall: number; look: number; view: P[]; cast: number; rest: number; drift: number; off: number; order?: Order; toss: number; noise: number; bored: number; roam?: V; roamT: number; mark: V; markT: number; ear: number; hp: number; pain: number; shot: number; job?: V; lit: Map<number, number> };
const minds = new WeakMap<P, Mind>();
const at = new WeakMap<object, V>();
/** 訓練與對照測試用：指定各隊的戰術參數，或改用另一套決策 */
export const trial: { pol?: (Policy | undefined)[]; use?: (g: Game, p: P) => Input | undefined } = {};
/** 這名機器人的階級。排位賽每人各有積分，其餘賽制全場同一階 */
export const lvOf = (g: Game, p: P) => (g.r.elo[p.id] ? levelAt(g.r.elo[p.id]) : Math.max(0, Math.min(levels.length - 1, g.r.ai)));
export const policy = (g: Game, p: P): Policy => trial.pol?.[p.team] ?? levels[lvOf(g, p)].pol;
/** 每個角色過去 0.2 秒的位置與速度。AI 只能依這份舊資料瞄準，敵人突然變向時會跟丟 */
type Ghost = V & { vx: number; vz: number };
const KEEP = Math.ceil(REACT * 60), past = new WeakMap<Game, { tick: number; l: Ghost[][] }>();
function recall(g: Game, q: P, trust = 1, see = REACT): Ghost {
  let m = past.get(g); if (!m) past.set(g, (m = { tick: -1, l: [] }));
  if (m.tick !== g.tick) { m.tick = g.tick; crowd(g).forEach((p) => { const l = (m!.l[p.id] ??= []); l.push({ x: p.x, y: p.y, z: p.z, vx: p.vx, vz: p.vz }); if (l.length > KEEP + 1) l.shift(); }); }
  const h = m.l[q.id], v = h?.[Math.max(0, h.length - 1 - Math.ceil(see * 60))] ?? q; return dist(v, q) > 6 ? { x: q.x, y: q.y, z: q.z, vx: 0, vz: 0 } : { x: v.x + v.vx * see * trust, y: v.y, z: v.z + v.vz * see * trust, vx: v.vx, vz: v.vz };
}
function still(p: P, m: object) { const v = at.get(m); at.set(m, { x: p.x, y: p.y, z: p.z }); return !!v && dist(v, p) < 0.012; }
/** 高處架點：比目標高、看得到目標、距離合適；有胸牆或邊緣遮住下半身的優先 */
const perchCache = new Map<number, V[]>();
function perch(goal: V, i: number) {
  const k = locate(goal) + ({ arena: 0, forge: 1e6, citadel: 2e6 }[current] ?? 0);
  if (!perchCache.has(k)) {
    const l: { n: V; s: number }[] = [], top = { ...goal, y: goal.y + 1.2 };
    for (let i = 0; i < nodes.length; i += 2) {
      const n = nodes[i], d = dist(n, goal);
      if (n.y < goal.y + 1.8 || d < 6 || d > 34 || !clear(eye(n), top) || travel(goal, n) > 90) continue;
      l.push({ n, s: -Math.abs(d - 17) + (clear({ ...n, y: n.y + 0.7 }, top) ? 0 : 7) });
    }
    l.sort((a, b) => b.s - a.s); const out: V[] = []; for (const { n } of l) if (out.length < 3 && out.every((v) => dist(v, n) > 5)) out.push(n);
    perchCache.set(k, out);
  }
  const l = perchCache.get(k)!; return l.length ? l[i % l.length] : undefined;
}
/** 附近能切斷敵方視線的位置 */
function cover(p: P, foe: P, g: Game) {
  let best: V | undefined, s = 11;
  const o = eye(foe);
  for (let j = 0; j < 26; j++) {
    const a = j * 2.4, r = 1.6 + j * 0.24, i = locate({ x: p.x + Math.cos(a) * r, y: p.y, z: p.z + Math.sin(a) * r });
    if (i < 0) continue;
    const n = nodes[i], c = dist(p, n) + Math.abs(n.y - p.y) * 2;
    if (c < s && !clear(o, chest(n), g.fx) && dist(n, foe) > 4) { s = c; best = n; }
  }
  return best;
}
/** 目標附近的隨機落腳處：走得到、同一高度、不和隊友擠在一起 */
function wander(g: Game, p: P, c: V, r: number): V | undefined {
  for (let j = 0; j < 9; j++) {
    const a = g.rand() * 6.283, l = r * (0.35 + 0.65 * g.rand()), i = locate({ x: c.x + Math.cos(a) * l, y: c.y, z: c.z + Math.sin(a) * l }); if (i < 0) continue; const n = nodes[i];
    if (dist(n, c) > r + 0.8 || Math.abs(n.y - p.y) > 0.7 || dist(n, p) < 0.9 || !clear({ ...p, y: p.y + 0.8 }, { ...n, y: n.y + 0.8 }, g.fx) || g.ps.some((q) => q !== p && !q.dead && q.team === p.team && dist(q, n) < 1.4)) continue;
    return n;
  }
}
/** 核心死鬥的 AI 略為敏銳：反應快一成多、準度高約一成、少一點停火空檔 */
const keen = (l: (typeof levels)[number], on?: boolean) => (on ? { ...l, react: Math.max(l.see, l.react * 0.87), sway: l.sway * 0.91, duty: Math.min(0.9, l.duty + 0.05) } : l);
/** 走位、採買與地圖戰術。實際送出的指令由 decide.ts 再加上該階級的交戰判斷 */
export function think(g: Game, p: P): Input {
  let m = minds.get(p);
  if (!m || m.leg !== g.leg || Math.abs(wrap(m.yaw - p.yaw)) > 2.4) minds.set(p, (m = { yaw: p.yaw, pitch: 0, seen: 0, foe: -1, think: p.id % 5, hide: 0, side: p.id % 2 ? 1 : -1, plan: "", leg: g.leg, wait: 0, stall: 0, look: p.id % 5, view: [], cast: 1, rest: 0, drift: 0, off: 0, toss: 0, noise: 0, bored: 0, roamT: 0, mark: { x: p.x, y: p.y, z: p.z }, markT: 0, ear: 0, hp: p.hp, pain: 0, shot: 0, lit: new Map() }));
  const L = keen(levels[lvOf(g, p)], g.r.core), base = policy(g, p), see = L.see, T = g.r.core && lvOf(g, p) >= 5 ? { ...base, hurt: 0.4 } : base; recall(g, p); // 職業以上血量剩四成就先找掩護
  // 操控靈鷹：朝最近的敵人飛，沒看見就飛向目標點
  if (p.t.scout) { const f = g.fx.find((f) => f.owner === p.id && f.kind === "hawk"); if (f) { const q = near(f, g.ps.filter((q) => !q.dead && q.team !== p.team && !q.t.cloak && dist3(q, f) < 34 && clear(f, chest(q), g.fx))), v = q ? chest(q) : m.goal ? { ...m.goal, y: m.goal.y + 2 } : { ...f, y: f.y }; if (q) report(g, p.team, q); return { x: 0, z: 0, yaw: q || dist(f, v) > 3 ? (q ? angle(f, v) : bearing(f, v)) : f.yaw, pitch: q ? lift(f, v) : 0.05 }; } }
  const c_ = g.core.st, dt = 1 / g.r.hz, foes = g.ps.filter((q) => !q.dead && q.team !== p.team && !q.t.scout), atk = p.team === g.attack, ex = exits[g.exit], core = g.r.core, w = gait[p.a], melee = !w.speed;
  if (--m.look <= 0) { m.look = 5; const sham = mirages(g).filter((q) => q.team !== p.team); m.view = p.t.blind > 0.3 ? [] : (sham.length ? [...foes, ...sham] : foes).filter((q) => { const l = dist3(p, q); if (l > 60 || (q.t.cloak && l > 5)) return false; if (core && l > 4 && !q.t.mark && g.tick - (p.assist[q.id] ?? -999) > 50 && Math.cos(angle(p, q) - p.yaw) < 0.42) return false; return sight(p, q, g.fx); }); }
  const seen = m.view.filter((q) => !q.dead);
  const eyed = seen.reduce<P | undefined>((b, q) => { const c = (a: P) => dist3(p, a) - (a.bag ? 14 : 0) - (a.hp < a.max * 0.4 ? T.low : 0) - (T.mate && g.ps.some((r) => r !== p && r.team === p.team && !r.dead && g.tick - (a.assist[r.id] ?? -999) < 60) ? T.mate : 0) - (a.id === m!.foe ? 2 : 0); return !b || c(q) < c(b) ? q : b; }, undefined);
  if (eyed && eyed.id === m.foe) m.seen += dt; else { m.seen = 0; m.foe = eyed?.id ?? -1; }
  // 看見後至少經過 0.2 秒才算察覺：在那之前不轉頭、不通報、不改變行動
  const foe = eyed && m.seen >= see ? eyed : undefined;
  if (core && foe) for (const q of seen) report(g, p.team, q);
  // 被隊友標出輪廓的敵人：同樣過 0.2 秒才算掌握
  if (core) for (const q of foes) { const s = m.lit.get(q.id); if (!q.t.seen) { if (s) m.lit.delete(q.id); } else if (s === undefined) m.lit.set(q.id, g.tick); else if (g.tick - s >= see * 60) report(g, p.team, q); }
  if (core) for (const f of g.fx) if (f.kind === "rite" && f.time >= see && g.ps[f.owner].team !== p.team && dist3(f, p) < 34) report(g, p.team, g.ps[f.owner]);
  if (p.hp < m.hp - 1) m.pain = Math.min(1.2, m.pain + 0.5); m.hp = p.hp; m.pain = Math.max(0, m.pain - dt); m.shot = Math.max(0, m.shot - dt);
  m.hide = Math.max(0, m.hide - dt); m.wait = Math.max(0, m.wait - dt);
  const d = foe ? dist3(p, foe) : 99, hurt = p.hp / p.max;
  // 每 0.2 秒重新決策，其餘時間執行既定計畫
  if (core) { if (--m.think <= 0) { m.think = 12 + (p.id % 3); m.order = g.phase === "prep" ? muster(g, p) : tactics(g, p, foe); if (g.phase === "play" && !foe && !m.order.use) { const e = errand(g, p); if (e && !(p.a === 26 && known(g, { ...p, x: e.x, y: e.y, z: e.z }, 11))) m.order = { goal: e, plan: "魂火", stop: 0.7 }; } m.goal = m.order.goal; m.plan = m.order.plan; if (g.phase === "play" && foe && g.rand() < L.cover && hurt < T.hurt && !m.hide && !m.wait && p.cd.A > 0.25 && !m.order.use) { m.cover = cover(p, foe, g); if (m.cover) { m.hide = T.hide; m.wait = T.wait; } } if (g.rand() < T.flip) m.side *= -1; if (foe) m.lost = { x: foe.x, y: foe.y, z: foe.z }; else if (g.rand() < 0.08) m.lost = undefined; } }
  else if (--m.think <= 0) {
    m.think = 12 + (p.id % 3);
    const pal = g.ps.find((q) => !q.bot && !q.dead && q.team === p.team);
    const reserve = pal && !pal.bag && atk && g.time > g.r.duration - 14 ? near(pal, g.loot) : undefined;
    const mates = g.ps.filter((q) => q !== p && !q.dead && q.team === p.team), carrier = mates.find((q) => q.bag), thief = foes.find((q) => q.bag);
    const cost = (v: V) => travel(p, v), pick = <T extends V>(l: T[], bonus = (_: T) => 0) => l.reduce<T | undefined>((b, v) => (!b || cost(v) - bonus(v) < cost(b) - bonus(b) ? v : b), undefined);
    const med = (hurt < 0.5 && !p.bag) || hurt < 0.25 ? pick(g.packs.filter((v) => !v.cd)) : undefined;
    const claimed = (l: V) => mates.some((q) => q.bot && minds.get(q)?.goal === l && cost(l) > 1);
    const loot = pick(g.loot.filter((l) => l !== reserve && (atk || l.drop) && !claimed(l)), (l) => l.value / 14);
    if (med && cost(med) < 34) { m.goal = med; m.plan = "治療"; }
    else if (atk) {
      const enough = p.bag >= 350 || (p.bag && (!loot || cost(loot) > 16 || g.time < 32));
      if (enough || (p.bag && g.time < 25)) { m.goal = ex; m.plan = "撤離"; }
      else if (carrier && (!loot || cost(loot) > 26)) { const v = dir(angle(carrier, ex)); m.goal = { x: carrier.x + v.x * 3, y: carrier.y, z: carrier.z + v.z * 3 }; m.plan = "護送"; }
      else { m.goal = loot ?? ex; m.plan = "拾取"; }
    } else {
      const drop = loot && cost(loot) < 22 ? loot : undefined;
      if (drop) { m.goal = drop; m.plan = "回收"; }
      else if (thief) { const cut = travel(thief, ex) * 0.55 > cost(thief) || dist(thief, ex) < 10; m.goal = cut ? thief : ex; m.plan = "截擊"; }
      else {
        // 守方：遠程先佔高台看住寶物，近戰在高價點附近巡守
        const hot = g.loot[Math.min(g.loot.length - 1, Math.floor(p.id / 2) % Math.max(1, g.loot.length))] ?? ex;
        m.goal = (!melee && perch(hot, p.id >> 1)) || hot; m.plan = melee ? "巡守" : "架點";
      }
    }
    if (!foe && m.lost && !p.bag && dist(p, m.lost) > 2 && m.plan !== "拾取") m.goal = m.lost; else if (!foe) m.lost = undefined;
    if (foe) m.lost = { x: foe.x, y: foe.y, z: foe.z };
    // 受創且技能未就緒時退入掩體，再伺機拉出
    if (foe && !p.bag && g.rand() < L.cover && hurt < T.hurt && !m.hide && !m.wait && (p.cd.A > 0.25 || p.cd.Q > 1) && (!melee || d > 6)) { m.cover = cover(p, foe, g); if (m.cover) { m.hide = T.hide + (p.id % 3) * 0.2; m.wait = T.wait; } }
    if (g.rand() < T.flip) m.side *= -1;
  }
  p.intent = m.hide ? "掩護" : m.plan;
  // 看見敵方的街區招式：走出範圍，或躲到掩體後
  const peril = g.phase === "play" ? hazard(g, p) : undefined; if (peril?.hide && !(m.hide && m.cover)) { m.cover = cover(p, peril.hide, g); if (m.cover) { m.hide = 1.2; } }
  const goal = m.goal ?? ex, out: Input = { x: 0, z: 0, yaw: p.yaw, pitch: 0 };
  const go = (v: V, stop = 0.6) => { if (dist(p, v) > stop || Math.abs(p.y - v.y) > 1.2) { const a = bearing(p, v); out.x = Math.sin(a); out.z = -Math.cos(a); return a; } return m!.yaw; };
  let look = m.yaw, tilt = 0;
  const o = m.order;
  /** 真正打得到對方時才停步瞄準；打不到就繼續走位 */
  const fight = !!foe && (melee ? d < 16 : d < Math.min(w.range - 4.5, w.range * T.reach));
  if (core && o) {
    if (m.hide && m.cover) look = go(m.cover, 0.5);
    else if (foe && !o.use && fight && o.plan !== "退守") {
      const near_ = p.t.spin ? 1 : melee ? w.range * 0.62 : 0;
      if (melee && d > near_ + 1) look = go(foe);
      else {
        // 橫移急停開火：射擊瞬間停步，冷卻時換位
        // 守在架點的人只在附近小幅換位，離太遠就往回移，不把架槍的優勢讓出去
        if (o.post && !atk && !melee && dist(p, goal) > 1.3) { const r = angle(p, foe) + Math.PI / 2; m.side = Math.sin(r) * (goal.x - p.x) - Math.cos(r) * (goal.z - p.z) > 0 ? 1 : -1; }
        const s = melee || p.cd.A > T.stop ? m.side : 0, a = angle(p, foe) + (Math.PI / 2) * (s || 1), i = locate({ x: p.x + Math.sin(a) * 1.3, y: p.y, z: p.z - Math.cos(a) * 1.3 });
        if (s && i >= 0 && Math.abs(nodes[i].y - p.y) < 0.8 && clear({ ...p, y: p.y + 0.8 }, { ...nodes[i], y: nodes[i].y + 0.8 }, g.fx)) { out.x = Math.sin(a); out.z = -Math.cos(a); } else if (s) m.side *= -1;
      }
    } else if (melee && foe && !o.use && o.hold) {
      // 近戰被遠處的人看見：進攻時左右閃動逼近，防守時退到看不見的角度等對方靠近
      if (atk && c_ !== "live") { const a = bearing(p, foe) + Math.sin(g.tick * 0.05 + p.id) * 0.6; out.x = Math.sin(a); out.z = -Math.cos(a); }
      else if (!m.hide && !m.wait) { m.cover = cover(p, foe, g); if (m.cover) { m.hide = 1.6; m.wait = 5; } }
    } else if (!o.hold && !(o.use && dist(p, goal) < 1.6)) look = go(goal, o.stop ?? 0.7);
    if (!foe) { const n = heard(g, p); m.ear = n ? m.ear + dt : 0; if (n && L.react < 0.8 && m.ear >= see) m.noise = 1.2; m.noise = Math.max(0, m.noise - dt); const f = n && m.noise ? n : m.lost && dist(p, m.lost) < 26 && clear(eye(p), { ...m.lost, y: m.lost.y + 1.2 }) ? m.lost : o.hold ? ((!atk && T.watch && known(g, p, T.watch + 8)) || o.face) : undefined; if (f) { look = angle(p, f) + Math.sin(g.tick * 0.011 + p.id * 2) * 0.13; tilt = lift(eye(p), { ...f, y: f.y + 1.3 }); } }
    // 推進時槍口先擺向已知敵蹤，不盯著腳下的路
    if (!foe && T.watch && !o.hold && !m.noise && g.phase === "play" && !(m.hide && m.cover)) { const v = known(g, p, T.watch); if (v) { look = angle(p, v); tilt = lift(eye(p), { ...v, y: v.y + 1.3 }); } }
    if (g.phase === "prep") { m.stall = 0; const k = o.pace ?? 0; out.x *= k; out.z *= k; if (Math.hypot(out.x, out.z) < 0.05) look = (o.face ? angle(p, o.face) : m.yaw) + Math.sin(g.time * 0.55 + p.id * 1.9) * 0.3; }
  }
  else if (m.hide && m.cover) look = go(m.cover, 0.5);
  else if (foe && !p.bag && m.plan !== "治療" && (melee ? d < 13 : d < w.range * 0.8 && (m.plan !== "拾取" || d < 22))) {
    const want = melee ? w.range * 0.62 : Math.min(20, w.range * 0.4);
    if (d > want + 1.5) look = go(foe); else {
      const a = angle(p, foe) + (d < want - 3 && !melee ? Math.PI * 0.72 : Math.PI / 2) * m.side, i = locate({ x: p.x + Math.sin(a) * 1.4, y: p.y, z: p.z - Math.cos(a) * 1.4 });
      if (i >= 0 && Math.abs(nodes[i].y - p.y) < 0.8 && clear({ ...p, y: p.y + 0.8 }, { ...nodes[i], y: nodes[i].y + 0.8 })) { const k = !melee && p.cd.A <= T.stop && d > 5 ? 0 : 0.85; out.x = Math.sin(a) * k; out.z = -Math.cos(a) * k; } else m.side *= -1;
    }
  } else look = go(goal, m.plan === "截擊" ? 1.6 : 0.7);
  // 核心死鬥：除了架槍與瞄準，不在原地罰站。集結與等待期間在附近小範圍走動、換角度
  if (core && o && g.phase === "play") {
    const post = o.plan === "架點" || o.plan === "守住核心", idle_ = Math.hypot(out.x, out.z) < 0.05 && !fight && !o.use && !p.use && !m.toss && !(m.hide && m.cover);
    m.bored = idle_ ? m.bored + dt : m.roam ? m.bored : 0;
    if (fight || o.use || (m.hide && m.cover) || dist(p, goal) > 5) { m.roam = undefined; if (fight) m.bored = 0; }
    else if (m.bored > (post ? (atk ? 4 : 6) + (p.id % 3) : 0.25)) {
      m.roamT -= dt;
      if (!m.roam || m.roamT <= 0 || dist(p, m.roam) < 0.5) { m.roam = wander(g, p, goal, post ? 1.8 : 3.6); m.roamT = 1.6; if (post) m.bored = 0; }
      if (m.roam) { const a = bearing(p, m.roam); out.x = Math.sin(a) * 0.55; out.z = -Math.cos(a) * 0.55; }
    }
    if (post && m.roam && m.bored < 1) { if (dist(p, m.roam) < 0.5 || (m.roamT -= dt) <= 0) m.roam = undefined; else { const a = bearing(p, m.roam); out.x = Math.sin(a) * 0.55; out.z = -Math.cos(a) * 0.55; } }
  }
  if (peril?.away !== undefined && !p.use) { out.x = Math.sin(peril.away); out.z = -Math.cos(peril.away); m.roam = undefined; }
  // 每 0.7 秒檢查實際位移：互相頂住或卡角時，兩人往不同側讓開
  if ((m.markT += dt) > 0.7) { if (g.phase === "play" && Math.hypot(out.x, out.z) > 0.4 && !p.t.mute && !p.t.air && !p.t.lock && !p.t.root && !foe && dist(p, m.mark) < 0.35) { m.side = p.id % 4 < 2 ? 1 : -1; m.stall = Math.max(m.stall, 0.9); m.roam = undefined; } m.markT = 0; m.mark = { x: p.x, y: p.y, z: p.z }; }
  // 想走卻沒有位移時脫困：先跳，再側移
  m.stall = g.phase === "play" && Math.hypot(out.x, out.z) > 0.5 && !p.t.mute && !p.t.air && !p.t.lock && still(p, m) ? m.stall + dt : Math.max(0, m.stall - dt * 3);
  if (m.stall > 0.35) { const e = Math.atan2(out.x, -out.z) + m.side * (m.stall > 0.8 ? 1.5 : 0.5); out.x = Math.sin(e); out.z = -Math.cos(e); out.jump = m.stall < 0.8; if (m.stall > 1.5) { m.stall = 0; m.side *= -1; } }
  if (foe) {
    // 預判移動並加入隨機瞄準誤差，誤差隨觀察時間收斂
    const q = recall(g, foe, T.pre, see), aim_ = L.lead * T.lead, lead = w.speed ? Math.min(0.7, d / w.speed) : 0, sway = L.sway * (core && o?.post && !atk ? 0.55 : 1) * (p.a === 2 ? 1.08 : 1) * (0.5 + 1 / (1 + m.seen * 1.1)) * (1 + Math.min(0.6, Math.hypot(q.vx, q.vz) / 14)), at = { x: q.x + q.vx * lead * aim_, y: q.y + 1.05 + (m.seen > see + 0.25 && p.a !== 3 && !melee ? L.head * T.head * 0.55 : 0), z: q.z + q.vz * lead * aim_ };
    // 瞄準誤差＝規律飄移＋偶發的失手偏移，每 0.4 至 1 秒換一次
    if ((m.drift -= dt) <= 0) { m.drift = 0.4 + g.rand() * 0.6; m.off = (g.rand() + g.rand() - 1) * 1.1; }
    look = angle(p, at) + (Math.sin(g.tick * 0.051 + p.id * 9) * 0.6 + m.off) * sway;
    tilt = lift(eye(p), at) + Math.sin(g.tick * 0.067 + p.id * 5) * sway * 0.5 + (p.a === 3 ? d * 0.0017 : 0);
  }
  // 沒有敵人時，順手拆掉擋路的構造物
  const job = !foe && g.phase === "play" && !o?.use && !o?.toss && !p.bag && (g.tick + p.id) % 4 === 0 ? chore(g, p) : undefined; if (job || foe || g.phase !== "play") m.job = job; else if ((g.tick + p.id) % 4 === 0) m.job = undefined;
  if (m.job) { look = angle(p, m.job); tilt = lift(eye(p), m.job) + (p.a === 3 ? dist3(p, m.job) * 0.0017 : 0); if (melee && dist(p, m.job) > w.range * 0.7) { out.x = Math.sin(look); out.z = -Math.cos(look); } }
  // 投擲戰術技能：先把準星移到落點再施放
  const toss = core && g.phase === "play" && !foe ? o?.toss : undefined;
  if (toss && clear(eye(p), { ...toss.v, y: toss.v.y + 0.3 }, g.fx) && dist(p, toss.v) < (throwRange[p.a + toss.k] ?? 20) && m.toss < 1.4) { look = angle(p, toss.v); tilt = lift(eye(p), toss.v); m.toss += dt; out.x = out.z = 0; } else if (!toss) m.toss = 0;
  const turn = L.turn * dt, a = wrap(look - m.yaw);
  m.yaw = wrap(m.yaw + Math.max(-turn, Math.min(turn, a * 0.24)));
  m.pitch += Math.max(-turn, Math.min(turn, (tilt - m.pitch) * 0.2));
  out.yaw = m.yaw; out.pitch = m.pitch;
  if (core) { if (g.phase === "prep") return out; if (o?.use) { out.use = true; if (p.use) return out; } if (toss && m.toss > 0.35 && Math.abs(wrap(look - m.yaw)) < 0.03 && Math.abs(tilt - m.pitch) < 0.03 && !p.t.lock) { m.toss = 0; m.think = 0; out.act = toss.k; return out; } if (p.t.blind > 0.3) return out; }
  if (p.bag && !p.cd.D && !p.t.lock && foe && d < 14) { out.act = "D"; return out; }
  const l = g.reach(p);
  if (!core && l && dist(l, p) < g.r.pickup * 0.9) { out.act = "F"; return out; }
  const more = reflex(g, p, foe && m.seen >= L.react ? foe : undefined, hurt); if (more) { out.act = more; return out; }
  if (m.job && !p.t.lock && !p.cd.A && Math.abs(wrap(look - m.yaw)) < 0.06 && Math.abs(tilt - m.pitch) < 0.08 && (!melee || dist(p, m.job) < w.range)) { out.act = "A"; return out; }
  // 開火節奏有停頓，不會無限連打
  m.cast = Math.max(0, m.cast - dt); m.rest -= dt;
  if (m.rest < -1.6 * L.duty) m.rest = 1.6 * (1 - L.duty) * (0.6 + g.rand() * 0.8);
  // 原地架槍的人比推進中的人早一步反應
  if (!foe || m.hide || m.seen < Math.max(see, L.react * (o?.post ? (atk ? 0.85 : 0.5) : 1))) return out;
  // 看見可格擋的攻勢才舉盾，且不是每次都成功
  if (!p.cd.B && (g.tick + p.id * 7) % 7 === 0 && g.fx.some((f) => f.time >= see && f.b && g.ps[f.owner].team !== p.team && dist3(f, p) < (f.speed ? 5 : 4.5) && (f.speed || f.kind.startsWith("cast")))) { if (g.rand() < L.block) out.act = "B"; return out; }
  if (!p.cd.D && g.fx.some((f) => f.time >= see && !f.b && f.kind.startsWith("cast") && f.kind !== "castA" && g.ps[f.owner].team !== p.team && dist3(f, p) < f.r + 0.6) && g.rand() < L.dodge) { out.act = "D"; const e = angle(p, foe) + m.side * 1.6; out.x = Math.sin(e); out.z = -Math.cos(e); return out; }
  // 連續挨打時側閃脫離火線
  if (T.slip && m.pain > 0.7 && !p.cd.D && !p.t.lock && !p.bag && g.rand() < T.slip * 0.12) { out.act = "D"; const e = angle(p, foe) + m.side * 1.5; out.x = Math.sin(e); out.z = -Math.cos(e); m.pain = 0; return out; }
  // 近戰以閃避突進縮短距離
  if (melee && d > w.range + 1.2 && d < 12 && !p.cd.D && !p.t.lock && g.rand() < 0.03 + L.dodge * 0.15) { out.act = "D"; return out; }
  if (Math.abs(a) > 0.2 || p.t.lock) return out;
  // 對手擺出反擊架勢時收手
  if (foe.t.stance && hush(g, foe)) return out;
  const skill = m.cast ? undefined : choose(g, p, foe, d, foes, hurt);
  if ((skill === "Q" || skill === "E") && inkveil(g, p)) return out;
  if (skill) m.cast = L.skill * (0.7 + g.rand() * 0.6) * (skill === "Q" && (p.a === 22 || p.a === 27) ? 0.3 : 1); // 佈矛、點烽後馬上接第二招
  if (!skill && m.rest > 0) return out;
  // 跑動中散射大：遠處等停穩再扣扳機
  if (!skill && !melee && spread(p.a, p.vx, p.vz, p.ground) * d > 0.4) return out;
  out.act = skill ?? (d < w.range + (melee ? 0 : -4) ? "A" : undefined);
  // 慢射武器打完一發縮回掩體，等冷卻好再探頭
  if (T.peek && out.act === "A" && !p.cd.A && !melee && w.chain[0].gap > 0.6 && !m.hide && d > 9 && !o?.use && g.rand() < T.peek) { m.cover = cover(p, foe, g); if (m.cover && dist(p, m.cover) < 3.2) m.hide = w.chain[0].gap * 0.75; }
  return out;
}
/** 依局勢挑技能，保留大招給關鍵時刻，不照固定順序傾倒 */
function choose(g: Game, p: P, q: P, d: number, foes: P[], hurt: number) {
  const mates = g.ps.filter((a) => a.team === p.team && !a.dead && dist3(a, p) < 8), pack = foes.filter((a) => dist(a, q) < 6).length, key = q.bag > 0 || (g.r.core && (q.bar > 0 || foes.length >= 2) && pack >= policy(g, p).crowd) || pack > 1 || (q.hp < q.max * 0.55 && q.hp > 45) || (g.time < 25 && hurt < 0.7);
  if (p.t.spin || p.t.bind) return undefined;
  const e = exits[g.exit], hold = !g.r.core && dist(q, e) < 7, threw = (k: string) => d < throwRange[p.a + k] && Math.abs(q.y - p.y) < 7;
  const can = (k: "Q" | "E" | "R") => !p.cd[k] && !locked(g, p, k) && !p.t.seal && !(p.t.gag && k !== "Q");
  if (p.a > 12) return wish(g, p, q, { d, foes, hurt, key, gate: (g.tick + p.id * 11) % 40 === 0, can });
  if (can("R") && key) {
    if (p.a === 6 && d < 5.5) return "R"; if (p.a === 8 && d < 22) return "R"; if (p.a === 11 && d < 28) return "R"; if (p.a === 12 && d < 32) return "R"; if ((p.a === 7 || p.a === 9 || p.a === 10) && threw("R") && (hold || pack > 1 || g.r.core)) return "R";
    if (p.a === 0 && d < 20 && (d > 5 || hurt < 0.6)) return "R"; if (p.a === 1 && d < 7) return "R"; if (p.a === 2 && d < 45) return "R";
    if (p.a === 3 && threw("R") && (hold || pack > 1 || q.t.slow)) return "R"; if (p.a === 4 && threw("R") && (hold || pack > 1)) return "R"; if (p.a === 5 && d < 15 && hurt < 0.75) return "R";
  }
  const gate = (g.tick + p.id * 11) % 40 === 0;
  if (can("Q") && [q.bleed >= 2 && d < 5.6 && !!p.cd.E, d < 16 && q.a > 1 && gate, d < 18 && gate, d < 5, threw("Q") && (hold || gate), (hurt < 0.7 || mates.some((a) => a.hp < a.max * 0.6)) && d < 25, d < 6, d > 9 && d < 32 && gate && hurt < 0.75, d < 14 && gate, d > 6 && d < 18 && gate, threw("Q") && gate, d > 3 && d < (q.t.prey ? 18 : 13), threw("Q") && (hold || gate)][p.a]) return "Q";
  if (can("E") && [d < 24 && d > 3.5, d < 18 && d > 3, threw("E") && gate, d < 22 && gate, d < 22 && (q.t.hooked > 0 || gate), threw("E") && (d < 7 || hold || gate), d > 3 && d < 9, d < 16 && hurt < 0.55 && gate, d > 2.5 && d < 9.5, hurt < 0.75 || (gate && mates.length > 1), (hurt < 0.45 || d < 13) && gate, d < 12, (hurt < 0.5 || d > 14) && gate][p.a]) return "E";
  return undefined;
}
export { field };
