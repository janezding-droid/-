import type { Game } from "../core/game";
/** 回合收尾導播：只讀取場上狀態與事件，判斷最後一殺、一打多、五殺與全員存活；連線客人端同樣適用。 */
export type Cine = { kind: "kill" | "star"; id: number; by: number; t: number; d: number };
export type Banner = { kind: "ace" | "wipe" | "clutch" | "flawless"; star: number; title: string; sub: string; team: number };
export const KILL = 1.9, STAR = 2.5;
const many = (n: number) => ["", "一", "二", "三", "四", "五"][n] ?? String(n);
export class Director {
  leg = -1; seq = 0; kills = new Map<number, number>(); solo: ({ id: number; foes: number } | undefined)[] = [undefined, undefined]; last?: { id: number; target: number; tick: number };
  shots: Cine[] = []; banner?: Banner; shown = 0; at = 0;
  reset() { this.leg = -1; this.clear(); }
  private clear() { this.kills.clear(); this.solo = [undefined, undefined]; this.last = undefined; this.shots = []; this.banner = undefined; this.at = 0; }
  /** 每個畫面呼叫；回傳本次是否剛觸發收尾 */
  watch(g: Game) {
    if (g.leg !== this.leg) { this.clear(); this.leg = g.leg; this.seq = g.phase === "prep" ? g.seq : Math.max(0, ...g.events.map((e) => e.seq)); }
    if (g.phase === "prep") { if (this.shots.length || this.banner || this.kills.size) this.clear(); this.seq = Math.max(this.seq, ...g.events.map((e) => e.seq)); return false; }
    let over = false; const end = g.events.find((e) => e.seq > this.seq && e.kind === "over");
    for (const e of g.events) { if (e.seq <= this.seq) continue; this.seq = e.seq; if (e.kind === "kill" && g.ps[e.id].team !== g.ps[e.target].team) { this.kills.set(e.id, (this.kills.get(e.id) ?? 0) + 1); this.last = { id: e.id, target: e.target, tick: e.tick }; } if (e.kind === "over") over = true; }
    if (!over || !end) { for (const t of [0, 1]) { const mine = g.ps.filter((p) => p.team === t), up = mine.filter((p) => !p.dead), foes = g.ps.filter((p) => p.team !== t && !p.dead).length; if (mine.length > 1 && up.length === 1 && !this.solo[t] && foes) this.solo[t] = { id: up[0].id, foes }; } return false; }
    if (!g.r.core) return true;
    const win = g.core.won, team = g.ps.filter((p) => p.team === win), foes = g.ps.length - team.length, up = team.filter((p) => !p.dead), top = [...this.kills].filter(([id]) => g.ps[id].team === win).sort((a, b) => b[1] - a[1])[0], s = this.solo[win];
    // 最後一殺：與回合結束在同一刻附近，且敵隊因此全滅
    if (this.last && end.tick - this.last.tick < 12 && g.core.why === "全數殲滅" && g.ps[this.last.id].team === win) this.shots.push({ kind: "kill", id: this.last.target, by: this.last.id, t: 0, d: KILL });
    const clutch = s && s.foes >= 2 && up.length === 1 && up[0].id === s.id ? `一打${many(s.foes)}` : "", whole = team.length > 1 && up.length === team.length;
    if (top && top[1] >= 5) this.banner = { kind: "ace", star: top[0], title: "五殺", sub: clutch ? clutch + "　逆轉回合" : whole ? "全員存活" : "一人殲滅全隊", team: win };
    else if (clutch) this.banner = { kind: "clutch", star: s!.id, title: clutch, sub: g.core.why === "核心已拆除" ? "拆除核心，守住回合" : g.core.why === "核心引爆" ? "撐到核心引爆" : "殘局獲勝", team: win };
    else if (foes >= 3 && top && top[1] >= foes) this.banner = { kind: "wipe", star: top[0], title: `${many(foes)}殺`, sub: whole ? "全員存活" : "一人殲滅全隊", team: win };
    else if (whole) this.banner = { kind: "flawless", star: top?.[0] ?? up[0].id, title: "全員存活", sub: `${team.length} 人無一陣亡`, team: win };
    if (this.banner && !g.ps[this.banner.star].dead) this.shots.push({ kind: "star", id: this.banner.star, by: -1, t: 0, d: STAR });
    return true;
  }
  /** 推進鏡頭；回傳目前特寫 */
  run(dt: number) { this.at += dt; const s = this.shots[0]; if (!s) return undefined; s.t += dt; if (s.t >= s.d) { this.shots.shift(); return this.shots[0]; } return s; }
  /** 橫幅在最後一殺特寫結束後出現 */
  get up() { return !!this.banner && this.shots[0]?.kind !== "kill" && this.leg >= 0; }
  /** 特寫全部播完後，結算畫面再等待的秒數 */
  get tail() { return this.banner && !this.shots.some((s) => s.kind === "star") ? 2.2 : 0.7; }
}
