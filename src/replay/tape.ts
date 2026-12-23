import type { Game } from "../core/game";
import type { Core } from "../core/core";
import { agents } from "../config/agents";
import type { Effect, Event, P } from "../core/model";
/** 高光磁帶：比賽中保留最近二十秒的場上狀態，遇到連殺、殘局、壓線拆除就剪成片段。
 *  存的是狀態而非畫面，所以賽後能從任何人的視角重播。連線的客人端同樣適用。 */
export type Frame = { tick: number; time: number; phase: string; core: Core; scores: number[]; ps: P[]; fx: Effect[]; ev: Event[] };
export type Clip = { leg: number; attack: number; star: number; victims: number[]; kills: number; heads: number; score: number; title: string; tags: string[]; frames: Frame[]; rate: number };
type Chain = { star: number; first: number; last: number; kills: number; heads: number; victims: number[]; tags: string[]; bonus: number };
const names = ["", "擊倒", "雙殺", "三連殺", "四連殺", "五殺"];
export class Tape {
  ring: Frame[] = []; base = 0; clips: Clip[] = []; open = new Map<number, Chain>(); seq = 0; leg = -1; attack = 0; n = 0; rate: number;
  /** every：每幾個模擬刻存一格；keep：最多保留幾段 */
  constructor(public me: number, public every = 2, public keep = 6) { this.rate = 60 / every; }
  private get now() { return this.base + this.ring.length - 1; }
  push(g: Game) {
    if (g.phase === "prep" || g.leg !== this.leg) { if (this.ring.length) this.flush(); this.leg = g.leg; this.attack = g.attack; if (g.phase === "prep") { this.seq = g.seq; return; } }
    if (++this.n % this.every && g.phase !== "end" && !g.events.some((e) => e.seq > this.seq && e.kind === "over")) return;
    const ev = g.events.filter((e) => e.seq > this.seq).map((e) => ({ ...e })); if (ev.length) this.seq = ev[ev.length - 1].seq;
    this.ring.push({ tick: g.tick, time: g.time, phase: g.phase, core: { ...g.core }, scores: [...g.scores], ps: g.ps.map((p) => ({ ...p, t: { ...p.t }, cd: { ...p.cd } })), fx: g.fx.map((f) => ({ ...f, hits: [] })), ev });
    if (this.ring.length > this.rate * 22) { this.ring.shift(); this.base++; }
    for (const e of ev) this.note(g, e);
    for (const c of [...this.open.values()]) if (this.now - c.last > this.rate * 6) this.close(c);
  }
  private chain(star: number) { let c = this.open.get(star); if (!c) this.open.set(star, (c = { star, first: this.now, last: this.now, kills: 0, heads: 0, victims: [], tags: [], bonus: 0 })); c.last = this.now; return c; }
  private note(g: Game, e: Event) {
    if (e.kind === "kill" && g.ps[e.id].team !== g.ps[e.target].team) { const c = this.chain(e.id); c.kills++; c.victims.push(e.target); if (g.events.some((x) => x.kind === "head" && x.id === e.id && x.target === e.target && Math.abs(x.tick - e.tick) < 2)) c.heads++; }
    else if (e.kind === "defuse") { const c = this.chain(e.id), left = g.core.t; c.bonus += 30 + (left < 3 ? 40 : left < 8 ? 15 : 0); c.tags.push(`拆除剩 ${Math.max(0, left).toFixed(1)} 秒`); }
    else if (e.kind === "over" && g.r.core) {
      const win = g.core.won, up = g.ps.filter((p) => p.team === win && !p.dead); if (up.length !== 1) return; const c = this.open.get(up[0].id), was = g.ps.filter((p) => p.team === win).length;
      if (c && c.kills && was > 1) { c.bonus += 30; c.tags.push("殘局獲勝"); c.last = this.now; }
    }
  }
  private close(c: Chain) {
    this.open.delete(c.star); const from = Math.max(this.base, c.first - Math.round(this.rate * 3)), to = Math.min(this.now, c.last + Math.round(this.rate * 1.8)), frames = this.ring.slice(from - this.base, to - this.base + 1); if (frames.length < this.rate) return;
    const n = Math.min(5, c.kills), a = agents[frames[0].ps[c.star].a].name, tags = [...(c.kills > 1 ? [c.kills > 5 ? c.kills + " 連殺" : names[n]] : c.kills ? [c.heads ? "爆頭擊倒" : "擊倒"] : []), ...c.tags, ...(c.kills > 1 && c.heads > 1 ? [`${c.heads} 次爆頭`] : [])];
    const score = [0, 10, 36, 72, 115, 165][n] + c.heads * 6 + c.bonus + (c.star === this.me ? 24 : 0);
    this.clips.push({ leg: this.leg, attack: this.attack, star: c.star, victims: [...new Set(c.victims)], kills: c.kills, heads: c.heads, score, tags, title: `第 ${this.leg + 1} 回合　${a}　${tags.join("、")}`, frames, rate: this.rate });
    this.clips.sort((x, y) => y.score - x.score); this.clips.length = Math.min(this.clips.length, this.keep);
  }
  /** 回合或比賽結束：收尾所有進行中的片段 */
  flush() { for (const c of [...this.open.values()]) this.close(c); this.base += this.ring.length; this.ring = []; }
}
