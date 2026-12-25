/** 寶物攻防專用的體質與傷害係數，順序即特務編號。核心死鬥用 core.ts 與 street.ts 的數值，兩種模式互不影響。
 *  frame：生命倍率；swing：普攻；art：技能。由 tools/balance.ts 的模擬調整，紀錄見 docs/平衡紀錄.md */
export const frame = Array<number>(30).fill(1);
export const swing = Array<number>(30).fill(1);
export const art = Array<number>(30).fill(1);
