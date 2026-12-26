import { agents } from "../config/agents";
/** 房內座位：房主是唯一裁判。客人只送出「想要什麼」，由此處決定是否成立。 */
export type Member = { hero: number; joined: number; name?: string; rating?: number };
export type Wish = { hero: number; team: number; ready: boolean; n: number; rk?: [number, number] };
export type Seat = { t: number; h: number; ok: boolean; n: number };
export type Seats = Record<string, Seat>;
const hero = (v: unknown) => (Number.isInteger(v) && (v as number) >= 0 && (v as number) < agents.length ? (v as number) : 0);
/** 依加入順序排座位。同隊特務不重複；隊伍滿了就留在原隊。每個要求只處理一次，不會事後突然生效。 */
export function arrange(host: string, members: Record<string, Member>, wishes: Record<string, Partial<Wish> | undefined>, size: number, prev: Seats): Seats {
  const ids = Object.keys(members).sort((a, b) => +(b === host) - +(a === host) || (members[a].joined ?? 0) - (members[b].joined ?? 0) || a.localeCompare(b)).slice(0, size * 2), out: Seats = {};
  const count = (t: number, me: string) => Object.entries(out).filter(([u, s]) => u !== me && s.t === t).length, free = (t: number, h: number, me: string) => !Object.entries(out).some(([u, s]) => u !== me && s.t === t && s.h === h), first = (t: number, h: number, me: string) => (free(t, h, me) ? h : agents.map((a) => a.id).find((a) => free(t, a, me)) ?? h);
  // 先放回原有座位，新人才補進人少的一隊
  for (const u of [...ids.filter((u) => prev[u]), ...ids.filter((u) => !prev[u])]) {
    const p = prev[u]; let t = p ? p.t : count(0, u) <= count(1, u) ? 0 : 1; if (count(t, u) >= size) t = 1 - t;
    out[u] = { t, h: first(t, p ? p.h : hero(members[u].hero), u), ok: p?.ok ?? false, n: p?.n ?? 0 };
  }
  for (const u of ids) {
    const s = out[u], w = wishes[u]; if (!w || !Number.isInteger(w.n) || w.n === s.n) continue;
    const t = (w.team === 0 || w.team === 1) && count(w.team, u) < size ? w.team : s.t, h = hero(w.hero ?? s.h);
    if (free(t, h, u)) s.h = h; else if (t !== s.t) s.h = first(t, s.h, u); s.t = t; s.ok = w.ready === true; s.n = w.n!;
  }
  return out;
}
/** 座位 → 對戰編號：偶數為先攻隊、奇數為先守隊，空位留給 AI（空字串與 −1） */
export function lineup(seats: Seats, size: number) {
  const who = Array<string>(size * 2).fill(""), heroes = Array<number>(size * 2).fill(-1), at = [0, 0];
  for (const [u, s] of Object.entries(seats)) { const i = at[s.t]++ * 2 + s.t; if (i < size * 2) { who[i] = u; heroes[i] = s.h; } }
  return { who, heroes };
}
