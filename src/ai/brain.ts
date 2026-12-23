import type { Game } from "../core/game";
import { levels } from "../config/ai";
import { gait, throwRange } from "../config/agents";
import { exits, V } from "../config/maps";
import { angle, chest, dir, dist, dist3, eye, Input, lift, near, P, wrap } from "../core/model";
import { clear, sight } from "../core/world";
import { bearing, field, locate, nodes, travel } from "./path";
/** 每名機器人的短期記憶：不隨快照同步，僅由房主端使用。 */
type Mind = { yaw: number; pitch: number; seen: number; foe: number; think: number; goal?: V; hide: number; cover?: V; side: number; plan: string; leg: number; lost?: V; wait: number; stall: number; look: number; view: P[]; cast: number; rest: number; drift: number; off: number };
const minds = new WeakMap<P, Mind>();
const at = new WeakMap<object, V>();
function still(p: P, m: object) { const v = at.get(m); at.set(m, { x: p.x, y: p.y, z: p.z }); return !!v && dist(v, p) < 0.012; }
/** 高台據點：高於三公尺、對目標有視線、距離合適 */
const perchCache = new Map<number, V | undefined>();
function perch(goal: V) {
  const k = locate(goal);
  if (!perchCache.has(k)) {
    let best: V | undefined, s = -1e9;
    const top = { ...goal, y: goal.y + 1.2 };
    for (let i = 0; i < nodes.length; i += 3) {
      const n = nodes[i], d = dist(n, goal);
      if (n.y < goal.y + 2.8 || d < 7 || d > 34) continue;
      const c = -Math.abs(d - 18);
      if (c > s && clear(eye(n), top)) { s = c; best = n; }
    }
    perchCache.set(k, best);
  }
  return perchCache.get(k);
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
export function decide(g: Game, p: P): Input {
  let m = minds.get(p);
  if (!m || m.leg !== g.leg || Math.abs(wrap(m.yaw - p.yaw)) > 2.4) minds.set(p, (m = { yaw: p.yaw, pitch: 0, seen: 0, foe: -1, think: p.id % 5, hide: 0, side: p.id % 2 ? 1 : -1, plan: "", leg: g.leg, wait: 0, stall: 0, look: p.id % 5, view: [], cast: 1, rest: 0, drift: 0, off: 0 }));
  const human = g.ps.find((q) => !q.bot), L = levels[human && human.team === p.team ? 1 : g.r.ai] ?? levels[1];
  const dt = 1 / g.r.hz, foes = g.ps.filter((q) => !q.dead && q.team !== p.team), atk = p.team === g.attack, ex = exits[g.exit], melee = p.a < 2, w = gait[p.a];
  if (--m.look <= 0) { m.look = 5; m.view = foes.filter((q) => dist3(p, q) < 60 && sight(p, q, g.fx)); }
  const seen = m.view.filter((q) => !q.dead);
  const foe = seen.reduce<P | undefined>((b, q) => { const c = (a: P) => dist3(p, a) - (a.bag ? 14 : 0) - (a.hp < a.max * 0.35 ? 5 : 0); return !b || c(q) < c(b) ? q : b; }, undefined);
  if (foe && foe.id === m.foe) m.seen += dt; else { m.seen = 0; m.foe = foe?.id ?? -1; }
  m.hide = Math.max(0, m.hide - dt); m.wait = Math.max(0, m.wait - dt);
  const d = foe ? dist3(p, foe) : 99, hurt = p.hp / p.max;
  // 每 0.2 秒重新決策，其餘時間執行既定計畫
  if (--m.think <= 0) {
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
        m.goal = (!melee && perch(hot)) || hot; m.plan = melee ? "巡守" : "架點";
      }
    }
    if (!foe && m.lost && !p.bag && dist(p, m.lost) > 2 && m.plan !== "拾取") m.goal = m.lost; else if (!foe) m.lost = undefined;
    if (foe) m.lost = { x: foe.x, y: foe.y, z: foe.z };
    // 受創且技能未就緒時退入掩體，再伺機拉出
    if (foe && !p.bag && g.rand() < L.cover && hurt < 0.55 && !m.hide && !m.wait && (p.cd.A > 0.25 || p.cd.Q > 1) && (!melee || d > 6)) { m.cover = cover(p, foe, g); if (m.cover) { m.hide = 1.3 + (p.id % 3) * 0.3; m.wait = 5; } }
    if (g.rand() < 0.22) m.side *= -1;
  }
  p.intent = m.hide ? "掩護" : m.plan;
  const goal = m.goal ?? ex, out: Input = { x: 0, z: 0, yaw: p.yaw, pitch: 0 };
  const go = (v: V, stop = 0.6) => { if (dist(p, v) > stop || Math.abs(p.y - v.y) > 1.2) { const a = bearing(p, v); out.x = Math.sin(a); out.z = -Math.cos(a); return a; } return m!.yaw; };
  let look = m.yaw, tilt = 0;
  if (m.hide && m.cover) look = go(m.cover, 0.5);
  else if (foe && !p.bag && m.plan !== "治療" && (melee ? d < 13 : d < w.range * 0.8 && (m.plan !== "拾取" || d < 22))) {
    const want = melee ? w.range * 0.62 : Math.min(20, w.range * 0.4);
    if (d > want + 1.5) look = go(foe); else {
      const a = angle(p, foe) + (d < want - 3 && !melee ? Math.PI * 0.72 : Math.PI / 2) * m.side, i = locate({ x: p.x + Math.sin(a) * 1.4, y: p.y, z: p.z - Math.cos(a) * 1.4 });
      if (i >= 0 && Math.abs(nodes[i].y - p.y) < 0.8 && clear({ ...p, y: p.y + 0.8 }, { ...nodes[i], y: nodes[i].y + 0.8 })) { out.x = Math.sin(a) * 0.8; out.z = -Math.cos(a) * 0.8; } else m.side *= -1;
    }
  } else look = go(goal, m.plan === "截擊" ? 1.6 : 0.7);
  // 想走卻沒有位移時脫困：先跳，再側移
  m.stall = Math.hypot(out.x, out.z) > 0.5 && Math.hypot(p.vx, p.vz) > 1 && still(p, m) ? m.stall + dt : Math.max(0, m.stall - dt * 3);
  if (m.stall > 0.35) { const e = Math.atan2(out.x, -out.z) + m.side * (m.stall > 0.8 ? 1.5 : 0.5); out.x = Math.sin(e); out.z = -Math.cos(e); out.jump = m.stall < 0.8; if (m.stall > 1.5) { m.stall = 0; m.side *= -1; } }
  if (foe) {
    // 預判移動並加入隨機瞄準誤差，誤差隨觀察時間收斂
    const lead = w.speed ? Math.min(0.7, d / w.speed) : 0, sway = L.sway * (p.a === 2 ? 1.08 : 1) * (0.5 + 1 / (1 + m.seen * 1.1)) * (1 + Math.min(0.6, Math.hypot(foe.vx, foe.vz) / 14)), at = { x: foe.x + foe.vx * lead * L.lead, y: foe.y + 1.05, z: foe.z + foe.vz * lead * L.lead };
    // 瞄準誤差＝規律飄移＋偶發的失手偏移，每 0.4 至 1 秒換一次
    if ((m.drift -= dt) <= 0) { m.drift = 0.4 + g.rand() * 0.6; m.off = (g.rand() + g.rand() - 1) * 1.1; }
    look = angle(p, at) + (Math.sin(g.tick * 0.051 + p.id * 9) * 0.6 + m.off) * sway;
    tilt = lift(eye(p), at) + Math.sin(g.tick * 0.067 + p.id * 5) * sway * 0.5 + (p.a === 3 ? d * 0.0017 : 0);
  }
  const turn = L.turn * dt, a = wrap(look - m.yaw);
  m.yaw = wrap(m.yaw + Math.max(-turn, Math.min(turn, a * 0.24)));
  m.pitch += Math.max(-turn, Math.min(turn, (tilt - m.pitch) * 0.2));
  out.yaw = m.yaw; out.pitch = m.pitch;
  if (p.bag && !p.cd.D && !p.t.lock && foe && d < 14) { out.act = "D"; return out; }
  const l = g.reach(p);
  if (l && dist(l, p) < g.r.pickup * 0.9) { out.act = "F"; return out; }
  // 開火節奏有停頓，不會無限連打
  m.cast = Math.max(0, m.cast - dt); m.rest -= dt;
  if (m.rest < -1.6 * L.duty) m.rest = 1.6 * (1 - L.duty) * (0.6 + g.rand() * 0.8);
  if (!foe || m.hide || m.seen < L.react) return out;
  // 看見可格擋的攻勢才舉盾，且不是每次都成功
  if (!p.cd.B && (g.tick + p.id * 7) % 7 === 0 && g.fx.some((f) => f.b && g.ps[f.owner].team !== p.team && dist3(f, p) < (f.speed ? 5 : 4.5) && (f.speed || f.kind.startsWith("cast")))) { if (g.rand() < L.block) out.act = "B"; return out; }
  if (!p.cd.D && g.fx.some((f) => !f.b && f.kind.startsWith("cast") && f.kind !== "castA" && g.ps[f.owner].team !== p.team && dist3(f, p) < f.r + 0.6) && g.rand() < L.dodge) { out.act = "D"; const e = angle(p, foe) + m.side * 1.6; out.x = Math.sin(e); out.z = -Math.cos(e); return out; }
  // 近戰以閃避突進縮短距離
  if (melee && d > w.range + 1.2 && d < 12 && !p.cd.D && !p.t.lock && g.rand() < 0.03 + L.dodge * 0.15) { out.act = "D"; return out; }
  if (Math.abs(a) > 0.2 || p.t.lock) return out;
  const skill = m.cast ? undefined : choose(g, p, foe, d, foes, hurt);
  if (skill) m.cast = L.skill * (0.7 + g.rand() * 0.6);
  if (!skill && m.rest > 0) return out;
  out.act = skill ?? (d < w.range + (melee ? 0 : -4) ? "A" : undefined);
  return out;
}
/** 依局勢挑技能，保留大招給關鍵時刻，不照固定順序傾倒 */
function choose(g: Game, p: P, q: P, d: number, foes: P[], hurt: number) {
  const mates = g.ps.filter((a) => a.team === p.team && !a.dead && dist3(a, p) < 8), pack = foes.filter((a) => dist(a, q) < 6).length, key = q.bag > 0 || pack > 1 || (q.hp < q.max * 0.55 && q.hp > 45) || (g.time < 25 && hurt < 0.7);
  const e = exits[g.exit], hold = dist(q, e) < 7, threw = (k: string) => d < throwRange[p.a + k] && Math.abs(q.y - p.y) < 7;
  if (!p.cd.R && key) {
    if (p.a === 0 && d < 22) return "R"; if (p.a === 1 && d < 7) return "R"; if (p.a === 2 && d < 45) return "R";
    if (p.a === 3 && threw("R") && (hold || pack > 1 || q.t.slow)) return "R"; if (p.a === 4 && threw("R") && (hold || pack > 1)) return "R"; if (p.a === 5 && d < 15 && hurt < 0.75) return "R";
  }
  const gate = (g.tick + p.id * 11) % 40 === 0;
  if (!p.cd.Q && [q.bleed >= 2 && d < 5.6, d < 16 && q.a > 1 && gate, d < 18 && gate, d < 5, threw("Q") && (hold || gate), (hurt < 0.7 || mates.some((a) => a.hp < a.max * 0.6)) && d < 25][p.a]) return "Q";
  if (!p.cd.E && [d < 24 && d > 4 && gate, d < 14 && d > 3 && gate, threw("E") && (hold || gate), d < 20 && gate, d < 20 && gate, threw("E") && (d < 6 || hold)][p.a]) return "E";
  return undefined;
}
export { field };
