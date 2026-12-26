import { player, type Effect, type P } from "../core/model";
import { newCore } from "../core/core";
import { Game } from "../core/game";
import { rules } from "../config/rules";
import { current, useMap } from "../config/maps";
import { EDITION } from "./profile";
/** 單機排位的未完成對戰：存整局的完整狀態，回來時從離開的那一刻接著打。
 *  同時只保留一場；打完或放棄之前不能另開新的排位，所以中途離開不會讓落敗消失。 */
const KEY = "yhPaused", VERSION = 1;
type Kept = { v: number; edition: number; at: number; game: Game };
export function keep(g: Game) { try { localStorage.setItem(KEY, JSON.stringify({ v: VERSION, edition: EDITION, at: Date.now(), game: g } satisfies Kept)); return true; } catch { return false; } }
export const drop = () => { try { localStorage.removeItem(KEY); } catch {} };
/** 讀回未完成的對戰。以全新的一局為底再覆蓋，日後新增欄位時舊存檔仍可使用；內容不完整就視為沒有 */
export function kept(): { game: Game; at: number } | undefined {
  const map = current; // 建立對戰會切換場地資料，看完要還原成大廳正在用的場地
  try {
    const k = JSON.parse(localStorage.getItem(KEY) ?? "null") as Kept | null; if (!k) return undefined;
    const s = k.game; if (k.v !== VERSION || k.edition !== EDITION || !s?.r?.std || s.ps?.length !== s.r.size * 2 || s.r.elo?.length !== s.ps.length) { drop(); return undefined; }
    const g = new Game({ ...rules, ...s.r }, s.ps.map((p) => p.a), 1);
    const ps = s.ps.map((p): P => { const base = player(p.id, p.a, p.gold, p.bot); return { ...base, ...p, t: { ...base.t, ...p.t }, cd: { ...base.cd, ...p.cd }, st: { ...base.st, ...p.st } }; });
    Object.assign(g, s, { r: g.r, ps, core: { ...newCore(), ...s.core }, fx: s.fx.map((f): Effect => ({ ...f, hits: f.hits ?? [] })) });
    return { game: g, at: k.at };
  } catch { drop(); return undefined; } finally { useMap(map); }
}
/** 放棄：把比分改成落敗，再照一般流程結算 */
export function concede(g: Game, id = 0) { const t = g.ps[id].team, f = 1 - t; g.scores[f] = g.r.core ? g.r.win : Math.max(g.scores[f], g.scores[t] + 1); if (g.r.core) g.scores[t] = Math.min(g.scores[t], g.r.win - 1); g.phase = "end"; return g; }
