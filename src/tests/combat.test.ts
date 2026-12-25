import { art, frame, swing } from "../config/loot";
import { test, expect } from "vitest";
import { Game } from "../core/game";
import { rules } from "../config/rules";
import { cast, update } from "../core/skills";
import { hit, heal } from "../core/hit";
import { angle, empty, eye, lift } from "../core/model";
import { MOD } from "../config/shop";
// 規則測試使用未經平衡的基準值
[art, frame, swing].forEach((l) => l.fill(1));
function pair(a: number, b: number) {
  const g = new Game({ ...rules, size: 1 }, [a, b]);
  g.phase = "play";
  g.time = 90;
  const [p, q] = g.ps;
  Object.assign(p, { x: 0, z: 43 });
  Object.assign(q, { x: 0, z: 40 });
  p.yaw = 0;
  p.pitch = -0.5;
  q.yaw = Math.PI;
  q.pitch = -0.05;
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
  run(30);
  expect(p.hp).toBe(p.max);
  expect(q.hp).toBeLessThan(q.max);
});
test("機關塔最多同時兩座", () => {
  const { g, p, q, run } = pair(2, 0);
  cast(g, p, "Q");
  run(28);
  cast(g, p, "Q");
  run(28);
  cast(g, p, "Q");
  run(28);
  expect(g.fx.filter((f) => f.kind === "tower")).toHaveLength(2);
  void q;
});
test("岩障形成後被衝擊牆粉碎", () => {
  const { g, p, q, run } = pair(3, 1);
  q.z = 37.5;
  cast(g, p, "Q");
  run(28);
  expect(g.fx.some((f) => f.kind === "wall")).toBe(true);
  cast(g, q, "E");
  q.yaw = Math.PI;
  for (let i = 0; i < 47; i++) g.step({ 1: { ...empty(Math.PI) } });
  expect(g.fx.some((f) => f.kind === "wall")).toBe(false);
});
test("第三段聲波造成沉默與易傷", () => {
  const { g, p, q, run } = pair(4, 1);
  p.pitch = 0;
  cast(g, p, "E");
  run(78);
  expect(q.hp).toBeLessThan(q.max - 60);
  expect(q.t.mute).toBe(1.2);
  expect(q.t.weak).toBe(2);
});
test("支援被動與結界傷害紀錄", () => {
  const { g, p, q, run } = pair(5, 2);
  p.hp = 100;
  heal(g, p, 25);
  expect(p.hp).toBe(125);
  cast(g, p, "R");
  run(51);
  hit(g, q, p, 100, true, "basic");
  expect(p.hp).toBe(80);
  run(220);
  expect(p.hp).toBeGreaterThan(80);
  expect(q.hp).toBeLessThan(q.max);
});
test("全角色定點普攻 TTK 落在 3 至 9 秒", () => {
  for (let a = 0; a < 6; a++)
    for (const b of [0, 1]) {
      const { g, p, q } = pair(a, b);
      for (let i = 0; i < 900 && !q.dead; i++) { p.x = 0; p.z = 43; p.y = q.y = 0; q.x = 0; q.z = 40.4; g.step({ 0: { ...empty(), pitch: -0.12, act: "A" } }); }
      expect(q.dead, a + " 對 " + b).toBeTruthy();
      expect(g.tick / 60).toBeGreaterThan(2.4);
      expect(g.tick / 60).toBeLessThan(9);
    }
});
test("垂直瞄準：高台可射擊地面，頭部傷害較高，隔層不受波及", () => {
  const { g, p, q } = pair(2, 1);
  Object.assign(p, { x: 37, y: 4, z: 12 }); Object.assign(q, { x: 26, y: 0, z: 12 });
  const shoot = (h: number) => { q.hp = q.max; p.cd.A = p.t.lock = 0; p.yaw = angle(p, q); p.pitch = lift(eye(p), { ...q, y: h }) + 0.006; cast(g, p, "A"); for (let i = 0; i < 40; i++) update(g, 1 / 60); return q.max - q.hp; };
  const trunk = shoot(0.9), head = shoot(1.66);
  expect(trunk).toBeCloseTo(60); expect(head).toBeGreaterThan(70);
  Object.assign(p, { x: 11, y: 4, z: 0 }); Object.assign(q, { x: 11, y: 0, z: 0.5, hp: 320 });
  hitless(g, p); expect(q.hp).toBe(320);
  function hitless(g: Game, p: Game["ps"][number]) { p.a = 0; cast(g, p, "Q"); for (let i = 0; i < 50; i++) update(g, 1 / 60); }
});
test("格擋只防正面；改裝：裂空彈反、過載、護幕", () => {
  const { g, p, q } = pair(0, 1);
  q.t.block = 1; expect(hit(g, p, q, 30, true, "basic")).toBe(false);
  q.yaw = 0; q.t.block = 1; expect(hit(g, p, q, 30, true, "basic")).toBe(true);
  q.yaw = Math.PI; q.mods = [MOD.riposte]; q.t.block = 1; const h = p.hp; hit(g, p, q, 30, true, "basic"); update(g, 1 / 60); expect(p.hp).toBeLessThan(h); expect(p.t.air).toBeGreaterThan(0);
  p.t.charge = 1; q.t.block = 0; q.shield = 0; const e = q.hp; hit(g, p, q, 20, true, "basic"); expect(e - q.hp).toBe(40);
  q.mods = [MOD.aegis]; q.hp = 100; hit(g, p, q, 20, false, "basic"); expect(q.shield).toBe(80);
});
