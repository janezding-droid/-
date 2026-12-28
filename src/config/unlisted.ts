/** 排行榜排除名單。以帳號編號為準，改名也有效。
 *  名單上的人照常遊玩，積分、勝場與對戰紀錄照常累積與上傳，對戰監看也看得到，只是不顯示在排行榜、不佔名次。
 *  要恢復就刪掉那一行；要新增就從對戰監看下載的數據裡複製 uid。 */
export const unlisted: Record<string, string> = {
  Jtyf0Sj0ZXPcuI8MmEfqLzpzYQ03: "God",
  M7a44USpi4exLSSX5jtX9uOlErw2: "I AM ATOMIC",
  "4mWXravKw2SCyWIxIrwI1xgPc7b2": "煙雨劍歌醉紅塵",
  TMkug5Hf1Rfz75Ejhc05Ml618Dw1: "陳定渝",
  J2BMCCynP6VFRJIeKu6BNnFoN193: "一念狙天道・弒神",
};
export const isUnlisted = (uid: string) => Object.prototype.hasOwnProperty.call(unlisted, uid);
/** 排行榜要顯示的人 */
export const listed = <T extends { uid: string }>(rows: T[]) => rows.filter((r) => !isUnlisted(r.uid));
