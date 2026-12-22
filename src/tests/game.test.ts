import { test, expect } from "vitest";
import { rules } from "../config/rules";
import { agents } from "../config/agents";
import { exits } from "../config/maps";
import { Game } from "../core/game";
import { empty } from "../core/model";
import { cast, update } from "../core/skills";
import { hit } from "../core/hit";
import { buy, mods } from "../config/shop";
function duel(a = 0, b = 1) {
  const g = new Game({ ...rules, size: 1, gold: 5000 }, [a, b]);
  g.phase = "play";
  g.time = 90;
  return g;
}
test("輪替兩局後以累積分數結算", () => {
  const g = duel();
  g.r.rounds = 1;
  g.time = 0;
  g.scores[0] = 350;
  g.step();
  expect(g.phase).toBe("break");
  g.time = 0;
  g.step();
  expect(g.attack).toBe(1);
  g.time = 0;
  g.step();
  g.time = 0;
  g.step();
  expect(g.phase).toBe("end");
  expect(g.scores).toEqual([350, 0]);
});
test("復活遞增，攻方掉落且無復活", () => {
  const g = duel(),
    [p, q] = g.ps;
  hit(g, p, q, 500, false, "test");
  expect(q.dead).toBe(4);
  for (let i = 0; i < 242; i++) g.step();
  expect(q.dead).toBe(0);
  hit(g, p, q, 500, false, "test");
  expect(q.dead).toBe(7);
  p.bag = 350;
  hit(g, q, p, 500, false, "test");
  expect(p.dead).toBe(-1);
  expect(g.loot.at(-1)?.value).toBe(350);
});
test("限購、戰力上限與守方停用", () => {
  const g = duel(),
    [p, q] = g.ps;
  const purchase = (i: number, u = p) => buy(u, i, g.r, 0, "prep");
  expect(purchase(0, q)).toBe(false);
  expect([
    purchase(1),
    purchase(0),
    purchase(2),
    purchase(1),
    purchase(0),
  ]).toEqual([true, true, false, true, true]);
  expect(mods(p, 1).hp).toBe(1);
  expect(p.gold).toBe(4000);
  g.r.cap = 0.05;
  expect(buy(q, 0, g.r, 1, "prep")).toBe(true);
  expect(buy(q, 0, g.r, 1, "prep")).toBe(false);
});
test("格擋技能、盾、反擊與不可格擋", () => {
  const g = duel(),
    [p, q] = g.ps;
  q.t.block = 0.4;
  q.cd.E = 5;
  expect(hit(g, p, q, 40, true, "ring")).toBe(false);
  expect(q.shield).toBe(40);
  expect(q.cd.E).toBe(3.5);
  expect(q.t.counter).toBeGreaterThan(0);
  q.t.block = 0.4;
  hit(g, p, q, 50, false, "quake");
  expect(q.hp).toBe(350);
});
test("傷害不中斷，控制暫停，交付保留當前血量", () => {
  const g = duel(),
    [p, q] = g.ps;
  Object.assign(p, exits[g.exit]);
  p.bag = 350;
  g.objective(p, 1);
  hit(g, q, p, 45, false, "basic");
  g.objective(p, 1);
  expect(p.bar).toBe(2);
  for (const k of ["air", "mute"] as const) {
    p.t[k] = 1;
    g.objective(p, 1);
    expect(p.bar).toBe(2);
    p.t[k] = 0;
  }
  g.objective(p, 1);
  expect([p.hp, p.bag, p.gold, g.scores[0]]).toEqual([155, 0, 5350, 350]);
});
test("流血三層與引爆回血", () => {
  const g = duel(0, 3),
    [p, q] = g.ps;
  p.hp = 120;
  for (let j = 0; j < 4; j++) hit(g, p, q, 1, true, "basic");
  expect(q.bleed).toBe(3);
  hit(g, p, q, 55, true, "whip");
  expect([q.bleed, p.hp, q.hp]).toEqual([0, 156, 167]);
});
test("輸入緩衝於硬直結束觸發", () => {
  const g = duel(),
    p = g.ps[0];
  p.t.lock = 0.08;
  g.step({ 0: { ...empty(), act: "Q" } });
  expect(p.cd.Q).toBe(0);
  for (let i = 0; i < 6; i++) g.step();
  expect(p.cd.Q).toBeGreaterThan(6);
});
test("同種子可重放", () => {
  const g = duel(),
    h = duel();
  for (let j = 0; j < 1400; j++) {
    g.step();
    h.step();
  }
  expect(g.exit).toEqual(h.exit);
  expect(g.loot).toEqual(h.loot);
});
for (let a = 0; a < 6; a++)
  test(agents[a].name + " 四招可模擬且數值有限", () => {
    for (const k of ["A", "Q", "E", "R"] as const) {
      const g = duel(a, 1),
        [p, q] = g.ps;
      p.z = 3;
      q.z = 0;
      p.range = 3;
      cast(g, p, k);
      let seen = false;
      for (let i = 0; i < 340; i++) {
        update(g, 1 / 60);
        seen ||= g.fx.some((f) => !f.kind.startsWith("cast"));
      }
      expect(seen).toBe(true);
      expect(Number.isFinite(q.hp + p.hp)).toBe(true);
    }
  });
test("全 AI 3v3 完整攻守循環", () => {
  const g = new Game({ ...rules, rounds: 1, prep: 1, duration: 60 }, [2]);
  g.ps[0].bot = true;
  for (let j = 0; j < 8000 && g.phase !== "end"; j++) g.step();
  console.log(
    g.scores,
    g.ps.map((p) => [p.kills, p.score]),
  );
  expect(g.phase).toBe("end");
  expect(g.ps.some((p) => p.kills > 0)).toBe(true);
});
