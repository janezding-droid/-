import type { Game } from "../core/game";
import { REACT, levels } from "../config/ai";
import { gait, throwRange } from "../config/agents";
import { K } from "../config/street";
import { along, angle, chest, dir, dist, dist3, Effect, eye, near, P, V, wrap } from "../core/model";
import { dipper, DIP } from "../core/street1";
import { strip } from "../core/streetkit";
import { grave, saving, stealable } from "../core/street4";
import { clear, sight } from "../core/world";
/** 街區特務的 AI：何時用技能、何時再按一次，以及看見敵方招式後如何應付。
 *  只依看得見的效果判斷，且每個效果出現至少 0.2 秒後才會反應；隱形陷阱與殘影一律當作不知情。 */
const mates = (g: Game, p: P, r = 99) => g.ps.filter((q) => q !== p && !q.dead && q.team === p.team && dist3(p, q) < r);
const mine = (g: Game, p: P, k: string) => g.fx.filter((f) => f.owner === p.id && f.kind === k && f.life > 0);
type Sense = { d: number; foes: P[]; hurt: number; key: boolean; gate: boolean; can: (k: "Q" | "E" | "R") => boolean };
const threw = (p: P, q: P, k: string, d: number) => d < throwRange[p.a + k] && Math.abs(q.y - p.y) < 7;
/** 有目標時想用哪個技能 */
export function wish(g: Game, p: P, q: P, { d, foes, hurt, key, gate, can }: Sense): "Q" | "E" | "R" | undefined {
  const pack = foes.filter((a) => dist(a, q) < 6).length, near_ = foes.filter((a) => dist(a, p) < 8).length, pals = mates(g, p), facing = Math.abs(wrap(angle(q, p) - q.yaw)) < 0.6;
  const R = can("R") && key, Q = can("Q"), E = can("E");
  switch (p.a) {
    case 13: if (R && d < 19 && Math.abs(q.y - p.y) < 1.5) return "R"; if (Q && d < 12 && (q.shield > 10 || q.t.block || p.t.slow || p.t.root)) return "Q"; if (Q && E && d < 13 && d > 3 && gate) return "Q"; if (E && d > 3 && d < 14 && Math.abs(q.y - p.y) < 1.5) return "E"; break;
    case 14: if (R && threw(p, q, "R", d) && (pack > 1 || q.use || hurt < 0.6)) return "R"; if (Q && d < 3.8 && (g.fx.some((f) => f.owner === q.id && f.kind.startsWith("cast") && f.kind !== "castA" && f.time >= REACT) || gate || q.hp < 120)) return "Q"; if (E && d > 6 && hurt < 0.8 && (p.t.combat > 1 || pals.length) && gate) return "E"; break;
    case 15: if (R && threw(p, q, "R", d) && d > 4) return "R"; if (E && d < 9.5 && (p.gauge > 24 || gate || q.t.slow || q.t.root) && Math.abs(q.y - p.y) < 1.5) return "E"; if (Q && d < 6 && facing && (p.gauge > 12 || near_ > 1) && hurt > 0.2) return "Q"; break;
    case 16: if (R && threw(p, q, "R", d) && (pack > 1 || q.use || d < 9)) return "R"; if (E && d < 14 && d > 3 && (gate || pals.some((m) => m.hp < m.max * 0.6 && dist(m, p) < 9))) return "E"; if (Q && d < 20 && gate) return "Q"; break;
    case 17: if (R && threw(p, q, "R", d) && (q.t.root || q.t.slow || q.t.air || pack > 1 || d < 7)) return "R"; if (Q && d < 5.4) return "Q"; if (E && d > 2.5 && d < 11) return "E"; break;
    case 18: if (R && pals.filter((m) => m.hp < m.max * 0.45 && dist3(m, p) < 12).length + +(hurt < 0.35) > 0) return "R"; if (Q && pals.some((m) => !m.t.jade && dist3(m, p) < 18 && m.t.combat) && gate) return "Q"; if (E && d > 5 && p.t.combat && (g.tick + p.id * 7) % 14 === 0) return "E"; break;
    case 19: if (R && d < 10) return "R"; if (E && d < 11 && d > 3 && (hurt > 0.5 || q.hp < q.max * 0.35)) return "E"; if (Q && gate && (hurt < 0.8 || d > 7)) return "Q"; break;
    case 20: if (R && d < 28) return "R"; if (Q && gate && d < 34 && !q.t.seen) return "Q"; break;
    case 21: if (R && pals.filter((m) => dist3(m, p) < 14).length >= Math.min(1, pals.length) && d < 20) return "R"; if (Q && d < 12 && (gate || pals.some((m) => dist3(m, p) < 10))) return "Q"; if (E && gate && hurt > 0.5 && d < 22) return "E"; break;
    case 22: { if (R && d < 16 && Math.abs(q.y - p.y) < 1.5) return "R"; const l = mine(g, p, "spear"), hits = l.filter((f) => { const a = along(q, { x: (f.x + p.x) / 2, z: (f.z + p.z) / 2, yaw: angle(p, f) }, dist(p, f) / 2); return a.d < 1 && dist(p, f) > 1.5; }).length; if (E && (hits >= 2 || (hits >= 1 && (gate || l.length >= 2 || q.hp < 90)))) return "E"; if (Q && d < 22 && d > 3 && l.length < K.spears) return "Q"; break; }
    case 23: if (R && d < 24) return "R"; if (E && g.fx.some((f) => f.time >= REACT && g.ps[f.owner].team !== p.team && (/^cast[QE]$/.test(f.kind) || stealable(g, p, f)) && dist3(f, p) < 16)) return "E"; if (E && d < 11 && gate) return "E"; if (Q && threw(p, q, "Q", d) && gate) return "Q"; break;
    case 24: if (R && d < 6.5 && (near_ > 1 || hurt < 0.6 || foes.length === 1)) return "R"; if (E && d < 6 && (gate || near_ > 1)) return "E"; if (Q && d < 19 && !q.t.decree && (pals.some((m) => dist3(m, q) < 24) || gate)) return "Q"; break;
    case 25: if (R && d < 8) return "R"; if (Q && d < 5 && facing && g.fx.some((f) => f.b && f.time >= REACT * 0.5 && f.owner === q.id && f.kind.startsWith("cast")) && g.rand() < 0.25) return "Q"; if (Q && d < 4 && facing && gate) return "Q"; if (Q && d < 12 && facing && q.cd.A < 0.12 && !q.t.lock && (g.tick + p.id * 5) % 20 === 0) return "Q"; if (E && d > 2.6 && d < 8) return "E"; break;
    case 26: if (Q && d < 14.5 && d > 4) return "Q"; if (E && pals.some((m) => m.t.combat && m.hp < m.max * 0.8 && dist3(m, p) < 13 && !m.t.bond) && hurt > 0.45) return "E"; break;
    case 27: { const l = mine(g, p, "beacon"); if (R && (d < 5 || l.some((f) => foes.some((e) => dist(e, f) < 5)))) return "R"; const b = l.find((f) => dist(f, q) < 8.5 && Math.abs(wrap(angle(f, q) - angle(p, q))) < 0.45); if (E && b) return "E"; if (Q && l.length < K.beacons && d < 18 && gate) return "Q"; break; }
    case 28: if (R && d < 26 && (q.doom > 0 || foes.length > 1 || gate)) return "R"; if (E && d < 9 && (q.doom >= 3 || gate || d < 5)) return "E"; if (Q && d < 11 && !mine(g, p, "knellbell").length) return "Q"; break;
    case 29: if (R && threw(p, q, "R", d) && (pack > 1 || d < 12)) return "R"; if (E && d < 12 && gate && !mine(g, p, "jaw").length) return "E"; if (Q && d < 15 && d > 5 && gate) return "Q"; break;
  }
  return undefined;
}
/** 可再按一次的招式，以及沒看見敵人也該做的事 */
export function reflex(g: Game, p: P, foe: P | undefined, hurt: number): "A" | "Q" | "E" | "R" | undefined {
  if (p.a < 13) return undefined; const beat = (n: number) => (g.tick + p.id * 11) % n === 0, d = foe ? dist3(p, foe) : 99;
  if (p.a === 14 && p.t.carry && p.t.carry < K.hold - 0.8 && foe && d < 9 && d > 1.5 && !p.cd.Q && (!g.r.core || p.load > 0) && Math.abs(wrap(angle(p, foe) - p.yaw)) < 0.3 && beat(15)) return "Q";
  if (p.a === 18 && foe && d < 16 && !p.cd.A && !p.t.lock && Math.abs(wrap(angle(p, foe) - p.yaw)) < 0.12 && mine(g, p, "screen").some((f) => f.time > 0.8 && dist(f, p) < 3 && Math.cos(angle(p, f) - p.yaw) > 0.4)) return "A";
  if (p.t.again) switch (p.a) {
    case 13: return foe && d < 9 && d > 1.5 && Math.abs(wrap(angle(p, foe) - p.yaw)) < 0.3 && p.t.again < K.again - 0.2 ? "E" : undefined;
    case 14: return !foe && p.t.again < K.hold - 1.4 && !p.t.combat ? "E" : undefined;
    case 15: { if (p.again === "Q") return undefined; const a = mine(g, p, "axe")[0]; return a && a.time > 0.35 && beat(9) && (!foe || (hurt > 0.35 && dist(a, foe) < 8) || (hurt < 0.35 && dist(a, foe) > 8)) ? "R" : undefined; }
    case 17: return foe && d > 2.2 && d < 10 && beat(12) && Math.abs(wrap(angle(p, foe) - p.yaw)) < 0.3 ? "E" : undefined;
    case 19: return p.again === "E" ? (foe && (hurt < 0.45 || p.cd.A > 0.3) && p.t.again < K.back - 0.7 && beat(14) ? "E" : undefined) : foe && beat(50) && (hurt < 0.6 || d > 4) ? "R" : undefined;
    case 21: { const f = mine(g, p, "campflag")[0]; return f && foe && hurt < 0.42 && dist(f, p) > 6 && !foe.t.mute ? "E" : undefined; }
  }
  if (p.a === 26 && !p.t.lock && !p.t.channel && saving(g, p) && (!foe || d > 14) && grave(g, p, 2.6)) return "R";
  if (p.a === 27 && !foe && beat(120) && p.load > 1 && !p.t.lock && !p.cd.Q && mine(g, p, "beacon").length < 2 && Math.hypot(p.vx, p.vz) < 1) return "Q";
  if (p.cd.E || p.t.lock) return undefined;
  if (p.a === 20 && !foe && beat(90) && !p.t.combat && !mine(g, p, "sentry").length && Math.hypot(p.vx, p.vz) < 1) return "E";
  if (p.a === 29 && !foe && beat(90) && !p.t.combat && !mine(g, p, "jaw").length && Math.hypot(p.vx, p.vz) < 1) return "E";
  return undefined;
}
/** 沒有敵人可打時，順手拆掉看得見的敵方構造物 */
const nuisances: Record<string, number> = { knellbell: 16, beacon: 26, banner: 18, seed: 12, chirper: 16, campflag: 20, snarenet: 14 };
export function chore(g: Game, p: P): V | undefined {
  const w = gait[p.a], reach = w.speed ? Math.min(26, w.range - 4) : 7;
  const f = near(p, g.fx.filter((f) => f.hp > 0 && f.life > 0 && f.time >= REACT + 0.2 && f.kind in nuisances && g.ps[f.owner].team !== p.team && dist3(f, p) < Math.min(reach, nuisances[f.kind]) && Math.cos(angle(p, f) - p.yaw) > 0.2 && clear(eye(p), { x: f.x, y: f.y + 0.9, z: f.z }, g.fx)));
  return f && { x: f.x, y: f.y + (f.kind === "seed" || f.kind === "chirper" ? 0.2 : 0.95), z: f.z };
}
/** 魂火：彙靈去牽回隊友或吸收回血；其他人順路踩熄對手的魂火 */
export function errand(g: Game, p: P): V | undefined {
  if (g.core.st === "carry" && g.core.by === p.id) return undefined; const l = g.fx.filter((f) => f.kind === "soul" && f.life > 1.5 && f.time > REACT && Math.abs(f.y - p.y) < 4); if (!l.length) return undefined;
  if (p.a === 26) { const mine_ = saving(g, p) ? near(p, l.filter((f) => g.ps[f.stage].team === p.team && dist(f, p) < 26)) : undefined; return mine_ ?? (p.hp < p.max * 0.75 ? near(p, l.filter((f) => dist(f, p) < 9)) : undefined); }
  return near(p, l.filter((f) => { const t = g.ps[f.stage].team; return t !== p.team && dist(f, p) < 7 && g.ps.some((m) => m.a === 26 && !m.dead && m.team === t && !(m.once & 2)); }));
}
/** 對手張開墨幕時，先不要把 Q、E 送給他 */
export const inkveil = (g: Game, p: P) => g.fx.some((f) => f.kind === "rewrite" && !f.stage && f.time >= REACT && g.ps[f.owner].team !== p.team && dist3(f, p) < 15);
/** 對手正在擺逆流架勢：看清楚後就停手 */
export const hush = (g: Game, q: P) => q.t.stance > 0 && g.fx.some((f) => f.kind === "stance" && f.owner === q.id && f.time >= REACT);
/** 每名機器人對每個效果只判定一次會不會注意到，難度越高越警覺 */
const noticed = new WeakMap<Effect, Map<number, boolean>>();
function wary(g: Game, p: P, f: Effect, grade: number) { let m = noticed.get(f); if (!m) noticed.set(f, (m = new Map())); if (!m.has(p.id)) m.set(p.id, g.rand() < [0.3, 0.7, 0.92][grade]); return m.get(p.id)!; }
/** 看見的危險區：回傳應該走的方向（弧度）；躲喪鐘時回傳 hide，由呼叫端找掩體 */
export function hazard(g: Game, p: P): { away?: number; hide?: P } | undefined {
  const grade = Math.max(0, Math.min(levels.length - 1, g.r.ai));
  for (const f of g.fx) {
    const o = g.ps[f.owner]; if (o.team === p.team || f.life <= 0 || f.wait > 0.4 || f.time < REACT) continue;
    const l = dist(f, p), side = (yaw: number) => { const d = dir(yaw), k = (p.x - f.x) * d.z - (p.z - f.z) * d.x; return yaw - (k > 0 ? -1 : 1) * -Math.PI / 2; };
    switch (f.kind) {
      case "signal": if (!o.dead && dist3(p, o) < 30 && sight(o, p, g.fx) && wary(g, p, f, grade)) return { hide: o }; break;
      case "knellbell": if (l < 6.4 && f.stage < 4 && 2 * (f.stage + 1) - f.time < 1.3 && Math.abs(f.y - p.y) < 3 && wary(g, p, f, grade)) return { away: angle(f, p) }; break;
      case "dipper": { if (l > 9 || !wary(g, p, f, grade)) break; for (let j = f.stage; j < Math.min(7, f.stage + 2); j++) { const v = dipper(f, j); if (dist(v, p) < DIP.r + 0.5) return { away: angle(v, p) }; } break; }
      case "axefly": if (l < 5.2 && wary(g, p, f, grade)) return { away: angle(f, p) }; break;
      case "miasma": if (l < f.r + 0.4 && Math.abs(f.y - p.y) < 2.5 && wary(g, p, f, grade)) return { away: angle(f, p) }; break;
      case "phalanx": case "cavalry": if (strip(f, f.yaw, p, 22, f.r + 0.6) && Math.abs(f.y - p.y) < 2.5 && wary(g, p, f, grade)) return { away: side(f.yaw) }; break;
      case "volley": if (strip(f, f.yaw, p, 30, f.r + 0.4) && wary(g, p, f, grade)) return { away: side(f.yaw) }; break;
      case "inkpool": if (l < f.r + 0.3 && Math.abs(f.y - p.y) < 2 && wary(g, p, f, grade)) return { away: angle(f, p) }; break;
      case "hunt": if (l < f.r && wary(g, p, f, grade)) return { away: Math.cos(angle(f, p) - f.yaw) > 0.4 || l < 1 ? f.yaw : f.yaw + wrap(angle(f, p) - f.yaw) * 0.4 }; break;
      case "blaze": if (l < f.r && !f.stage && wary(g, p, f, grade)) return { away: angle(f, p) }; break;
    }
  }
  return undefined;
}
void chest;
