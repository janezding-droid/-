/** 八階 AI 的強弱量測：低階一隊對高一階一隊，同種子換邊各打一場。
 *  用法：ladder.ts core|loot 人數 起始編號 場數 最低組 最高組（組別 1 為新手對入門，7 為職業對超職業） */
import { Game } from "../src/core/game"; import { rules, sprint } from "../src/config/rules"; import { coreRules, coreSetup, formats } from "../src/config/core"; import { eloOf } from "../src/config/ai"; import { keep } from "../src/ai/path"; keep.n = 2500;
const mode = process.argv[2], [size, start, count, first = 1, last = 7] = process.argv.slice(3).map(Number);
for (let i = start; i < start + count; i++) for (let low = first - 1; low < last; low++) {
  const side = i % 2, hero = (Math.floor(i / 2) * (size === 5 ? 5 : 17) + 2) % 30;
  const g = new Game({ ...rules, ...(mode === "core" ? { ...coreRules, ...formats.core4, ...coreSetup(size) } : sprint), size, bots: 0, ai: 2, seed: 173 + Math.floor(i / 2) * 977, elo: Array.from({ length: size * 2 }, (_, j) => eloOf(low + (j % 2 === side ? 0 : 1))) }, Array.from({ length: size * 2 }, (_, j) => (hero + 7 * Math.floor(j / 2)) % 30), 0);
  while (g.phase !== "end" && g.tick < 144000) g.step();
  console.log([i, low + 1, size, hero, side, g.scores[side], g.scores[1 - side], ...[side, 1 - side].map((t) => g.ps.filter((p) => p.team === t).reduce((n, p) => n + p.kills, 0))].join(","));
}
