import { beforeAll, expect, test, vi } from "vitest";
import { player } from "../core/model";
beforeAll(() => { vi.stubGlobal("localStorage", {}); });
const make = async () => { const { Kinematics } = await import("../render/kinematics"), k = new Kinematics(), p = player(0, 2, 0); p.ground = true; k.reset(p); k.update(p, 0, 0, 1 / 60, false); return { k, p }; };
const sane = (k: { hand: object; cam: object }) => [...Object.values(k.hand), ...Object.values(k.cam)].every(Number.isFinite);
test("間隔為零、負數或無效時，手部與鏡頭位置仍有效", async () => {
  const { k, p } = await make(); for (const dt of [0, -0.004, NaN, 1e-9]) { k.update(p, 0.3, 0.1, dt, false); expect(sane(k)).toBe(true); } for (let i = 0; i < 30; i++) k.update(p, i * 0.05, 0, 1 / 60, i % 2 > 0); expect(sane(k)).toBe(true); expect(Math.abs(k.hand.x)).toBeLessThan(0.3);
});
test("已混入無效數值時，下一幀自動復原", async () => {
  const { k, p } = await make(); k.swayX.x = k.swayX.v = NaN; k.dip.v = Infinity; k.yaw = NaN; k.update(p, 0, 0, 1 / 60, false); expect(sane(k)).toBe(true);
});
