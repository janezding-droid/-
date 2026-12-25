import type { Rules } from "./rules";
import { coreMap } from "./maps";
import * as S from "./street";
/** 核心死鬥（安裝／拆除）規則。ttk 與 head 較奪寶模式高，交火更致命。 */
export const coreRules: Partial<Rules> = {
  core: true, map: "forge", ttk: 2.2, power: 1, vital: 2, mend: 1.4, head: 2, prep: 20, duration: 100, break: 5, gold: 800, bounty: 200, quick: false,
  plant: 3, defuse: 6, fuse: 24, protection: 0, combat: 1.4, std: true,
};
export const formats = { core4: { swap: 3, win: 4 }, core6: { swap: 5, win: 6 } };
export const economy = { win: 3000, loss: [1900, 2400, 2900], plant: 300, cap: 9000, last: 5000 };
/** 大招所需戰績：先拿 4 勝為 2 或 3 點，先拿 6 勝為 3 或 4 點；彙靈的復活再多 1 點 */
const heavy = [0, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, ...S.heavy];
export const orbs = (a: number, win: number) => 2 + heavy[a] + (win > 4 ? 1 : 0);
/** 每發技能費用（Q 需購買，E 每回合附贈一次並會回充，R 靠戰績充能） */
export const charge = [250, 200, 300, 200, 250, 250, 250, 250, 200, 250, 200, 250, 200, ...S.charge];
export const gear = [
  { key: "w1", name: "精鍛武器", text: "普攻傷害提高一成", cost: 1600, icon: "forge1" },
  { key: "w2", name: "名匠武器", text: "普攻傷害提高兩成二", cost: 2900, icon: "forge2" },
  { key: "a1", name: "輕型護甲", text: "吸收 40 點傷害", cost: 400, icon: "armor1" },
  { key: "a2", name: "重型護甲", text: "吸收 80 點傷害", cost: 1000, icon: "armor2" },
  { key: "q", name: "技能充能", text: "", cost: 0, icon: "" },
] as const;
/** 核心死鬥專用的英雄傷害修正，由 tools/core.ts 的對戰模擬校準，不影響奪寶模式 */
export const trim = [1, 1.06, 0.93, 0.85, 1.19, 1.49, 1.01, 1.5, 1.09, 0.97, 1.37, 0.81, 1.15, ...S.trim];
/** 技能傷害的微調倍率，基準為 1（規格書數值） */
export const gain = [0.99, 0.97, 1.03, 1.09, 1.18, 1.03, 0.95, 1.02, 0.93, 1.02, 1.13, 0.95, 1.08, ...S.gain];
/** 場地差異：要塞路程長，回合時間與引信略作調整 */
export const tune: Partial<Record<string, Partial<Rules>>> = { citadel: { duration: 110, fuse: 30 } };
/** 核心死鬥的普攻節奏：head 爆頭倍率、gap 攻擊間隔倍率、hit 普攻傷害倍率。
 *  快射角間隔拉長、單發加重，讓所有遠程對 230 生命的擊殺時間落在二至二點五秒；衛亭與凱輒爆頭不能秒殺滿血特務。 */
export const marks: Record<number, { head?: number; gap?: number; hit?: number }> = { 2: { head: 1.8, gap: 1.1 }, 4: { gap: 1.15 }, 5: { gap: 1.7, hit: 1.15 }, 7: { gap: 2, hit: 1.27 }, 9: { gap: 1.15 }, 10: { gap: 1.32 }, 12: { gap: 1.15, head: 1.55 }, ...S.marks };
export const edge = [1, 1.1, 1.22], plate = [0, 40, 80];
/** 依人數選擇場地並套用該場地的規則 */
export const coreSetup = (size: number): Partial<Rules> => { const map = coreMap(size); return { map, ...tune[map] }; };
/** 核心剩餘時間：十秒以上顯示整秒，之後顯示到小數一位 */
export const fuseText = (t: number) => (t >= 10 ? String(Math.ceil(t)) : Math.max(0, t).toFixed(1));
