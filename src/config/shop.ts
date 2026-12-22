import type { P } from "../core/model";
import type { Rules } from "./rules";
export const shop = ["勇武印記", "禦守微章", "疾行護靴", "符文核心"];
export const prices = [200, 300];
export const mods = (p: P, attack: number) => {
  const [d, h, m, c] = p.team === attack ? p.items : [0, 0, 0, 0];
  return {
    damage: 1 + 0.05 * d,
    hp: 1 + 0.06 * h,
    speed: 1 + 0.04 * m,
    dodge: [1, 0.92, 0.85][m],
    cd: 1 - 0.06 * c,
    window: c ? 0.15 : 0,
    heal: c === 2 ? 20 : 0,
  };
};
export function buy(p: P, i: number, r: Rules, attack: number, phase: string) {
  const l = p.items[i];
  if (
    phase !== "prep" ||
    p.team !== attack ||
    !Number.isInteger(l) ||
    l >= 2 ||
    p.gold < prices[l] ||
    (!l && p.items.filter(Boolean).length >= r.slots) ||
    (1 + p.items.reduce((s, x) => s + x, 0)) * 0.05 > r.cap + 1e-7
  )
    return false;
  p.gold -= prices[l];
  p.items[i]++;
  return true;
}
