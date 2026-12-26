import { afterEach, beforeEach, expect, test, vi } from "vitest";
import pkg from "../../package.json?raw";
import { deleteApp, initializeApp } from "firebase/app";
import { connectDatabaseEmulator, getDatabase, goOffline, ref, remove, set } from "firebase/database";
import * as audit from "../career/audit";
import { concede } from "../career/pause";
import { fresh, Profile, settle } from "../career/profile";
import { seatElo } from "../career/ranked";
import { coreRules, coreSetup, formats } from "../config/core";
import { rules, sprint } from "../config/rules";
import { Game } from "../core/game";
import { putLogs, readLogs, ROOT } from "../net/cloud";
let box: Map<string, string>;
beforeEach(() => { box = new Map(); vi.stubGlobal("localStorage", { getItem: (k: string) => box.get(k) ?? null, setItem: (k: string, v: string) => void box.set(k, v), removeItem: (k: string) => void box.delete(k) }); });
afterEach(() => { vi.unstubAllGlobals(); });
const make = (core: boolean, i: number, size = 5) => new Game({ ...rules, ...(core ? { ...coreRules, ...formats.core4, ...coreSetup(size) } : sprint), std: true, size, bots: size * 2, seed: 41 + i * 77, elo: seatElo([1000, ...Array(size * 2 - 1).fill(0)], () => 0.4) }, [], 0);
const info = (pr: Profile, mode = "排位") => ({ on: "solo" as const, mode, touch: false, load: 3, pr });
test("版本號與套件一致", () => { expect(JSON.parse(pkg).version).toBe(audit.GAME); });
test("正常對戰的每個座位都不會被標成數據矛盾", async () => {
  let n = 0; for (const core of [true, false]) for (let i = 0; i < 6; i++) {
    await new Promise((r) => setTimeout(r)); const g = make(core, i, 3), prs = g.ps.map(() => fresh()), ids = g.ps.map((p) => audit.begin(g, p.id, info(prs[p.id]), 1000)); while (g.phase !== "end") g.step();
    g.ps.forEach((p) => { const o = settle(prs[p.id], g, p.id, { mode: "排位", online: false }); audit.end(ids[p.id], g, p.id, o, false, { fps: 60 }, 1000 + (g.tick / 60) * 1000); });
    for (const r of audit.logs().slice(-g.ps.length)) { n++; expect(audit.inspect(r), JSON.stringify(r)).toEqual([]); const { up, ...d } = r; void up; expect(JSON.stringify(d).length).toBeLessThan(2500); }
  }
  expect(n).toBe(72); expect(audit.logs()).toHaveLength(audit.LIMIT);
}, 120000);
test("竄改、加速、中途離開與連勝都會標出來", () => {
  const pr = fresh(), g = make(true, 1), n = audit.begin(g, 0, info(pr), 1000); for (let i = 0; i < 6000; i++) g.step(); const o = settle(pr, concede(g), 0, { mode: "排位", online: false });
  audit.end(n, g, 0, o, true, {}, 1000 + 100000); const r = audit.logs()[0], kinds = (x: audit.Rec) => audit.inspect(x).map((f) => f.k); expect(kinds(r)).toEqual(["quit"]);
  const me = (i: number, v: number) => { const m = [...r.me]; m[i] = v; return { ...r, me: m }; };
  expect(kinds(me(3, r.me[3] + 9000))).toContain("cheat"); expect(kinds(me(0, 60))).toContain("cheat"); expect(kinds({ ...r, dr: 400 })).toContain("cheat"); expect(kinds({ ...r, t1: r.t0 + 9000 })).toContain("cheat"); expect(kinds({ ...r, back: 4, fps: 12, err: ["x"] })).toEqual(["quit", "quit", "tech", "tech"]);
  const live = { ...r, st: "live" as const, t0: 0 }; expect(kinds(live)).toEqual(["quit"]); expect(audit.inspect({ ...live, t0: Date.now() })).toEqual([]);
  let at = 1000; const run = Array.from({ length: 10 }, (_, i) => { const x = { ...r, n: i, t0: i * 1e6 + 1, st: "done" as const, win: 1, r0: at, r1: at + 24 }; at += 24; return x; }), ks = (l: audit.Rec[], top?: number) => audit.review(l, { core: top }).map((f) => f.k);
  expect(ks(run, at)).toEqual(["skill"]); expect(ks(run, at + 300)).toContain("cheat"); expect(ks([...run.slice(0, 4), ...run.slice(6)], at)).toContain("cheat"); expect(ks(run.map((x, i) => (i % 3 ? x : { ...x, st: "quit" as const, win: 0 })), at)).toContain("quit");
});
test("記錄流程：接續累加、已上傳標記在內容變動後失效、作廢會刪除、壞資料不影響", () => {
  const pr = fresh(), g = make(true, 2), n = audit.begin(g, 0, info(pr)); expect(audit.pending()).toHaveLength(1); audit.sent(audit.pending()); expect(audit.pending()).toHaveLength(0); audit.resumed(n); expect(audit.pending()[0].back).toBe(1);
  audit.cancel(n); expect(audit.logs()).toHaveLength(0); expect(audit.begin(g, 0, info(pr))).toBe(n + 1); box.set("yhLogs", "{壞"); expect(audit.logs()).toEqual([]);
});
test.skipIf(!process.env.TEST_RTDB)("RTDB 對戰記錄：進行中可補結果，結束後不能改寫、刪除或代寫", async () => {
  const mk = (uid: string) => { const app = initializeApp({ projectId: "demo-vault", databaseURL: "https://demo-vault.firebaseio.com" }, uid), db = getDatabase(app); connectDatabaseEmulator(db, "127.0.0.1", 9011, { mockUserToken: { sub: uid, user_id: uid } }); return { db, uid, app }; };
  const a = mk("log-a"), b = mk("log-b"), no = (p: Promise<unknown>) => expect(p).rejects.toThrow(/permission/i);
  try {
    const pr = fresh(), g = make(true, 3), n = audit.begin(g, 0, info(pr)); audit.sent(await putLogs(audit.pending(), a)); expect((await readLogs("log-a", b))[0].st).toBe("live");
    audit.end(n, g, 0, settle(pr, concede(g), 0, { mode: "排位", online: false }), true); await putLogs(audit.pending(), a); const r = (await readLogs("log-a", b))[0]; expect(r).toMatchObject({ st: "quit", n });
    await no(putLogs([{ ...r, win: 1 }], a)); await no(remove(ref(a.db, `${ROOT}/logs/log-a/${n}`))); await no(set(ref(b.db, `${ROOT}/logs/log-a/9`), { ts: 5, e: 1, d: "x" })); await no(set(ref(a.db, `${ROOT}/logs/log-a/60`), { ts: 5, e: 1, d: "x" })); await no(set(ref(a.db, `${ROOT}/logs/log-a/7`), { ts: 5, e: 1, d: "x".repeat(5001) }));
    await putLogs([{ ...r, n: n + audit.LIMIT, t0: r.t0 + 1 }], a); expect(await readLogs("log-a", b)).toHaveLength(1);
  } finally { for (const x of [a, b]) { goOffline(x.db); await deleteApp(x.app); } }
}, 30000);
