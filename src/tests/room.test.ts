import { test, expect, vi } from "vitest";
import { initializeApp, deleteApp } from "firebase/app";
import {
  getDatabase,
  connectDatabaseEmulator,
  goOffline,
} from "firebase/database";
import { connect, Room } from "../net/room";
import { rules } from "../config/rules";
import { coreRules, coreSetup, formats } from "../config/core";
import { empty } from "../core/model";
import { Game } from "../core/game";
import { pack, unpack } from "../net/room";
import { dist3 } from "../core/model";
test.skipIf(!process.env.TEST_RTDB)(
  "RTDB 兩人連線與換防",
  async () => {
    const clients = ["alpha", "bravo"].map((uid) => {
      const app = initializeApp(
        {
          projectId: "demo-vault",
          databaseURL: "https://demo-vault.firebaseio.com",
        },
        uid,
      );
      const db = getDatabase(app);
      connectDatabaseEmulator(db, "127.0.0.1", 9011, {
        mockUserToken: { sub: uid, user_id: uid },
      });
      return { db, uid };
    });
    let host: Room | undefined,
      guest: Room | undefined,
      code = "",
      launch: () => void,
      count = 0;
    const r = { ...rules, prep: 1, size: 2, rounds: 1 };
    try {
      await connect(
        {},
        "",
        0,
        r,
        (msg, _, start) => {
          code = msg.split(" ")[1];
          count = Number(msg.split(" ")[3]);
          launch = start;
        },
        (room) => (host = room),
        { name: "甲", rating: 1100 },
        clients[0],
      );
      await vi.waitFor(() => expect(code).toHaveLength(7));
      await connect(
        {},
        code,
        5,
        r,
        () => {},
        (room) => (guest = room),
        { name: "乙<b>", rating: 900 },
        clients[1],
      );
      await vi.waitFor(() => expect(count).toBe(2));
      launch!();
      await vi.waitFor(() => expect(host).toBeTruthy());
      for (let i = 0; i < 65; i++) host!.step(empty());
      await vi.waitFor(() => expect(guest?.game.tick).toBe(65));
      expect(guest!.game.ps.map((p) => p.bot)).toEqual([
        false,
        false,
        true,
        true,
      ]);
      expect(guest!.game.ps[1].a).toBe(5);
      expect(guest!.game.ps.slice(0, 2).map((p) => p.name)).toEqual(["甲", "乙b"]);
      expect(guest!.rivals).toEqual([1100]);
      guest!.step({ ...empty(), x: 1, act: "Q" });
      await vi.waitFor(() => expect(host!.pending[1]?.act).toBe("Q"));
      for (let i = 0; i < 5; i++) host!.step(empty());
      expect(host!.game.ps[1].cd.Q).toBeGreaterThan(8);
      host!.game.time = 0;
      host!.step(empty());
      host!.game.time = 0;
      for (let i = 0; i < 4; i++) host!.step(empty());
      await vi.waitFor(() => expect(guest!.game.attack).toBe(1));
    } finally {
      for (const { db } of clients) {
        goOffline(db);
        await deleteApp(db.app);
      }
    }
  },
  20000,
);

test.skipIf(!process.env.TEST_RTDB)("RTDB 核心死鬥：新特務、場地與經濟同步", async () => {
  const clients = ["core-a", "core-b"].map((uid) => { const app = initializeApp({ projectId: "demo-vault", databaseURL: "https://demo-vault.firebaseio.com" }, uid), db = getDatabase(app); connectDatabaseEmulator(db, "127.0.0.1", 9011, { mockUserToken: { sub: uid, user_id: uid } }); return { db, uid }; });
  let host: Room | undefined, guest: Room | undefined, code = "", launch = () => {}, count = 0; const r = { ...rules, ...coreRules, ...formats.core6, ...coreSetup(4), size: 4, prep: 1 };
  try {
    await connect({}, "", 12, r, (m, _, go) => { code = m.split(" ")[1]; count = Number(m.split(" ")[3]); launch = go; }, (x) => (host = x), { name: "甲", rating: 1000 }, clients[0]);
    await vi.waitFor(() => expect(code).toHaveLength(7));
    await connect({}, code, 7, rules, () => {}, (x) => (guest = x), { name: "乙", rating: 1000 }, clients[1]);
    await vi.waitFor(() => expect(count).toBe(2)); launch(); await vi.waitFor(() => expect(host).toBeTruthy());
    for (let i = 0; i < 80; i++) host!.step(empty());
    await vi.waitFor(() => expect(guest?.game.tick).toBeGreaterThan(59));
    expect(guest!.game.r).toMatchObject({ core: true, map: "citadel", swap: 5, win: 6 }); expect(guest!.game.ps.slice(0, 2).map((p) => p.a)).toEqual([12, 7]); expect(guest!.game.core.st).toBe("carry"); expect(guest!.game.ps[1].gold).toBe(host!.game.ps[1].gold);
    for (let i = 0; i < 4; i++) guest!.step({ ...empty(), use: true }); await vi.waitFor(() => expect(host!.pending[1]?.use).toBe(true));
  } finally { for (const { db } of clients) { goOffline(db); await deleteApp(db.app); } }
}, 30000);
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
