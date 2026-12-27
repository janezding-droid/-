import { afterEach, beforeEach, expect, test } from "vitest";
import { deleteApp, initializeApp } from "firebase/app";
import { connectDatabaseEmulator, get, getDatabase, goOffline, ref, set } from "firebase/database";
import { fresh, revive, save, swapIn } from "../career/profile";
import { align, logs } from "../career/audit";
import { dirty, plan, pull, push } from "../net/account";
import { admit, carry, publish, ROOT } from "../net/cloud";
const box = new Map<string, string>(); beforeEach(() => { box.clear(); (globalThis as any).localStorage = { getItem: (k: string) => box.get(k) ?? null, setItem: (k: string, v: string) => void box.set(k, String(v)), removeItem: (k: string) => void box.delete(k) }; }); afterEach(() => box.clear());
test("同步決策：沒動過就跟雲端，兩邊都動過才問", () => {
  expect(plan(undefined, undefined, true, false)).toBe("push"); expect(plan(3, 3, false, false)).toBe("none"); expect(plan(3, 3, true, false)).toBe("push");
  expect(plan(4, 3, false, false)).toBe("adopt"); expect(plan(4, 3, true, false)).toBe("ask"); expect(plan(4, undefined, true, true)).toBe("adopt"); expect(plan(4, undefined, true, false)).toBe("ask");
});
test("套用雲端進度：保留備份、不算本機變動、物件不換", () => {
  const p = { ...fresh(), name: "舊" }, next = revive({ edition: fresh().edition, name: "新", xp: 900 }); save(p); expect(dirty()).toBe(true); box.delete("yhDirty"); const same = p; swapIn(p, next);
  expect(same.name).toBe("新"); expect(same.rank.core.rating).toBe(1000); expect(JSON.parse(box.get("yhProfileKept")!).name).toBe("舊"); expect(dirty()).toBe(false); expect(revive("壞掉").name).toBe(""); align(12); expect(logs()).toEqual([]); expect(JSON.parse(box.get("yhLogs")!).n).toBe(12);
});
test.skipIf(!process.env.TEST_RTDB)("雲端存檔規則：只有本人能讀寫，版本必須連續", async () => {
  const mk = (uid: string) => { const app = initializeApp({ projectId: "demo-vault", databaseURL: "https://demo-vault.firebaseio.com" }, uid), db = getDatabase(app); connectDatabaseEmulator(db, "127.0.0.1", 9011, { mockUserToken: { sub: uid, user_id: uid } }); return { db, uid, app }; }, a = mk("save-a"), b = mk("save-b"), no = (p: Promise<unknown>) => expect(p).rejects.toThrow(/permission/i);
  try {
    const p = { ...fresh(), name: "右鋭迷", xp: 1234 }; await no(push(a, p, 1)); await admit(a); await admit(b); await no(push(a, p, 2)); expect(dirty()).toBe(true); expect(await pull(a)).toBeUndefined(); await push(a, p, 1); expect(dirty()).toBe(false);
    expect(await pull(a)).toMatchObject({ rev: 1, profile: { name: "右鋭迷", xp: 1234 } }); await no(push(a, p, 1)); await no(push(a, p, 3)); await push(a, { ...p, xp: 2000 }, 2); expect((await pull(a))!.profile.xp).toBe(2000);
    await no(get(ref(b.db, `${ROOT}/saves/save-a`))); await no(set(ref(b.db, `${ROOT}/saves/save-a`), { rev: 3, ts: 1, d: "x" })); await no(set(ref(a.db, `${ROOT}/saves/save-a`), null)); await no(set(ref(a.db, `${ROOT}/saves/save-a`), { rev: 3, ts: 1, d: "x".repeat(60001) })); await no(get(ref(a.db, `${ROOT}/saves`)));
    const top = { ...p, rank: { ...p.rank, core: { ...p.rank.core, rating: 2400 } } }; await no(publish(top, a)); await carry(top, a); expect((await get(ref(b.db, `${ROOT}/players/save-a/rating`))).val()).toBe(2400);
  } finally { for (const x of [a, b]) { goOffline(x.db); await deleteApp(x.app); } }
}, 60000);
