import { expect, test } from "vitest";
import { Game } from "../core/game";
import { rules } from "../config/rules";
import { coreRules, coreSetup, formats, fuseText } from "../config/core";
import { Tape } from "../replay/tape";
import { clean } from "../career/profile";
import { hit } from "../core/hit";
import { Room, pack, unpack } from "../net/room";
import { empty } from "../core/model";
const play = (seed: number) => { const g = new Game({ ...rules, ...coreRules, ...formats.core4, ...coreSetup(3), size: 3, bots: 6, ai: 1, seed }, [], 0), t = new Tape(0); while (g.phase !== "end") { g.step(); t.push(g); } t.flush(); return { g, t }; };
test("整場比賽能剪出高光：依分數排序、長度合理、主角與被擊倒者齊全", () => {
  const { g, t } = play(21); expect(t.clips.length).toBeGreaterThan(2); expect(t.clips.length).toBeLessThanOrEqual(6); expect(t.ring.length).toBe(0);
  t.clips.forEach((c, i) => { const s = c.frames.length / c.rate; expect(s).toBeGreaterThan(1); expect(s).toBeLessThanOrEqual(22); if (i) expect(c.score).toBeLessThanOrEqual(t.clips[i - 1].score); expect(c.frames[0].ps.length).toBe(g.ps.length); for (const v of c.victims) expect(v % 2).not.toBe(c.star % 2); const kills = c.frames.flatMap((f) => f.ev).filter((e) => e.kind === "kill" && e.id === c.star).length; expect(kills).toBeGreaterThanOrEqual(c.kills); });
}, 120000);
test("片段不受後續模擬影響", () => { const g = new Game({ ...rules, ...coreRules, ...formats.core4, ...coreSetup(1), size: 1, seed: 3 }, [2, 3], 2), t = new Tape(0); g.phase = "play"; g.time = 90; for (let i = 0; i < 120; i++) { g.step(); t.push(g); } const f = t.ring[10], x = f.ps[0].x; g.ps[0].x = 99; g.ps[0].t.lock = 5; expect(f.ps[0].x).toBe(x); expect(f.ps[0].t.lock).toBe(0); });
test("連殺會合併成同一段並標示次數", () => {
  const g = new Game({ ...rules, ...coreRules, ...formats.core4, ...coreSetup(3), size: 3, seed: 5 }, [2, 3, 0, 1, 4, 5], 6), t = new Tape(0); g.phase = "play"; g.time = 90; const go = (n: number) => { for (let i = 0; i < n; i++) { g.step(); t.push(g); } };
  go(200); for (const v of [1, 3]) { g.ps[v].t.safe = 0; hit(g, g.ps[0], g.ps[v], 9999, true, "basic", false); go(120); } hit(g, g.ps[0], g.ps[5], 9999, true, "basic", false); go(40); t.flush(); expect(t.clips[0].kills).toBe(3); expect(t.clips[0].title).toContain("三連殺"); expect(t.clips[0].victims).toEqual([1, 3, 5]);
});
test("核心倒數顯示", () => { expect([38, 10.2, 10, 9.96, 3.04, 0].map(fuseText)).toEqual(["38", "11", "10", "10.0", "3.0", "0.0"]); });
test("暱稱清理：空白與符號視為未填", () => { expect(clean("   ")).toBe(""); expect(clean("<>\"")).toBe(""); expect(clean(" 林周樵 ")).toBe("林周樵"); });
test("客人端在快照之間續算核心倒數", () => {
  const mk = () => { const g = new Game({ ...rules, ...coreRules, ...formats.core4, ...coreSetup(1), size: 1, seed: 3 }, [2, 3], 2); g.phase = "play"; g.core.st = "live"; g.core.t = g.time = 30; return g; }; const room = new Room(mk(), false, 1); room.receive(unpack(pack(mk()))); for (let i = 0; i < 6; i++) room.step(empty()); expect(room.game.core.t).toBeCloseTo(29.9, 3); expect(room.game.time).toBeCloseTo(29.9, 3);
});
test("機器人不會成群呆站：非架槍時靜止不超過 3 秒", () => {
  for (const size of [3, 5]) { const g = new Game({ ...rules, ...coreRules, ...formats.core4, ...coreSetup(size), size, bots: size * 2, ai: 1, seed: 77 }, [], 0), at = g.ps.map(() => ({ x: 0, z: 0, n: 0 })); while (g.leg < 2 && g.phase !== "end") { g.step(); g.ps.forEach((p, i) => { const a = at[i]; if (g.phase !== "play" || p.dead || p.use || p.t.scout || p.t.lock || p.t.mute || p.t.root || p.t.air || p.t.combat || /架點|守住核心|掩護/.test(p.intent) || Math.hypot(p.x - a.x, p.z - a.z) > 0.35) Object.assign(a, { x: p.x, z: p.z, n: 0 }); else a.n++; expect(a.n, `${p.intent} ${p.x.toFixed(1)},${p.z.toFixed(1)}`).toBeLessThan(180); }); } }
}, 120000);
