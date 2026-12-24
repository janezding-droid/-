/** 場地稽核：①閘門開啟瞬間雙方備戰區是否互看 ②機器人備戰時是否貼著閘門 ③隨機走跳是否卡死。用法：audit.ts [sight|muster|stuck|idle] [次數] */
import { agents } from "../src/config/agents"; import { Game } from "../src/core/game"; import { rules } from "../src/config/rules"; import { coreRules, formats } from "../src/config/core"; import { caches, exits, gates, holds, MapName, meds, siteOf, sites, spawns, tact, useMap, V } from "../src/config/maps"; import { blocked, floorAt, sight } from "../src/core/world"; import { field, locate, nodes, travel } from "../src/ai/path"; import { move } from "../src/core/move"; import { empty } from "../src/core/model";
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
/** 機器人在回合進行中、看不到敵人時的靜止時段（超過 1 秒），依計畫分類 */
if (mode === "idle") for (const map of ["forge", "citadel"] as const) {
  const sum: Record<string, number> = {}, max: Record<string, number> = {}, share: Record<string, number> = {}; let play = 0, pair = 0;
  for (let j = 0; j < +n; j++) {
    const g = core(500 + j * 17, map === "forge" ? { map, size: 3, bots: 6 } : { map, duration: 110, fuse: 40 }), run = g.ps.map(() => ({ t: 0, x: 0, z: 0, k: "" }));
    while (g.phase !== "end" && g.leg < 5) {
      g.step(); if (g.phase !== "play") { run.forEach((r) => (r.t = 0)); continue; } const idle: number[] = [0, 0];
      g.ps.forEach((p, i) => { const r = run[i]; if (p.dead) { r.t = 0; return; } play++; share[p.intent] = (share[p.intent] ?? 0) + 1; const far = Math.hypot(p.x - r.x, p.z - r.z) > 0.35, busy = p.use || p.t.lock || p.t.mute || p.t.root || p.t.air || p.t.combat || p.t.block; if (far || busy) { if (r.t > 60) { sum[r.k] = (sum[r.k] ?? 0) + r.t; max[r.k] = Math.max(max[r.k] ?? 0, r.t); } r.t = 0; r.x = p.x; r.z = p.z; r.k = p.intent; } else { r.t++; if (r.t === 30) r.k = p.intent; if (process.env.V && r.t === 180 && !/架點|守住核心/.test(r.k)) console.log(map, r.k, agents[p.a].name, p.x.toFixed(1), p.y.toFixed(1), p.z.toFixed(1), 'team', p.team === g.attack ? '攻' : '守', g.core.st, 'v', Math.hypot(p.vx, p.vz).toFixed(2), 't', g.time.toFixed(0)); if (r.t > 60 && !/架點|守住核心/.test(r.k)) idle[p.team]++; } });
      if (idle[0] > 1 || idle[1] > 1) pair++;
    }
  }
  if (process.env.V) console.log(map, '時間占比', Object.entries(share).map(([k, v]) => k + ' ' + ((100 * v) / play).toFixed(0) + '%').join(' ')); console.log(map, Object.entries(sum).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${((100 * v) / play).toFixed(1)}%（最長 ${(max[k] / 60).toFixed(1)} 秒）`).join("　"), `｜兩名以上隊友同時呆站的秒數 ${(pair / 60).toFixed(0)}`);
}
/** 地形稽核：守點與戰術點能否站立、攻守雙方抵達兩區的步行距離、走不到的站位、高處佔比、高處架點看得到的範圍 */
if (mode === "terrain") for (const map of (n === "1" ? ["arena", "forge", "citadel"] : [n]) as MapName[]) {
  useMap(map); const home = spawns[0][2], pts: [string, V][] = [...holds.map((h, i) => ["守點" + i + h.tag, h] as [string, V]), ...Object.entries(tact).flatMap(([k, l]) => l.flatMap((a, i) => a.map((v, j) => [`${k}${i}.${j}`, v] as [string, V]))), ...[...exits, ...meds, ...caches].map((v, i) => ["點" + i, v] as [string, V]), ...spawns.flat().map((v, i) => ["出生" + i, v] as [string, V])];
  for (const [k, v] of pts) { if (blocked(v.x, v.y, v.z)) console.log("  ✗ 卡住", k, JSON.stringify(v)); const f = floorAt(v.x, v.z, v.y); if (Math.abs(f - v.y) > 0.12) console.log("  ✗ 懸空", k, JSON.stringify(v), f); const a = travel(home, v), b = travel(v, home); if (a > 400 || b > 400) console.log("  ✗ 走不到", k, JSON.stringify(v), a.toFixed(0), b.toFixed(0)); }
  tact.plant.forEach((l, i) => l.forEach((v, j) => { if (siteOf(v) !== i) console.log("  ✗ 不在區內", i, j); }));
  const f = field(locate(home)), lost = nodes.filter((_, i) => f[i] > 1e5), high = nodes.filter((v, i) => v.y > 1 && f[i] < 1e5), low = nodes.filter((v) => v.y < -0.6);
  console.log(map, `站位 ${nodes.length}　高處 ${((100 * high.length) / nodes.length).toFixed(0)}%　低處 ${((100 * low.length) / nodes.length).toFixed(0)}%　無法返回 ${lost.length}`, lost.filter((v) => v.y < 1.1).slice(0, 5).map((v) => `${v.x},${v.y},${v.z}`));
  if (sites.length) { const s = tact.plant.map((l) => l[0]); console.log("  攻方到 A／B", s.map((v) => travel(spawns[0][2], v).toFixed(0)), "守方", s.map((v) => travel(spawns[1][2], v).toFixed(0)), "A↔B", travel(s[0], s[1]).toFixed(0)); }
  for (const h of holds.filter((h) => h.high)) { let c = 0, m = 0; for (const v of nodes) { const d = Math.hypot(v.x - h.x, v.z - h.z); if (d < 28) { m++; if (sight(h, v)) c++; } } console.log(`  架點 ${h.tag} (${h.x},${h.y},${h.z}) 視野 ${((100 * c) / m).toFixed(0)}%`); }
}
