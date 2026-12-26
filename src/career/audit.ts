import type { Game } from "../core/game";
import { delta, foeElo, Kind } from "./ranked";
import type { Outcome, Profile } from "./profile";
/** 對戰記錄：每位玩家最近 60 場的完整數據，存在本機並上傳，供平衡、除錯與抓異常使用。
 *  排位在開打時先寫一筆「進行中」，打完才補上結果，所以中途消失的場次也看得到。
 *  只記遊戲內數據、幀率、載入時間與程式錯誤，不記任何裝置識別資料。 */
export const LIMIT = 60, GAME = "4.3.0";
export type Rec = {
  n: number; /** 開打與結束的時間 */ t0: number; t1: number; v: string; st: "live" | "done" | "quit";
  kind: "" | Kind; mode: string; core: number; size: number; map: string; seat: number; on: "solo" | "host" | "guest"; hero: number;
  s: number[]; win: number; dr: number; r0: number; r1: number; foe: number; run: number; had: number;
  /** 擊倒、陣亡、助攻、傷害、承傷、治療、出手、命中、爆頭、彈反、存活秒、移動、勝局存活、裝、拆 */ me: number[]; /** 普攻、Q、E、R、其他的傷害 */ src: number[];
  /** 每人：特務、積分、擊倒、陣亡、助攻、傷害、是否真人 */ ps: number[][]; /** 逐局：兩隊得分、兩隊擊倒、秒數、攻方、結束方式 */ legs: (number | string)[][];
  /** 開始記錄時與結束時的對戰秒數 */ z: number; sim: number; back: number; fps: number; load: number; touch: number; err: string[]; up?: number;
};
const KEY = "yhLogs"; type Store = { n: number; list: Rec[] };
const open = (): Store => { try { const s = JSON.parse(localStorage.getItem(KEY) ?? "null"); if (s && Array.isArray(s.list) && Number.isInteger(s.n)) return s; } catch {} return { n: 0, list: [] }; };
const put = (s: Store) => { for (let keep = LIMIT; keep >= 5; keep = keep >> 1) try { s.list = s.list.slice(-keep); localStorage.setItem(KEY, JSON.stringify(s)); return; } catch {} };
export const logs = () => open().list;
const int = Math.round;
function measure(r: Rec, g: Game, id: number) {
  const p = g.ps[id], s = p.st;
  r.s = [...g.scores].map(int); r.sim = int(g.tick / g.r.hz); r.me = [p.kills, s.deaths, s.assist, s.dmg, s.taken, s.heal, s.shot, s.hit, s.head, s.parry, s.time, s.move, s.save, s.plant, s.defuse].map(int); r.src = s.src.map(int);
  r.ps = g.ps.map((q) => [q.a, g.r.elo[q.id] ?? 0, q.kills, q.st.deaths, q.st.assist, int(q.st.dmg), q.bot ? 0 : 1]); r.legs = g.legs.slice(-16).map((l) => [...l.s, ...l.k, l.t, l.a ?? -1, l.why ?? ""]);
}
/** 開打。回傳編號，之後用它補結果 */
export function begin(g: Game, id: number, o: { on: Rec["on"]; mode: string; touch: boolean; load: number; pr: Profile }, now = Date.now()): number {
  const s = open(), kind = g.r.std ? (g.r.core ? "core" : "loot") : "", l = kind ? o.pr.rank[kind] : undefined;
  const r: Rec = { n: ++s.n, t0: now, t1: 0, v: GAME, st: "live", kind, mode: o.mode, core: g.r.core ? 1 : 0, size: g.r.size, map: String(g.r.map), seat: id, on: o.on, hero: g.ps[id].a, s: [0, 0], win: -1, dr: 0, r0: l?.rating ?? 0, r1: 0, foe: l ? int(foeElo(g.r.elo, g.ps[id].team)) : 0, run: 0, had: l?.all.g ?? 0, me: [], src: [], ps: [], legs: [], z: int(g.tick / g.r.hz), sim: 0, back: 0, fps: 0, load: int(o.load), touch: o.touch ? 1 : 0, err: [] };
  measure(r, g, id); s.list.push(r); put(s); return r.n;
}
const patch = (n: number, f: (r: Rec) => void) => { const s = open(), r = s.list.find((x) => x.n === n); if (!r) return; f(r); delete r.up; put(s); };
/** 從存檔接續：同一場重進的次數異常多，值得查看 */
export const resumed = (n: number) => patch(n, (r) => { r.back++; });
/** 結束：正常打完或中途離開 */
export function end(n: number, g: Game, id: number, o: Outcome, quit: boolean, more: { fps?: number; err?: string[] } = {}, now = Date.now()) {
  patch(n, (r) => { measure(r, g, id); r.st = quit ? "quit" : "done"; r.t1 = now; r.win = o.win; r.dr = o.dr; r.r1 = o.rank?.rating ?? 0; r.run = o.rank?.run ?? 0; if (more.fps) r.fps = int(more.fps); if (more.err) r.err = more.err.slice(-3).map((e) => e.slice(0, 140)); });
}
/** 房主關房等不計分的情況：刪掉進行中的紀錄 */
export const cancel = (n: number) => { const s = open(); s.list = s.list.filter((r) => r.n !== n || r.st !== "live"); put(s); };
export const pending = () => logs().filter((r) => !r.up);
export const sent = (l: Rec[]) => { const s = open(); for (const r of s.list) if (l.some((x) => x.n === r.n && x.st === r.st && x.back === r.back)) r.up = 1; put(s); };
export type Flag = { k: "cheat" | "quit" | "skill" | "tech"; text: string };
export const flagName: Record<Flag["k"], string> = { cheat: "數據矛盾", quit: "中途離開", skill: "實力落差", tech: "技術問題" };
/** 單場檢查。數據矛盾只代表各項數字兜不起來，可能是竄改，也可能是程式錯誤，都需要人看 */
export function inspect(r: Rec, now = Date.now()): Flag[] {
  const out: Flag[] = [], add = (k: Flag["k"], text: string) => out.push({ k, text });
  if (r.st === "live") { if (now - r.t0 > 3 * 3600e3) add("quit", "開打後沒有結果"); return out; }
  const [k, d, , dmg, , , shot, hit, head] = r.me, sum = r.src.reduce((a, b) => a + b, 0), team = r.seat % 2, diff = r.s[team] - r.s[1 - team], full = r.st === "done", foes = r.ps.filter((_, i) => i % 2 !== team);
  if (r.st === "quit") add("quit", `${r.s[team]}：${r.s[1 - team]} 時離開`);
  if (full && r.win !== (diff > 0 ? 1 : diff < 0 ? 0 : 0.5)) add("cheat", "勝負與比分不符");
  if (Math.abs(sum - dmg) > 200 + dmg * 0.05) add("cheat", `各招傷害合計 ${sum}，總傷害卻是 ${dmg}`);
  if (head > hit) add("cheat", "爆頭多於命中"); void shot;
  if (k > foes.reduce((a, q) => a + q[3], 0)) add("cheat", `擊倒 ${k}，敵隊總陣亡只有 ${foes.reduce((a, q) => a + q[3], 0)}`);
  if (r.core && r.legs.length && r.legs.length < 16) { const w = r.legs.reduce((a, l) => a + (l[team] as number), 0); if (full && w !== r.s[team]) add("cheat", "回合勝場與比分不符"); if (d > r.legs.length + (full ? 0 : 1)) add("cheat", "陣亡次數多於回合數"); }
  const span = r.sim - r.z; if (r.t1 && span > 60 && (r.t1 - r.t0) / 1000 < span * 0.8) add("cheat", `對戰長 ${span} 秒，實際只過 ${int((r.t1 - r.t0) / 1000)} 秒`);
  if (r.kind && r.v === GAME) { const x = delta(r.r0, r.foe, r.win, r.had, r.run); if (Math.abs(x - r.dr) > 1) add("cheat", `積分應變動 ${x}，實際 ${r.dr}`); }
  if (r.back >= 3) add("quit", `同一場重進 ${r.back} 次`);
  if (r.fps && r.fps < 25) add("tech", `平均 ${r.fps} 幀`); if (r.load > 40) add("tech", `載入 ${r.load} 秒`); for (const e of r.err) add("tech", e);
  return out;
}
/** 整體檢查：跨場次才看得出來的狀況。now 之外的 rating 為榜上目前的積分 */
export function review(list: Rec[], rating: Partial<Record<Kind, number>> = {}, now = Date.now()): Flag[] {
  const l = [...list].sort((a, b) => a.t0 - b.t0), out: Flag[] = [], add = (k: Flag["k"], text: string) => out.push({ k, text });
  for (const kind of ["core", "loot"] as Kind[]) {
    const name = kind === "core" ? "死鬥" : "奪寶", all = l.filter((r) => r.kind === kind), over = all.filter((r) => r.st !== "live"), done = all.filter((r) => r.st === "done"), wins = done.filter((r) => r.win === 1).length, gone = all.filter((r) => r.st === "quit" || (r.st === "live" && now - r.t0 > 3 * 3600e3)).length;
    if (done.length >= 8 && wins / done.length >= 0.9) add("skill", `${name} ${done.length} 場贏 ${wins} 場，對手平均 ${int(done.reduce((a, r) => a + r.foe, 0) / done.length)}，積分低於實力`);
    if (done.length >= 8 && wins / done.length <= 0.15) add("skill", `${name} ${done.length} 場只贏 ${wins} 場，積分高於實力`);
    if (gone >= 2 && gone / all.length >= 0.2) add("quit", `${name} ${all.length} 場有 ${gone} 場沒打完`);
    const jump = over.filter((r, i) => i && r.r0 !== over[i - 1].r1).length; if (jump) add("cheat", `${name}積分有 ${jump} 處前後接不上`);
    const last = over.at(-1), top = rating[kind]; if (last && top !== undefined && top !== last.r1) add("cheat", `${name}榜上 ${top} 分，最後一場紀錄是 ${last.r1} 分`);
  }
  return out;
}
