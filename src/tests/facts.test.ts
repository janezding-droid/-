import { expect, test } from "vitest";
import { Game } from "../core/game";
import { hit } from "../core/hit";
import { add, cast, update } from "../core/skills";
import { agents, gait } from "../config/agents";
import { dossier, power, strikes } from "../config/facts";
import { coreRules, formats, orbs } from "../config/core";
import { rules } from "../config/rules";
import { sites } from "../config/maps";
const arena = (a: number, core = true) => { const g = new Game({ ...rules, ...(core ? { ...coreRules, ...formats.core4 } : {}), size: 1, bots: 0, seed: 3 }, [a, 1], 2); g.phase = "play"; g.fx = []; const [p, q] = g.ps, s = sites[0]; if (s) Object.assign(p, { x: (s.x0 + s.x1) / 2, y: 0, z: (s.z0 + s.z1) / 2 }); Object.assign(q, { x: p.x, y: p.y, z: p.z - 3, hp: 99999, max: 99999 }); p.yaw = 0; p.pitch = 0; p.t.safe = q.t.safe = 0; return { g, p, q }; };
test("資料卡的普攻傷害等於實際命中", () => {
  for (const core of [true, false]) for (const a of agents) gait[a.id].chain.forEach((b, i) => { const { g, p, q } = arena(a.id, core); hit(g, p, q, b.damage, true, "basic"); expect(Math.abs(q.st.taken - strikes(a.id, core)[i]), a.name).toBeLessThan(0.51); });
});
/** 實際施放後的總傷害，對照資料卡上的基數 */
test("資料卡的技能傷害等於實際施放結果", () => {
  const total: Record<string, number> = { "0Q": 84, "0R": 300, "1R": 193, "3Q": 64, "3R": 175, "4E": 100, "4R": 246, "5E": 45, "6E": 105, "6R": 320, "7R": 336, "8Q": 102, "8E": 95, "8R": 220, "10Q": 76, "10R": 210, "12Q": 180, "12R": 193 };
  for (const [key, v] of Object.entries(total)) {
    const a = parseInt(key), k = key.slice(-1) as "Q", { g, p, q } = arena(a); if (key === "1R") q.z = p.z - 4.6; p.load = 2; p.pitch = ["3R", "4R", "5E", "7R", "10Q", "10R", "12Q"].includes(key) ? -0.46 : key === "4E" ? -0.05 : 0; cast(g, p, k); const at = { x: q.x, y: q.y, z: q.z };
    for (let i = 0; i < 60 * 12; i++) { g.tick++; for (const t of [p.t, q.t]) for (const x of Object.keys(t) as (keyof typeof t)[]) t[x] = Math.max(0, t[x] - 1 / 60); update(g, 1 / 60); Object.assign(q, at, { shield: 0 }); if (key === "6E" && !p.ground) { p.y = Math.max(0, p.y + (p.vy -= 21 / 60) / 60); p.z = q.z + 1.5; p.ground = p.y <= 0; } if (key === "8E") p.z = q.z + 1; if (key === "6R") g.fx = g.fx.filter((f) => f.kind !== "fire"); }
    const want = power(a, v), weak = ["0Q", "4E", "0R"].includes(key) ? 1.12 : key === "7R" || key === "10Q" ? 1.1 : 1; expect(q.st.taken, `${agents[a].name} ${k} 應為 ${want}`).toBeGreaterThan(want * 0.93); expect(q.st.taken, `${agents[a].name} ${k} 應為 ${want}`).toBeLessThan(want * 1.07 * weak);
  }
});
test("每名特務都有完整資料，大招點數依賽制", () => {
  for (const a of agents) { for (const w of [4, 6]) { const d = dossier(a.id, true, w); for (const f of [d.passive, d.basic, d.Q, d.E, d.R]) { expect(f.text.length).toBeGreaterThan(1); expect(f.stats.length).toBeGreaterThan(0); expect(JSON.stringify(f)).not.toMatch(/NaN|undefined/); } } expect(a.id === 26 ? [4] : [2, 3]).toContain(orbs(a.id, 4)); expect(a.id === 26 ? [5] : [3, 4]).toContain(orbs(a.id, 6)); }
});
test("釋弘技能命中緩速，彥帛普攻累積護盾且有上限", () => {
  const x = arena(4); hit(x.g, x.p, x.q, 20, false, "sound"); expect(x.q.t.slow).toBeGreaterThan(0.8);
  const y = arena(8); for (let i = 0; i < 6; i++) hit(y.g, y.p, y.q, 20, true, "basic"); expect(y.p.shield).toBeCloseTo(30 * y.g.r.mend); void add;
});
