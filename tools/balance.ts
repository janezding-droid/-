/** 英雄平衡模擬：隨機陣容 AI 對戰，用邏輯迴歸分離每名英雄對勝負的貢獻。
 *  npx esbuild tools/balance.ts --bundle --platform=node --format=esm --outfile=/tmp/b.mjs && node /tmp/b.mjs <場數> <種子> <每隊人數> <難度> */
import { Game } from "../src/core/game";
import { rules } from "../src/config/rules";
import { agents } from "../src/config/agents";
import { writeFileSync } from "node:fs";
import { keep } from "../src/ai/path"; keep.n = 2500;
const [n, seed, size, ai] = process.argv.slice(2).map(Number), out = process.argv[6]; let s = seed * 7919 + 17;
const rnd = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
const pick = () => { const pool = agents.map((a) => a.id); return Array.from({ length: size }, () => pool.splice(Math.floor(rnd() * pool.length), 1)[0]); };
const rows = [];
for (let i = 0; i < n; i++) {
  const a = pick(), b = pick(), g = new Game({ ...rules, size, bots: 0, rounds: 1, duration: 100, prep: 0.1, break: 0.1, ai, seed: Math.floor(rnd() * 1e6) }, a.flatMap((x, j) => [x, b[j]]), 0);
  while (g.phase !== "end") g.step();
  rows.push({ s: g.scores, p: g.ps.map((p) => ({ a: p.a, t: p.team, k: p.kills, sc: p.score, st: p.st })) });
}
writeFileSync(out, JSON.stringify(rows));
