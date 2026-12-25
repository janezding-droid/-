import type { Game } from "./game";
import { P, V, Effect, along, angle, chest, dir, dist, dist3, eye, lift, offset, wrap } from "./model";
import { cut, guard, hit } from "./hit";
import { add } from "./skills";
import { clear, floorAt, sight } from "./world";
/** 街區特務共用的工具：構造物判定、範圍選取、範圍破壞。各特務的招式寫在 street1–4.ts */
export type Cast = { g: Game; p: P; f: Effect; n: number; b: boolean; y: number; u: number; o: V; bolt: (kind: string, r: number, speed: number, range: number, d?: number, block?: boolean, yaw?: number, pitch?: number, wait?: number) => Effect; field: (kind: string, v: V, r: number, t: number, d?: number, block?: boolean) => Effect; ground: (v: V) => V };
export type Step = (g: Game, p: P, f: Effect, dt: number) => void;
export type Kit = {
  Q?: (c: Cast) => void; E?: (c: Cast) => void; R?: (c: Cast) => void;
  /** 各效果的每刻更新 */ steps?: Record<string, Step>;
  /** 飛行物消失時 */ ends?: Record<string, (g: Game, p: P, f: Effect) => void>;
  /** 施放條件；回傳 false 時不消耗資源 */ can?: (g: Game, p: P, k: "Q" | "E" | "R") => boolean;
  /** 再按一次 */ again?: (g: Game, p: P, k: "Q" | "E" | "R") => void;
  /** 每刻的被動 */ tick?: (g: Game, p: P, dt: number) => void;
  /** 舉盾、固守等狀態中仍能按的招式；回傳是否已處理 */ mid?: (g: Game, p: P, k: string) => boolean;
  /** 近戰普攻揮出時 */ swing?: (g: Game, p: P) => void;
  /** 命中前追加的傷害基數 */ plus?: (g: Game, p: P, q: P, basic: boolean, k: string) => number;
  /** 命中後 */ after?: (g: Game, p: P, q: P, basic: boolean, k: string, n: number) => void;
};
/** 構造物：有生命值、可以被打掉的場上效果。靈鷹是活物，不算 */
export const isBuild = (f: Effect) => f.hp > 0 && f.kind !== "hawk";
/** 牆形構造物的半寬；其他構造物的實體半徑（與作用範圍分開） */
const wall: Record<string, number> = { bulwark: 2, screen: 1, wallfly: 2 }, bulk: Record<string, number> = { beacon: 0.5, knellbell: 0.8, banner: 0.5, seed: 0.35, chirper: 0.35, campflag: 0.45, echo: 0.55 };
const tall: Record<string, number> = { beacon: 1.9, knellbell: 1.9, banner: 2.6, campflag: 2.2, echo: 1.8, seed: 0.4, chirper: 0.5 };
/** 點 v（半徑 r）是否碰到構造物 */
export function reached(e: Effect, v: V, r: number) {
  const w = e.kind === "snarenet" ? e.r : wall[e.kind];
  if (w) return v.y > e.y - 0.2 && v.y < e.y + 2.5 && along(v, { x: e.x, z: e.z, yaw: e.yaw + Math.PI / 2 }, w).d < 0.32 + Math.min(0.5, r);
  const h = tall[e.kind]; if (h) return Math.hypot(v.x - e.x, v.z - e.z) < bulk[e.kind] + r + 0.12 && v.y > e.y - 0.4 - r && v.y < e.y + h + r;
  return dist3(v, { x: e.x, y: e.y + 0.7, z: e.z }) < e.r + r + 0.2;
}
/** 近戰揮擊與範圍技能能否打到構造物 */
export const swept = (e: Effect, v: V, r: number) => { if (Math.abs(e.y - v.y) >= 3) return false; const w = e.kind === "snarenet" ? e.r : wall[e.kind]; return w ? along(v, { x: e.x, z: e.z, yaw: e.yaw + Math.PI / 2 }, w).d < r + 0.3 : reached(e, { x: v.x, y: e.y + 0.8, z: v.z }, r); };
/** 不受範圍技能波及：隱形陷阱、炸藥桶（只由射擊或靠近觸發） */
const shy = ["seal", "barrel", "hawk"];
/** 對敵方構造物造成傷害；歸零時移除並觸發破壞效果。回傳是否摧毀 */
export function dent(g: Game, e: Effect, p: P, n: number) {
  if (e.life <= 0) return false; e.hp -= n;
  const q = g.ps[e.owner];
  if (e.kind === "screen" && q.a === 18 && !q.t.icd) { q.t.icd = 1; cut(q, 3); }
  if (e.hp > 0) return false;
  e.life = 0; g.emit("break", p, q, 0, e.kind, { x: e.x, y: e.y + 0.8, z: e.z });
  if (e.kind === "echo") { if (!p.t.seen) g.emit("mark", q, p, 0, "seen"); p.t.seen = Math.max(p.t.seen, 3); }
  if (p.a === 13 && e.kind !== "echo") { guard(g, p, 30, 4); cut(p, 4); g.emit("aegis", p); }
  return true;
}
/** 範圍技能波及構造物：每個效果只結算一次 */
export function raze(g: Game, p: P, f: Effect, n: number, inside: (e: Effect) => boolean) {
  for (const e of g.fx) if (isBuild(e) && e.life > 0 && !shy.includes(e.kind) && g.ps[e.owner].team !== p.team && inside(e)) dent(g, e, p, n); void f;
}
export const foes = (g: Game, p: P) => g.ps.filter((q) => !q.dead && q.team !== p.team);
export const mates = (g: Game, p: P) => g.ps.filter((q) => !q.dead && q.team === p.team);
export const level = (f: V, q: V, h = 2.6) => q.y > f.y - 1.5 && q.y < f.y + h;
/** 扇形內且沒有隔牆的敵人 */
export const cone = (g: Game, p: P, yaw: number, r: number, cos: number) => foes(g, p).filter((q) => dist(p, q) < r && level(p, q, 3) && (dist(p, q) < 0.7 || Math.cos(angle(p, q) - yaw) > cos) && sight(p, q, g.fx));
/** 以準星方向量測偏角，取最接近的對象 */
export function pick<T extends V>(p: P, list: T[], max: number, wide: number, at: (v: T) => V = (v) => v): T | undefined {
  let best: T | undefined, s = wide;
  for (const v of list) { const c = at(v), l = dist3(p, c); if (l > max || l < 0.05) continue; const a = Math.hypot(wrap(angle(p, c) - p.yaw), (lift(eye(p), c) - p.pitch) * 0.6); if (a < s) { s = a; best = v; } }
  return best;
}
/** 準星旁看得見的敵人（殘影也會騙到鎖定，由呼叫端決定） */
export const target = (g: Game, p: P, max: number, wide = 0.4) => pick(p, foes(g, p).filter((q) => !q.t.safe && (!q.t.cloak || dist3(p, q) < 5) && sight(p, q, g.fx)), max, wide, chest);
/** 長方形範圍：沿 yaw 從 0 到 long，左右各 half */
export const strip = (o: V, yaw: number, q: V, long: number, half: number) => { const d = dir(yaw), x = q.x - o.x, z = q.z - o.z, u = x * d.x + z * d.z; return u > -0.3 && u < long && Math.abs(x * d.z - z * d.x) < half; };
/** 沿地面量出一段不穿牆的距離 */
export function reachTo(g: Game, p: P, yaw: number, max: number, step = 0.5) {
  let v: V = { x: p.x, y: p.y, z: p.z };
  for (let d = step; d <= max; d += step) { const q = offset(p, yaw, d), y = floorAt(q.x, q.z, v.y + 0.3, g.fx, 0.5); if (!clear({ ...v, y: v.y + 0.9 }, { x: q.x, y: y + 0.9, z: q.z }, g.fx)) break; v = { x: q.x, y, z: q.z }; }
  return v;
}
/** 顯形：只標出輪廓，不增加傷害 */
export function reveal(g: Game, by: P, q: P, t: number) { if (!q.t.seen) g.emit("mark", by, q, 0, "seen"); q.t.seen = Math.max(q.t.seen, t); }
/** 中毒：不疊加，只刷新 */
export function venom(p: P, q: P, t: number) { q.t.poison = Math.max(q.t.poison, t); q.by.poison = p.id; }
/** 死期：最多三層 */
export function omen(p: P, q: P) { q.doom = Math.min(3, (q.t.doom ? q.doom : 0) + 1); q.t.doom = 8; q.by.doom = p.id; }
export { add, along, angle, chest, clear, cut, dir, dist, dist3, eye, floorAt, guard, hit, lift, offset, sight, wrap };
export type { Effect, Game, P, V };
