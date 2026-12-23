/** 場地稽核：①閘門開啟瞬間雙方備戰區是否互看 ②機器人備戰時是否貼著閘門 ③隨機走跳是否卡死。用法：audit.ts [sight|muster|stuck] [次數] */
import { Game } from "../src/core/game"; import { rules } from "../src/config/rules"; import { coreRules, formats } from "../src/config/core"; import { gates, spawns, useMap, V } from "../src/config/maps"; import { blocked, floorAt, sight } from "../src/core/world"; import { nodes } from "../src/ai/path"; import { move } from "../src/core/move"; import { empty } from "../src/core/model";
const [mode = "sight", n = "1"] = process.argv.slice(2);
const core = (seed: number, extra = {}) => new Game({ ...rules, ...coreRules, ...formats.core4, size: 5, bots: 10, seed, ...extra }, [], 0);
if (mode === "sight") {
  for (const map of ["forge", "citadel"] as const) { useMap(map); const inside = (v: V, o = 0.45) => gates.some((e) => v.x > e.x0 - o && v.x < e.x1 + o && v.z > e.z0 - o && v.z < e.z1 + o), K = (v: V) => `${v.x},${v.z}`, by = new Map(nodes.filter((v) => !inside(v)).map((v) => [K(v), v]));
  const areas = spawns.map((l) => { const out = new Map<string, V>(), q = l.map((s) => by.get(`${Math.round(s.x)},${Math.round(s.z)}`)!).filter(Boolean); while (q.length) { const v = q.pop()!; if (out.has(K(v))) continue; out.set(K(v), v); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = by.get(`${v.x + a},${v.z + b}`); if (u && !out.has(K(u))) q.push(u); } } return [...out.values()]; });
  let c = 0; const lane: Record<string, number> = {}, ex: Record<string, string> = {}; for (const a of areas[0]) for (const b of areas[1]) if (sight(a, b)) { c++; const k = Math.abs(b.x) < 5 ? "中" : b.x > 0 ? "A" : "B"; lane[k] = (lane[k] ?? 0) + 1; ex[k] ??= `${K(a)} → ${K(b)}`; }
  console.log(map, "備戰區格數", areas.map((a) => a.length), "互看組數", c, lane, ex); }
}
if (mode === "muster") {
  let near = 0, rub = 0, all = 0; for (let i = 0; i < +n; i++) { const g = core(100 + i * 31, { map: i % 2 ? "forge" : "citadel" }); while (g.phase === "prep") { g.step(); for (const p of g.ps) { all++; if (gates.some((e) => p.x > e.x0 - 0.7 && p.x < e.x1 + 0.7 && p.z > e.z0 - 0.7 && p.z < e.z1 + 0.7)) { near++; if (Math.hypot(p.vx, p.vz) > 1) rub++; } } } }
  console.log(`備戰期貼著閘門 ${((near / all) * 100).toFixed(1)}%　其中仍在往前衝 ${((rub / all) * 100).toFixed(1)}%`);
}
if (mode === "stuck") for (const map of ["arena", "forge", "citadel"] as const) {
  let bad = 0, tot = 0; const at: Record<string, number> = {}; const g = map === "arena" ? new Game({ ...rules, size: 5, bots: 0 }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]) : core(5, { map }); useMap(map); let s = 77; const rnd = () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
  for (let j = 0; j < +n; j++) {
    const p = structuredClone(g.ps[j % 10]), v = nodes[Math.floor(rnd() * nodes.length)]; Object.assign(p, v, { vx: 0, vy: 0, vz: 0, ground: true }); let i = empty();
    for (let k = 0; k < 600; k++) { if (k % 25 === 0) { const a = rnd() * 6.283; i = { ...empty(a), x: Math.sin(a), z: -Math.cos(a), jump: false }; } if (rnd() < 0.02 && p.ground) { p.t.dodge = 0.2; p.vx = i.x * 15; p.vz = i.z * 15; } p.t.dodge = Math.max(0, p.t.dodge - 1 / 60); move(p, { ...i, jump: rnd() < 0.03 }, [], g.r, 1 / 60); }
    tot++; let far = 0; for (let a = 0; a < 8; a++) { const q = structuredClone(p), i2 = { ...empty(a * 0.785), x: Math.sin(a * 0.785), z: -Math.cos(a * 0.785) }; q.t.dodge = 0; for (let k = 0; k < 30; k++) move(q, i2, [], g.r, 1 / 60); far = Math.max(far, Math.hypot(q.x - p.x, q.z - p.z)); }
    if (far < 0.3) { bad++; const k = `${p.x.toFixed(1)},${p.y.toFixed(1)},${p.z.toFixed(1)}`; at[k] = (at[k] ?? 0) + 1; if (process.env.V) console.log(k, "blocked", blocked(p.x, p.y, p.z), "floor", floorAt(p.x, p.z, p.y).toFixed(2), "ground", p.ground, "vy", p.vy.toFixed(1), JSON.stringify(Object.fromEntries(Object.entries(p.t).filter(([, v]) => v)))); }
  }
  console.log(map, `卡死 ${bad}／${tot}`, Object.keys(at).slice(0, 8));
}
