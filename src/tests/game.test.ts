import { art, frame, swing } from "../config/loot";
import { test, expect } from "vitest";
import { rules } from "../config/rules";
import { agents } from "../config/agents";
import { exits } from "../config/maps";
import { Game } from "../core/game";
import { empty } from "../core/model";
import { cast, update } from "../core/skills";
import { hit } from "../core/hit";
// 規則測試使用未經平衡的基準值
[art, frame, swing].forEach((l) => l.fill(1));
function duel(a = 0, b = 1) {
  const g = new Game({ ...rules, size: 1, gold: 5000 }, [a, b]);
  g.phase = "play";
  g.time = 90;
  g.ps.forEach((p) => (p.mods = []));
  g.ps[1].yaw = Math.PI;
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
test("三選一改裝：首件免費、再挑扣款、不重複、僅備戰可選", () => {
  const g = new Game({ ...rules, size: 1, gold: 300 }, [0, 1]), p = g.ps[0];
  expect(new Set(p.offer).size).toBe(3);
  expect(g.purchase(p, 0)).toBe(true); expect(p.gold).toBe(300);
  expect(g.purchase(p, 0)).toBe(false);
  expect(g.purchase(p, 1)).toBe(true); expect(p.gold).toBe(50);
  expect(g.purchase(p, 2)).toBe(false);
  p.gold = 999; g.phase = "play"; expect(g.purchase(p, 2)).toBe(false);
});
test("格擋技能、盾、反擊與不可格擋", () => {
  const g = duel(),
    [p, q] = g.ps;
  q.t.block = 0.4;
  q.cd.E = 5;
  expect(hit(g, p, q, 40, true, "ring")).toBe(false);
  expect(q.shield).toBe(25);
  expect(q.cd.E).toBe(2);
  expect(q.t.counter).toBeGreaterThan(0);
  q.t.block = 0.4;
  hit(g, p, q, 50, false, "quake");
  expect(q.hp).toBeCloseTo(290 - (50 * 0.667 - 25));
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
  expect([p.hp, p.bag, p.gold, g.scores[0]]).toEqual([195, 0, 5350, 350]);
});
test("流血三層與引爆回血", () => {
  const g = duel(0, 3),
    [p, q] = g.ps;
  p.hp = 120;
  for (let j = 0; j < 4; j++) hit(g, p, q, 1, true, "basic");
  expect(q.bleed).toBe(3);
  hit(g, p, q, 55, true, "whip");
  expect([q.bleed, p.hp, q.hp]).toEqual([0, 156, q.hp]);
  expect(q.max - q.hp).toBeGreaterThan(4 + (55 + 84) * 0.667);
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
      p.z = 43;
      q.z = 40;
      p.pitch = -0.5;
      cast(g, p, k);
      let seen = false;
      for (let i = 0; i < 400; i++) {
        update(g, 1 / 60);
        seen ||= g.fx.some((f) => !f.kind.startsWith("cast"));
      }
      expect(seen).toBe(true);
      expect(Number.isFinite(q.hp + p.hp)).toBe(true);
    }
  });
test("全 AI 3v3 完整攻守循環", () => {
  const g = new Game({ ...rules, rounds: 1, prep: 1, duration: 90 }, [2]);
  g.ps[0].bot = true;
  for (let j = 0; j < 14000 && g.phase !== "end"; j++) g.step();
  console.log(
    g.scores,
    g.ps.map((p) => [p.kills, p.score]),
  );
  expect(g.phase).toBe("end");
  expect(g.ps.some((p) => p.kills > 0)).toBe(true);
}, 60000);
