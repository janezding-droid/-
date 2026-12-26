import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { concede, drop, keep, kept } from "../career/pause";
import { fresh, settle } from "../career/profile";
import { seatElo } from "../career/ranked";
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
