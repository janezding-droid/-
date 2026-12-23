import type { Rules } from "./rules";
import { coreMap } from "./maps";
/** 核心死鬥（安裝／拆除）規則。ttk 與 head 較奪寶模式高，交火更致命。 */
export const coreRules: Partial<Rules> = {
  core: true, map: "forge", ttk: 2.2, power: 1.5, head: 2, prep: 20, duration: 100, break: 5, gold: 800, bounty: 200, quick: false,
  plant: 4, defuse: 6, fuse: 38, protection: 0, combat: 1.4, std: true,
};
export const formats = { core4: { swap: 3, win: 4 }, core6: { swap: 5, win: 6 } };
export const economy = { win: 3000, loss: [1900, 2400, 2900], plant: 300, cap: 9000, last: 5000 };
export const ORB = [6, 6, 7, 6, 7, 6, 7, 6, 7, 7, 7, 6, 7];
/** 每發技能費用（Q 需購買，E 每回合附贈一次並會回充，R 靠戰績充能） */
export const charge = [250, 200, 300, 200, 250, 250, 250, 250, 200, 250, 200, 250, 200];
export const gear = [
  { key: "w1", name: "精鍛武器", text: "普攻傷害提高一成", cost: 1600, icon: "forge1" },
  { key: "w2", name: "名匠武器", text: "普攻傷害提高兩成二", cost: 2900, icon: "forge2" },
  { key: "a1", name: "輕型護甲", text: "吸收 25 點傷害", cost: 400, icon: "armor1" },
  { key: "a2", name: "重型護甲", text: "吸收 50 點傷害", cost: 1000, icon: "armor2" },
  { key: "q", name: "技能充能", text: "", cost: 0, icon: "" },
] as const;
/** 核心死鬥專用的英雄傷害修正，由 tools/core.ts 的對戰模擬校準，不影響奪寶模式 */
export const trim = [1.06, 1.1, 0.8, 0.75, 1.09, 1.36, 1.06, 1.43, 1.17, 1.02, 1.19, 0.88, 0.97];
/** 場地差異：要塞路程長，回合時間與引信略作調整 */
export const tune: Partial<Record<string, Partial<Rules>>> = { citadel: { duration: 110, fuse: 40 } };
/** 核心死鬥的單發狙擊限制：衛亭滿級武器爆頭也無法秒殺滿血特務，裝填較久 */
export const marks: Record<number, { head: number; gap: number }> = { 2: { head: 1.5, gap: 1.25 } };
export const edge = [1, 1.1, 1.22], plate = [0, 25, 50];
/** 依人數選擇場地並套用該場地的規則 */
export const coreSetup = (size: number): Partial<Rules> => { const map = coreMap(size); return { map, ...tune[map] }; };
