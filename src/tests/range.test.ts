import { expect, test } from "vitest";
import { lane, modes, Range, routes, tidy } from "../career/range";
import { agents, gait } from "../config/agents";
import { angle, chest, dist, eye, lift, type Input } from "../core/model";
import { clear } from "../core/world";
import { play } from "../../tools/combos";
/** 會瞄準、會走近的簡單玩家 */
const drive = (x: Range, sec: number, act: (n: number) => Input["act"], each = () => {}) => {
  for (let n = 0; n < sec * 60; n++) { const p = x.me, q = x.foes.filter((f) => !f.dead).sort((a, b) => dist(a, p) - dist(b, p))[0]; const yaw = q ? angle(p, q) : p.yaw, go = q && !gait[p.a].speed && dist(p, q) > gait[p.a].range * 0.75 ? 1 : 0, i: Input = { x: Math.sin(yaw) * go, z: -Math.cos(yaw) * go, yaw, pitch: q ? lift(eye(p), chest(q)) : 0, act: act(n) }; x.g.step({ ...x.before(), 0: i }); x.after(i); each(); }
};
test("建議路線：三十位都有，照著按得到相同傷害，且算完成一次", () => {
  for (const a of agents) { const l = routes(a.id); expect(l.length, a.name).toBeGreaterThan(0); for (const r of l) { expect(r.k).toMatch(/^[AQER]{2,6}$/); expect(play(a.id, r.k)?.n, a.name + r.k).toBe(r.n); } }
  const x = Range.make(0, tidy({ mode: "combo" }), 7), k = routes(0)[0].k; let j = 0; drive(x, 6, () => { const c = k[j] as Input["act"]; return c; }, () => { if (x.run.keys.length > j) j = x.run.keys.length; }); expect(x.clears).toBe(1); expect(Math.round(x.best)).toBeGreaterThanOrEqual(routes(0)[0].n * 0.95);
});
test("七種練習都不會結束回合，標靶站在看得到的位置", () => {
  for (const hero of [0, 5]) for (const m of modes) { const x = Range.make(hero, tidy({ mode: m.id, n: 5, foes: 2, far: 15 }), 3), p = x.me; if (m.id !== "duel") for (const q of x.foes) expect(clear(eye(p), chest(q), []), m.id + q.id).toBe(true); drive(x, 12, () => "A"); expect(x.g.phase).toBe("play"); expect(x.g.scores).toEqual([0, 0]); if (m.id !== "guard") expect(x.sum.src[0] + x.sum.soak, m.id + hero).toBeGreaterThan(0); }
});
test("移動靶會左右跑動並留在走道內；反應靶打中就換位置並計時結束", () => {
  const x = Range.make(5, tidy({ mode: "move", n: 3, pace: 2, far: 10 }), 5), xs: number[] = []; drive(x, 20, () => undefined, () => { for (const q of x.foes) { const s = (q.x - lane.x) * Math.cos(lane.yaw) + (q.z - lane.z) * Math.sin(lane.yaw); xs.push(s); } }); expect(Math.max(...xs) - Math.min(...xs)).toBeGreaterThan(6); expect(Math.max(...xs.map(Math.abs))).toBeLessThan(8);
  const y = Range.make(5, tidy({ mode: "react" }), 5); let top = 0; drive(y, 66, () => "A", () => { top = Math.max(top, y.trial.score); }); expect(top).toBeGreaterThan(20);
});
test("人機對練：難度越高越難應付，陣亡後會自動復活；護甲會擋下傷害", () => {
  const lost = [0, 9].map((ai) => { let n = 0; for (let k = 0; k < 3; k++) { const x = Range.make(0, tidy({ mode: "duel", ai, foes: 1 }), 11 + k); drive(x, 45, () => "A"); n += x.score.loss; expect(x.score.win + x.score.loss).toBeGreaterThan(0); } return n; }); expect(lost[1]).toBeGreaterThan(lost[0]);
  const a = Range.make(0, tidy({ mode: "still", far: 3, armor: 2 }), 2); drive(a, 2, () => "A"); expect(a.sum.soak).toBeGreaterThan(20);
  expect(tidy({ mode: "?", far: 7, ai: 99, n: "3" })).toEqual(tidy({}));
});
