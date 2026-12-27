import { test, expect } from "vitest";
import { Game } from "../core/game";
import { rules } from "../config/rules";
import { coreRules, coreSetup, economy, formats, marks, orbs, trim } from "../config/core";
import { gates, holds, ramps, siteOf, sites, solids, spawns, tact, useMap } from "../config/maps";
import { blocked, floorAt, sight } from "../core/world";
import { locate, nodes, travel } from "../ai/path";
import { move } from "../core/move";
import { hit } from "../core/hit";
import { buy } from "../core/core";
import { add, cast, update } from "../core/skills";
import { empty } from "../core/model";
import { agents, gait } from "../config/agents";
/** 真人兩名一對一，跳過備戰 */
const duel = (a = 2, b = 3, fmt: keyof typeof formats = "core4") => {
  const g = new Game({ ...rules, ...coreRules, ...formats[fmt], size: 1, seed: 7 }, [a, b], 2);
  return g;
};
const start = (g: Game) => { g.phase = "play"; g.time = g.r.duration; };
const hold = (g: Game, id: number, sec: number, use = true) => { for (let i = 0; i < sec * 60 && g.phase === "play"; i++) g.step({ [id]: { ...empty(), yaw: g.ps[id].yaw, use } }); };
const toSite = (g: Game, id: number, s = 0) => { const r = sites[s] as any, p = g.ps[id]; const x = ((r.x0 ?? r[0]) + (r.x1 ?? r[2])) / 2, z = ((r.z0 ?? r[1]) + (r.z1 ?? r[3])) / 2; Object.assign(p, { x, y: floorAt(x, z, 1.5), z, vx: 0, vz: 0, ground: true }); };
const sides = (g: Game) => [g.ps.find((p) => p.team === g.attack)!, g.ps.find((p) => p.team !== g.attack)!];
test("安裝、放手中斷、半程保留與拆除", () => {
  const g = duel(); start(g); const [a, d] = sides(g); toSite(g, a.id); Object.assign(d, { x: a.x + 1, y: 0, z: a.z });
  hold(g, a.id, 2); expect(g.core.st).toBe("carry"); hold(g, a.id, 0.2, false); expect(a.bar).toBe(0);
  hold(g, a.id, g.r.plant + 0.1); expect(g.core.st).toBe("live"); expect(a.gold).toBeGreaterThanOrEqual(economy.plant);
  Object.assign(d, { x: g.core.x + 1, y: 0, z: g.core.z, vx: 0, vz: 0 }); Object.assign(a, { x: a.x + 6 });
  hold(g, d.id, g.r.defuse / 2 + 0.2); hold(g, d.id, 0.2, false); expect(g.core.half).toBeCloseTo(g.r.defuse / 2);
  hold(g, d.id, g.r.defuse / 2 + 0.1); expect(g.core.st).toBe("off"); expect(g.core.won).toBe(d.team); expect(g.scores[d.team]).toBe(1);
});
test("引信歸零時進攻方得分，爆炸範圍內陣亡", () => {
  const g = duel(); start(g); const [a, d] = sides(g); toSite(g, a.id); hold(g, a.id, g.r.plant + 0.1); expect(g.core.st).toBe("live");
  Object.assign(d, { x: g.core.x + 2, y: 0, z: g.core.z }); g.core.t = 0.05; hold(g, a.id, 0.2, false); expect(g.core.st).toBe("boom"); expect(d.dead).toBeTruthy(); expect(g.scores[a.team]).toBe(1);
});
test("安裝後進攻方全滅，回合仍繼續到拆除或引爆", () => {
  const g = duel(); start(g); const [a] = sides(g); toSite(g, a.id); hold(g, a.id, g.r.plant + 0.1); a.dead = -1; a.hp = 0; hold(g, 0, 0.5, false); expect(g.phase).toBe("play");
});
test("時間結束未安裝由防守方得分，並依勝敗發錢", () => {
  const g = duel(); start(g); const [a, d] = sides(g), ga = a.gold, gd = d.gold; g.time = 0.02; hold(g, 0, 0.1, false);
  expect(g.core.won).toBe(d.team); expect(d.gold - gd).toBe(economy.win); expect(a.gold - ga).toBe(economy.loss[0]);
});
test.each([["core4", 3, 4], ["core6", 5, 6]] as const)("%s：每 %i 局換邊，先得 %i 局獲勝", (fmt, swap, win) => {
  const g = duel(2, 3, fmt), at: number[] = []; let guard = 0;
  while (g.phase !== "end" && guard++ < 200000) {
    if (g.phase === "play") { if (at.length === g.leg) at.push(g.attack); const lose = g.leg % 2 ? 0 : 1, q = g.ps.find((p) => p.team === lose)!; if (g.leg === 2 * win - 2) expect(g.scores).toEqual([win - 1, win - 1]); q.dead = -1; q.hp = 0; if (q.team === g.attack || g.core.st !== "live") g.step({}); } else { g.time = Math.min(g.time, 0.01); g.step({}); }
  }
  expect(Math.max(...g.scores)).toBe(win); at.forEach((t, i) => expect(t).toBe(Math.floor(i / swap) % 2));
});
test("商店：只能備戰時購買、扣錢、不能重複或透支", () => {
  const g = duel(), p = g.ps[0]; g.phase = "prep"; p.gold = 1700; expect(buy(g, p, 0)).toBe(true); expect(p.gold).toBe(100); expect(buy(g, p, 0)).toBe(false); expect(buy(g, p, 3)).toBe(false); p.gold = 9000; g.phase = "play"; expect(buy(g, p, 3)).toBe(false);
});
test("三十名特務的 Q、E、R 都能施放並產生效果", () => {
  expect(agents.length).toBe(30);
  for (let a = 0; a < 30; a++) for (const k of ["Q", "E", "R"] as const) {
    const g = duel(a, 1); start(g); const [p, q] = [g.ps[0], g.ps[1]]; toSite(g, 0); Object.assign(q, { x: p.x, y: 0, z: p.z - 3 }); p.yaw = 0; p.load = 2; p.orb = orbs(a, 6); if (a === 22 && k === "E") add(g, p, "spear", { x: p.x, y: 0, z: p.z - 6 }, 0.4, 9); if (a === 27 && k === "E") add(g, p, "beacon", { x: p.x, y: 0, z: p.z - 4 }, 0.7, 9).hp = 60; if (a === 21) g.core.st = "drop"; if (a === 26 && k === "E") g.ps[1].team = 0; if (a === 26 && k === "R") { g.ps[1].team = 0; g.ps[1].dead = -1; add(g, p, "soul", p, 1.3, 9).stage = 1; } const before = JSON.stringify([p, q, g.fx.length]);
    cast(g, p, k); for (let i = 0; i < 40; i++) update(g, 1 / 60); expect(JSON.stringify([p, q, g.fx.length]), `${agents[a].name} ${k}`).not.toBe(before); expect(k === "R" ? orbs(a, 6) - p.orb : p.cd[k] || 2 - p.load, `${agents[a].name} ${k} 代價`).toBeGreaterThan(0);
  }
});
test("相同種子的 AI 核心對戰結果一致", () => {
  const run = () => { const g = new Game({ ...rules, ...coreRules, ...formats.core4, size: 3, bots: 6, ai: 1, seed: 11 }, [], 0); for (let i = 0; i < 60 * 60; i++) g.step(); return JSON.stringify([g.scores, g.ps.map((p) => [p.x, p.z, p.hp, p.gold])]); };
  expect(run()).toBe(run());
});
test("切換地圖後可還原", () => { useMap("arena"); expect(sites.length).toBe(0); useMap("forge"); expect(sites.length).toBe(2); });
test("衛亭滿級武器爆頭不能秒殺任何滿血特務", () => {
  for (const a of agents) {
    if (a.id === 2) continue; const g = duel(2, a.id); start(g); const [p, q] = g.ps; p.weapon = 2; q.armor = 0; Object.assign(q, { x: p.x, y: 0, z: p.z - 10 });
    hit(g, p, q, gait[2].chain[0].damage, true, "basic", true); expect(q.dead, a.name).toBeFalsy(); expect(q.hp, a.name).toBeGreaterThan(0);
  }
});
test.each(["forge", "citadel"] as const)("%s：閘門關閉時的雙方備戰區在開門瞬間互相看不見", (map) => {
  useMap(map); const inside = (v: { x: number; z: number }) => gates.some((e) => v.x > e.x0 - 0.45 && v.x < e.x1 + 0.45 && v.z > e.z0 - 0.45 && v.z < e.z1 + 0.45), K = (x: number, z: number) => `${x},${z}`, by = new Map(nodes.filter((v) => !inside(v)).map((v) => [K(v.x, v.z), v]));
  const area = spawns.map((l) => { const out = new Set<string>(), q = l.map((s) => K(Math.round(s.x), Math.round(s.z))); while (q.length) { const k = q.pop()!; if (out.has(k) || !by.has(k)) continue; out.add(k); const v = by.get(k)!; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) q.push(K(v.x + a, v.z + b)); } return [...out].map((k) => by.get(k)!); });
  expect(area[0].length).toBeGreaterThan(300); expect(area[1].length).toBeGreaterThan(300); let c = 0; for (const a of area[0]) for (const b of area[1]) if (sight(a, b)) c++; expect(c).toBe(0);
}, 60000);
test("備戰時機器人不推擠閘門", () => {
  for (const seed of [3, 9]) { const g = new Game({ ...rules, ...coreRules, ...formats.core4, ...coreSetup(seed > 5 ? 5 : 3), size: 5, bots: 10, seed }, [], 0); while (g.phase === "prep") { g.step(); for (const p of g.ps) expect(gates.some((e) => p.x > e.x0 - 0.7 && p.x < e.x1 + 0.7 && p.z > e.z0 - 0.7 && p.z < e.z1 + 0.7)).toBe(false); } }
});
test("陷入斜坡側面或牆角時會自動脫困", () => {
  for (const m of ["arena", "forge", "citadel"] as const) { useMap(m); for (const b of [...solids, ...ramps].filter((b) => b.t < 9 && b.t > 0.6)) for (const [x, z] of [[b.x + b.w + 0.3, b.z], [b.x - b.w - 0.3, b.z], [b.x, b.z + b.h + 0.3], [b.x, b.z - b.h - 0.3]]) { const g = duel(), p = g.ps[0]; useMap(m); Object.assign(p, { x, z, y: Math.max(b.b, 0), vx: 0, vz: 0, ground: true }); const n = nodes[locate(p)]; if (n && Math.abs(n.y - p.y) < 0.6 && Math.hypot(n.x - x, n.z - z) < 1.2 && blocked(x, p.y, z, [])) { move(p, empty(), [], g.r, 1 / 60); expect(blocked(p.x, p.y, p.z, []), `${m} ${b.k} ${x},${z}`).toBe(false); } } }
}, 30000);
test("人數決定場地：三對三以下工坊，四對四以上要塞，且要塞較大", () => {
  expect([1, 2, 3, 4, 5].map((n) => coreSetup(n).map)).toEqual(["forge", "forge", "forge", "citadel", "citadel"]);
  useMap("forge"); const a = nodes.length; useMap("citadel"); expect(nodes.length).toBeGreaterThan(a * 1.5);
});
test.each(["forge", "citadel"] as const)("%s：所有守點、集結點與安裝點都走得到", (map) => {
  useMap(map); const home = spawns[0][2]; for (const v of [...holds, ...tact.stage.flat(), ...tact.plant.flat()]) { expect(blocked(v.x, v.y, v.z, []), JSON.stringify(v)).toBe(false); expect(travel(home, v), JSON.stringify(v)).toBeLessThan(400); }
  tact.plant.forEach((l, i) => l.forEach((v) => expect(siteOf(v)).toBe(i)));
});
test("核心已安裝時機器人一律回防拆除，不因來不及或人數劣勢放棄", () => {
  // 時間不夠、守方只剩一人對五人，仍要走向核心
  for (const [left, alive] of [[5, 1], [30, 1], [12, 2]]) {
    const g = new Game({ ...rules, ...coreRules, ...formats.core6, ...coreSetup(5), size: 5, bots: 10, seed: 4 }, [], 0); start(g); const a = g.ps.find((p) => p.team === g.attack)!; toSite(g, a.id);
    g.core = { ...g.core, st: "live", by: -1, x: a.x, y: 0, z: a.z, site: 0, t: left } as typeof g.core; g.ps.filter((p) => p.team !== g.attack).slice(alive).forEach((p) => (p.dead = 99));
    const d = g.ps.filter((p) => p.team !== g.attack && !p.dead), was = d.map((p) => travel(p, g.core)); g.ps.filter((p) => p.team === g.attack).forEach((p) => (p.dead = 99));
    for (let i = 0; i < 180; i++) g.step({}); d.forEach((p, i) => { if (!p.dead) expect(travel(p, g.core)).toBeLessThan(Math.max(6, was[i] - 5)); });
  }
});
test("回合分出勝負後，存活角色會煞停而不是原地跑", () => {
  const g = duel(); start(g); const [a, d] = sides(g); a.vx = 6; a.vz = 3; d.hp = 0.1; d.armor = 0; Object.assign(d, { x: a.x + 1, z: a.z }); hit(g, a, d, 999, false, "Q"); g.step({});
  expect(g.phase).toBe("break"); for (let i = 0; i < 20; i++) g.step({ [a.id]: { ...empty(), x: 1, z: 1 } }); expect(Math.hypot(a.vx, a.vz)).toBeLessThan(0.05);
});
test("遠程特務的擊殺節奏相近，快射角不能以連點壓過衛亭", () => {
  const ttk = agents.filter((a) => gait[a.id].speed).map((a) => { const m = marks[a.id] ?? {}, c = gait[a.id].chain; let t = 0, dmg = 0, i = 0; for (;;) { dmg += c[i % c.length].damage * coreRules.ttk! * trim[a.id] * (m.hit ?? 1); if (dmg >= 230 * coreRules.vital!) break; t += c[i % c.length].gap * (m.gap ?? 1); i++; } return { a: a.name, t }; }), guard = ttk.find((x) => x.a === "衛亭")!.t;
  for (const x of ttk) { expect(x.t, x.a).toBeGreaterThan(2.7); expect(x.t, x.a).toBeLessThan(5.6); expect(x.t / guard, x.a).toBeGreaterThan(0.65); }
});
test("連點與按住的射速相同，冷卻無法繞過", () => {
  for (const a of agents) { const shots = [1, 7].map((every) => { const g = duel(a.id, 3); start(g); const p = g.ps[0]; toSite(g, 0); g.ps[1].x = -30; let n = 0, seq = g.seq; for (let i = 0; i < 300; i++) { g.time = 90; g.step({ 0: { ...empty(), act: i % every === 0 ? "A" : undefined } }); for (const e of g.events) if (e.seq > seq && e.kind === "swing" && e.id === 0) n++; seq = g.seq; } void p; return n; }); expect(shots[1], a.name).toBeLessThanOrEqual(shots[0]); }
});
import { nooks, report, tactics } from "../ai/tactics";
import { gait as gaits } from "../config/agents";
import { eloOf as eloAt } from "../config/ai";
test("放好核心後近戰守地面要道；敵方剩一人被纏住時過去支援", () => {
  for (const size of [3, 5]) for (const site of [0, 1]) {
    const melee = gaits.map((w, a) => (w.speed ? -1 : a)).filter((a) => a >= 0), heroes = Array.from({ length: size * 2 }, (_, i) => melee[i % melee.length]);
    const g = new Game({ ...rules, ...coreRules, ...coreSetup(size), size, bots: 0, elo: Array(size * 2).fill(eloAt(7)), seed: 5 + site }, heroes, 0); g.phase = "play"; const c = g.core, v = tact.plant[site][0], atk = g.ps.filter((p) => p.team === g.attack), foes = g.ps.filter((p) => p.team !== g.attack);
    Object.assign(c, { ...v, st: "live", site, t: 40, by: atk[1].id }); atk.forEach((p, i) => Object.assign(p, { x: v.x + (i % 3) - 1, y: v.y, z: v.z + Math.floor(i / 3) })); expect(nooks(c).length).toBeGreaterThanOrEqual(3);
    const spots = atk.map((p) => tactics(g, p, undefined)); for (const o of spots) { expect(o.plan).toBe("守住核心"); expect(Math.abs(o.goal.y - v.y)).toBeLessThan(1.05); } expect(new Set(spots.map((o) => `${o.goal.x},${o.goal.z}`)).size).toBe(Math.min(atk.length, spots.length));
    foes.slice(1).forEach((p) => (p.dead = 9)); const last = foes[0], at = nooks(c)[0].look; Object.assign(last, { x: at.x, y: at.y, z: at.z }); report(g, g.attack, last); last.assist[atk[0].id] = g.tick; for (const p of atk.slice(1)) expect(tactics(g, p, undefined).plan).toBe("支援");
  }
});
