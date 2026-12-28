import type { Game } from "./game";
import { agents, LOAD } from "../config/agents";
import { levelAt } from "../config/ai";
import { charge, economy, gear, orbs, plate } from "../config/core";
import { gates, siteOf, sites, spawns, useMap } from "../config/maps";
import { Input, P, V, dist, dist3, chest } from "./model";
import { clear, floorAt } from "./world";
import { add } from "./skills";
/** 核心死鬥：安裝／拆除、回合勝負、經濟與裝備。所有狀態都在 Game.core 與玩家欄位內，可直接隨快照同步。 */
export type Core = V & { st: "" | "carry" | "drop" | "live" | "off" | "boom"; by: number; t: number; site: number; half: number; plan: number; loss: number[]; won: number; why: string; ace: number };
export const newCore = (): Core => ({ st: "", by: -1, x: 0, y: 0, z: 0, t: 0, site: -1, half: 0, plan: 0, loss: [0, 0], won: -1, why: "", ace: -1 });
export const BLAST = 17;
export function resetCore(g: Game) {
  const c = g.core, r = g.r; useMap(r.map);
  g.attack = Math.floor(g.leg / r.swap) % 2;
  if (g.leg % r.swap === 0) { c.loss = [0, 0]; for (const p of g.ps) { p.gold = r.gold; p.weapon = p.armor = p.load = 0; p.dead = -1; } }
  if (g.scores[0] === r.win - 1 && g.scores[1] === r.win - 1) for (const p of g.ps) p.gold = economy.last;
  Object.assign(c, { st: "carry", t: 0, site: -1, half: 0, won: -1, why: "", ace: -1, plan: Math.floor(g.rand() * 2) });
  for (const p of g.ps) if (p.dead) p.weapon = p.armor = p.load = 0;
  g.ps.forEach((p) => g.respawn(p, true));
  const atk = g.ps.filter((p) => p.team === g.attack); c.by = (atk.find((p) => !p.bot) && atk.length > 1 ? atk[Math.floor(g.rand() * atk.length)] : atk[0]).id;
  for (const e of gates) add(g, g.ps[0], "gate", { x: (e.x0 + e.x1) / 2, y: 0, z: (e.z0 + e.z1) / 2 }, (e.x1 - e.x0) / 2, 999).vy = (e.z1 - e.z0) / 2;
  for (const p of g.ps) if (p.bot) shopBot(g, p);
}
export const price = (p: P, i: number) => (i === 4 ? charge[p.a] : gear[i].cost);
export function owned(p: P, i: number) { return i < 2 ? p.weapon > i : i < 4 ? p.armor >= plate[i - 1] : p.load >= LOAD; }
/** 可否採買：備戰期間，或開戰十二秒內還沒離開出生點、也沒交戰 */
export const shopping = (g: Game, p: P) => g.r.core && !p.dead && (g.phase === "prep" || (g.phase === "play" && g.r.duration - g.time < 12 && g.core.st !== "live" && !p.t.combat && spawns[p.team === g.attack ? 0 : 1].some((s) => dist(s, p) < 7)));
/** 一鍵採買的順序：重甲、名匠武器、精鍛武器、輕甲、技能充能；買不起的自動略過 */
export const quickBuy = [3, 1, 0, 2, 4, 4, 4];
export function buy(g: Game, p: P, i: number) {
  if (!shopping(g, p) || !gear[i] || owned(p, i) || p.gold < price(p, i)) return false;
  p.gold -= price(p, i);
  if (i < 2) p.weapon = i + 1; else if (i < 4) p.armor = plate[i - 1]; else p.load++;
  return true;
}
/** 機器人採買：有錢全買，缺錢存錢，全隊同調 */
function shopBot(g: Game, p: P) {
  const first = g.leg % g.r.swap === 0, team = g.ps.filter((q) => q.team === p.team), avg = team.reduce((s, q) => s + q.gold, 0) / team.length, last = g.leg % g.r.swap === g.r.swap - 1 || g.scores[1 - p.team] === g.r.win - 1;
  if (first) { buy(g, p, p.id % 4 < 2 ? 2 : 4); for (let i = 0; i < LOAD; i++) buy(g, p, 4); return; }
  // 半職業以上不空手存錢：重甲與技能充能便宜又有效，每回合先買齊；武器等錢夠或最後一回合再買
  if ((g.r.elo[p.id] ? levelAt(g.r.elo[p.id]) : g.r.ai) >= 5) { buy(g, p, 3); for (let i = 0; i < LOAD; i++) buy(g, p, 4); if (last || p.gold > 2900) { buy(g, p, 1); buy(g, p, 0); } return; }
  if (avg < 2600 && !last) { if (p.gold > 2800) buy(g, p, 2); return; }
  if (p.gold >= 4100) buy(g, p, 1); buy(g, p, 3); buy(g, p, 0); buy(g, p, 2); for (let i = 0; i < LOAD; i++) buy(g, p, 4);
}
/** 長按互動：進攻方安裝，防守方拆除。回傳是否正在互動（期間不能移動與攻擊）。 */
export function interact(g: Game, p: P, i: Input, dt: number) {
  const c = g.core, near = dist3(p, c) < 2;
  if (c.st === "drop" && p.team === g.attack && near) { c.st = "carry"; c.by = p.id; g.emit("loot", p); }
  const plant = c.st === "carry" && c.by === p.id && siteOf(p) >= 0, off = c.st === "live" && p.team !== g.attack && near;
  if (!i.use || (!plant && !off) || !p.ground || p.t.air || p.t.mute) { p.bar = 0; p.use = false; return false; }
  if (!p.bar) { g.emit(plant ? "planting" : "defusing", p); if (off) p.bar = c.half; }
  p.use = true; p.bar += dt; p.t.cloak = 0; p.t.combat = g.r.combat;
  if (off && p.bar > g.r.defuse / 2) c.half = g.r.defuse / 2;
  if (plant && p.bar >= g.r.plant) {
    Object.assign(c, { st: "live", x: p.x, y: p.y, z: p.z, t: g.r.fuse, site: siteOf(p), by: p.id }); g.time = g.r.fuse; p.bar = 0; p.st.plant++; p.orb++;
    for (const q of g.ps) if (q.team === p.team) q.gold = Math.min(economy.cap, q.gold + economy.plant);
    g.emit("plant", p);
  } else if (off && p.bar >= g.r.defuse) { c.st = "off"; p.bar = 0; p.st.defuse++; p.orb++; g.emit("defuse", p); finish(g, p.team, "核心已拆除"); }
  return true;
}
function finish(g: Game, team: number, why: string) {
  const c = g.core, r = g.r; if (c.won >= 0) return;
  c.won = team; c.why = why; g.scores[team]++; c.loss[team] = 0; const l = Math.min(2, c.loss[1 - team]++);
  const start = g.legs.reduce((a, x) => [a[0] + x.k[0], a[1] + x.k[1]], [0, 0]), kills = [0, 1].map((t) => g.ps.reduce((n, p) => n + (p.team === t ? p.kills : 0), 0) - start[t]);
  for (const p of g.ps) { p.gold = Math.min(economy.cap, p.gold + (p.team === team ? economy.win : economy.loss[l])); p.score = Math.round(p.kills * 180 + p.st.assist * 60 + p.st.dmg * 0.6 + (p.st.plant + p.st.defuse) * 120); if (!p.dead && p.team === team) p.st.save++; }
  g.legs.push({ s: [team === 0 ? 1 : 0, team === 1 ? 1 : 0], k: kills, t: Math.round(r.duration - Math.max(0, c.st === "carry" || c.st === "drop" ? g.time : 0)), a: g.attack, why });
  g.phase = g.scores[team] >= r.win ? "end" : "break"; g.time = r.break; for (const p of g.ps) { p.bar = 0; if (g.phase === "end" && !p.dead) { p.vx = p.vy = p.vz = 0; p.t.dodge = 0; p.y = Math.min(p.y, floorAt(p.x, p.z, p.y, g.fx)); p.ground = true; } } g.emit("over", g.ps[0]);
}
export function tickCore(g: Game, dt: number) {
  if (g.r.range) return;
  const c = g.core, atk = g.ps.filter((p) => p.team === g.attack && !p.dead), def = g.ps.filter((p) => p.team !== g.attack && !p.dead);
  if (c.st === "carry") { const p = g.ps[c.by]; if (p.dead) { Object.assign(c, { st: "drop", x: p.x, y: p.y, z: p.z, by: -1 }); g.emit("drop", p); } else { c.x = p.x; c.y = p.y; c.z = p.z; } }
  if (c.st === "live") {
    c.t -= dt; g.time = c.t;
    if (c.t <= 0) {
      c.st = "boom"; g.emit("coreboom", g.ps[c.by < 0 ? 0 : c.by], undefined, 0, "", c);
      for (const p of g.ps) if (!p.dead && dist(p, c) < BLAST && (dist(p, c) < 7 || clear({ ...c, y: c.y + 1.4 }, chest(p), []))) { p.hp = 0; p.dead = -1; p.st.deaths++; p.deaths++; p.weapon = p.armor = 0; }
      return finish(g, g.attack, "核心引爆");
    }
    if (!def.length) finish(g, g.attack, "全數殲滅"); return;
  }
  if (!atk.length) finish(g, 1 - g.attack, "全數殲滅"); else if (!def.length) finish(g, g.attack, "全數殲滅"); else if (g.time <= 0) finish(g, 1 - g.attack, "時間結束");
}
/** 特務能力的使用權：Q 要有充能，R 要有足夠戰績 */
export const locked = (g: Game, p: P, k: string) => g.r.core && ((k === "Q" && p.load <= 0) || (k === "R" && p.orb < orbs(p.a, g.r.win)));
export { agents, sites };
