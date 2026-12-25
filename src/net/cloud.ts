import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import { getAuth, signInAnonymously } from "firebase/auth";
import { Database, get, getDatabase, increment, limitToLast, orderByChild, query, ref, set, update } from "firebase/database";
import { agents } from "../config/agents";
import type { Profile, Sum } from "../career/profile";
import { ability, blank, clean, heroRows, overall } from "../career/profile";
import type { Game } from "../core/game";
/** 本遊戲在資料庫的唯一根節點，避免與同專案的其他遊戲衝突 */
export const ROOT = "yinghao";
/** 平衡數值大改時遞增，勝率重新累計 */
export const SEASON = "s3";
export type Link = { db: Database; uid: string };
export type Row = { uid: string; name: string; rating: number; xp: number; ov: number; ab: number[]; all: Sum; fav: number; ts: number };
export type HeroRow = { g: number; w: number; k: number; d: number; s: number; m: number };
let link: Promise<Link> | undefined;
export function online(config?: object): Promise<Link> {
  return (link ??= (async () => {
    const c = config ?? (await fetch("./firebase.json", { cache: "no-store" }).then((r) => r.json())); if (!c.databaseURL || !c.apiKey || !c.projectId) throw Error("多人設定載入失敗");
    const app: FirebaseApp = getApps()[0] ?? initializeApp(c), u = await signInAnonymously(getAuth(app)); return { db: getDatabase(app), uid: u.user.uid };
  })().catch((e) => { link = undefined; throw e; }));
}
export const explain = (e: unknown) => { const s = String(e); return /admin-restricted|ADMIN_ONLY|operation-not-allowed|configuration-not-found/.test(s) ? "Firebase 尚未開放匿名登入。" : /permission.denied/i.test(s) ? "資料庫規則尚未更新，請加入 yinghao 規則。" : /network|fetch|timeout|逾時/i.test(s) ? "目前連不上伺服器。" : s.replace(/^Error: /, ""); };
const limit = <T>(p: Promise<T>, ms = 9000) => Promise.race([p, new Promise<never>((_, no) => setTimeout(() => no(Error("連線逾時")), ms))]);
export const card = (p: Profile) => { const ab = ability(p.all), fav = Object.entries(p.heroes).sort((a, b) => b[1].g - a[1].g)[0]; return { name: clean(p.name) || "無名特務", rating: p.rating, xp: p.xp, ov: overall(ab), ab, fav: fav ? +fav[0] : 0, all: p.all, ts: p.ts || Date.now() }; };
export async function publish(p: Profile, l?: Link) { const { db, uid } = l ?? (await limit(online())); await limit(set(ref(db, `${ROOT}/players/${uid}`), card(p))); }
/** 全服英雄勝率：每場由房主或單機玩家累加一次 */
export async function countHeroes(g: Game, l?: Link) {
  const { db } = l ?? (await limit(online())), u: Record<string, object> = {}, size = g.r.size;
  for (const [a, r] of Object.entries(heroRows(g))) for (const [k, v] of Object.entries(r)) u[`${size}${g.r.core ? "c" : "v"}/${a}/${k}`] = increment(v);
  if (Object.keys(u).length) await limit(update(ref(db, `${ROOT}/heroes/${SEASON}`), u));
}
export async function ranking(l?: Link): Promise<{ uid: string; rows: Row[] }> {
  const { db, uid } = l ?? (await limit(online())), s = await limit(get(query(ref(db, `${ROOT}/players`), orderByChild("rating"), limitToLast(100)))), rows: Row[] = [], n = (v: unknown, d = 0) => (typeof v === "number" && Number.isFinite(v) ? v : d);
  s.forEach((c) => { const v = c.val(); rows.push({ uid: c.key!, name: clean(String(v?.name ?? "")), rating: n(v?.rating), xp: n(v?.xp), ov: n(v?.ov), ab: Array.isArray(v?.ab) ? v.ab.map((x: unknown) => n(x, 50)).slice(0, 6) : [], fav: Math.max(0, Math.min(agents.length - 1, n(v?.fav))), ts: n(v?.ts), all: Object.fromEntries(Object.entries(blank()).map(([k]) => [k, n(v?.all?.[k])])) as Sum }); });
  return { uid, rows: rows.sort((a, b) => b.rating - a.rating) };
}
export async function heroes(l?: Link): Promise<Record<string, Record<string, HeroRow>>> {
  const { db } = l ?? (await limit(online())), v = (await limit(get(ref(db, `${ROOT}/heroes/${SEASON}`)))).val() ?? {}, out: Record<string, Record<string, HeroRow>> = {};
  for (const [k, t] of Object.entries(v as Record<string, Record<string, HeroRow>>)) out[k] = Array.isArray(t) ? Object.fromEntries(t.map((x, i) => [i, x]).filter((x) => x[1])) : t;
  return out;
}
