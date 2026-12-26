import { eloOf, levelAt, levels } from "../config/ai";
/** 排位賽：固定 5 對 5。空位由不同階級的 AI 混搭，讓兩隊平均積分都貼近真人的積分。 */
export const RANK_SIZE = 5, START = 1000;
export type Kind = "core" | "loot";
export const kinds: Kind[] = ["core", "loot"];
export const kindName: Record<Kind, string> = { core: "核心死鬥", loot: "奪寶" };
const mean = (l: number[]) => l.reduce((a, b) => a + b, 0) / Math.max(1, l.length);
const low = eloOf(0), high = eloOf(levels.length - 1);
/** 收在 AI 積分的上下限之內：超出範圍的玩家，對手平均就停在邊界 */
export const fit = (v: number) => Math.max(low, Math.min(high, v));
/** 湊出 n 名 AI：每名在目標上下約一階內浮動，再逐一升降，直到平均最接近目標 */
export function mix(target: number, n: number, rand: () => number = Math.random): number[] {
  const goal = fit(target), out = Array.from({ length: n }, () => eloOf(levelAt(goal + (rand() - 0.5) * 360)));
  for (let k = 0; k < 40 && n; k++) {
    const off = mean(out) - goal; if (Math.abs(off) <= 100 / n + 1e-9) break;
    const step = off > 0 ? -200 : 200, open = out.map((_, i) => i).filter((i) => out[i] + step >= low && out[i] + step <= high); if (!open.length) break;
    out[open[Math.floor(rand() * open.length)]] += step;
  }
  return out;
}
/** 依座位（偶數先攻、奇數先守）排出全場積分。people 為真人積分，0 表示空位 */
export function seatElo(people: number[], rand: () => number = Math.random): number[] {
  const goal = mean(people.filter(Boolean)) || START, out = [...people];
  for (const t of [0, 1]) {
    const seats = out.map((_, i) => i).filter((i) => i % 2 === t), empty = seats.filter((i) => !people[i]), held = seats.reduce((a, i) => a + people[i], 0);
    // 全由 AI 組成的一隊直接貼近目標；有真人時補足到同樣的平均
    const l = mix((goal * seats.length - held) / Math.max(1, empty.length), empty.length, rand); empty.forEach((i, k) => (out[i] = l[k]));
  }
  return out;
}
/** 敵隊平均積分 */
export const foeElo = (elo: number[], team: number) => mean(elo.filter((_, i) => i % 2 !== team));
/** 自己的積分對上敵隊平均積分的預期勝率 */
export const expected = (mine: number, foe: number) => 1 / (1 + 10 ** ((foe - mine) / 400));
/** 連勝加成：第四場連勝起每場多 25%，最多三倍。只放大獲勝，落敗照常扣，讓實力遠高於目前積分的人儘快遇到相稱的對手 */
export const streak = (run: number) => Math.min(3, 1 + 0.25 * Math.max(0, run - 3));
/** 積分變化：自己的積分對敵隊平均積分，乘上變動上限。前十場為定位賽，變動較大。run 為含本場的連勝數 */
export function delta(mine: number, foe: number, win: number, played: number, run = 0) {
  const k = played < 10 ? 48 : 28, d = Math.round((win === 1 ? Math.min(84, k * streak(run)) : k) * (win - expected(mine, foe))); return win === 1 ? Math.max(1, d) : win === 0 ? Math.min(-1, d) : d;
}
