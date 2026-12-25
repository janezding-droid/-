import { writeFileSync } from "node:fs";
/** 指定陣容的對戰模擬：剋制關係、極端陣容，以及秒殺與控制時間的檢查。用法：match.ts 場數 種子 難度 輸出檔 [項目…] */
import { Game } from "../src/core/game"; import { rules } from "../src/config/rules"; import { coreRules, coreSetup, formats } from "../src/config/core"; import { agents, melee } from "../src/config/agents"; import { slot } from "../src/core/hit"; import { keep } from "../src/ai/path"; keep.n = 2500;
const [n, seed, ai] = process.argv.slice(2, 5).map(Number), out = process.argv[5], only = process.argv.slice(6), size = 5; let s = (seed * 7919 + 17) >>> 0;
const rnd = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296), all = agents.map((a) => a.id);
const draw = (pool: number[], k: number, not: number[] = []) => { const l = pool.filter((a) => !not.includes(a)), o: number[] = []; while (o.length < k && l.length) o.push(l.splice(Math.floor(rnd() * l.length), 1)[0]); return o; };
const fill = (l: number[], ban: number[] = []) => [...l, ...draw(all, size - l.length, [...l, ...ban])];
const build = [2, 14, 16, 18, 20, 21, 24, 27, 28, 29], support = all.filter((a) => agents[a].role === "支援"), spell = [3, 4, 8, 10, 16, 17, 27, 28];
const plans: Record<string, () => [number[], number[]]> = {
  "貫成對構造物": () => [fill([13], build), draw(build, 5)], "茈菘對雙支援": () => [fill([16], support), fill(draw(support, 2), [16])], "辛符對技能型": () => [fill([23], spell), draw(spell, 5)],
  "對照構造物": () => [fill([], [13, ...build]), draw(build, 5)], "對照雙支援": () => [fill([], [16]), fill(draw(support, 2), [16])], "對照技能型": () => [fill([], [23, ...spell]), draw(spell, 5)],
  "五構造物": () => [draw(build, 5), fill([])], "三支援": () => [fill(draw(support, 3)), fill([])], "五近戰": () => [draw(all.filter(melee), 5), fill([])], "彙靈緻璞雨槐": () => [fill([26, 18, 5]), fill([])],
};
const res: Record<string, unknown> = {}, burst: Record<string, number> = {}, hold: Record<string, number> = {}; let rounds = 0;
for (const [name, plan] of Object.entries(plans)) {
  if (only.length && !only.includes(name)) continue; let w = 0, r = 0, t = 0;
  for (let i = 0; i < n; i++) {
    const [a, b] = plan(), flip = i % 2, x = flip ? b : a, y = flip ? a : b, g = new Game({ ...rules, ...coreRules, ...formats.core4, ...coreSetup(size), size, bots: 0, ai, seed: seed + i * 977 }, x.flatMap((v, j) => [v, y[j]]), 0);
    const hp = g.ps.map(() => [] as number[]), run = g.ps.map(() => 0), who = g.ps.map(() => new Set<number>()); let seq = 0, guard = 0;
    while (g.phase !== "end" && guard++ < 60 * 60 * 40) {
      g.step(); if (g.phase !== "play") { hp.forEach((l) => (l.length = 0)); continue; }
      for (const e of g.events) if (e.seq > seq) { seq = e.seq; if (e.kind !== "kill") continue; const q = g.ps[e.target], old = hp[q.id][0]; if (hp[q.id].length < 60 || old < q.max * 0.98) continue; const l = q.history.filter((h) => g.tick - h.tick <= 60), from = new Set(l.map((h) => h.from)); if (from.size === 1 && !l.some((h) => slot[h.key] === 3)) { const k = agents[g.ps[e.id].a].name + "→" + [...new Set(l.map((h) => h.key))].join("+"); burst[k] = (burst[k] ?? 0) + 1; } }
      for (const q of g.ps) {
        const l = hp[q.id]; l.push(q.dead ? 0 : q.hp + q.shield + q.armor); if (l.length > 60) l.shift();
        if (!q.dead && (q.t.root > 0.05 || q.t.mute > 0.05 || q.t.air > 0.05)) { run[q.id]++; for (const h of q.history) if (g.tick - h.tick < 45) who[q.id].add(h.from); } else { if (run[q.id] > 93 && who[q.id].size === 1) { const k = agents[g.ps[[...who[q.id]][0]].a].name; hold[k] = Math.max(hold[k] ?? 0, run[q.id] / 60); } run[q.id] = 0; who[q.id].clear(); }
      }
    }
    const f = g.scores[flip] > g.scores[1 - flip]; w += f ? 1 : 0; r += g.scores[flip]; t += g.scores[0] + g.scores[1]; rounds += g.legs.length;
  }
  res[name] = { 場: n, 勝率: +((100 * w) / n).toFixed(1), 回合勝率: +((100 * r) / t).toFixed(1) }; if (out) writeFileSync(out, JSON.stringify({ res, burst, hold, rounds }));
}
console.log(JSON.stringify({ res, 回合: rounds, 一秒內秒殺: burst, 連續控制超過一秒半: hold }, null, 1));
