/** 三種難度都保留人類式的失誤：反應延遲、瞄準飄移、停火空檔、漏擋。沒有任何一級會完美瞄準或必定彈反。 */
export const levels = [
  { name: "新手", sway: 0.15, react: 0.85, turn: 4.2, duty: 0.45, block: 0.06, dodge: 0.02, lead: 0.3, skill: 7, cover: 0, note: "反應慢、常射偏，適合熟悉操作" },
  { name: "標準", sway: 0.092, react: 0.5, turn: 6.5, duty: 0.68, block: 0.18, dodge: 0.08, lead: 0.6, skill: 3.5, cover: 0.5, note: "會配合技能與掩體，仍會失誤" },
  { name: "高手", sway: 0.068, react: 0.38, turn: 8, duty: 0.8, block: 0.28, dodge: 0.16, lead: 0.8, skill: 1.8, cover: 1, note: "走位積極、會留大招，但打得贏" },
];
