import { expect, test } from "vitest";
import { initializeApp, deleteApp } from "firebase/app";
import { connectDatabaseEmulator, getDatabase, goOffline, ref, set, get } from "firebase/database";
import { countHeroes, heroes, publish, ranking, ROOT, SEASON } from "../net/cloud";
import { ability, blank, delta, fresh, grade, heroRows, level, merge, settle } from "../career/profile";
import { stageRules, stages, starsOf } from "../career/stages";
import { Game } from "../core/game";
import { rules } from "../config/rules";
import { coreRules } from "../config/core";
import { decide } from "../ai/brain";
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
  const pr = fresh(), g = play({ size: 2, bots: 3 }); const o = settle(pr, g, 0, { mode: "快速賽", ranked: true, online: false, rivals: [] });
  expect(pr.all.g).toBe(1); expect(pr.log).toHaveLength(1); expect(pr.rating).toBe(1000 + o.dr); expect(o.after.every((v) => v >= 1 && v <= 99)).toBe(true); expect(ability(blank())).toEqual([50, 50, 50, 50, 50, 50]); expect(Object.keys(merge(blank(), pr.all))).toEqual(Object.keys(blank()));
  // 刷新手難度無法無限升分
  const top = { ...fresh(), rating: 1600, ranked: 50 }; expect(delta(top, 1, 0, [], 60)).toBeLessThanOrEqual(1); expect(delta(top, 0, 0, [], 40)).toBeLessThan(-20); expect(level(1e9).n).toBe(100);
  for (const r of Object.values(heroRows(g))) expect(r.w).toBeLessThanOrEqual(r.g);
});
test("十五關皆可開局且星數判定有效", () => { for (const s of stages) { const r = stageRules(s), g = new Game({ ...r, duration: 3, rounds: 1, prep: 0.1, break: 0.1 }, [0]); expect(g.ps.length).toBe(1 + r.bots); while (g.phase !== "end") g.step(); expect(starsOf(s, g, 0).flags).toHaveLength(3); } }, 30000);
test("AI 強度遞增但都打得贏", () => {
  const w = [0, 0, 0]; for (const ai of [0, 1, 2]) for (let i = 0; i < 10; i++) {
    const g = new Game({ ...rules, size: 2, bots: 0, rounds: 1, duration: 70, prep: 0.1, break: 0.1, ai, seed: 40 + i * 9 }, [i % 6, (i + 1) % 6, (i + 2) % 6, (i + 3) % 6], 0); g.ps[0].bot = false; while (g.phase !== "end") g.step({ 0: decide(g, g.ps[0]) }); w[ai] += g.scores[0] > g.scores[1] ? 1 : g.scores[0] === g.scores[1] ? 0.5 : 0; }
  console.log("標準隊對三種難度勝場／10", w); expect(w[0]).toBeGreaterThan(w[2]); expect(w[2]).toBeGreaterThanOrEqual(1);
}, 120000);
test.skipIf(!process.env.TEST_RTDB)("排名與英雄勝率：可讀寫，擋下越權、超量與倒扣", async () => {
  const mk = (uid: string) => { const app = initializeApp({ projectId: "demo-vault", databaseURL: "https://demo-vault.firebaseio.com" }, uid), db = getDatabase(app); connectDatabaseEmulator(db, "127.0.0.1", 9011, { mockUserToken: { sub: uid, user_id: uid } }); return { db, uid, app }; };
  const a = mk("career-a"), b = mk("career-b");
  try {
    const pa = { ...fresh(), name: "右鋭迷", rating: 1240 }, pb = { ...fresh(), name: "<img>", rating: 980 }, g = play({ size: 3, bots: 5 }); settle(pa, g, 0, { mode: "經典賽", ranked: true, online: false, rivals: [] });
    await publish(pa, a); await publish(pb, b); await countHeroes(g, a); await countHeroes(g, b);
    const r = await ranking(b); expect(r.rows.filter((x) => x.uid.startsWith("career")).map((x) => x.name)).toEqual(["右鋭迷", "img"]);
    const h = await heroes(b), t = Object.values(h["3v"] ?? {}); if (g.scores[0] !== g.scores[1]) { expect(t.reduce((n, x) => n + x.g, 0)).toBe(12); expect(t.reduce((n, x) => n + x.w, 0)).toBe(6); }
    const cg = new Game({ ...rules, ...coreRules, swap: 1, win: 1, size: 5, bots: 10, prep: 0.1 }, [], 0); while (cg.phase !== "end") cg.step(); await countHeroes(cg, a); const ch = Object.values((await heroes(b))["5c"] ?? {}); expect(ch.reduce((n, x) => n + x.g, 0)).toBe(10);
    await publish({ ...pb, name: "十二" }, b);
    const no = (p: Promise<unknown>) => expect(p).rejects.toThrow(/permission/i);
    await no(set(ref(b.db, `${ROOT}/players/career-a/rating`), 1)); await no(set(ref(b.db, `${ROOT}/players/career-b/rating`), 4999)); await no(set(ref(b.db, `${ROOT}/heroes/${SEASON}/3v/0`), { g: 9999, w: 9999, k: 0, d: 0, s: 0, m: 0 })); await no(set(ref(b.db, `${ROOT}/heroes/${SEASON}/9v/0`), { g: 1, w: 1, k: 0, d: 0, s: 0, m: 0 })); await no(get(ref(b.db, "secret"))); await no(set(ref(b.db, `${ROOT}/x`), 1));
  } finally { for (const x of [a, b]) { goOffline(x.db); await deleteApp(x.app); } }
}, 60000);
