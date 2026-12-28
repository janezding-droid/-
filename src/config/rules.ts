export const rules = {
  hz: 60, rounds: 5, duration: 110, prep: 8, break: 4, size: 3, bots: 5, gold: 0,
  respawn: 4, increment: 3, ttk: 1,
  lootEvery: 7, firstLoot: 7, maxLoot: 12, tiers: [100, 200, 350], weights: [0.58, 0.88],
  rotate: 30, extract: 2.6, radius: 3, decay: 0.22, pickup: 2.1, magnet: 1.5,
  med: 70, medEvery: 14, buffer: 0.18, quick: false, ai: 2, std: false,
  /** 排位賽：每個座位的積分（真人為本人積分，AI 為所屬階級），空陣列表示不是排位 */
  elo: [] as number[],
  attackRevive: 5, suddenDeath: 18, protection: 2, bounty: 50, salvage: 40,
  extra: 250, maxMods: 6,
  block: 0.5, blockCD: 2.8, counter: 1, dodge: 0.2, dodgeSpeed: 17, dodgeCD: 3.2,
  chargePerDamage: 0.025, seed: 1663, snapshotHz: 12, goal: 0, recoverDrops: true,
  /** 練習場：沒有回合勝負與時間 */
  range: false,
  core: false, map: "arena" as "arena" | "forge" | "citadel", swap: 3, win: 4, plant: 3.5, defuse: 6, fuse: 38, power: 0.667, vital: 1, mend: 1,
  gravity: 21, jump: 7.4, sprint: 1.18, combat: 2.4, head: 1.4,
};
export const sprint = { rounds: 3, duration: 85, prep: 7, gold: 200, size: 2, quick: true };
export type Rules = typeof rules;
export const reviveTime = (n: number, r = rules) => r.respawn + Math.max(0, n - 1) * r.increment;
