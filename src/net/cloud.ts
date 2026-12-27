import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import { Auth, connectAuthEmulator, getAuth, signInAnonymously } from "firebase/auth";
import { connectDatabaseEmulator, Database, get, getDatabase, increment, limitToLast, orderByChild, query, ref, set, update } from "firebase/database";
import { agents } from "../config/agents";
import type { Profile, Sum } from "../career/profile";
import { ability, blank, clean, heroRows, overall } from "../career/profile";
import { LIMIT, Rec } from "../career/audit";
import type { Game } from "../core/game";
import { BUILD } from "./version";
import { Kind, kinds } from "../career/ranked";
/** 本遊戲在資料庫的唯一根節點，避免與同專案的其他遊戲衝突 */
export const ROOT = "yinghao";
/** 平衡數值大改時遞增，勝率重新累計 */
export const SEASON = "s4";
/** 排位榜的賽季。改動時全體戰績歸零、只留暱稱：舊賽季的列讀進來一律視為尚未排位 */
export const BOARD = 2;
export type Link = { db: Database; uid: string };
export type Stand = { rating: number; all: Sum; fav: number; ab: number[]; ov: number };
export type Row = { uid: string; name: string; ts: number } & Partial<Record<Kind, Stand>>;
export type HeroRow = { g: number; w: number; k: number; d: number; s: number; m: number };
/** 通行碼：告訴資料庫這台裝置用的是哪一版。規則只收門檻以上的版本，舊版分頁不能再上傳成績或開房 */
export const admit = (l: Link) => limit(set(ref(l.db, `${ROOT}/pass/${l.uid}`), BUILD));
let link: Promise<Link> | undefined, auth: Auth | undefined;
export const session = () => auth;
/** 換了身分之後重新建立連線資訊 */
export async function swap(now = true) { link = undefined; if (now) await online(); }
export function online(config?: object): Promise<Link> {
  return (link ??= (async () => {
    const c = config ?? (await fetch("./cloud460.json", { cache: "no-store" }).then((r) => r.json())); if (!c.databaseURL || !c.apiKey || !c.projectId) throw Error("多人設定載入失敗");
    const app: FirebaseApp = getApps()[0] ?? initializeApp(c), db = getDatabase(app); auth = getAuth(app);
    const emu = import.meta.env.DEV ? (globalThis as any).__emu : undefined; if (emu && !emu.on) { emu.on = true; connectAuthEmulator(auth, emu.auth, { disableWarnings: true }); connectDatabaseEmulator(db, "127.0.0.1", emu.db); }
    // 已經登入（含 Google）就沿用，只有全新的裝置才建立匿名身分；直接呼叫匿名登入會把 Google 帳號登出
    await auth.authStateReady(); const user = auth.currentUser ?? (await signInAnonymously(auth)).user, l = { db, uid: user.uid }; await admit(l).catch(() => {}); return l;
  })().catch((e) => { link = undefined; throw e; }));
}
export const explain = (e: unknown) => { const s = String(e); return /admin-restricted|ADMIN_ONLY|operation-not-allowed|configuration-not-found/.test(s) ? "Firebase 尚未開放匿名登入。" : /permission.denied/i.test(s) ? "資料庫規則尚未更新，請加入 yinghao 規則。" : /network|fetch|timeout|逾時/i.test(s) ? "目前連不上伺服器。" : s.replace(/^Error: /, ""); };
export const limit = <T>(p: Promise<T>, ms = 9000) => Promise.race([p, new Promise<never>((_, no) => setTimeout(() => no(Error("連線逾時")), ms))]);
/** 兩種排位的戰績以字首 c／l 併入 all，鍵名與數值都符合既有的資料庫規則，不必改規則 */
const pack = (p: Profile) => {
  const out: Record<string, number> = { sn: BOARD };
  for (const k of kinds) { const l = p.rank[k]; if (!l.all.g) continue; const c = k[0]; for (const [n, v] of Object.entries(l.all)) if (v) out[c + n] = v; out[c + "r"] = l.rating; out[c + "f"] = favorite(l.heroes); }
  return out;
};
const favorite = (h: Record<string, Sum>) => +(Object.entries(h).sort((a, b) => b[1].g - a[1].g)[0]?.[0] ?? 0);
const unpack = (v: Record<string, unknown> | undefined, k: Kind): Stand | undefined => {
  const n = (s: string) => { const x = v?.[k[0] + s]; return typeof x === "number" && Number.isFinite(x) ? x : 0; }; if (v?.sn !== BOARD || !n("g")) return undefined;
  const all = Object.fromEntries(Object.keys(blank()).map((s) => [s, n(s)])) as Sum, ab = ability(all); return { rating: n("r"), all, ab, ov: overall(ab), fav: Math.max(0, Math.min(agents.length - 1, n("f"))) };
};
export const card = (p: Profile) => { const ab = ability(p.all); return { name: clean(p.name) || "無名特務", rating: Math.min(4900, Math.max(...kinds.map((k) => p.rank[k].rating))), xp: p.xp, ov: overall(ab), ab, fav: favorite(p.heroes), all: pack(p), ts: p.ts || Date.now() }; };
export async function publish(p: Profile, l?: Link) { const { db, uid } = l ?? (await limit(online())); await limit(set(ref(db, `${ROOT}/players/${uid}`), card(p))); }
/** 換身分後帶著自己的積分上榜。規則限制單次最多上升 1000，所以先寫到上限再寫實際值 */
export async function carry(p: Profile, l: Link) { const at = ref(l.db, `${ROOT}/players/${l.uid}`), top = (Number((await limit(get(at))).val()?.rating) || 1000) + 1000, c = card(p); if (c.rating > top) await limit(set(at, { ...c, rating: top })); await limit(set(at, c)); }
/** 全服英雄勝率（只計排位）：每場由房主或單機玩家累加一次 */
export async function countHeroes(g: Game, l?: Link) {
  const { db } = l ?? (await limit(online())), u: Record<string, object> = {}, size = g.r.size;
  for (const [a, r] of Object.entries(heroRows(g))) for (const [k, v] of Object.entries(r)) u[`${size}${g.r.core ? "c" : "v"}/${a}/${k}`] = increment(v);
  if (Object.keys(u).length) await limit(update(ref(db, `${ROOT}/heroes/${SEASON}`), u));
}
/** 對戰記錄：每人 60 格輪流覆蓋。已結束的紀錄不能再改寫（見資料庫規則） */
export async function putLogs(list: Rec[], l?: Link): Promise<Rec[]> {
  const { db, uid } = l ?? (await limit(online())), ok: Rec[] = [];
  for (const r of list) { const { up, ...d } = r, at = ref(db, `${ROOT}/logs/${uid}/${r.n % LIMIT}`); void up;
    // 綁定帳號後兩台裝置共用同一組格子：這格若已是更新的一場，就略過這筆，不卡住後面的
    try { await limit(set(at, { ts: r.t0, e: r.st === "live" ? 0 : 1, d: JSON.stringify(d) })); } catch (e) { const now = (await limit(get(at))).val(); if (!(now?.ts > r.t0 || (now?.ts === r.t0 && now?.e === 1))) throw e; } ok.push(r); }
  return ok;
}
export async function readLogs(uid: string, l?: Link): Promise<Rec[]> {
  const { db } = l ?? (await limit(online())), s = await limit(get(ref(db, `${ROOT}/logs/${uid}`))), out: Rec[] = [];
  s.forEach((c) => { try { const r = JSON.parse(c.val().d) as Rec; if (Array.isArray(r.me) && Array.isArray(r.src) && Array.isArray(r.ps) && Array.isArray(r.legs) && Array.isArray(r.err) && Array.isArray(r.s)) out.push(r); } catch {} });
  return out.sort((a, b) => b.t0 - a.t0);
}
/** 讀取排行榜。沒打過本季排位的玩家只有暱稱 */
export async function ranking(l?: Link): Promise<{ uid: string; rows: Row[] }> {
  const { db, uid } = l ?? (await limit(online())), s = await limit(get(query(ref(db, `${ROOT}/players`), orderByChild("rating"), limitToLast(300)))), rows: Row[] = [];
  s.forEach((c) => { const v = c.val(), name = clean(String(v?.name ?? "")); if (name) rows.push({ uid: c.key!, name, ts: Number(v?.ts) || 0, core: unpack(v?.all, "core"), loot: unpack(v?.all, "loot") }); });
  return { uid, rows };
}
export async function heroes(l?: Link): Promise<Record<string, Record<string, HeroRow>>> {
  const { db } = l ?? (await limit(online())), v = (await limit(get(ref(db, `${ROOT}/heroes/${SEASON}`)))).val() ?? {}, out: Record<string, Record<string, HeroRow>> = {};
  for (const [k, t] of Object.entries(v as Record<string, Record<string, HeroRow>>)) out[k] = Array.isArray(t) ? Object.fromEntries(t.map((x, i) => [i, x]).filter((x) => x[1])) : t;
  return out;
}
