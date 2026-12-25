import { art, frame, swing } from "../config/loot";
import { expect, test } from "vitest";
import { Game } from "../core/game";
import { hit } from "../core/hit";
import { empty, dist } from "../core/model";
import { rules } from "../config/rules";
import { exits } from "../config/maps";
import { bearing } from "../ai/path";
import { cast } from "../core/skills";
// 規則測試使用未經平衡的基準值
[art, frame, swing].forEach((l) => l.fill(1));
function game() {
  const g = new Game(
    { ...rules, quick: true, size: 1, duration: 60, gold: 200 },
    [2, 1],
  );
  g.phase = "play";
  g.time = 60;
  g.ps.forEach((p) => (p.mods = []));
  return g;
}
test("出生保護與末段單命", () => {
  const g = game(),
    [p, q] = g.ps;
  hit(g, q, p, 500, false, "basic");
  expect(p.hp).toBe(220);
  cast(g, p, "A");
  hit(g, q, p, 500, false, "basic");
  expect(p.dead).toBe(5);
  for (let j = 0; j < 302; j++) g.step();
  expect(p.hp).toBe(220);
  expect(p.t.safe).toBeGreaterThan(0);
  p.t.safe = 0;
  g.time = 12;
  hit(g, q, p, 500, false, "basic");
  g.step();
  expect(g.phase).toBe("break");
});
test("普攻收招可閃避，技能前搖不可取消", () => {
  const g = game(),
    p = g.ps[0];
  cast(g, p, "Q");
  g.step({ 0: { ...empty(), act: "D" } });
  expect(p.t.dodge).toBe(0);
  for (let i = 0; i < 34; i++) g.step();
  g.step({ 0: { ...empty(), act: "D" } });
  expect(p.t.dodge).toBeGreaterThan(0);
});
test("快速賽自動拾取與交付，記錄死因及獎金", () => {
  const g = game(),
    [p, q] = g.ps;
  Object.assign(p, exits[g.exit]);
  g.loot = [{ x: p.x, y: p.y, z: p.z, value: 350, drop: false }];
  for (let i = 0; i < 183; i++) g.step();
  expect([g.scores[0], p.bag, p.gold]).toEqual([350, 0, 550]);
  hit(g, q, p, 900, false, "quake");
  expect(p.history.at(-1)?.key).toBe("quake");
  expect(q.gold).toBe(250);
});
test("沿地面引導繞行拾取並完成交付", () => {
  const g = game(),
    p = g.ps[0];
  g.ps[1].dead = 99;
  g.ps[1].team = 1;
  g.rotate = 99;
  g.time = 99;
  const item = g.loot[0];
  for (let j = 0; j < 2600 && !p.score; j++) {
    const v = p.bag ? exits[g.exit] : item,
      y = bearing(p, v);
    g.step({
      0:
        dist(p, v) > 1 ? { yaw: y, pitch: 0, x: Math.sin(y), z: -Math.cos(y) } : empty(y),
    });
  }
  expect(p.score).toBeGreaterThan(0);
});
