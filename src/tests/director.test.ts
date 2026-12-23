import { expect, test } from "vitest";
import { Director } from "../replay/director";
import type { Game } from "../core/game";
/** 最小場景：只保留導播讀取的欄位 */
const scene = (size: number) => {
  const g: any = { leg: 0, phase: "play", tick: 100, seq: 0, r: { core: true, size }, core: { won: -1, why: "" }, events: [], ps: Array.from({ length: size * 2 }, (_, id) => ({ id, a: id, team: id < size ? 0 : 1, dead: 0 })) }, d = new Director(); d.watch(g);
  const say = (kind: string, id: number, target = -1) => { g.events.push({ seq: ++g.seq, tick: g.tick, kind, id, target }); };
  return { g: g as Game, d, kill: (by: number, to: number, watch = true) => { g.tick += 60; g.ps[to].dead = 1; say("kill", by, to); if (watch) d.watch(g); }, over: (won: number, why = "全數殲滅") => { g.core = { won, why }; g.phase = "break"; say("over", 0); return d.watch(g); } };
};
test("五殺：先特寫最後一殺，再出現橫幅", () => {
  const s = scene(5); s.kill(5, 1); for (const t of [5, 6, 7, 8]) s.kill(0, t); s.kill(0, 9, false); expect(s.over(0)).toBe(true);
  expect(s.d.shots.map((x) => x.kind)).toEqual(["kill", "star"]); expect(s.d.shots[0]).toMatchObject({ id: 9, by: 0 }); expect(s.d.banner).toMatchObject({ kind: "ace", star: 0 });
  expect(s.d.up).toBe(false); for (let i = 0; i < 130; i++) s.d.run(1 / 60); expect(s.d.up).toBe(true);
});
test("一打三殘局與拆除獲勝", () => {
  const s = scene(3); s.kill(3, 1); s.kill(4, 2); s.kill(0, 3); s.kill(0, 4); s.over(0, "核心已拆除");
  expect(s.d.shots.map((x) => x.kind)).toEqual(["star"]); expect(s.d.banner).toMatchObject({ kind: "clutch", title: "一打三", star: 0 });
});
test("全員存活，以及一般回合不出現橫幅", () => {
  const s = scene(3); s.kill(0, 3); s.kill(1, 4); s.kill(2, 5, false); s.over(0); expect(s.d.banner?.kind).toBe("flawless");
  const n = scene(3); n.kill(3, 0); n.kill(1, 3); n.kill(2, 4); n.kill(1, 5, false); n.over(0); expect(n.d.banner).toBeUndefined(); expect(n.d.shots).toHaveLength(1);
});
test("一對一不算一打多，下一回合清空", () => {
  const s = scene(2); s.kill(2, 1); s.kill(0, 2); s.kill(0, 3, false); s.over(0); expect(s.d.banner?.title).toBe("一打二");
  const o = scene(2); o.kill(0, 2); o.kill(3, 1); o.kill(0, 3, false); o.over(0); expect(o.d.banner).toBeUndefined();
  (s.g as any).leg = 1; s.g.phase = "prep"; s.d.watch(s.g); expect(s.d.banner).toBeUndefined(); expect(s.d.shots).toHaveLength(0);
});
