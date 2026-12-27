import { expect, test } from "vitest";
import { Game } from "../core/game";
import { rules } from "../config/rules";
import { coreRules, coreSetup, formats } from "../config/core";
import { LAG, levels, REACT } from "../config/ai";
import { decide } from "../ai/decide";
import { gait, melee, spread, SPREAD } from "../config/agents";
import { angle, empty } from "../core/model";
import { sight } from "../core/world";
const core = (size: number, seed: number, ai: number) => new Game({ ...rules, ...coreRules, ...formats.core4, ...coreSetup(size), size, bots: size * 2, ai, seed, prep: 9 }, [], 0);
test("1800 分以下指令延遲 0.15 秒、察覺 0.2 秒；2000 分起逐階縮短但不為零", () => { expect(LAG).toBeGreaterThanOrEqual(0.15); expect(REACT).toBeGreaterThanOrEqual(0.2); levels.forEach((l, i) => { if (i < 7) expect([l.lag, l.see]).toEqual([LAG, REACT]); else { expect(l.lag).toBeLessThan(levels[i - 1].lag); expect(l.see).toBeLessThan(levels[i - 1].see); expect(l.lag).toBeGreaterThanOrEqual(0.06); } expect(l.react).toBeGreaterThanOrEqual(l.see); }); });
test("敵人現身後的反應時間內，AI 的移動、轉頭與出招和敵人沒出現時完全相同", () => {
  for (const ai of [0, 2, 4, 6, 7, 8, 9]) for (const mode of ["奪寶", "核心"]) {
    const make = (show: boolean) => {
      const g = new Game({ ...rules, ...(mode === "核心" ? { ...coreRules, ...formats.core4 } : {}), size: 1, bots: 0, ai, seed: 5 }, [2, 9], 2); g.phase = "play"; g.time = 60; g.fx = []; const [p, q] = g.ps; p.bot = false; Object.assign(p, mode === "核心" ? { x: 0, y: 0, z: 26 } : { x: 0, y: 0, z: 44 }); Object.assign(q, { x: 40, y: 0, z: -40 }); const out: string[] = [];
      for (let i = 0; i < 90; i++) { g.tick++; if (show && i === 40) { Object.assign(q, { x: p.x + 5, y: p.y, z: p.z - 3 }); p.yaw = angle(p, q) + 0.6; } if (i === 40) p.yaw = angle(p, { x: p.x + 5, z: p.z - 3 }) + 0.6; const o = decide(g, p); if (i >= 40) out.push(JSON.stringify([o.x, o.z, o.yaw, o.pitch, o.act, o.jump])); }
      return out;
    };
    const a = make(false), b = make(true); let k = 0; while (k < a.length && a[k] === b[k]) k++; expect(k, `難度 ${ai} ${mode}`).toBeGreaterThanOrEqual(Math.ceil(levels[ai].lag * 60)); expect(k, `難度 ${ai} ${mode} 仍會反應`).toBeLessThan(50);
  }
});
test("整場對戰中，AI 普攻前必定已連續看見敵人至少 0.15 秒", () => {
  const g = core(3, 21, 7), seen = g.ps.map(() => g.ps.map(() => 0)), gap = g.ps.map(() => g.ps.map(() => 99)); let shots = 0, seq = 0;
  for (let i = 0; i < 60 * 150 && g.phase !== "end"; i++) {
    // 從第一次看見起算；短暫被擋不視為重新現身：視野每 5 刻更新、指令延遲 9 刻、按鍵保留 11 刻，最後一發最晚在消失後 25 刻打出
    g.ps.forEach((p, a) => g.ps.forEach((q, b) => { const on = !p.dead && !q.dead && q.team !== p.team && sight(p, q, g.fx); gap[a][b] = on ? 0 : gap[a][b] + 1; seen[a][b] = on || (gap[a][b] < 26 && seen[a][b]) ? seen[a][b] + 1 : 0; })); g.step();
    for (const e of g.events) if (e.seq > seq) { seq = e.seq; if (e.kind === "swing") { shots++; expect(Math.max(...seen[e.id])).toBeGreaterThanOrEqual(8); } }
  }
  expect(shots).toBeGreaterThan(40);
}, 60000);
test("遠程普攻：站定完全準確，全速跑動散射，近戰不受影響", () => {
  const cone = (a: number, v: number, ground = true) => { const g = new Game({ ...rules, ...coreRules, ...formats.core4, size: 1, bots: 0 }, [a, 1], 2); g.phase = "play"; g.fx = []; const [p] = g.ps; let m = 0; for (let i = 0; i < 200; i++) { Object.assign(p, { x: 0, y: ground ? 0 : 1, z: 34, yaw: 0, pitch: 0, vx: v, vz: 0, ground }); g.fx = []; p.cd.A = p.t.lock = 0; g.ps[1].x = 30; p.t.mute = p.t.air = 0; (g as unknown as { action: (...x: unknown[]) => void }).action(p, { ...empty(), act: "A" }, 1 / 60); const f = g.fx[0]; f.life = 0.001; stepFx(g); const b = g.fx.find((f) => f.kind === "basic"); if (b) m = Math.max(m, Math.hypot(b.yaw, b.pitch)); } return m; };
  for (const w of [2, 4, 5, 7, 9, 10, 12]) { expect(cone(w, 0), "站定").toBeLessThan(1e-9); const run = cone(w, 6.6); expect(run).toBeGreaterThan(SPREAD.move * 0.85); expect(run).toBeLessThanOrEqual(SPREAD.move + 1e-6); expect(cone(w, 0, false)).toBeGreaterThan(SPREAD.air * 0.8); }
  gait.forEach((_, a) => { if (melee(a)) expect(spread(a, 7, 0, false)).toBe(0); });
});
import { update } from "../core/skills";
const stepFx = (g: Game) => { const keep = g.fx; update(g, 1 / 600); void keep; };
