import type { Game } from "./game";
import { P, Effect, angle, chest, dir, dist } from "./model";
import { gait, SIEGE } from "../config/agents";
import { exits, V } from "../config/maps";
import { has } from "../config/shop";
import { reviveTime } from "../config/rules";
import { art, swing } from "../config/loot";
import { edge, gain, marks, trim } from "../config/core";
import { shift } from "./move";
import { add } from "./skills";
import { bonus, broke, dodged, felled, held, landed, relief, spared, stood, slots } from "./street";
/** 傷害來源歸屬：1＝Q、2＝E、3＝R。統計與被動判定共用 */
export const slot: Record<string, number> = { ember: 1, wave: 1, seal: 1, charge: 1, bramble: 1, hawkblast: 1, whip: 1, reflect: 1, bolt: 1, spike: 1, net: 1, yank: 1, slam: 2, surge: 2, ring: 2, ram: 2, crush: 2, barrel: 2, meteor: 2, shard: 2, lava: 2, sound: 2, chime: 2, sanctum: 2, aura: 2, flurry: 3, finale: 3, flock: 3, tide: 3, sunfall: 3, bagua: 3, wolf: 3, roots: 3, quake: 3, dragon: 3, dragonblast: 3, spikes: 3, void: 3, stasis: 3, cyclone: 3, basic: 0, splash: 0, burst: 0, ...slots };
export function heal(g: Game, p: P, n: number, by?: P) {
  if (p.dead || n <= 0) return;
  if (p.t.poison) n *= 0.5; // 中毒：治療減半
  const was = p.hp; p.hp = Math.min(p.max, p.hp + n * g.r.mend);
  if (by) by.st.heal += p.hp - was;
}
/** 護盾：核心死鬥依治療倍率放大 */
export function guard(g: Game, p: P, n: number, t: number) { if (p.t.poison) n *= 0.5; p.shield = Math.max(p.shield, n * g.r.mend); p.t.shield = Math.max(p.t.shield, t); }
const cut = (p: P, s: number) => { p.cd.E = Math.max(0, p.cd.E - s); };
/** 被動觸發的內部冷卻：期間內重複命中不計 */
const ready = (p: P, s: number) => { if (p.t.icd > 0) return false; p.t.icd = s; return true; };
export const rooted = (g: Game, p: P) =>
  p.a === 3 && (dist(p, exits[g.exit]) <= (g.r.core ? 0 : g.r.radius) || g.fx.some((f) => f.owner === p.id && ["wall", "fire", "spikes"].includes(f.kind) && dist(p, f) < f.r + 1));
/** 推開；回傳實際推動的比例，撞牆時小於 1 */
export function push(g: Game, p: P, v: V, d: number) {
  if (Math.abs(d) > 0.3 && held(g, p)) return 1;
  if (rooted(g, p)) d *= 0.5;
  const w = dir(angle(v, p)), x = p.x, z = p.z;
  shift(p, w.x * d, w.z * d, g.fx);
  return Math.abs(d) < 1e-6 ? 1 : Math.hypot(p.x - x, p.z - z) / Math.abs(d);
}
/** 格擋只對正面有效 */
export const guards = (q: P, p: V) => { const a = angle(q, p) - q.yaw; return q.t.block > 0 && (dist(p, q) < 0.4 || Math.cos(a) > -0.1); };
/** 護衛劍陣反射與格擋共用的回饋（鑫鎧） */
export function bulwark(g: Game, q: P) { guard(g, q, 25, 2); cut(q, 3); }
export function hit(g: Game, p: P, q: P, n: number, b: boolean, k: string, head = false) {
  // 右鋭終結一擊與城礫地刺無視閃避
  if (q.t.safe || q.dead || q.team === p.team) return false;
  if (q.t.dodge && k !== "spike" && k !== "finale") { dodged(g, p, q, k); return false; }
  const t = q.t, a = k === "basic", s = slot[k] ?? 4, skill = s > 0 && s < 4;
  if (b && q.t.stance && stood(g, p, q)) return false;
  if (b && guards(q, p)) {
    t.block = 0; t.counter = g.r.counter;
    q.cd.B *= 0.4; if (!g.r.core) q.cd.Q = Math.max(0, q.cd.Q - 0.8);
    if (q.a === 1 && !a) bulwark(g, q);
    if (has(q, "riposte")) add(g, q, "riposte", q, 4.2, 0.16, 32);
    if (dist(p, q) < 5) { p.t.lock = Math.max(p.t.lock, 0.55); p.t.combat = g.r.combat; }
    q.st.parry++; if (q.a === 25) { q.t.flow = 3; q.gauge = 1; q.cd.E = 0; if (q.t.twin) q.cd.B = 0; }
    g.emit("parry", q, p, 0, k);
    return false;
  }
  let tag = head ? "head" : "hit", plus = 0;
  if (head) n *= k === "dragon" ? SIEGE.head / SIEGE.hit : g.r.core ? (marks[p.a]?.head ?? g.r.head) : g.r.head;
  if (k === "whip" && q.bleed) { plus += 28 * q.bleed; heal(g, p, 12 * q.bleed); q.bleed = t.bleed = 0; tag = "burst"; p.cd.E = 0; }
  if (k === "surge" && t.wet) plus += 30;
  if (a && p.t.charge) { n *= 2; p.t.charge = 0; tag = "crit"; }
  if (p.t.counter) { n *= 1.4; p.t.counter = 0; tag = "counter"; }
  else if (p.t.buff && g.rand() < 0.24) { n *= 1.5; tag = "crit"; }
  // 普攻強化類被動
  if (a) {
    if (p.a === 4 && (t.slow || t.mute || t.hooked)) { plus += 15; cut(p, 1); }
    if (p.a === 5 && ready(p, 2)) {
      const low = g.ps.filter((m) => !m.dead && m.team === p.team && dist(m, p) <= 7).reduce((x, m) => (m.hp / m.max < x.hp / x.max ? m : x), p);
      heal(g, low, 12, p); low.t.speed = Math.max(low.t.speed, 2); cut(p, 1); g.emit("mend", p, low);
    }
    if (p.a === 6 && p.stage === 2 && ready(p, 2)) { cut(p, 2); heal(g, p, 15, p); }
    if (p.a === 7 && t.mark && ready(p, 1.5)) { plus += 15; cut(p, 1.5); }
    if (p.a === 8) tidal(g, p, 8);
    if (p.a === 9 && p.t.tag) { p.t.tag = 0; plus += 25; tag = "burst"; }
    if (p.a === 12 && Math.cos(angle(p, q) - q.yaw) > 0.25) { n *= 1.6; if (tag === "hit") tag = "crit"; }
    if (p.a === 2 && p.t.tag) { p.t.tag = 0; add(g, p, "burst", q, 2.5, 0.14, 30); g.emit("impact", p, q, 0, "burst"); }
  }
  // 技能命中類被動
  if (skill) {
    if (p.a === 2 && (k === "bolt" || k === "barrel") && ready(p, 2)) { p.t.tag = 8; cut(p, 2); }
    if (p.a === 3 && ready(p, 1.5)) cut(p, 1.5);
    if (p.a === 4) t.slow = Math.max(t.slow, 0.9);
    if (p.a === 8) tidal(g, p, 12);
  }
  if (p.a > 12 || t.decree || q.t.seen) plus += bonus(g, p, q, a, k);
  if (k === "fire" && p.a === 6 && ready(p, 2)) { cut(p, 2); heal(g, p, 15, p); }
  if (k === "fire" && p.a === 3 && ready(p, 1.5)) cut(p, 1.5);
  if (g.r.core && (a || k === "splash")) n *= trim[p.a] * (marks[p.a]?.hit ?? 1);
  if (!g.r.core && (a || k === "splash")) n *= swing[p.a];
  n *= a || k === "splash" ? g.r.ttk * edge[p.weapon] : 1;
  // 定額加成與技能走同一套倍率
  const scale = g.r.power * (g.r.core ? gain[p.a] : art[p.a]); n = a || k === "splash" ? n + plus * scale : (n + plus) * scale;
  if (p.a === 6) n *= 1 + 0.22 * (1 - p.hp / p.max);
  if (p.a === 11 && p.st.lone) n *= 1.08;
  n *= (t.mark ? 1.1 : 1) * (t.weak ? 1.12 : 1) * (rooted(g, q) ? 0.85 : 1) * (t.ward ? 0.5 : 1);
  n *= relief(g, p, q);
  if (p.a === 0) { if (a || k === "ring") { q.bleed = Math.min(3, q.bleed + 1); t.bleed = 6; } if (!a) t.weak = 2; }
  if (n > 0 && !["fire", "net", "cyclone", "bramble", "yank", "poison", "burn", "miasma", "recall"].includes(k)) push(g, q, p, Math.min(0.24, n * 0.0025));
  const up = { quake: 1.1, riposte: 0.7, slam: 0.5, tide: 0.8 }[k];
  if (up) launch(g, p, q, up);
  if (k === "roots") { const own = g.fx.some((f) => f.kind === "bramble" && f.owner === p.id && dist(f, q) < f.r + 0.4); if (own) p.cd.E = 0; launch(g, p, q, own ? 1 : 0.45); }
  if (k === "chime") { t.mute = t.hooked ? 1.6 : 1.2; t.weak = 2; }
  if (k === "decoy" || k === "wolf") t.slow = 1.6;
  if (k === "wolf") t.prey = 3;
  if (k === "wave") { push(g, q, p, 2); t.wet = 2; }
  if (k === "surge") heal(g, p, t.wet ? 40 : 20, p);
  if (k === "spike") { t.dodge = 0; q.vx = q.vz = 0; t.lock = 0.3; }
  if (k === "spikes") { t.chill = 0.4; q.frost = 0.35; }
  if (k === "bagua") { t.chill = 1.05; q.frost = 0.25; }
  if (k === "hawkblast") { t.slow = 2; t.mark = 5; }
  for (const f of g.fx) if (f.kind === "stasis" && g.ps[f.owner].team === q.team && dist(f, q) < f.r) { f.damage += n; n *= 0.45; }
  n = spared(g, p, q, n, k);
  // 蓄勢中的貫成對護盾傷害加倍
  const twice = p.a === 13 && p.t.steady && (a || k === "charger") ? 2 : 1, had = q.shield, worn = Math.min(n * twice, q.shield), absorbed = worn / twice;
  q.shield -= worn; q.st.soak += absorbed;
  // 盟煦的護盾被打爆時反震
  if (had > 0 && q.shield <= 0 && t.halo && q.halo >= 0) { t.halo = 0; const by = g.ps[q.halo]; add(g, by, "aura", q, 3.5, 0.16, 30); g.emit("aegis", q); }
  if (p.a === 13 && had > 0 && q.shield <= 0) broke(g, p);
  n -= absorbed;
  const plated = Math.min(n, q.armor); q.armor -= plated; q.st.soak += plated;
  n = Math.min(q.hp, n - plated);
  t.cloak = 0;
  q.hp -= n;
  p.st.dmg += n; q.st.taken += n; p.st.src[k === "fire" ? (p.a === 6 ? 1 : 2) : s] += n;
  if (a) { p.st.hit++; if (head) p.st.head++; }
  t.hit = 0.16; t.combat = p.t.combat = g.r.combat;
  q.assist[p.id] = g.tick;
  if (!g.r.core) p.cd.R = Math.max(0, p.cd.R - n * g.r.chargePerDamage);
  if (a && has(p, "leech")) p.hp = Math.min(p.max, p.hp + n * 0.2);
  if (q.hp > 0 && q.hp < q.max * 0.3 && (has(q, "aegis") || q.a === 10) && !q.cd.aegis) { guard(g, q, has(q, "aegis") ? 80 : 45, 4); q.cd.aegis = 25; g.emit("aegis", q); }
  g.emit(tag, p, q, Math.round(n), k);
  q.history = q.history.filter((x) => g.tick - x.tick <= g.r.hz * 3).slice(-11);
  q.history.push({ from: p.id, key: k, n: Math.round(n), tick: g.tick });
  landed(g, p, q, n, a, k);
  if (q.hp <= 0) fall(g, p, q, n, k);
  return true;
}
/** 倒地結算：擊殺、助攻、掉落與各種參與擊殺的被動 */
export function fall(g: Game, p: P, q: P, n: number, k: string) {
  q.deaths++;
  q.dead = g.r.core ? -1 : q.team === g.attack ? (g.r.quick && g.time > g.r.suddenDeath ? g.r.attackRevive : -1) : reviveTime(q.deaths, g.r);
  p.kills++; p.gold += g.r.bounty; p.orb++; q.orb++; q.st.deaths++; q.st.streak = 0; p.st.best = Math.max(p.st.best, ++p.st.streak); if (q.bag) p.st.stop++;
  for (const m of g.ps) if (m !== p && m.team === p.team && q.assist[m.id] !== undefined && g.tick - q.assist[m.id] < 8 * g.r.hz) m.st.assist++;
  if (has(p, "echo")) p.cd.Q = p.cd.E = 0;
  g.emit("kill", p, q, Math.round(n), k);
  if (q.bag) g.loot.push({ x: q.x, y: q.y, z: q.z, value: q.bag, drop: true });
  q.bag = q.bar = 0;
  // 參與擊殺：右鋭與凱輒重置 E，勇智縮短 E
  for (const m of g.ps) if (m.team === p.team && (m === p || g.tick - (q.assist[m.id] ?? -9999) < 8 * g.r.hz)) { if (m.a === 0 || m.a === 12) m.cd.E = 0; if (m.a === 11) cut(m, 3); }
  felled(g, q);
}
/** 擊飛 */
export function launch(g: Game, p: V, q: P, up: number) { if (held(g, q)) return; q.t.air = Math.max(q.t.air, up); q.vy = Math.min(8.4, up * 9.5); q.ground = false; push(g, q, p, 1.6); }
/** 彥帛「潮汐護體」：累積護盾，滿盾時縮短 E */
function tidal(g: Game, p: P, n: number) {
  const top = 30 * g.r.mend, was = p.shield; p.shield = Math.max(p.shield, Math.min(top, p.shield + n * g.r.mend)); p.t.shield = Math.max(p.t.shield, 4);
  if (was < top && p.shield >= top - 1e-6 && ready(p, 3)) { cut(p, 3); g.emit("aegis", p); }
}
export { cut, ready, chest, gait };
export type { Effect };
