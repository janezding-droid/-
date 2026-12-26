/** 混搭排位的公平性：以同積分的 AI 代替玩家，看配隊後勝率是否接近五成。用法：ranked.ts core|loot 起始 場數 */
import { Game } from "../src/core/game"; import { rules, sprint } from "../src/config/rules"; import { coreRules, coreSetup, formats } from "../src/config/core"; import { seatElo, foeElo } from "../src/career/ranked"; import { keep } from "../src/ai/path"; keep.n = 2500;
const [mode, start, count] = [process.argv[2], +process.argv[3], +process.argv[4]];
for (let i = start; i < start + count; i++) {
  let s = i * 7919 + 13; const rand = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296), me = 800 + 200 * (i % 8), elo = seatElo([me, 0, 0, 0, 0, 0, 0, 0, 0, 0], rand);
  const g = new Game({ ...rules, ...(mode === "core" ? { ...coreRules, ...formats.core4, ...coreSetup(5) } : sprint), std: true, size: 5, bots: 10, seed: 991 + i * 31, elo }, [], 0);
  while (g.phase !== "end" && g.tick < 144000) g.step();
  console.log([mode, me, Math.round(foeElo(elo, 1)), Math.round(foeElo(elo, 0)), g.scores[0], g.scores[1], g.phase].join(","));
}
