import type { Game } from "../../core/game";
import { gait } from "../../config/agents";
import { marks } from "../../config/core";
import { angle, dist, wrap, type P } from "../../core/model";
// Learn visible attack intervals, guard use and the tendency to continue a
// chain. Reports expire after losing sight. No enemy input or cooldown access.
export type Rhythm = {
  frame: number;
  start: number;
  next: number;
  guard: number;
  seq: number;
  combo: number;
  confidence: number;
  slip: number;
};
export function readBeat(g: Game, p: P, q: P, book: Map<number, Rhythm>) {
  let m = book.get(q.id);
  if (!m || m.frame !== g.tick - 1) {
    m = { frame: g.tick, start: -999, next: -999, guard: -999, seq: 0, combo: 0, confidence: 0.46, slip: 0 };
    book.set(q.id, m);
  }
  m.frame = g.tick;
  const w = gait[q.a];
  for (let j = g.events.length - 1; j >= 0; j--) {
    const e = g.events[j];
    if (e.tick < g.tick - 1 || e.seq <= m.seq) break;
    if (e.id !== q.id) continue;
    if (e.kind === "guard") m.guard = e.tick;
    if (e.kind === "swing" && e.tick > m.start) {
      if (e.tick - m.start < 100) {
        const err = e.tick - m.next;
        m.confidence = 0.62 * m.confidence + 0.38 * Number(Math.abs(err) < 8);
        m.slip = 0.68 * m.slip + 0.32 * Math.max(-6, Math.min(12, err));
      }
      m.start = e.tick;
      const n = e.n % w.chain.length;
      const gap = w.chain[n].gap * (g.r.core ? (marks[q.a]?.gap ?? 1) : 1);
      m.next = e.tick + 60 * gap * (q.t.flow ? 0.75 : q.t.haste ? 0.5 : q.t.frenzy ? 1 / 1.4 : 1);
      m.combo = (n + 1) % w.chain.length;
    }
  }
  m.seq = g.seq;
  const swing = w.chain[m.combo],
    d = dist(p, q),
    travel = w.speed ? d / w.speed : 0;
  const impact = (m.next + m.slip - g.tick) / 60 + swing.wind + travel;
  const facing = Math.abs(wrap(angle(q, p) - q.yaw)) < 0.92;
  const inReach = d < w.range + 0.48 && Math.abs(q.y - p.y) < 2.4;
  const expected =
    facing &&
    inReach &&
    impact > 0.14 &&
    impact < 0.29 &&
    m.confidence > 0.34 &&
    !q.t.air &&
    !q.t.block &&
    !q.t.mute;
  const opening = !w.speed && d <= w.range + 0.28 && m.start < 0 && facing && swing.wind < 0.21;
  return {
    parry: (expected || opening) && swing.block && swing.wind + travel < 0.255,
    evade: expected && !swing.block,
    immune: g.tick - m.guard < 60 && q.t.block === 0,
  };
}
