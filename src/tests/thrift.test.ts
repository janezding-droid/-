import { describe, expect, it } from "vitest";
import { Thrift, guess } from "../render/thrift";
const run = (t: Thrift, fps: number, s: number) => { for (let i = 0; i < fps * s; i++) t.feed(1 / fps); return t.level; };
describe("自動節能", () => {
  it("順暢時維持原畫質；越慢降得越多", () => { expect(run(new Thrift(0), 60, 20)).toBe(0); expect(run(new Thrift(0), 22, 5)).toBeGreaterThan(0); expect(run(new Thrift(0), 4, 8)).toBe(3); });
  it("一次性的卡頓不降級", () => { const t = new Thrift(0); t.rest(2); t.feed(1.8); t.feed(0.9); expect(run(t, 60, 10)).toBe(0); });
  it("變順後慢慢調回；調回後又變慢就不再反覆", () => {
    const t = new Thrift(2); expect(run(t, 60, 30)).toBe(1); expect(run(t, 20, 4)).toBe(2); expect(run(t, 60, 120)).toBe(2);
  });
  it("關閉與最省模式不受幀率影響", () => { expect(run(new Thrift(2, "off"), 5, 10)).toBe(0); expect(run(new Thrift(0, "max"), 60, 60)).toBe(3); });
  it("軟體繪圖與低記憶體裝置直接從低負擔開始", () => { expect(guess({ gpu: "Google SwiftShader" })).toBe(3); expect(guess({ gpu: "Mali-T720", memory: 2, cores: 4 })).toBe(2); expect(guess({ gpu: "Adreno 740", memory: 8, cores: 8 })).toBe(0); });
});
