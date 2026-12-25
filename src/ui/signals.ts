import type { Game } from "../core/game";
import { agents } from "../config/agents";
import { near, P } from "../core/model";
import { exits } from "../config/maps";
import { travel } from "../ai/path";
import { slots } from "../core/street";
/** 唯一的當前目標：畫面標記、地面導引、狀態列共用 */
export function objective(g: Game, p: P) {
  if (g.r.core) return { v: g.core, name: "核心", color: "#ffca4a" };
  const ex = exits[g.exit], atk = p.team === g.attack, carrier = near(p, g.ps.filter((q) => q.bag > 0 && !q.dead && q.team !== p.team)), gold = "#ffca4a";
  if (p.bag) return { v: ex, name: "撤離點", color: gold };
  if (carrier) return { v: carrier, name: "攔截 " + agents[carrier.a].name, color: "#ff5a6e" };
  const best = g.loot.filter((l) => atk || l.drop).reduce<{ l?: (typeof g.loot)[number]; c: number }>((b, l) => { const c = travel(p, l) - l.value / 16; return c < b.c ? { l, c } : b; }, { c: 1e9 }).l;
  if (best && (atk || travel(p, best) < 24)) return { v: best, name: atk ? "寶物 " + best.value : "回收掉落", color: gold };
  return { v: ex, name: atk ? "撤離點" : "守住撤離點", color: atk ? gold : "#7fe4ff" };
}
const source: Record<string, "Q" | "E" | "R"> = { flurry: "R", finale: "R", crush: "E", barrel: "E", lava: "E", yank: "Q", hawkblast: "Q", aura: "E", cyclone: "R", dragonblast: "R", sanctum: "E", whip: "Q", ring: "E", moon: "R", reflect: "Q", ram: "E", quake: "R", bolt: "Q", dragon: "R", spike: "Q", meteor: "E", shard: "E", spikes: "R", net: "Q", sound: "E", chime: "E", void: "R", stasis: "R", ember: "Q", wave: "Q", seal: "Q", charge: "Q", bramble: "Q", slam: "E", surge: "E", erupt: "R", flock: "R", tide: "R", sunfall: "R", bagua: "R", wolf: "R", roots: "R", ...Object.fromEntries(Object.entries(slots).map(([k, v]) => [k, " QER"[v] as "Q"])) };
export function skill(p: P, k: string) {
  const a = agents[p.a], s = source[k], other: Record<string, string> = { basic: a.weapon, burst: a.passive, thorn: a.passive, fire: "灼燒", blast: "爆裂", splash: "碎岩", riposte: "裂空彈反", decoy: "殘影爆裂", poison: "中毒", burn: "著火", bond: "分魂" };
  return other[k] ?? (s ? a.skills[s].name : "衝擊");
}
export function recap(g: Game, p: P) {
  const last = p.history.at(-1); if (!last) return "";
  const sum = new Map<string, number>(); for (const e of p.history) { const t = agents[g.ps[e.from].a].name + "　" + skill(g.ps[e.from], e.key); sum.set(t, (sum.get(t) || 0) + e.n); }
  return "<b>遭 " + agents[g.ps[last.from].a].name + " 擊倒</b>" + [...sum].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, n]) => "<div><span>" + k + "</span><strong>" + n + "</strong></div>").join("") + (g.r.core ? "<em>" : "<em>") + (g.r.core ? "先貼牆、急停再開火。" : last.key === "basic" ? "武器閃金光時格擋，可立即反擊。" : "猩紅圈無法格擋，要用閃避離開。") + "</em>";
}
