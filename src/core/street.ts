import type { Game } from "./game";
import { P, Effect, angle, chest, dist, dist3 } from "./model";
import { cut, fall, guard, hit } from "./hit";
import { add } from "./skills";
import { floorAt, sight } from "./world";
import { K } from "../config/street";
import { art } from "../config/loot";
import { gain } from "../config/core";
import { Cast, Kit, foes, reveal } from "./streetkit";
import { kits as a } from "./street1";
import { kits as b } from "./street2";
import { kits as c } from "./street3";
import { kits as d } from "./street4";
/** 街區特務（13–29）的登錄處：把各批招式接到施放、更新與命中流程，並處理跨特務的通用狀態 */
export const kits: Record<number, Kit> = { ...a, ...b, ...c, ...d };
export const mid = (g: Game, p: P, k: string) => !p.t.mute && !p.t.air && !p.t.seal && (kits[p.a]?.mid?.(g, p, k) ?? false);
/** 貫成破陣：打爆護盾也算 */
export function broke(g: Game, p: P) { if (p.t.icd) return; p.t.icd = 1; guard(g, p, 30, 4); cut(p, 4); g.emit("aegis", p); }
export const swung = (g: Game, p: P) => kits[p.a]?.swing?.(g, p);
export const steps = Object.assign({}, ...Object.values(kits).map((k) => k.steps ?? {})) as Record<string, NonNullable<Kit["steps"]>[string]>;
export const ends = Object.assign({}, ...Object.values(kits).map((k) => k.ends ?? {})) as Record<string, (g: Game, p: P, f: Effect) => void>;
/** 沒有更新函式、純粹站在場上或只供畫面使用的效果；不可落入一般範圍傷害的流程 */
export const inert = ["inkpool", "jadefly", "palisade", "polish", "rallywave", "screen", "vowwave", "whistle"];
/** 傷害來源歸屬：1＝Q、2＝E、3＝R */
export const slots: Record<string, number> = { bash: 1, wallfly: 1, jadeshard: 2, hornblast: 2, bond: 2, burstshake: 1, seedburst: 1, palm: 1, whistle: 1, chirp: 1, javelin: 1, inkfall: 1, riptide: 1, hook: 1, toll: 1, netted: 1, charger: 2, cleft: 2, stride: 2, silk: 2, recall: 2, vortex: 2, flamewave: 2, drone: 2, jaw: 2, cavalry: 3, mesa: 3, axefall: 3, cage: 3, cagewall: 3, dipper: 3, shatter: 3, blaze: 3, shade: 3, volley: 3, phalanx: 3, tome: 3, dominion: 3, blade: 3, signal: 3, knell: 3, hunt: 3 };
export const can = (g: Game, p: P, k: "Q" | "E" | "R") => kits[p.a]?.can?.(g, p, k) ?? true;
export function release(c: Cast, k: "Q" | "E" | "R") { kits[c.p.a]?.[k]?.(c); }
/** 近戰普攻的實際距離：郡埕站在自己的矛旁邊時更長，勁樺空手時縮短 */
export const span = (g: Game, p: P, r: number) => (p.a === 22 && g.fx.some((f) => f.kind === "spear" && f.owner === p.id && f.life > 0 && dist(f, p) < 2.5) ? r + 0.8 : p.t.bare ? 2.7 : r);
/** 再按一次：在時限內、沒有被控制時觸發。回傳是否已處理 */
export function again(g: Game, p: P, k: string) {
  if (!p.t.again || p.again !== k || (p.t.rush && p.a === 17) || p.t.mute || p.t.air || p.t.gag || p.t.seal) return false;
  kits[p.a]?.again?.(g, p, k as "Q"); return true;
}
/** 正在固守、舉盾或引導時不能做別的事 */
export const busy = (p: P) => p.t.brace > 0 || p.t.carry > 0 || p.t.channel > 0;
/** 每刻：免疫、持續傷害與各自的被動 */
export function tick(g: Game, p: P, dt: number) {
  const t = p.t;
  if (t.rally) t.slow = t.chill = t.root = t.mute = 0; if (t.steady) t.slow = t.chill = t.root = 0;
  if (!t.doom) p.doom = 0; if (!t.again) p.again = "";
  if (g.tick % 30 === (p.id * 3) % 30) {
    if (t.poison) hit(g, g.ps[p.by.poison ?? 0], p, K.poison / 2, false, "poison");
    if (t.burn && !p.dead) hit(g, g.ps[p.by.burn ?? 0], p, 8, false, "burn");
  }
  if (!p.dead) kits[p.a]?.tick?.(g, p, dt);
}
/** 看得見的敵人施放 Q 或 E：辛符累積墨染；墨漬內施法會變慢。回傳額外前搖 */
export function inked(g: Game, p: P, k: string) {
  if (k === "R") return 0;
  for (const m of foes(g, p)) if (m.a === 23 && dist3(m, p) < K.sense && sight(m, p, g.fx)) { if (++m.gauge >= 3) { m.gauge = 0; guard(g, m, K.inkguard, 4); m.cd.E = 0; g.emit("aegis", m); } }
  const pool = g.fx.find((f) => f.kind === "inkpool" && f.life > 0 && g.ps[f.owner].team !== p.team && dist(f, p) < f.r && Math.abs(p.y - f.y) < 2); if (!pool) return 0;
  reveal(g, g.ps[pool.owner], p, 2); return K.blot;
}
// ── 命中流程的掛點
/** 陣旗內的隊友不受擊退與擊飛 */
export const held = (g: Game, q: P) => g.fx.some((f) => f.kind === "banner" && f.life > 0 && g.ps[f.owner].team === q.team && dist(f, q) < f.r);
export function bonus(g: Game, p: P, q: P, basic: boolean, k: string) {
  let n = kits[p.a]?.plus?.(g, p, q, basic, k) ?? 0;
  // 帥令：每名隊友的第一擊；站在他的戰旗或陣地裡時，每人可以再響應一次
  const zone = q.t.decree && q.heed & (1 << p.id) && !(q.heed & (1 << (p.id + 10))) && g.fx.some((f) => (f.kind === "banner" || f.kind === "dominion") && f.owner === q.by.decree && f.life > 0 && dist(f, q) < f.r);
  if (q.t.decree && g.ps[q.by.decree]?.team === p.team && (zone || !(q.heed & (1 << p.id))) && k !== "poison" && k !== "burn") { q.heed |= 1 << (zone ? p.id + 10 : p.id); n += K.decree; g.emit("heed", p, q); }
  return n;
}
/** 各種減傷 */
export function relief(g: Game, p: P, q: P) {
  let n = 1; const front = Math.cos(angle(q, p) - q.yaw) > 0.35;
  if (q.t.brace && front) n *= 0.6;
  if (q.a === 14 && q.gauge >= 0.6 && front) n *= 0.8;
  if (q.a === 24) n *= 1 - 0.05 * Math.min(3, foes(g, q).filter((e) => dist3(e, q) < 8).length);
  for (const f of g.fx) if (f.kind === "dominion" && f.life > 0) { const a = dist(f, p) < f.r, b = dist(f, q) < f.r; if (a !== b) { n *= 0.4; break; } }
  return n;
}
/** 扣血前：玉片減半、分魂轉移 */
export function spared(g: Game, p: P, q: P, n: number, k: string) {
  if (q.t.jade) {
    const by = g.ps[q.by.jade], rest = (m: P) => { q.t.jade = 0; q.chip = 0; g.emit("break", p, q, 0, "jade", chest(q)); if (m.a === 18 && !m.t.icd) { m.t.icd = 1; cut(m, 3); } };
    if (n >= K.jade) { n *= 0.5; rest(by); } else if (k !== "poison" && k !== "burn" && (q.chip += n) >= K.chip) rest(by);
  }
  const m = q.t.bond ? g.ps[q.by.bond] : undefined;
  if (m && m !== q && !m.dead) { const s = n * 0.4; n -= s; let b = s * 0.75;
    // 鎖魂鉤過的人替彙靈分擔一半
    const e = k !== "bond" && g.ps.find((e) => !e.dead && e.t.fetter && e.by.fetter === m.id && e.team !== m.team); if (e) { b *= 0.5; hit(g, m, e, b / (g.r.power * (g.r.core ? gain[m.a] : art[m.a])), false, "bond"); }
    bear(g, p, m, b, k); }
  return n;
}
/** 彙靈承擔的傷害：不再觸發其他效果，但會先扣護盾 */
function bear(g: Game, p: P, m: P, n: number, k: string) {
  const a = Math.min(n, m.shield); m.shield -= a; n = Math.min(m.hp, n - a); m.hp -= n; m.st.taken += n; p.st.dmg += n; p.st.src[slots[k] ?? (k === "basic" ? 0 : 4)] += n; m.t.combat = g.r.combat; m.assist[p.id] = g.tick; g.emit("hit", p, m, Math.round(n), "bond"); if (m.hp <= 0) fall(g, p, m, n, k);
}
/** 命中之後 */
export function landed(g: Game, p: P, q: P, n: number, basic: boolean, k: string) {
  if (q.a === 15 && n > 0) { q.gauge = Math.min(K.rage, q.gauge + n * 0.2); q.t.rage = 6; }
  if (p.a > 12) kits[p.a]?.after?.(g, p, q, basic, k, n);
  if (q.t.seen) for (const m of g.ps) if (m.a === 20 && m !== p && m.team === p.team && !m.dead && !m.t.icd) { m.t.icd = 1.5; cut(m, 1.5); }
  if (p.t.orders) { const m = g.ps[p.by.orders]; if (m && m !== p && !m.dead && !m.t.icd) { m.t.icd = 1; cut(m, 1); } }
  // 玉碎：每人每回合一次，留下一口氣並震開敵人
  if (q.hp <= 0 && q.t.vow && !(q.once & 1)) { const m = g.ps[q.by.vow]; q.once |= 1; q.t.vow = 0; q.hp = 25; q.t.safe = 0.35; add(g, m, "shatter", q, 3.5, 0.18, 60); g.emit("aegis", q); g.emit("break", p, q, 0, "vow", chest(q)); }
}
/** 有人倒地：場上有彙靈時留下魂火 */
export function felled(g: Game, q: P) {
  // 帥令的目標倒下：軍令轉給最近的敵人，崇役的 E 縮短
  const by = q.t.decree ? g.ps[q.by.decree] : undefined; if (by && !by.dead) { const n = g.ps.filter((e) => !e.dead && e.team === q.team && e !== q && dist3(e, q) < 12).sort((a, b) => dist(a, q) - dist(b, q))[0]; cut(by, 4); if (n) { n.t.decree = 4; n.by.decree = by.id; n.heed = 0; g.emit("mark", by, n, 0, "decree"); } }
  const m = g.ps.find((m) => m.a === 26); if (m) add(g, m, "soul", { x: q.x, y: floorAt(q.x, q.z, q.y + 0.3, g.fx), z: q.z }, 1.3, K.soul).stage = q.id; }
/** 閃避真的躲掉一次攻擊 */
export function dodged(_g: Game, _p: P, q: P, k: string) { if (q.a !== 19 || ["poison", "burn", "fire", "miasma"].includes(k) || q.t.icd) return; q.t.icd = 0.4; q.cd.D = 0; cut(q, 4); _g.emit("aegis", q); }
/** 鼎渝逆流：擋下正面攻擊並反斬。回傳是否擋下 */
export function stood(g: Game, p: P, q: P) { const k = kits[q.a]; if (Math.cos(angle(q, p) - q.yaw) < 0.2 || !k?.ends?.stance) return false; q.t.stance = 0; q.by.riptide = p.id; k.ends.stance(g, q, { ...({} as Effect), owner: q.id }); return true; }
