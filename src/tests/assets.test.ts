import { expect, test } from "vitest";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import table from "../config/assets.json";
import { agents } from "../config/agents";
import { files } from "../render/assets";
import { inflate } from "../render/depot";
const list = table as unknown as Record<string, [number, string]>, at = (k: string) => `public/assets/models/${k}.bin`;
test("清單涵蓋所有特務、場地與道具，大小與雜湊正確", () => {
  const need = [...agents.flatMap((a) => ["agents/" + a.id, `agents/${a.id}_fp`]), ...Object.values(files).map((f) => "maps/" + f), "props/props", "props/props_street"];
  for (const k of need) { expect(list[k], k).toBeTruthy(); expect(existsSync(at(k)), k).toBe(true); const b = readFileSync(at(k)); expect(b.length, k).toBe(list[k][0]); expect(createHash("sha1").update(b).digest("hex").slice(0, 8), k).toBe(list[k][1]); expect(gunzipSync(b).subarray(0, 4).toString(), k).toBe("glTF"); }
});
test("5 對 5 單場下載量低於 8.5 MB", () => {
  // 有街區特務上場時才會多抓街區道具，兩種情況都要在上限內
  const all = agents.map((a) => ({ n: list["agents/" + a.id][0], late: a.id > 12 })).sort((a, b) => b.n - a.n), sum = (l: { n: number }[]) => l.reduce((a, b) => a + b.n, 0), fp = Math.max(...agents.map((a) => list[`agents/${a.id}_fp`][0]));
  const rest = fp + list["maps/citadel"][0] + list["props/props"][0], street = list["props/props_street"][0];
  expect(sum(all.filter((a) => !a.late).slice(0, 10)) + rest).toBeLessThan(8.5e6); const one = all.find((a) => a.late)!; expect(sum([one, ...all.filter((a) => a !== one).slice(0, 9)]) + rest + street).toBeLessThan(8.5e6);
});
test("解壓縮：gzip 與已被伺服器解開的檔案都能讀", async () => {
  const b = readFileSync(at("props/props")), z = b.buffer.slice(b.byteOffset, b.byteOffset + b.length) as ArrayBuffer, a = await inflate(z); expect(new TextDecoder().decode(new Uint8Array(a, 0, 4))).toBe("glTF"); expect((await inflate(a)).byteLength).toBe(a.byteLength);
});
