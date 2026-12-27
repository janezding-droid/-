import { GoogleAuthProvider, linkWithPopup, signInWithCredential, signOut } from "firebase/auth";
import { get, ref, remove, set } from "firebase/database";
import { Profile, revive } from "../career/profile";
import { align } from "../career/audit";
import { carry, Link, limit, online, readLogs, ROOT, session, swap } from "./cloud";
/** Google 帳號綁定與雲端存檔。
 *  每台裝置原本就有匿名身分；綁定是把 Google 掛到這個身分上，編號不變，榜單與紀錄都留著。
 *  Google 帳號若已在別台綁過，就改用那個身分，並以帳號裡的進度蓋過這台（舊的留一份備份在本機）。
 *  存檔帶有遞增的 rev，規則只收「上一版 + 1」，兩台裝置不會互相蓋掉而不自知。 */
export type Copy = { rev: number; ts: number; profile: Profile };
const META = "yhSync", DIRTY = "yhDirty", TAKE = "yhTake"; type Meta = { uid: string; rev: number };
const meta = (): Meta | undefined => { try { const m = JSON.parse(localStorage.getItem(META) ?? "null"); return m && typeof m.uid === "string" && Number.isInteger(m.rev) ? m : undefined; } catch { return undefined; } };
const mark = (m: Meta, dirty = false) => { localStorage.setItem(META, JSON.stringify(m)); if (dirty) localStorage.setItem(DIRTY, "1"); else localStorage.removeItem(DIRTY); };
export const dirty = () => localStorage.getItem(DIRTY) === "1";
export type Who = { uid: string; google: boolean; email: string };
/** 目前的身分。先呼叫一次讓登入元件就緒，之後按鈕才能在點擊當下直接開視窗（手機瀏覽器會擋晚開的視窗） */
export async function who(): Promise<Who> { const l = await online(), u = session()?.currentUser, g = u?.providerData.find((p) => p.providerId === "google.com"); return { uid: l.uid, google: !!g, email: g?.email ?? "" }; }
/** 綁定或登入。switched 表示換成了另一個既有的身分。必須直接在點擊事件裡呼叫 */
export async function bind(): Promise<{ switched: boolean }> {
  const auth = session(), user = auth?.currentUser; if (!auth || !user) throw Error("登入元件尚未就緒，請再按一次。");
  const ask = new GoogleAuthProvider(); ask.setCustomParameters({ prompt: "select_account" });
  try { await linkWithPopup(user, ask); await user.getIdToken(true); return { switched: false }; } catch (e) {
    const code = (e as { code?: string }).code; if (code === "auth/provider-already-linked") return { switched: false }; if (code !== "auth/credential-already-in-use") throw e;
    const pass = GoogleAuthProvider.credentialFromError(e as never); if (!pass) throw e;
    // 這台原本的匿名身分不再使用，先把它在榜上的那一列收掉，免得同一人出現兩次
    const old = await online(); await limit(remove(ref(old.db, `${ROOT}/players/${old.uid}`))).catch(() => {});
    await signInWithCredential(auth, pass); localStorage.setItem(TAKE, "1"); await swap(); await online().then((l) => readLogs(l.uid, l)).then((r) => align(Math.max(0, ...r.map((x) => x.n)))).catch(() => {}); return { switched: true };
  }
}
export async function leave() { const a = session(); if (a) await signOut(a); swap(false); localStorage.removeItem(META); localStorage.removeItem(DIRTY); localStorage.removeItem(TAKE); }
export async function pull(l: Link): Promise<Copy | undefined> { const v = (await limit(get(ref(l.db, `${ROOT}/saves/${l.uid}`)))).val(); if (!v || !Number.isInteger(v.rev)) return undefined; return { rev: v.rev, ts: Number(v.ts) || 0, profile: revive(JSON.parse(v.d)) }; }
/** 上傳一份。rev 不連續時規則會拒收，代表別台裝置剛存過 */
export async function push(l: Link, p: Profile, rev: number) { localStorage.removeItem(DIRTY); try { await limit(set(ref(l.db, `${ROOT}/saves/${l.uid}`), { rev, ts: Date.now(), d: JSON.stringify(p) })); mark({ uid: l.uid, rev }, dirty()); } catch (e) { localStorage.setItem(DIRTY, "1"); throw e; } }
/** 兩邊各有進度時的決定。base 為這台上次同步到的版本 */
export type Plan = "none" | "push" | "adopt" | "ask";
export function plan(remote: number | undefined, base: number | undefined, changed: boolean, empty: boolean): Plan {
  if (remote === undefined) return "push"; if (base === remote) return changed ? "push" : "none"; if (empty || (base !== undefined && !changed)) return "adopt"; return "ask";
}
export const blankProfile = (p: Profile) => !p.all.g && !p.xp && !p.stages.some(Boolean);
/** 對照雲端與這台的進度。adopt 與 choose 由畫面層處理；busy 時只上傳、不換掉手上的進度 */
export async function mirror(p: Profile, o: { free: () => boolean; adopt: (c: Copy) => void; choose: (c: Copy) => Promise<"cloud" | "here"> }): Promise<string> {
  const w = await who(); if (!w.google) return ""; const l = await online(), m = meta(), c = await pull(l), base = m?.uid === l.uid ? m.rev : undefined, take = localStorage.getItem(TAKE) === "1", act = take && c ? "adopt" : plan(c?.rev, base, dirty() || base === undefined, blankProfile(p));
  if (act === "none") return "已同步"; if (act === "push") { await push(l, p, (c?.rev ?? 0) + 1); localStorage.removeItem(TAKE); return "已同步"; }
  if (!o.free()) return "別台裝置有較新的進度，回到大廳後處理"; if (act === "adopt" || (await o.choose(c!)) === "cloud") { o.adopt(c!); mark({ uid: l.uid, rev: c!.rev }); localStorage.removeItem(TAKE); return "已載入雲端進度"; }
  try { localStorage.setItem("yhCloudKept", JSON.stringify(c)); } catch {} await push(l, p, c!.rev + 1); if (p.name) await carry(p, l).catch(() => {}); return "已同步";
}
export const why = (e: unknown) => {
  const c = (e as { code?: string }).code ?? "", app = /Line\/|FBAN|FBAV|Instagram|MicroMessenger/i.test(navigator.userAgent);
  if (app) return "這是 App 內建的瀏覽器，Google 不允許在這裡登入。請改用 Chrome 或 Safari 開啟。";
  return ({ "auth/popup-closed-by-user": "登入視窗已關閉。", "auth/cancelled-popup-request": "登入視窗已關閉。", "auth/popup-blocked": "瀏覽器擋下了登入視窗，請允許彈出視窗後再按一次。", "auth/operation-not-allowed": "Firebase 尚未開啟 Google 登入。", "auth/unauthorized-domain": "Firebase 尚未把這個網址加入授權網域。", "auth/network-request-failed": "連不上 Google，請確認網路後再試。", "auth/user-disabled": "這個帳號已被停用。" } as Record<string, string>)[c] ?? (/permission/i.test(String(e)) ? "資料庫規則尚未更新，雲端存檔暫時無法使用。" : /逾時/.test(String(e)) ? "連線逾時，稍後會再試。" : `登入沒有完成（${c || String(e).slice(0, 60)}）。`);
};
