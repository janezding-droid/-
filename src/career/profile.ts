import { agents } from "../config/agents";
import type { Game } from "../core/game";
import type { P } from "../core/model";
import { levelAt } from "../config/ai";
import { delta, expected, foeElo, Kind, START } from "./ranked";
/** 生涯資料：全部是可累加的總和，能力值與等級皆由此推導，不另存。 */
export const blank = () => ({ g: 0, w: 0, l: 0, k: 0, d: 0, as: 0, dmg: 0, tk: 0, heal: 0, sc: 0, shot: 0, hit: 0, head: 0, par: 0, stop: 0, loot: 0, save: 0, mvp: 0, best: 0, t: 0 });
export type Sum = ReturnType<typeof blank>;
export type Record_ = { at: number; hero: number; win: number; mode: string; size: number; ai: number; s: number[]; k: number; d: number; as: number; dmg: number; sc: number; acc: number; grade: number; dr: number; online: boolean; /** 十階難度；舊紀錄沒有這一欄 */ lv?: number; /** 排位賽的敵隊平均積分 */ foe?: number };
/** 一種排位的戰績。勝率只由這裡計算 */
export type Ladder = { rating: number; peak: number; all: Sum; heroes: Record<string, Sum>; /** 目前連勝 */ run: number };
export const ladder = (): Ladder => ({ rating: START, peak: START, all: blank(), heroes: {}, run: 0 });
/** 舊存檔沒有連勝數：全勝者直接取勝場，其餘由對戰紀錄往回數 */
const runOf = (k: Kind, l: Ladder, log: Record_[]) => { if (l.all.g === l.all.w) return l.all.w; const m = log.filter((x) => x.mode?.startsWith("排位") && x.mode.includes(k === "core" ? "死鬥" : "奪寶")), n = m.findIndex((x) => x.win !== 1); return Math.min(l.all.w, n < 0 ? m.length : n); };
/** 評分制度的版本。改動時舊的積分、能力值、英雄數據與對戰紀錄歸零，暱稱、等級與關卡星數保留 */
export const EDITION = 2;
export type Profile = { edition: number; name: string; rank: Record<Kind, Ladder>; xp: number; all: Sum; heroes: Record<string, Sum>; stages: number[]; log: Record_[]; ts: number };
export const fresh = (): Profile => ({ edition: EDITION, name: "", rank: { core: ladder(), loot: ladder() }, xp: 0, all: blank(), heroes: {}, stages: [], log: [], ts: 0 });
const KEY = "yhProfile";
export function load(): Profile {
  try { const v = JSON.parse(localStorage.getItem(KEY) ?? "null"); if (v && typeof v === "object" && v.edition === EDITION) return revive(v); if (v && typeof v === "object" && v.edition !== EDITION) { const p = { ...fresh(), name: clean(String(v.name ?? "")), xp: Number(v.xp) || 0, stages: Array.isArray(v.stages) ? v.stages : [] }; localStorage.setItem(KEY + "Backup", JSON.stringify(v)); save(p); return p; } } catch {}
  return fresh();
}
/** 由存檔內容還原，補齊後來新增的欄位。舊制度或看不懂的內容視為全新 */
export function revive(raw: unknown): Profile {
  try { const v = raw as any;
    if (v && typeof v === "object" && v.edition === EDITION) { const l = (k: Kind): Ladder => { const x = { ...ladder(), ...v.rank?.[k], all: { ...blank(), ...v.rank?.[k]?.all } }; if (!Number.isInteger(v.rank?.[k]?.run)) x.run = runOf(k, x, Array.isArray(v.log) ? v.log : []); return x; }; return { ...fresh(), ...v, all: { ...blank(), ...v.all }, rank: { core: l("core"), loot: l("loot") } }; } } catch {}
  return fresh();
}
/** 存到這台裝置，並記下「有還沒上傳到雲端的變動」。local 為真時只寫入，用於套用雲端進度 */
export function save(p: Profile, local = false) { try { localStorage.setItem(KEY, JSON.stringify(p)); if (!local) localStorage.setItem("yhDirty", "1"); } catch {} }
/** 換掉這台的進度前，先留一份備份 */
export function swapIn(p: Profile, next: Profile) { try { localStorage.setItem(KEY + "Kept", JSON.stringify(p)); } catch {} for (const k of Object.keys(p)) delete (p as any)[k]; Object.assign(p, next); save(p, true); }
export const level = (xp: number) => { let n = 1, need = 300; while (xp >= need && n < 100) { xp -= need; n++; need = 300 + (n - 1) * 60; } return { n, xp, need }; };
export const tiers = [["青銅", 0], ["白銀", 900], ["黃金", 1100], ["白金", 1300], ["鑽石", 1500], ["星耀", 1750], ["城主", 2000]] as const;
export const tier = (r: number) => [...tiers].reverse().find((t) => r >= t[1])![0];
export const rate = (a: number, b: number) => (b ? a / b : 0);
export const sumOf = (p: P, win: number, g: Game, mvp = false): Sum => {
  const s = p.st, r = Math.round;
  return { g: 1, w: win > 0.5 ? 1 : 0, l: win < 0.5 ? 1 : 0, k: p.kills, d: s.deaths, as: s.assist, dmg: r(s.dmg), tk: r(s.taken), heal: r(s.heal), sc: r(p.score * (g.r.core ? 0.3 : 1)), shot: s.shot, hit: Math.min(s.hit, s.shot), head: Math.min(s.head, s.hit), par: s.parry, stop: s.stop, loot: s.loot, save: s.save, mvp: mvp ? 1 : 0, best: s.best, t: r(s.time) };
};
export function merge(a: Sum, b: Sum): Sum { const o = { ...a }; for (const k of Object.keys(b) as (keyof Sum)[]) o[k] = k === "best" ? Math.max(o[k] ?? 0, b[k]) : (o[k] ?? 0) + b[k]; return o; }
/** 單場評分 0–100：輸出、奪寶、存活、團隊各占一部分，依存活分鐘數正規化 */
export function grade(p: P, g: Game) {
  const m = Math.max(0.5, p.st.time / 60), legs = Math.max(1, g.legs.length / 2), cap = (v: number) => Math.min(1.4, v);
  const v = 20 * cap(p.st.dmg / m / 260) + 17 * cap(p.kills / m / 0.85) + 24 * cap(g.r.core ? p.score / Math.max(1, g.legs.length) / 330 : p.score / legs / 520) + 12 * cap((p.st.assist + p.st.heal / 220) / m / 0.7) + 10 * cap((p.st.stop + p.st.save + p.st.parry * 0.4) / legs / 1.6) + 17 * cap(1.5 / (0.6 + p.st.deaths / m));
  return Math.max(1, Math.min(100, Math.round(100 * (1 - Math.exp(-v / 118)))));
}
export const mvp = (g: Game) => g.ps.reduce((a, b) => (grade(b, g) > grade(a, g) ? b : a));
export const axes = ["火力", "精準", "生存", "奪寶", "防守", "團隊"] as const;
/** 能力值 1–99：各項每分鐘表現對照標準難度 AI 的平均值。樣本少於五場時向 50 收斂。 */
export function ability(s: Sum): number[] {
  const m = Math.max(1, s.t / 60), n = s.g, soft = n / (n + 4), f = (v: number, base: number, k = 1.35) => { const x = 100 / (1 + Math.exp(-k * Math.log(Math.max(0.05, v / base)))); return Math.round(Math.max(1, Math.min(99, 50 + (x - 50) * soft))); };
  if (!n) return axes.map(() => 50);
  return [f((s.dmg / m + (s.k / m) * 90) , 330), f(rate(s.hit, s.shot) * (1 + rate(s.head, Math.max(1, s.hit)) * 0.8), 0.33, 2), f(1 / (0.25 + s.d / m), 0.98, 1.8), f(s.sc / n, 700), f((s.stop * 1.4 + s.save + s.par * 0.5) / m, 0.62), f((s.as + s.heal / 160) / m, 0.75)];
}
export const overall = (a: number[]) => Math.round(a.reduce((x, y) => x + y, 0) / a.length);
export type Outcome = { win: number; grade: number; dr: number; xp: number; mvp: boolean; before: number[]; after: number[]; up: boolean; /** 只有排位賽才有 */ rank?: { kind: Kind; rating: number; foe: number; odds: number; run: number } };
/** 結算一場：回傳變化量並寫入 profile。只有排位賽（r.std）會動到積分與勝率 */
export function settle(pr: Profile, g: Game, id: number, o: { mode: string; online: boolean }): Outcome {
  const p = g.ps[id], d = g.scores[p.team] - g.scores[1 - p.team], win = d > 0 ? 1 : d < 0 ? 0 : 0.5, gr = grade(p, g), top = mvp(g).id === id, before = ability(pr.all), was = level(pr.xp).n;
  const kind: Kind = g.r.core ? "core" : "loot", l = g.r.std ? pr.rank[kind] : undefined, mine = l?.rating ?? 0, foe = l ? foeElo(g.r.elo, p.team) : 0, run = l && win === 1 ? l.run + 1 : 0, dr = l ? delta(mine, foe, win, l.all.g, run) : 0, lv = l ? levelAt(foe) : g.r.ai;
  const xp = Math.round((60 + gr * 1.2 + (win === 1 ? 60 : win ? 25 : 0) + (top ? 25 : 0)) * (0.7 + 0.12 * lv) * Math.min(1.5, Math.max(0.3, p.st.time / 240)));
  const s = sumOf(p, win, g, top); pr.all = merge(pr.all, s); pr.heroes[p.a] = merge(pr.heroes[p.a] ?? blank(), s);
  if (l) { l.all = merge(l.all, s); l.heroes[p.a] = merge(l.heroes[p.a] ?? blank(), s); l.rating = Math.max(100, Math.min(4900, l.rating + dr)); l.run = run; l.peak = Math.max(l.peak, l.rating); }
  pr.xp += xp; pr.ts = Date.now();
  pr.log.unshift({ at: pr.ts, hero: p.a, win, mode: o.mode, size: g.r.size, ai: g.r.ai, s: [g.scores[p.team], g.scores[1 - p.team]], k: s.k, d: s.d, as: s.as, dmg: s.dmg, sc: s.sc, acc: Math.round(100 * rate(s.hit, s.shot)), grade: gr, dr, online: o.online, lv, ...(l ? { foe: Math.round(foe) } : {}) }); pr.log = pr.log.slice(0, 30);
  return { win, grade: gr, dr, xp, mvp: top, before, after: ability(pr.all), up: level(pr.xp).n > was, ...(l ? { rank: { kind, rating: l.rating, foe: Math.round(foe), odds: expected(mine, foe), run } } : {}) };
}
/** 每場每名英雄的勝負，供全服勝率統計。同一英雄兩隊都有時勝負相抵。 */
export function heroRows(g: Game) {
  const out: Record<string, { g: number; w: number; k: number; d: number; s: number; m: number }> = {}, t = g.scores[0] === g.scores[1] ? -1 : g.scores[0] > g.scores[1] ? 0 : 1; if (t < 0) return out;
  for (const p of g.ps) { const o = (out[p.a] ??= { g: 0, w: 0, k: 0, d: 0, s: 0, m: 0 }); o.g++; o.w += p.team === t ? 1 : 0; o.k += p.kills; o.d += p.st.deaths; o.s += p.score; o.m += Math.round(p.st.dmg); }
  return out;
}
export const heroNames = agents.map((a) => a.name);
/** 公開名稱：去除控制字元與角括號，最長 12 字 */
export const clean = (s: string) => s.replace(/[\u0000-\u001f<>&"'`]/g, "").trim().slice(0, 12);
export const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
