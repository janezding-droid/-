import { expect, test } from "vitest";
import { listed, unlisted } from "../config/unlisted";
test("排除名單只看帳號編號：名單內的帳號不上榜，同名的其他人與其餘名次不受影響", () => {
  const ids = Object.keys(unlisted); expect(ids).toHaveLength(5); for (const i of ids) expect(i).toMatch(/^[A-Za-z0-9]{28}$/);
  const rows = [{ uid: ids[0], name: "改過的名字" }, { uid: "a", name: "God" }, ...ids.slice(1).map((uid) => ({ uid, name: unlisted[uid] })), { uid: "b", name: "乙" }];
  expect(listed(rows).map((r) => r.uid)).toEqual(["a", "b"]); expect(rows).toHaveLength(7); expect(listed([{ uid: "toString" }])).toHaveLength(1);
});
