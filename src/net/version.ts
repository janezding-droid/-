/** 目前版本的編號，發佈時與 public/version.json、資料庫規則的門檻一起更新 */
export const BUILD = 482;
/** 網站上的最新版本。讀不到時當成沒有更新，不擋離線練習；成績能不能上榜由資料庫規則把關 */
export async function latest(): Promise<number> { try { const v = await fetch(`./version.json?${Date.now()}`, { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)); return Number.isFinite(v?.build) ? v.build : 0; } catch { return 0; } }
