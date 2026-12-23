import type { P } from "../core/model";
/** 戰術改裝：備戰時三選一（首件免費，之後付金幣）。每件都改變玩法，不做純數值加成。 */
export const shop = [
  { name: "裂空彈反", text: "彈反成功時炸開環形衝擊，擊飛四周敵人", icon: "riposte" },
  { name: "殘影步", text: "閃避留下殘影，隨後爆裂並減速追兵", icon: "decoy" },
  { name: "快手交付", text: "交付讀條縮短四成，離圈不再倒退", icon: "extract" },
  { name: "躍空推進", text: "空中可再跳一次", icon: "double" },
  { name: "獵首迴響", text: "擊倒敵人時，Q 與 E 立即就緒", icon: "echo" },
  { name: "噬血刃", text: "普攻傷害的兩成轉為生命", icon: "leech" },
  { name: "過載連鎖", text: "施放技能後，下一擊普攻威力倍增", icon: "overload" },
  { name: "緊急護幕", text: "瀕危時自動展開 80 點護盾（25 秒一次）", icon: "aegis" },
  { name: "磁吸掠奪", text: "拾取範圍加倍，攜寶仍可全速衝刺", icon: "magnet" },
] as const;
export const MOD = { riposte: 0, decoy: 1, extract: 2, double: 3, echo: 4, leech: 5, overload: 6, aegis: 7, magnet: 8 };
export const has = (p: P, m: keyof typeof MOD) => p.mods.includes(MOD[m]);
