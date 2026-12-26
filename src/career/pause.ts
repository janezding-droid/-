import { player, type Effect, type P } from "../core/model";
import { newCore } from "../core/core";
import { Game } from "../core/game";
import { rules } from "../config/rules";
import { current, useMap } from "../config/maps";
import { EDITION } from "./profile";
/** 單機排位的未完成對戰：存整局的完整狀態，回來時從離開的那一刻接著打。
 *  同時只保留一場；打完或放棄之前不能另開新的排位，所以中途離開不會讓落敗消失。 */
const KEY = "yhPaused", VERSION = 1;
type Kept = { v: number; edition: number; at: number; game: Game; id?: number; left?: boolean; /** 對戰記錄的編號 */ tag?: number };
const write = (key: string, g: Game, more: Partial<Kept> = {}) => { try { localStorage.setItem(key, JSON.stringify({ v: VERSION, edition: EDITION, at: Date.now(), game: g, ...more } satisfies Kept)); return true; } catch { return false; } };
export const keep = (g: Game, tag = 0) => write(KEY, g, { tag });
const clear = (key: string) => { try { localStorage.removeItem(key); } catch {} };
export const drop = () => clear(KEY);
/** 讀回未完成的對戰。以全新的一局為底再覆蓋，日後新增欄位時舊存檔仍可使用；內容不完整就視為沒有 */
export const kept = () => read(KEY);
function read(key: string): { game: Game; at: number; id: number; left: boolean; tag: number } | undefined {
  const map = current; // 建立對戰會切換場地資料，看完要還原成大廳正在用的場地
  try {
    const k = JSON.parse(localStorage.getItem(key) ?? "null") as Kept | null; if (!k) return undefined;
    const s = k.game; if (k.v !== VERSION || k.edition !== EDITION || !s?.r?.std || s.ps?.length !== s.r.size * 2 || s.r.elo?.length !== s.ps.length) { clear(key); return undefined; }
    const g = new Game({ ...rules, ...s.r }, s.ps.map((p) => p.a), 1);
    const ps = s.ps.map((p): P => { const base = player(p.id, p.a, p.gold, p.bot); return { ...base, ...p, t: { ...base.t, ...p.t }, cd: { ...base.cd, ...p.cd }, st: { ...base.st, ...p.st } }; });
    Object.assign(g, s, { r: g.r, ps, core: { ...newCore(), ...s.core }, fx: s.fx.map((f): Effect => ({ ...f, hits: f.hits ?? [] })) });
    return { game: g, at: k.at, id: g.ps[k.id ?? 0] ? k.id ?? 0 : 0, left: !!k.left, tag: k.tag ?? 0 };
  } catch { clear(key); return undefined; } finally { useMap(map); }
}
/** 放棄：把比分改成落敗，再照一般流程結算 */
export function concede(g: Game, id = 0) { const t = g.ps[id].team, f = 1 - t; g.scores[f] = g.r.core ? g.r.win : Math.max(g.scores[f], g.scores[t] + 1); if (g.r.core) g.scores[t] = Math.min(g.scores[t], g.r.win - 1); g.phase = "end"; return g; }
/** 房間排位進行中的記號：正常打完或房主關房就清掉。下次開啟時還在，代表中途離開，計為落敗。
 *  left 為分頁確實關閉；沒有這個標記時，超過 20 秒沒更新才算離開，避免誤判另一個還在對戰的分頁 */
const AWAY = "yhRoomRank", STALE = 20000;
export const mark = (g: Game, id: number, left = false, tag = 0) => write(AWAY, g, { id, left, tag });
export const unmark = () => clear(AWAY);
/** 取出已離開的房間排位並清除記號。對戰其實已打完、只是沒看到結算時，照實際比分；否則改為落敗。wait 表示要稍後再看 */
export function deserted(now = Date.now(), force = false): { game: Game; id: number; quit: boolean; tag: number } | "wait" | undefined {
  const a = read(AWAY); if (!a) return undefined; if (!force && !a.left && Math.abs(now - a.at) < STALE) return "wait";
  unmark(); const quit = a.game.phase !== "end"; return { game: quit ? concede(a.game, a.id) : a.game, id: a.id, quit, tag: a.tag };
}
