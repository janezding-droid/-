export const names =
  "右鋭 鑫鎧 衛亭 城礫 釋弘 雨槐 炳漢 雁序 彥帛 盟煦 官儀 勇智 凱輒".split(" ");
const roster: [
  string,
  number,
  number,
  string,
  string,
  number,
  number,
  string,
  string,
  string,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  string,
][] = [
  [
    "突擊",
    240,
    7.5,
    "弒王徽記",
    "騎士長劍",
    45,
    3.3,
    "深紅噬魂長鞭",
    "血齒旋風環",
    "血色連斬劍氣",
    7,
    8,
    40,
    0.7,
    55,
    40,
    155,
    "#ff4768",
  ],
  [
    "先鋒",
    290,
    5.8,
    "禦守胸甲",
    "鐵鏈流星錘",
    38,
    3.8,
    "永恆護衛劍陣",
    "鐵壁山崩",
    "破城星墜",
    10,
    8,
    45,
    0.8,
    0,
    52,
    115,
    "#ffc459",
  ],
  [
    "哨衛",
    220,
    6.6,
    "砲火聯動",
    "十字重弩砲",
    40,
    18,
    "鋼鐵弩砲陣",
    "連環攻城炸藥桶",
    "屠龍攻城巨弩",
    10,
    8,
    45,
    0.7,
    16,
    65,
    150,
    "#52d8ff",
  ],
  [
    "築防",
    300,
    6.4,
    "不動心印",
    "擲石機巨礫",
    42,
    12,
    "亡者地窟刺陣",
    "熔岩隕石砲",
    "鐵處女萬釘陣",
    9,
    8,
    45,
    0.8,
    55,
    65,
    125,
    "#ff7932",
  ],
  [
    "控場",
    220,
    6.7,
    "回聲餘韻",
    "回聲鐘槌",
    38,
    17,
    "審判天鎖",
    "鎮魂喪鐘",
    "虛空黑洞",
    8,
    9,
    50,
    0.9,
    45,
    65,
    140,
    "#ad77ff",
  ],
  [
    "支援",
    210,
    7,
    "曦光餘澤",
    "曦光聖輪",
    36,
    21,
    "不屈王旗",
    "裁決聖域",
    "永劫靜滯儀",
    9,
    9,
    45,
    0.7,
    0,
    0,
    0,
    "#47fac5",
  ],
  ["突擊", 270, 6.4, "狂戰之心", "熔爐巨鎚", 38, 3.8, "餘燼火環", "焚城躍擊", "熾燼煉獄", 9, 10, 48, 0.8, 60, 85, 95, "#ff6f61"],
  ["偵察", 210, 7.1, "幻影斗篷", "雁翎飛刀", 38, 17, "雁行偵察", "亂羽障", "千雁歸巢", 11, 15, 48, 0.8, 0, 0, 150, "#a4dc4f"],
  ["先鋒", 250, 6.7, "潮汐護體", "澤國長戟", 38, 4.6, "破浪橫掃", "潮湧突刺", "怒潮決堤", 9, 9, 48, 0.9, 60, 65, 130, "#4c86ff"],
  ["支援", 215, 6.8, "聖光餘暉", "日輪法杖", 38, 21, "晨曦閃光", "日冕護佑", "烈日審判", 11, 13, 50, 0.9, 0, 0, 170, "#ffe97a"],
  ["控場", 220, 6.6, "八卦護身", "鎮煞符籙", 38, 17, "縛靈符陣", "移形換影", "封天八卦陣", 11, 11, 50, 0.9, 40, 0, 110, "#ee62ff"],
  ["突擊", 245, 7.2, "孤狼", "破陣騎槍", 38, 5, "孤狼突襲", "狼嚎戰吼", "群狼狩獵", 9, 14, 46, 0.8, 70, 0, 75, "#c3d0e6"],
  ["哨衛", 225, 6.6, "古林之息", "穿林標槍", 40, 18, "荊棘藤網", "林影潛行", "萬木穿心", 11, 15, 48, 0.9, 55, 0, 120, "#37c46a"],
];
/** 普攻節奏：連段的每一擊各有間隔、前搖、傷害。遠程另有彈速、散布與後座。 */
export type Beat = { gap: number; wind: number; damage: number; block: boolean };
const beat = (gap: number, wind: number, damage: number, block = true): Beat => ({ gap, wind, damage, block });
export const gait = [
  { chain: [beat(0.36, 0.13, 25), beat(0.36, 0.13, 25), beat(0.6, 0.22, 44)], range: 3.5, speed: 0, r: 0, recoil: 0.35, sound: "blade" },
  { chain: [beat(0.64, 0.22, 23), beat(0.64, 0.22, 23), beat(1, 0.36, 42, false)], range: 4, speed: 0, r: 0, recoil: 0.6, sound: "mace" },
  { chain: [beat(1.1, 0.03, 60)], range: 75, speed: 88, r: 0.14, recoil: 1, sound: "crossbow" },
  { chain: [beat(0.92, 0.14, 52)], range: 48, speed: 46, r: 0.36, recoil: 0.8, sound: "boulder" },
  { chain: [beat(0.46, 0.05, 22), beat(0.46, 0.05, 22), beat(0.62, 0.12, 34)], range: 32, speed: 40, r: 0.42, recoil: 0.4, sound: "bell" },
  { chain: [beat(0.27, 0.03, 14)], range: 38, speed: 56, r: 0.24, recoil: 0.22, sound: "halo" },
  { chain: [beat(0.56, 0.2, 30), beat(0.56, 0.2, 30), beat(0.86, 0.32, 52, false)], range: 3.9, speed: 0, r: 0, recoil: 0.6, sound: "mace" },
  { chain: [beat(0.24, 0.05, 16), beat(0.42, 0.05, 20)], range: 36, speed: 58, r: 0.16, recoil: 0.25, sound: "feather" },
  { chain: [beat(0.42, 0.16, 27), beat(0.42, 0.16, 27), beat(0.66, 0.24, 44)], range: 4.5, speed: 0, r: 0, recoil: 0.4, sound: "blade" },
  { chain: [beat(0.5, 0.06, 29)], range: 40, speed: 62, r: 0.26, recoil: 0.4, sound: "sun" },
  { chain: [beat(0.42, 0.06, 23)], range: 34, speed: 42, r: 0.34, recoil: 0.3, sound: "paper" },
  { chain: [beat(0.4, 0.14, 26), beat(0.62, 0.2, 44)], range: 5, speed: 0, r: 0, recoil: 0.4, sound: "blade" },
  { chain: [beat(0.82, 0.12, 47)], range: 55, speed: 64, r: 0.18, recoil: 0.8, sound: "spear" },
];
/** 指定落點技能的最大投擲距離（公尺）。 */
/** 遠程普攻的移動散射（弧度，最大偏角）：站定或慢走時完全準確，跑動時全速約 1.9 度，離地再加 1.2 度。準星大小與此一致。 */
export const SPREAD = { from: 1.2, full: 6, move: 0.0332, air: 0.021 };
export const spread = (a: number, vx: number, vz: number, ground: boolean) => (gait[a].speed ? Math.max(0, Math.min(1, (Math.hypot(vx, vz) - SPREAD.from) / (SPREAD.full - SPREAD.from))) * SPREAD.move + (ground ? 0 : SPREAD.air) : 0);
/** 近戰特務 */
export const melee = (a: number) => !gait[a].speed;
export const throwRange: Record<string, number> = { "7E": 30, "7R": 30, "9R": 34, "10Q": 14, "10E": 15, "10R": 24, "12Q": 22, "2E": 24, "3R": 24, "4Q": 26, "4R": 28, "5E": 22, "5R": 20 };
/** 落點半徑，供預覽與預警使用。 */
export const areaOf: Record<string, number> = { "6Q": 6.5, "6R": 4.5, "6E": 4.4, "7E": 4.2, "7R": 5.5, "9E": 8, "9R": 4.6, "10Q": 2.2, "10E": 0.9, "10R": 6.5, "11E": 9, "12Q": 3.6, "1Q": 3.4, "2Q": 0.8, "2E": 4, "3R": 6, "4Q": 4.2, "4R": 6.2, "5Q": 6, "5E": 5.4, "5R": 5.4 };
const parry = { Q: [0, 2, 3, 4, 6, 8, 11], E: [0, 1, 3, 4, 8], R: [11] };
/** 技能傷害基準（核心死鬥的實際數值；奪寶模式另乘 rules.power）與 E 冷卻、Q 連續施放間隔 */
const Qd = [84, 0, 0, 64, 70, 0, 94, 40, 102, 0, 76, 88, 90], Ed = [61, 75, 75, 70, 31, 45, 105, 0, 95, 0, 0, 0, 0], Rd = [300, 193, 60, 175, 216, 0, 32, 336, 220, 248, 210, 95, 193];
export const Ecd = [15, 14, 13, 12, 13, 13, 12, 14, 11, 18, 14, 14, 20], Qcd = [3, 4, 5, 4, 4, 6, 4, 4, 3.5, 4, 4, 3.5, 4];
/** 屠龍攻城巨弩：射擊間隔、可失手次數、軀幹與爆頭傷害 */
export const SIEGE = { gap: 0.22, miss: 5, hit: 46, head: 107 };
/** 每回合最多攜帶的 Q */
export const LOAD = 3;
export const agents = names.map((name, id) => {
  const [role, hp, speed, passive, basic, , , q, e, r, qc, , rc, cast, , , , color] = roster[id], qd = Qd[id], ed = Ed[id], rd = Rd[id], ec = Ecd[id];
  const skill = (k: "Q" | "E" | "R", name: string, cd: number, damage: number, wind = 0.4) => ({ name, cd, damage, blockable: parry[k].includes(id), wind });
  const w = gait[id], span = w.chain.reduce((s, b) => s + b.gap, 0);
  return { name, id, role, hp, speed, passive, color, range: w.range, weapon: basic, dps: Math.round(w.chain.reduce((s, b) => s + b.damage, 0) / span), skills: { Q: skill("Q", q, qc, qd), E: skill("E", e, ec, ed), R: skill("R", r, rc, rd, id === 0 ? 0.3 : id === 2 ? 0.5 : cast) } };
});
