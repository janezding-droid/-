import { test, expect, vi } from "vitest";
import { initializeApp, deleteApp } from "firebase/app";
import {
  getDatabase,
  connectDatabaseEmulator,
  goOffline,
} from "firebase/database";
import { connect, Room } from "../net/room";
import { rules } from "../config/rules";
import { empty } from "../core/model";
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
