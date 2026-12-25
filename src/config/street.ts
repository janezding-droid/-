/** 街區十七位特務（13–29）的設定。agents.ts、core.ts、facts.ts 會把這裡的資料接在原有十三位之後，順序即編號。 */
type Row = { role: string; hp: number; speed: number; passive: string; weapon: string; q: string; e: string; r: string; qcd: number; rcd: number; cast: number; color: string };
const row = (role: string, hp: number, speed: number, passive: string, weapon: string, q: string, e: string, r: string, qcd: number, rcd: number, cast: number, color: string): Row => ({ role, hp, speed, passive, weapon, q, e, r, qcd, rcd, cast, color });
export const FIRST = 13;
export const names = "貫成 峻欽 勁樺 茈菘 鴻罡 緻璞 裳婷 哨虞 哨騎 郡埕 辛符 崇役 鼎渝 彙靈 虹胤 陰嚎 鷹橡".split(" ");
export const roster: Row[] = [
  row("先鋒", 295, 6, "破陣", "破陣撞槌", "蓄馬勢", "連營突擊", "萬騎踏陣", 9, 48, 0.8, "#ffa53a"),
  row("築防", 285, 5.9, "守崖", "斷崖巨盾", "盾擊", "斷崖疊甲", "斷崖崩落", 8, 48, 0.9, "#cfe86a"),
  row("突擊", 300, 5.9, "負山", "負山巨斧", "山腰固守", "負山劈", "負山墜星", 9, 48, 0.8, "#ff8c30"),
  row("控場", 205, 6.7, "滋蔓", "紫藤咒杖", "咒縛", "蔓生", "紫藤鎖獄", 10, 50, 0.9, "#cf74ff"),
  row("突擊", 278, 7.1, "七星步", "天罡棍與拳甲", "天罡掌", "步罡", "天罡北斗", 7, 46, 0.8, "#ffb030"),
  row("支援", 260, 6.5, "琢磨", "璞石巨錘", "玉片", "琢玉", "玉碎", 9, 50, 0.8, "#50f5a8"),
  row("突擊", 232, 7.5, "綾影", "綾羅雙刃", "綾幕", "瞬背刺", "綾羅殘影", 10, 46, 0.7, "#ff4f98"),
  row("偵察", 250, 7, "邊哨", "響哨長弓", "響哨箭", "暗哨", "哨箭連營", 10, 46, 0.9, "#ffd95a"),
  row("支援", 245, 6.6, "戍令", "戍堡號角與馬刀", "衝陣號", "收兵號", "戍堡衝陣", 9, 46, 0.9, "#e8dc50"),
  row("哨衛", 235, 6.7, "列陣", "銳矛陣列", "列矛刺", "號令", "銳矛千列", 6, 48, 0.8, "#ff74b6"),
  row("控場", 220, 6.7, "墨染", "墨符天書", "墨符擲", "改寫", "墨符天書", 9, 48, 0.9, "#7878ff"),
  row("先鋒", 285, 6.1, "霸陣", "帥權杖與霸陣旗", "帥令", "霸陣旗", "霸陣天威", 9, 48, 0.9, "#ffc23a"),
  row("突擊", 235, 7.3, "急流", "急流雙刀", "逆流", "渦旋步", "急流雙刀", 7, 46, 0.7, "#46e0ff"),
  row("支援", 265, 6.7, "擺渡", "冥渡鎖鏈", "鎖魂", "分魂", "冥渡牽魂", 9, 60, 0.9, "#38f0d0"),
  row("哨衛", 265, 6.5, "傳烽", "烽火戰戟", "點烽", "風助火勢", "烽火燎原", 8, 48, 0.8, "#ff6418"),
  row("築防", 300, 5.8, "催命", "巨型喪鐘", "催命鐘", "低鳴", "喪鐘送終", 10, 50, 0.9, "#a06aff"),
  row("哨衛", 255, 6.8, "獵徑", "獵長弓與捕網", "獵網", "捕獸夾", "荒野獵圍", 9, 48, 0.9, "#b4e648"),
];
/** 技能傷害基準：Q、E、R */
export const Qd = [0, 65, 60, 35, 55, 0, 0, 55, 50, 45, 55, 0, 88, 75, 0, 20, 45], Ed = [60, 0, 70, 0, 35, 0, 65, 0, 0, 35, 0, 0, 60, 0, 75, 60, 55], Rd = [45, 120, 180, 175, 40, 60, 0, 85, 0, 210, 130, 140, 28, 0, 100, 120, 155];
export const Ecd = [14, 15, 11, 14, 11, 14, 11, 12, 16, 11, 13, 17, 11, 13, 12, 12, 12], Qcd = [5, 3.5, 4, 4, 3.5, 4, 4.5, 4, 4, 2, 4, 4, 3, 3.5, 3, 4, 4];
/** 可格擋的技能 */
export const parry = { Q: [14, 17, 20, 22, 26], E: [13, 19, 22, 25], R: [] as number[] };
/** 與預設 0.4 秒不同的前搖；和 tools/blender/street_moves.py 的離手時間一致 */
export const winds: Record<string, number> = { "15Q": 0.18, "17E": 0.12, "19E": 0.2, "25Q": 0.1, "25E": 0.12 };
export const throwRange: Record<string, number> = { "14R": 20, "15R": 22, "16E": 15, "16R": 22, "17R": 16, "20E": 8, "23Q": 22, "27Q": 12, "28Q": 10, "29Q": 16, "29E": 8, "29R": 26 };
export const areaOf: Record<string, number> = { "14R": 3.2, "15Q": 4, "15R": 4.5, "16E": 0.8, "16R": 6, "17R": 7, "18R": 12, "20E": 0.8, "21R": 15, "23E": 10, "23Q": 3, "24E": 5, "24R": 7, "27Q": 0.7, "27R": 5.5, "28Q": 6, "29E": 0.8, "29Q": 2.5, "29R": 8 };
/** 大招所需的額外戰績、Q 的價格、平衡係數 */
export const heavy = [1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 2, 1, 1, 1];
export const charge = [200, 200, 200, 250, 200, 200, 200, 250, 200, 150, 250, 250, 200, 250, 150, 250, 200];
export const trim = [1.08, 1.45, 1.33, 1.12, 1.5, 1.5, 1.5, 1.38, 1.47, 1.23, 1.48, 1.2, 1.38, 1.5, 1.21, 0.92, 1.4];
export const gain = [1, 1, 1, 1, 1.1, 1.3, 1.25, 1.45, 1, 1, 1.1, 1, 1, 1, 1, 1, 1.45];
export const marks: Record<number, { head?: number; gap?: number; hit?: number }> = { 16: { gap: 1.15 }, 20: { head: 1.45, gap: 1.1 }, 21: { gap: 1.32 }, 23: { gap: 1.32 }, 24: { gap: 1.15 }, 28: { gap: 1.15 }, 29: { head: 1.45, gap: 1.1 } };
/** 技能的固定數值，模擬與資料卡共用 */
export const K = {
  steady: 2.5, dash1: 12, dash2: 7, again: 0.4, hoof: 22, hooves: 5,
  aegis: 320, hold: 4, brunt: 60, refund: 5, mesa: 2.5, mesaLife: 10,
  rage: 60, brace: 1.2, cleft: 10, axe: 3,
  poison: 5, fog: 4, thorn: 90,
  steps: 3, step: 6, seven: 60,
  jade: 50, jadeLife: 8, chip: 60, screen: 180, shard: 24, vow: 5,
  echo: 4, silk: 12, back: 2.5, shades: 4.5,
  chirp: 9, sentry: 7, volley: 30, perch: 18,
  march: 4, camp: 6, rally: 4,
  spears: 4, spear: 12,
  ink: 7, rewrite: 2, veil: 10, inkguard: 50, blot: 0.5, reclaim: 6, sense: 18, gag: 5,
  decree: 25, banner: 7, reign: 5,
  flow: 35, stance: 0.7, twin: 5,
  soul: 12, bond: 5, rite: 3,
  beacons: 3, link: 14,
  bell: 8, knell: 3, toll: 45,
  net: 12, ring: 4,
};
