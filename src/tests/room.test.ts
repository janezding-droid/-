import { test, expect, vi } from "vitest";
import { initializeApp, deleteApp } from "firebase/app";
import {
  getDatabase,
  connectDatabaseEmulator,
  goOffline,
} from "firebase/database";
import { CODE, connect, Party, Room, Setup, State } from "../net/room";
import { arrange, lineup } from "../net/seats";
import { rules } from "../config/rules";
import { foeElo } from "../career/ranked";
import { coreRules, coreSetup, formats } from "../config/core";
import { empty } from "../core/model";
import { Game } from "../core/game";
import { pack, unpack } from "../net/room";
import { dist3 } from "../core/model";
const cloud = (ids: string[]) => ids.map((uid) => { const app = initializeApp({ projectId: "demo-vault", databaseURL: "https://demo-vault.firebaseio.com" }, uid), db = getDatabase(app); connectDatabaseEmulator(db, "127.0.0.1", 9011, { mockUserToken: { sub: uid, user_id: uid } }); return { db, uid }; });
const drop = async (l: ReturnType<typeof cloud>) => { for (const { db } of l) { goOffline(db); await deleteApp(db.app); } };
const seat = (s: State | undefined, name: string) => s?.people.find((p) => p.name === name);
/** 一名測試玩家：記下最新房況、開局後的 Room 與關閉原因 */
const player = async (link: { db: never; uid: string }, code: string, name: string, hero: number, setup: Setup) => { const o: { s?: State; room?: Room; why?: string; party?: Party } = {}; o.party = await connect({}, code, { name, rating: name === "甲" ? [1100, 1300] : [900, 950], hero }, setup, { change: (s) => (o.s = s), begin: (r) => (o.room = r), closed: (w) => (o.why = w) }, link as never); return o; };
test.skipIf(!process.env.TEST_RTDB)("RTDB 進房選角、換隊、準備、開戰與操作同步", async () => {
  const c = cloud(["alpha", "bravo", "charlie"]), setup = { mode: "quick", size: 2, ai: 0 };
  try {
    const a = await player(c[0] as never, "", "甲", 26, setup), code = a.party!.code; expect(code).toMatch(CODE); await vi.waitFor(() => expect(a.s?.people).toHaveLength(1));
    const b = await player(c[1] as never, code, "乙<b>", 5, setup); await vi.waitFor(() => expect(b.s?.me?.team).toBe(1)); await vi.waitFor(() => expect(a.s?.people).toHaveLength(2)); expect(b.s?.host).toBe(false); expect(seat(b.s, "甲")?.host).toBe(true);
    // 換到同一隊：與隊友相同的特務會被擋下
    b.party!.wish({ team: 0 }); await vi.waitFor(() => expect(b.s?.me?.team).toBe(0)); b.party!.wish({ hero: 26 }); await new Promise((r) => setTimeout(r, 250)); expect(b.s?.me?.hero).toBe(5); b.party!.wish({ hero: 19 }); await vi.waitFor(() => expect(a.s?.people.find((p) => !p.host)?.hero).toBe(19));
    // 第三人自動補到人少的一隊；房主改人數與賽制，客人同步
    const d = await player(c[2] as never, code, "丙", 3, setup); await vi.waitFor(() => expect(d.s?.me?.team).toBe(1)); a.party!.setup({ mode: "core6", size: 3, ai: 2 }); await vi.waitFor(() => expect(b.s?.setup).toEqual({ mode: "core6", size: 3, ai: 2 }));
    // 房主換到先守隊，編號不再是 0
    a.party!.wish({ team: 1 }); await vi.waitFor(() => expect(a.s?.me?.team).toBe(1)); b.party!.wish({ ready: true }); await vi.waitFor(() => expect(a.s?.people.find((p) => p.hero === 19)?.ready).toBe(true));
    a.party!.kick("charlie"); await vi.waitFor(() => expect(d.why).toContain("移出")); await vi.waitFor(() => expect(a.s?.people).toHaveLength(2));
    await a.party!.start({ ...rules, ...coreRules, ...formats.core6, ...coreSetup(3), prep: 1 }); await vi.waitFor(() => expect(a.room).toBeTruthy()); const host = a.room!; expect(host.id).toBe(1); expect(host.game.ps.map((p) => p.bot)).toEqual([false, false, true, true, true, true]); expect(host.game.ps.slice(0, 2).map((p) => [p.a, p.name])).toEqual([[19, "乙b"], [26, "甲"]]);
    for (let i = 0; i < 160; i++) { host.step({ ...empty(), x: 1 }); if (i % 6 === 5) await new Promise((r) => setTimeout(r, 12)); } await vi.waitFor(() => expect(b.room?.game.tick).toBeGreaterThan(59)); const guest = b.room!; expect(guest.id).toBe(0); expect(guest.game.r.elo).toEqual([]); expect(guest.game.r).toMatchObject({ core: true, map: "forge", swap: 5, win: 6 }); expect(host.pending[1]).toBeTruthy(); expect(guest.game.ps[1].x).not.toBe(0);
    for (let i = 0; i < 4; i++) guest.step({ ...empty(), use: true }); await vi.waitFor(() => expect(host.pending[0]?.use).toBe(true));
    await expect(player(c[2] as never, code, "丙", 3, setup)).rejects.toThrow("已經開戰");
  } finally { await drop(c); }
}, 30000);
test.skipIf(!process.env.TEST_RTDB)("RTDB 房號錯誤、房間額滿與房主離開", async () => {
  const c = cloud(["h1", "g1", "g2"]), setup = { mode: "core4", size: 1, ai: 1 };
  try {
    await expect(player(c[1] as never, "12", "乙", 1, setup)).rejects.toThrow("四位"); await expect(player(c[1] as never, "0000", "乙", 1, setup)).rejects.toThrow("找不到");
    const a = await player(c[0] as never, "", "甲", 2, setup), code = a.party!.code, b = await player(c[1] as never, code, "乙", 2, setup); await vi.waitFor(() => expect(b.s?.me?.hero).toBe(2));
    await expect(player(c[2] as never, code, "丙", 1, setup)).rejects.toThrow("已滿"); await a.party!.leave(); await vi.waitFor(() => expect(b.why).toContain("房主"));
  } finally { await drop(c); }
}, 30000);
test.skipIf(!process.env.TEST_RTDB)("RTDB 排位房：各用自己的積分，AI 補位後兩隊平均相近", async () => {
  const c = cloud(["r1", "r2"]), setup = { mode: "rankcore", size: 5, ai: 2 };
  try {
    const a = await player(c[0] as never, "", "甲", 2, setup), b = await player(c[1] as never, a.party!.code, "乙", 19, setup); await vi.waitFor(() => expect(b.s?.people.map((p) => p.rating)).toEqual([[1100, 1300], [900, 950]])); b.party!.wish({ team: 0, ready: true }); await vi.waitFor(() => expect(a.s?.people.every((p) => p.team === 0)).toBe(true));
    await a.party!.start({ ...rules, ...coreRules, ...formats.core4, ...coreSetup(5), std: true, prep: 1 }); await vi.waitFor(() => expect(a.room).toBeTruthy()); await vi.waitFor(() => expect(b.room).toBeTruthy());
    const elo = b.room!.game.r.elo; expect(elo).toEqual(a.room!.game.r.elo); expect(elo[0]).toBe(1100); expect(elo[2]).toBe(900); for (const t of [0, 1]) expect(Math.abs(foeElo(elo, t) - 1000)).toBeLessThanOrEqual(20.01);
  } finally { await drop(c); }
}, 30000);
test("座位仲裁：同隊不撞角、滿隊不可換入、舊要求不重複生效", () => {
  const m = (joined: number, hero: number) => ({ joined, hero }), M = { h: m(1, 4), a: m(2, 4), b: m(3, 4) }; let s = arrange("h", M, {}, 2, {}); expect([s.h.t, s.a.t, s.b.t]).toEqual([0, 1, 0]); expect(s.h.h).toBe(4); expect(s.b.h).not.toBe(4);
  const w = { a: { hero: 4, team: 0, ready: true, n: 9 } }; s = arrange("h", M, w, 2, s); expect(s.a).toMatchObject({ t: 1, ok: true, n: 9 }); const N = { h: M.h, a: M.a }; s = arrange("h", N, w, 2, s); expect(s.a.t).toBe(1);
  const l = lineup(s, 2); expect(l).toEqual({ who: ["h", "a", "", ""], heroes: [4, 4, -1, -1] }); expect(Object.keys(arrange("h", M, {}, 1, {}))).toHaveLength(2);
  expect(arrange("h", N, { a: { hero: 99, team: 7, ready: "x" as never, n: 10 } }, 2, s).a).toMatchObject({ t: 1, h: 0, ok: false });
});
test("快照往返後 3D 狀態一致，120 ms 延遲下跳躍與上坡預測不拉扯", () => {
  const make = () => { const g = new Game({ ...rules, size: 1, bots: 0, prep: 0.1 }, [0, 5]); return g; };
  const host = new Room(make(), true, 0), guest = new Room(make(), false, 1);
  const up: [number, () => void][] = [], down: [number, string][] = [];
  let now = 0, worst = 0;
  host.send = (v) => down.push([now + 7, v as string]);
  guest.send = (v) => up.push([now + 7, () => { const i = v as ReturnType<typeof empty>, o = host.pending[1]; host.pending[1] = { ...i, act: i.act ?? o?.act, jump: i.jump || o?.jump }; host.last[1] = host.game.tick; host.game.ps[1].ack = i.seq!; }]);
  for (; now < 600; now++) {
    while (up[0]?.[0] <= now) up.shift()![1]();
    while (down[0]?.[0] <= now) guest.receive(unpack(down.shift()![1], guest.target));
    host.step(empty());
    if (!guest.target) continue;
    const p = guest.game.ps[1];
    if (guest.game.phase === "play" && !p.score) { p.score = 0; }
    const a = { x: p.x, y: p.y, z: p.z };
    guest.step({ ...empty(Math.PI), z: now < 420 ? 1 : 0, x: now < 420 && now % 120 > 90 ? 0.6 : 0, jump: now < 500 && now % 80 === 0 });
    worst = Math.max(worst, dist3(a, guest.game.ps[1]));
  }
  expect(worst).toBeLessThan(0.55);
  expect(dist3(host.game.ps[1], guest.game.ps[1])).toBeLessThan(0.5);
  const big = new Game({ ...rules, size: 5, bots: 9 }, [0]); for (let i = 0; i < 1500; i++) big.step();
  expect(big.ps).toHaveLength(10);
  const lite = pack(big, false).length, raw = JSON.stringify(big).length;
  console.log("5v5 快照", raw, "→", lite); expect(lite).toBeLessThan(raw * 0.5);
});
