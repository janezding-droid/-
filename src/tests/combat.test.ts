import { test, expect } from "vitest";
import { Game } from "../core/game";
import { rules } from "../config/rules";
import { cast, update } from "../core/skills";
import { hit, heal } from "../core/hit";
import { empty } from "../core/model";
function pair(a: number, b: number) {
  const g = new Game({ ...rules, size: 1 }, [a, b]);
  g.phase = "play";
  g.time = 90;
  const [p, q] = g.ps;
  p.z = 3;
  q.z = 0;
  q.yaw = Math.PI;
  p.range = 3;
  return {
    g,
    p,
    q,
    run: (n: number) => {
      for (let i = 0; i < n; i++) update(g, 1 / 60);
    },
  };
}
test("護衛環把飛彈改為敵向飛劍", () => {
  const { g, p, q, run } = pair(1, 2);
  cast(g, p, "Q");
  run(28);
  cast(g, q, "A");
  run(22);
  expect(p.hp).toBe(p.max);
  expect(q.hp).toBeLessThan(q.max);
});
test("機關塔只保留一座，近戰反傷", () => {
  const { g, p, q, run } = pair(2, 0);
  cast(g, p, "Q");
  run(28);
  cast(g, p, "Q");
  run(28);
  expect(g.fx.filter((f) => f.kind === "tower")).toHaveLength(1);
  const before = q.hp;
  cast(g, q, "A");
  run(9);
  expect(q.hp).toBeLessThanOrEqual(before - 18);
});
test("岩障形成後被衝擊牆粉碎", () => {
  const { g, p, q, run } = pair(3, 1);
  q.z = -2;
  cast(g, p, "Q");
  run(28);
  expect(g.fx.some((f) => f.kind === "wall")).toBe(true);
  cast(g, q, "E");
  run(47);
  expect(g.fx.some((f) => f.kind === "wall")).toBe(false);
});
test("第三段聲波造成沉默與易傷", () => {
  const { g, p, q, run } = pair(4, 1);
  cast(g, p, "E");
  run(78);
  expect(q.hp).toBe(295);
  expect(q.t.mute).toBe(1.2);
  expect(q.t.weak).toBe(2);
});
test("支援被動與結界傷害紀錄", () => {
  const { g, p, q, run } = pair(5, 2);
  p.hp = 100;
  heal(g, p, 25);
  expect(p.hp).toBe(145);
  cast(g, p, "R");
  run(51);
  hit(g, q, p, 100, true, "basic");
  expect(p.hp).toBe(100);
  run(220);
  expect(p.hp).toBeGreaterThan(100);
  expect(q.hp).toBeLessThan(q.max);
});
test("1v1 無技能定點普攻 TTK", () => {
  for (const a of [0, 1]) {
    const { g, p, q } = pair(2, a);
    for (let i = 0; i < 720 && !q.dead; i++)
      g.step({ 0: { ...empty(), act: "A" } });
    expect(q.dead).toBeTruthy();
    const seconds = g.tick / 60;
    expect(seconds).toBeGreaterThan(a === 1 ? 7 : 4);
    expect(seconds).toBeLessThan(a === 1 ? 10 : 6);
  }
});
