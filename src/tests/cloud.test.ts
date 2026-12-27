import { expect, test, vi } from "vitest";
import { initializeApp, deleteApp } from "firebase/app";
import { connectDatabaseEmulator, getDatabase, goOffline, ref, set, get } from "firebase/database";
import { admit, countHeroes, heroes, publish, ranking, ROOT, SEASON } from "../net/cloud";
import { ability, blank, fresh, grade, heroRows, level, load, merge, save, settle } from "../career/profile";
import { delta, foeElo, mix, seatElo } from "../career/ranked";
import { eloOf, levels } from "../config/ai";
import { stageRules, stages, starsOf } from "../career/stages";
import { Game } from "../core/game";
import { rules } from "../config/rules";
import { coreRules } from "../config/core";
import { decide } from "../ai/decide";
const play = (r = {}, h = [0], people = 0) => { const g = new Game({ ...rules, rounds: 1, duration: 45, prep: 0.1, break: 0.1, ...r }, h, people); g.ps.forEach((p) => (p.bot = true)); while (g.phase !== "end") g.step(); return g; };
test("統計守恆：傷害、擊殺、分數與逐局資料互相吻合", () => {
  const g = play({ size: 5, bots: 9 }), sum = (f: (p: Game["ps"][number]) => number) => g.ps.reduce((a, p) => a + f(p), 0);
  expect(g.ps).toHaveLength(10);
  for (const t of [0, 1]) expect(new Set(g.ps.filter((p) => p.team === t).map((p) => p.a)).size).toBe(5);
  expect(sum((p) => p.st.dmg)).toBeCloseTo(sum((p) => p.st.taken), 3); expect(sum((p) => p.kills)).toBe(sum((p) => p.st.deaths));
  for (const p of g.ps) expect(p.st.src.reduce((a, b) => a + b)).toBeCloseTo(p.st.dmg, 3);
  expect(sum((p) => p.score)).toBe(g.scores[0] + g.scores[1]); expect(g.legs).toHaveLength(2); expect(g.legs.reduce((a, l) => a + l.s[0], 0)).toBe(g.scores[0]);
  for (const p of g.ps) { expect(grade(p, g)).toBeGreaterThan(0); expect(grade(p, g)).toBeLessThanOrEqual(100); }
}, 60000);
test("生涯：能力值在範圍內、積分收斂、等級遞增", () => {
  const pr = fresh(), elo = [1000, 1200, 800, 1000], g = play({ size: 2, bots: 3, std: true, elo }); const o = settle(pr, g, 0, { mode: "排位", online: false });
  expect(pr.all.g).toBe(1); expect(pr.log).toHaveLength(1); expect(pr.rank.loot.rating).toBe(1000 + o.dr); expect(pr.rank.loot.all.g).toBe(1); expect(pr.rank.core.all.g).toBe(0); expect(o.rank?.foe).toBe(1100); expect(o.dr).toBe(delta(1000, 1100, o.win, 0));
  // 練習場不動積分與勝率
  const q = fresh(), n = settle(q, play({ size: 2, bots: 3 }), 0, { mode: "快速賽", online: false }); expect(n.dr).toBe(0); expect(q.rank.loot.all.g + q.rank.core.all.g).toBe(0); expect(q.rank.loot.rating).toBe(1000); expect(q.all.g).toBe(1); expect(o.after.every((v) => v >= 1 && v <= 99)).toBe(true); expect(ability(blank())).toEqual([50, 50, 50, 50, 50, 50]); expect(Object.keys(merge(blank(), pr.all))).toEqual(Object.keys(blank()));
  // 刷新手難度無法無限升分
  expect(delta(1600, 800, 1, 50)).toBe(1); expect(delta(1600, 800, 0, 50)).toBeLessThan(-20); expect(delta(1000, 1000, 1, 50)).toBe(14); expect(delta(1000, 1000, 0, 50)).toBe(-14); expect(level(1e9).n).toBe(100);
  for (const r of Object.values(heroRows(g))) expect(r.w).toBeLessThanOrEqual(r.g);
});
test("舊版資料：評分與戰績歸零並留備份，暱稱、等級、關卡星數保留；新版資料原樣讀回", () => {
  const box = new Map<string, string>(); vi.stubGlobal("localStorage", { getItem: (k: string) => box.get(k) ?? null, setItem: (k: string, v: string) => void box.set(k, v) });
  try {
    const old = { name: "SUTI", rating: 1333, xp: 900, all: { g: 30, w: 20 }, heroes: { 0: { g: 30 } }, stages: [3, 2], log: [{ grade: 80 }], rank: { core: { rating: 1100, all: { g: 3, w: 2 } } } }; box.set("yhProfile", JSON.stringify(old));
    const p = load(); expect(p).toEqual({ ...fresh(), name: "SUTI", xp: 900, stages: [3, 2] }); expect(JSON.parse(box.get("yhProfileBackup")!)).toEqual(old);
    p.rank.core.rating = 1048; p.rank.core.all.g = 1; save(p); expect(load()).toEqual(p); expect(JSON.parse(box.get("yhProfileBackup")!)).toEqual(old);
  } finally { vi.unstubAllGlobals(); }
});
test("十階 AI 積分 600 到 2400，排位兩隊平均都貼近真人積分且混搭不同階級", () => {
  expect(levels).toHaveLength(10); expect(levels.map((_, i) => eloOf(i))).toEqual([600, 800, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2400]);
  let mixed = 0; for (let elo = 600; elo <= 2400; elo += 50) for (let k = 0; k < 40; k++) {
    const l = seatElo([elo, 0, 0, 0, 0, 0, 0, 0, 0, 0]); expect(l[0]).toBe(elo); for (const v of l.slice(1)) expect([600, 800, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2400]).toContain(v);
    expect(Math.abs(foeElo(l, 0) - elo)).toBeLessThanOrEqual(20.01); expect(Math.abs(foeElo(l, 1) - elo)).toBeLessThanOrEqual(20.01); if (new Set(l.slice(1)).size > 1) mixed++;
  }
  expect(mixed).toBeGreaterThan(900); for (const v of mix(300, 5)) expect(v).toBe(600); for (const v of mix(4000, 5)) expect(v).toBe(2400);
  const two = seatElo([1500, 0, 900, 0, 0, 0, 0, 0, 0, 0]); expect(Math.abs(foeElo(two, 0) - 1200)).toBeLessThanOrEqual(20.01); expect(Math.abs(foeElo(two, 1) - 1200)).toBeLessThanOrEqual(20.01);
});
test("十五關皆可開局且星數判定有效", () => { for (const s of stages) { const r = stageRules(s), g = new Game({ ...r, duration: 3, rounds: 1, prep: 0.1, break: 0.1 }, [0]); expect(g.ps.length).toBe(1 + r.bots); while (g.phase !== "end") g.step(); expect(starsOf(s, g, 0).flags).toHaveLength(3); } }, 30000);
test("AI 強度遞增但都打得贏", () => {
  const w = [0, 0, 0]; for (const ai of [0, 2, 7]) for (let i = 0; i < 10; i++) {
    const g = new Game({ ...rules, size: 2, bots: 0, rounds: 1, duration: 70, prep: 0.1, break: 0.1, ai, seed: 40 + i * 9 }, [i % 6, (i + 1) % 6, (i + 2) % 6, (i + 3) % 6], 0); g.ps[0].bot = false; while (g.phase !== "end") { g.r.ai = ai; const own = g.r.elo; g.r.elo = [eloOf(2)]; const i = decide(g, g.ps[0]); g.r.elo = own; g.step({ 0: i }); }; w[[0, 2, 7].indexOf(ai)] += g.scores[0] > g.scores[1] ? 1 : g.scores[0] === g.scores[1] ? 0.5 : 0; }
  console.log("熟練玩家與同階隊友對三種難度勝場／10", w); expect(w[0]).toBeGreaterThan(w[2]); 
}, 300000);
test.skipIf(!process.env.TEST_RTDB)("排名與英雄勝率：可讀寫，擋下越權、超量與倒扣", async () => {
  const mk = (uid: string) => { const app = initializeApp({ projectId: "demo-vault", databaseURL: "https://demo-vault.firebaseio.com" }, uid), db = getDatabase(app); connectDatabaseEmulator(db, "127.0.0.1", 9011, { mockUserToken: { sub: uid, user_id: uid } }); return { db, uid, app }; };
  const a = mk("career-a"), b = mk("career-b");
  try {
    // 舊版沒有通行碼：讀寫都被拒；門檻以下的編號也不收
    await expect(publish({ ...fresh(), name: "舊版" }, a)).rejects.toThrow(/permission/i); await expect(ranking(a)).rejects.toThrow(/permission/i); await expect(set(ref(a.db, `${ROOT}/pass/career-a`), 459)).rejects.toThrow(/permission/i); await expect(set(ref(a.db, `${ROOT}/pass/career-b`), 460)).rejects.toThrow(/permission/i); await expect(set(ref(a.db, `${ROOT}/rooms/9999/host`), "career-a")).rejects.toThrow(/permission/i);
    await admit(a); await admit(b);
    const pa = { ...fresh(), name: "右鋭迷" }, pb = { ...fresh(), name: "<img>" }, g = play({ size: 3, bots: 5, std: true, elo: Array(6).fill(1000) }); pb.rank.loot.rating = 900; settle(pa, g, 0, { mode: "排位", online: false });
    await publish(pa, a); await publish(pb, b); await countHeroes(g, a); await countHeroes(g, b);
    const r = await ranking(b); const ra = r.rows.find((x) => x.uid === "career-a")!, rb = r.rows.find((x) => x.uid === "career-b")!; expect([ra.name, rb.name]).toEqual(["右鋭迷", "img"]); expect(ra.core).toBeUndefined(); expect(ra.loot).toMatchObject({ rating: pa.rank.loot.rating, all: { g: 1 } }); expect(rb.loot).toBeUndefined();
    // 上一季留下的列：只保留暱稱
    await set(ref(b.db, `${ROOT}/players/career-b`), { name: "老玩家", rating: 1777, xp: 5000, ov: 60, ab: [50, 50, 50, 50, 50, 50], fav: 3, all: { g: 40, w: 30 }, ts: 1 }); const old = (await ranking(a)).rows.find((x) => x.uid === "career-b")!; expect(old).toEqual({ uid: "career-b", name: "老玩家", ts: 1, core: undefined, loot: undefined });
    const h = await heroes(b), t = Object.values(h["3v"] ?? {}); if (g.scores[0] !== g.scores[1]) { expect(t.reduce((n, x) => n + x.g, 0)).toBe(12); expect(t.reduce((n, x) => n + x.w, 0)).toBe(6); }
    const cg = new Game({ ...rules, ...coreRules, swap: 1, win: 1, size: 5, bots: 10, prep: 0.1 }, [], 0); while (cg.phase !== "end") cg.step(); await countHeroes(cg, a); const ch = Object.values((await heroes(b))["5c"] ?? {}); expect(ch.reduce((n, x) => n + x.g, 0)).toBe(10);
    await publish({ ...pb, name: "十二" }, b);
    const no = (p: Promise<unknown>) => expect(p).rejects.toThrow(/permission/i);
    await no(set(ref(b.db, `${ROOT}/players/career-a/rating`), 1)); await no(set(ref(b.db, `${ROOT}/players/career-b/rating`), 4999)); await no(set(ref(b.db, `${ROOT}/heroes/${SEASON}/3v/0`), { g: 9999, w: 9999, k: 0, d: 0, s: 0, m: 0 })); await no(set(ref(b.db, `${ROOT}/heroes/${SEASON}/9v/0`), { g: 1, w: 1, k: 0, d: 0, s: 0, m: 0 })); await no(get(ref(b.db, "secret"))); await no(set(ref(b.db, `${ROOT}/x`), 1));
  } finally { for (const x of [a, b]) { goOffline(x.db); await deleteApp(x.app); } }
}, 60000);
import version from "../../public/version.json?raw";
import dbRules from "../../database.rules.json?raw";
import { BUILD } from "../net/version";
import { GAME } from "../career/audit";
test("版本編號與 version.json 一致，資料庫門檻不高於目前版本", () => { expect(JSON.parse(version).build).toBe(BUILD); expect(+GAME.replaceAll(".", "")).toBe(BUILD); const min = new Set(dbRules.match(/(?<=val\(\) >= )4\d\d\b/g)); expect(min.size).toBe(1); expect(+[...min][0]).toBeLessThanOrEqual(BUILD); });
