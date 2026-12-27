/** 2000 分以下走位與戰術判斷的反應下限（秒）。從敵人現身、出招到 AI 有任何動作（轉頭、開火、閃避、格擋）都至少要這麼久；瞄準依據也是這麼久以前看到的位置。 */
export const REACT = 0.2;
/** 戰術參數：由 tools/train.ts 以自我對戰演化而來，不含瞄準能力。
 *  stop 開火前多久煞停　flip 換向頻率　hurt 退入掩體的血量　hide 躲多久　wait 隔多久才再躲　low 優先打殘血（折合公尺）　mate 集火隊友目標　
 *  reach 願意停步對射的射程比例　high 遠程搶高處架點　push 集結多少人就進攻　chase 追擊半徑　peek 慢射武器打完縮回掩體　slip 挨打時閃避　crowd 人多才開大　
 *  pre 反應延遲期間相信對方會維持原速的程度　lead 彈道飛行期間的預判量　head 瞄頭傾向　watch 推進時槍口對準多遠內的已知敵蹤 */
export type Policy = { stop: number; flip: number; hurt: number; hide: number; wait: number; low: number; mate: number; reach: number; high: number; push: number; chase: number; peek: number; slip: number; crowd: number; pre: number; lead: number; head: number; watch: number };
export const plain: Policy = { stop: 0.12, flip: 0.3, hurt: 0.5, hide: 1.1, wait: 5, low: 5, mate: 0, reach: 0.85, high: 0, push: 0.5, chase: 16, peek: 0, slip: 0, crowd: 1, pre: 1, lead: 0.8, head: 0, watch: 0 };
export const trained: Policy = { stop: 0.15, flip: 0.25, hurt: 0.24, hide: 0.8, wait: 5, low: 6.7, mate: 4.8, reach: 0.92, high: 0.55, push: 0.4, chase: 18, peek: 0.16, slip: 0.4, crowd: 1.4, pre: 0.58, lead: 0.42, head: 0.52, watch: 19.5 };
/** 指令延遲（秒）：每個動作從決定到執行都要等這麼久。1800 分以下一律如此，2000 分起逐階縮短 */
export const LAG = 0.15;
/** 2000、2200、2400 分的指令延遲與察覺時間 */
const FAST = [[0.13, 0.18], [0.1, 0.14], [0.065, 0.1]];
export type Level = { name: string; note: string; sway: number; react: number; turn: number; duty: number; block: number; dodge: number; lead: number; skill: number; cover: number; head: number; pol: Policy; /** 這一階的指令延遲與察覺時間（秒） */ lag: number; see: number };
/** 十階難度。t 為戰術參數由「未訓練」往「訓練後」靠攏的程度 */
export const levels: Level[] = ([
  // 名稱、說明、瞄準飄移、反應、轉速、開火比例、格擋、閃避、預判、技能間隔、掩體、爆頭、戰術
  ["新手", "練習移動和瞄準，常猶豫", 0.257, 1.6, 2.5, 0.24, 0.01, 0.02, 0.17, 10.8, 0.04, 0, 0.04],
  ["入門", "能完成攻守，轉火慢", 0.1433, 0.89, 4.5, 0.46, 0.06, 0.08, 0.44, 6.3, 0.23, 0.06, 0.24],
  ["熟練", "開始預瞄和利用掩體", 0.0928, 0.59, 6.2, 0.62, 0.13, 0.16, 0.66, 3.9, 0.44, 0.19, 0.43],
  ["菁英", "以走位控制距離，掌握部分接技", 0.061, 0.41, 8.2, 0.76, 0.23, 0.28, 0.84, 2.3, 0.64, 0.37, 0.61],
  ["大師", "優先集火和壓制殘血", 0.039, 0.31, 10.2, 0.85, 0.36, 0.42, 0.95, 1.3, 0.79, 0.61, 0.78],
  ["半職業", "依前搖和冷卻切換攻守", 0.0224, 0.25, 12.2, 0.92, 0.54, 0.61, 1, 0.8, 0.91, 0.84, 0.91],
  ["職業", "高精度預判與協防", 0.0109, 0.21, 14, 0.96, 0.74, 0.8, 1, 0.4, 0.97, 0.97, 0.98],
  ["超職業", "預讀連段、搶拆、掩護和反擊", 0.006, 0.2, 15, 0.99, 0.85, 0.9, 1, 0.3, 1, 1, 1],
  ["傳奇", "反應更快，幾乎不放過破綻", 0.005, 0.2, 16, 0.99, 0.88, 0.92, 1, 0.28, 1, 1, 1],
  ["巔峰", "反應最快，專為頂尖玩家準備", 0.004, 0.2, 17, 0.99, 0.9, 0.94, 1, 0.26, 1, 1, 1],
] as [string, string, ...number[]][]).map(([name, note, sway, react, turn, duty, block, dodge, lead, skill, cover, head, t], i) => {
  const pol = { ...plain }; for (const k of Object.keys(pol) as (keyof Policy)[]) pol[k] += (trained[k] - plain[k]) * t;
  Object.assign(pol, { pre: 0.12 + 0.93 * t, lead: 0.38 + 0.43 * t, head: 0.91 * t, peek: 0.42 * t * t, mate: 7 * t, watch: 25 * t });
  return { name, note, sway, react, turn, duty, block, dodge, lead, skill, cover, head, pol, lag: FAST[i - 7]?.[0] ?? LAG, see: FAST[i - 7]?.[1] ?? REACT };
});
const LOWEST = 600;
/** 排位用的 AI 積分：最弱 600，每升一階加 200，最強 2400 */
export const eloOf = (lv: number) => LOWEST + 200 * lv;
export const levelAt = (elo: number) => Math.max(0, Math.min(levels.length - 1, Math.round((elo - LOWEST) / 200)));
