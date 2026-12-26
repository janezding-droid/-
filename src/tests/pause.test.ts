import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { concede, deserted, drop, keep, kept, mark, unmark } from "../career/pause";
import { fresh, load, settle } from "../career/profile";
import { delta, expected, fit, seatElo, streak } from "../career/ranked";
import { rules, sprint } from "../config/rules";
import { coreRules, coreSetup, formats } from "../config/core";
import { current, useMap } from "../config/maps";
import { Game } from "../core/game";
import { fall } from "../ui/signals";
let box: Map<string, string>;
beforeEach(() => { box = new Map(); vi.stubGlobal("localStorage", { getItem: (k: string) => box.get(k) ?? null, setItem: (k: string, v: string) => void box.set(k, v), removeItem: (k: string) => void box.delete(k) }); });
afterEach(() => { vi.unstubAllGlobals(); });
const start = (core: boolean, h = 20) => new Game({ ...rules, ...(core ? { ...coreRules, ...formats.core4, ...coreSetup(5) } : sprint), std: true, size: 5, bots: 10, seed: 41, elo: seatElo([1000, ...Array(9).fill(0)], () => 0.4) }, [h]);
const plain = (g: Game) => JSON.parse(JSON.stringify(g));
for (const core of [true, false]) test(`${core ? "死鬥" : "奪寶"}排位存檔：任何時刻離開都能原樣讀回，並且打得完`, () => {
  const g = start(core); let n = 0, saw = 0; g.ps[0].bot = true;
  while (g.phase !== "end" && n++ < 9000) { g.step(); if (n % 487 === 0) { saw++; expect(keep(g)).toBe(true); useMap("arena"); const k = kept()!; expect(current).toBe("arena"); expect(plain(k.game)).toEqual(plain(g)); useMap(g.r.map); } }
  expect(saw).toBeGreaterThan(5); expect(box.get("yhPaused")!.length).toBeLessThan(200000);
  const back = kept()!.game; useMap(back.r.map); const at = back.tick; for (let i = 0; i < 60000 && (back.phase as string) !== "end"; i++) back.step(); expect(back.phase).toBe("end"); expect(back.tick).toBeGreaterThan(at); for (const p of back.ps) expect([p.x, p.y, p.z, p.hp].every(Number.isFinite)).toBe(true);
}, 60000);
test("放棄排位：不論領先或落後都以落敗結算並扣分，存檔清除", () => {
  for (const core of [true, false]) for (const lead of [[3, 0], [0, 3], [0, 0]]) {
    const g = start(core); g.scores = lead.map((v) => (core ? v : v * 500)); keep(g); const p = fresh(), o = settle(p, concede(kept()!.game), 0, { mode: "排位（放棄）", online: false }), k = core ? "core" : "loot"; drop();
    expect(o.win).toBe(0); expect(o.dr).toBeLessThan(0); expect(p.rank[k].rating).toBe(1000 + o.dr); expect(p.rank[k].all).toMatchObject({ g: 1, w: 0, l: 1 }); expect(kept()).toBeUndefined();
  }
});
test("壞掉、舊制度或非排位的存檔不會讀出來", () => {
  box.set("yhPaused", "{壞"); expect(kept()).toBeUndefined(); const g = start(true); keep(g); const v = JSON.parse(box.get("yhPaused")!); box.set("yhPaused", JSON.stringify({ ...v, edition: 1 })); expect(kept()).toBeUndefined();
  keep(new Game({ ...rules, size: 5, bots: 9 }, [2])); expect(kept()).toBeUndefined();
});
test("陣亡卡：只計最後四秒，同招合併次數，找出最後一擊", () => {
  const g = start(true), p = g.ps[0]; g.tick = 1000; p.history = [{ from: 3, key: "basic", n: 99, tick: 100 }, { from: 1, key: "basic", n: 40, tick: 900 }, { from: 1, key: "basic", n: 40, tick: 940 }, { from: 5, key: "basic", n: 25, tick: 990 }]; g.ps[5].hp = 12.3;
  const w = fall(g, p)!; expect(w).toMatchObject({ by: 5, left: 13, total: 105 }); expect(w.rows.map((r) => [r.from, r.n, r.hits])).toEqual([[1, 80, 2], [5, 25, 1]]); p.history = []; expect(fall(g, p)).toBeUndefined();
});
test("房間排位中途離開：依自己的座位計為落敗，只算一次；仍在對戰的分頁不誤判", () => {
  const g = start(true); g.scores = [0, 3]; mark(g, 3, true); const a = deserted()!; expect(a).toMatchObject({ id: 3, quit: true }); if (a === "wait") throw 0;
  const p = fresh(), o = settle(p, a.game, a.id, { mode: "排位 死鬥（中途離開）", online: true }); expect(o.win).toBe(0); expect(p.rank.core.all.l).toBe(1); expect(o.dr).toBeLessThan(0); expect(deserted()).toBeUndefined();
  mark(g, 3); expect(deserted()).toBe("wait"); expect(deserted(Date.now() + 21000)).toMatchObject({ quit: true }); mark(g, 1); expect(deserted(Date.now(), true)).toMatchObject({ id: 1 }); mark(g, 1); unmark(); expect(deserted()).toBeUndefined();
});
test("房間排位已打完才關閉：照實際比分結算，單機存檔不受影響", () => { const g = start(true); keep(g); const e = start(true); e.scores = [4, 1]; e.phase = "end"; mark(e, 0, true); const a = deserted()!; if (a === "wait") throw 0; expect(a.quit).toBe(false); expect(settle(fresh(), a.game, a.id, { mode: "排位 死鬥", online: true }).win).toBe(1); expect(kept()).toBeDefined(); });
test("連勝加成：第四勝起提高、落敗不變並歸零、舊存檔補算連勝", () => {
  expect([1, 3, 4, 7, 11, 40].map(streak)).toEqual([1, 1, 1.25, 2, 3, 3]); expect(delta(1200, 1200, 1, 20, 11)).toBe(42); expect(delta(1200, 1200, 0, 20, 0)).toBe(-14); expect(delta(1000, 1000, 1, 5, 3)).toBe(24); expect(delta(1000, 1000, 1, 5, 40)).toBe(42);
  const p = fresh(), play = (won: boolean) => { const g = start(true); g.scores = won ? [4, 0] : [0, 4]; g.phase = "end"; return settle(p, g, 0, { mode: "排位 死鬥", online: false }); };
  for (let i = 0; i < 4; i++) play(true); expect(p.rank.core.run).toBe(4); play(false); expect(p.rank.core.run).toBe(0); play(true); play(true);
  const old = JSON.parse(JSON.stringify(p)); delete old.rank.core.run; delete old.rank.loot.run; box.set("yhProfile", JSON.stringify(old)); expect(load().rank.core.run).toBe(2); expect(load().rank.loot.run).toBe(0); expect(load().rank.core.rating).toBe(p.rank.core.rating);
  old.rank.core.all = { ...old.rank.core.all, g: 11, w: 11, l: 0 }; box.set("yhProfile", JSON.stringify(old)); expect(load().rank.core.run).toBe(11);
});
test("連勝加成不會讓普通玩家的積分虛高", () => {
  let s = 7; const rand = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
  for (const skill of [1000, 1400]) { let sum = 0, n = 0; for (let k = 0; k < 40; k++) { let r = 1000, run = 0; for (let i = 0; i < 400; i++) { const foe = fit(r), win = rand() < expected(skill, foe) ? 1 : 0; run = win ? run + 1 : 0; r += delta(r, foe, win, i, run); if (i > 150) { sum += r; n++; } } } console.log(skill, Math.round(sum / n)); expect(Math.abs(sum / n - skill)).toBeLessThan(60); }
});
