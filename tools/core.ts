import { writeFileSync } from "node:fs";
/** 核心死鬥模擬：AI 5v5 整場，統計攻守勝率、回合結束方式、擊殺時間與英雄勝率。用法：core.ts 場數 種子 難度 */
import { Game } from "../src/core/game"; import { rules } from "../src/config/rules"; import { coreRules, coreSetup, formats } from "../src/config/core"; import { agents } from "../src/config/agents"; 
import { keep } from "../src/ai/path"; keep.n = 2500;
const [n, seed, ai, size = 5, fmt = 0] = process.argv.slice(2).map(Number), why: Record<string, number> = {}; let atk = 0, all = 0, t = 0, len = 0, plants = 0; const H = agents.map(() => ({ g: 0, w: 0, k: 0, d: 0, m: 0, q: 0, e: 0, r: 0 })), rows: unknown[] = [];
for (let i = 0; i < n; i++) {
  const g = new Game({ ...rules, ...coreRules, ...formats[fmt ? "core6" : "core4"], ...coreSetup(size), size, bots: size * 2, ai, seed: seed + i * 977 }, [], 0); let guard = 0; while (g.phase !== "end" && guard++ < 60 * 60 * 40) g.step();
  if (g.phase !== "end") { console.log("未結束", i, g.leg, g.scores, g.core.st); continue; }
  for (const l of g.legs) { all++; if (l.s[l.a!] ) atk++; why[l.why!] = (why[l.why!] ?? 0) + 1; t += l.t; } len += g.tick / 60;
  const w = g.scores[0] > g.scores[1] ? 0 : 1; for (const p of g.ps) { const h = H[p.a]; h.g++; h.w += p.team === w ? 1 : 0; h.k += p.kills; h.d += p.deaths; h.m += p.st.dmg; h.q += p.st.cast[0]; h.e += p.st.cast[1]; h.r += p.st.cast[2]; plants += p.st.plant; } rows.push({ s: g.scores, p: g.ps.map((p) => ({ a: p.a, t: p.team, k: p.kills, d: p.deaths, sc: p.score, m: Math.round(p.st.dmg), c: p.st.cast })) , a: g.legs.map((l) => (l.s[l.a!] ? 1 : 0)), t: g.legs.map((l) => l.a), l: g.legs.map((l) => l.t) });
  if (process.argv[7] && i % 20 === 19) writeFileSync(process.argv[7], JSON.stringify(rows));
}
console.log(`回合 ${all}　進攻勝率 ${((100 * atk) / all).toFixed(1)}%　平均回合 ${(t / all).toFixed(0)} 秒　整場 ${(len / n / 60).toFixed(1)} 分　安裝 ${(plants / all).toFixed(2)}/回合`, JSON.stringify(why));
H.forEach((h, a) => h.g && console.log(agents[a].name, `場 ${h.g} 勝 ${((100 * h.w) / h.g).toFixed(0)}% K ${(h.k / h.g).toFixed(1)} D ${(h.d / h.g).toFixed(1)} 傷 ${(h.m / h.g).toFixed(0)} QER ${(h.q / h.g).toFixed(1)}/${(h.e / h.g).toFixed(1)}/${(h.r / h.g).toFixed(1)}`));
if (process.argv[7]) writeFileSync(process.argv[7], JSON.stringify(rows));
