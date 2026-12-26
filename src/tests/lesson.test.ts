import { expect, test } from "vitest";
import { Lesson, steps } from "../career/lesson";
import { coreRules, coreSetup, formats } from "../config/core";
import { gait } from "../config/agents";
import { sites, siteOf } from "../config/maps";
import { rules } from "../config/rules";
import { bearing } from "../ai/path";
import { Game } from "../core/game";
import { angle, chest, dist, eye, lift, type Input } from "../core/model";
/** 用腳本照導引文字操作，三十名特務都要走得完；標靶不倒、玩家不死、回合不結束 */
test("新手導引：三十名特務都能照步驟完成", () => {
  const slow: string[] = [];
  for (let a = 0; a < 30; a++) {
    const g = new Game({ ...rules, ...coreRules, ...formats.core4, ...coreSetup(1), size: 1, bots: 1, ai: 0, seed: 7 + a }, [a, 0], 2), l = new Lesson(g), p = g.ps[0]; let yaw = p.yaw, order = [l.step.id], t = 0;
    for (; t < 60 * 120 && !l.over; t++) {
      const q = g.ps[1], id = l.step.id, i: Input = { x: 0, z: 0, yaw, pitch: 0 }, walk = (b: number) => { i.x = Math.sin(b); i.z = -Math.cos(b); };
      const face = () => { i.yaw = yaw = angle(p, q); i.pitch = lift(eye(p), chest(q)); };
      if (id === "look") i.yaw = yaw += 0.03; else if (id === "move") walk(yaw + (t % 120 < 60 ? 0 : Math.PI)); else if (id === "buy") i.buy = 2; else if (id === "jump") i.jump = t % 30 === 0 || undefined; else if (id === "dodge") { i.act = "D"; walk(yaw); }
      else if (["hit", "skill", "ult", "block"].includes(id)) { face(); const d = dist(p, q); if (d > (gait[a].speed ? 20 : gait[a].range * 0.7)) walk(bearing(p, q)); if (id === "hit") i.act = "A"; if (id === "skill" && t % 20 === 0) i.act = t % 40 ? "E" : "Q"; if (id === "ult" && t % 20 === 0) i.act = "R"; if (id === "block" && g.fx.some((f) => f.owner === 1 && f.kind === "castA" && f.life < 0.12)) i.act = "B"; }
      else if (id === "plant") { if (siteOf(p) >= 0) i.use = true; else { const s = sites[0]; walk(bearing(p, { x: (s.x0 + s.x1) / 2, y: 0, z: (s.z0 + s.z1) / 2 })); } }
      g.step({ 0: i, ...l.before() }); expect(p.dead).toBeFalsy(); expect(g.leg).toBe(0); expect(["prep", "play"]).toContain(g.phase); if (l.after(i)) order.push(l.step.id);
    }
    if (!l.over) slow.push(`${a}:${l.step.id}`); else expect(order.slice(0, a === 26 ? 9 : 10)).toEqual(steps.map((s) => s.id).filter((s) => a !== 26 || s !== "ult"));
  }
  expect(slow).toEqual([]);
}, 60000);
test("新手導引：每一步都能直接跳過", () => { const g = new Game({ ...rules, ...coreRules, ...formats.core4, ...coreSetup(1), size: 1, bots: 1, ai: 0 }, [2, 0], 2), l = new Lesson(g); while (!l.over) { l.next(); for (let i = 0; i < 40 && !l.over; i++) g.step({ 0: { x: 0, z: 0, yaw: 0, pitch: 0 }, ...l.before() }); expect(g.ps[0].dead).toBeFalsy(); } });
