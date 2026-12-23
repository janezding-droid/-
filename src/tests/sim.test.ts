import { Game } from "../core/game";
import { rules } from "../config/rules";
import { test, expect } from "vitest";
test("六組種子各打兩局：能進入結算且至少半數場次成功交付", () => {
  let delivered = 0;
  for (let seed = 0; seed < 6; seed++) {
    const g = new Game(
      { ...rules, rounds: 1, prep: 1, duration: 90, seed },
      [2],
    );
    g.ps[0].bot = true;
    for (let j = 0; j < 13000 && g.phase !== "end"; j++) g.step();
    expect(g.phase).toBe("end");
    expect(g.ps.every((p) => Number.isFinite(p.x + p.y + p.z + p.hp))).toBeTruthy();
    if (g.scores.some((s) => s > 0)) delivered++;
    console.log(seed, g.scores);
  }
  expect(delivered).toBeGreaterThanOrEqual(3);
}, 60000);
