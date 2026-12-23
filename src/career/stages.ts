import { rules, Rules } from "../config/rules";
import type { Game } from "../core/game";
import { grade } from "./profile";
type Goal = { text: string; ok: (g: Game, id: number) => boolean };
export type Stage = { name: string; brief: string; size: number; ai: number; rounds: number; duration: number; rule?: Partial<Rules>; allies?: number[]; foes?: number[]; goals: [Goal, Goal] };
const kills = (n: number): Goal => ({ text: `擊倒 ${n} 名敵人`, ok: (g, i) => g.ps[i].kills >= n }), bank = (n: number): Goal => ({ text: `親手交付 ${n} 分`, ok: (g, i) => g.ps[i].score >= n }), parry = (n: number): Goal => ({ text: `彈反 ${n} 次`, ok: (g, i) => g.ps[i].st.parry >= n });
const lives = (n: number): Goal => ({ text: `陣亡不超過 ${n} 次`, ok: (g, i) => g.ps[i].st.deaths <= n }), lead = (n: number): Goal => ({ text: `領先 ${n} 分以上`, ok: (g, i) => g.scores[g.ps[i].team] - g.scores[1 - g.ps[i].team] >= n }), score = (n: number): Goal => ({ text: `單場評分 ${n}`, ok: (g, i) => grade(g.ps[i], g) >= n }), stop = (n: number): Goal => ({ text: `攔下 ${n} 名攜寶者`, ok: (g, i) => g.ps[i].st.stop >= n }), assist = (n: number): Goal => ({ text: `助攻 ${n} 次`, ok: (g, i) => g.ps[i].st.assist >= n }), streak = (n: number): Goal => ({ text: `連續擊倒 ${n} 人`, ok: (g, i) => g.ps[i].st.best >= n });
/** 十五關生涯。每關三顆星：獲勝，加上兩個目標。上一關獲勝後解鎖下一關。 */
export const stages: Stage[] = [
  { name: "初入英昊城", brief: "一對一，熟悉奪寶與交付。", size: 1, ai: 0, rounds: 1, duration: 90, foes: [3], goals: [bank(200), lives(2)] },
  { name: "夜市搭檔", brief: "和隊友在巷弄間推進。", size: 2, ai: 0, rounds: 1, duration: 100, goals: [kills(2), bank(300)] },
  { name: "金光一瞬", brief: "敵方都是近戰，看準金光彈反。", size: 2, ai: 0, rounds: 1, duration: 100, foes: [0, 1], goals: [parry(3), kills(3)] },
  { name: "東廊狙擊線", brief: "重弩守住高台，善用掩體接近。", size: 2, ai: 1, rounds: 1, duration: 110, foes: [2, 4], goals: [kills(3), lives(3)] },
  { name: "攜寶者獵場", brief: "撤離點頻繁轉移，盯緊攜寶的敵人。", size: 3, ai: 1, rounds: 1, duration: 110, rule: { rotate: 16 }, goals: [stop(2), lead(300)] },
  { name: "中庭爭奪", brief: "完整四局，考驗攻守輪替。", size: 3, ai: 1, rounds: 2, duration: 100, goals: [bank(900), score(55)] },
  { name: "輕功試煉", brief: "低重力，高台與屋頂任你飛躍。", size: 3, ai: 1, rounds: 1, duration: 110, rule: { gravity: 12 }, goals: [kills(5), bank(600)] },
  { name: "以一當千", brief: "敵人多一人。", size: 3, ai: 0, rounds: 1, duration: 120, rule: { bots: 4 }, goals: [kills(6), lives(3)] },
  { name: "金庫大開", brief: "寶物滿地，比誰搬得快。", size: 4, ai: 1, rounds: 1, duration: 110, rule: { lootEvery: 3, firstLoot: 11, maxLoot: 13 }, goals: [bank(1500), lead(800)] },
  { name: "雙塔夾擊", brief: "高手登場，先找掩體再出手。", size: 2, ai: 2, rounds: 1, duration: 110, foes: [2, 5], goals: [kills(3), score(55)] },
  { name: "鐵壁方陣", brief: "敵方重裝齊聚，靠控場撕開缺口。", size: 3, ai: 2, rounds: 1, duration: 120, foes: [1, 3, 5], goals: [assist(3), stop(2)] },
  { name: "疾風殘局", brief: "每局只有 60 秒。", size: 3, ai: 2, rounds: 2, duration: 60, goals: [bank(700), streak(3)] },
  { name: "五人會戰", brief: "首次五對五，團隊勝過單打。", size: 5, ai: 1, rounds: 1, duration: 130, goals: [assist(5), lead(500)] },
  { name: "城主近衛", brief: "五名高手守城，技能冷卻更要精算。", size: 5, ai: 2, rounds: 1, duration: 130, goals: [kills(6), score(60)] },
  { name: "英昊城主", brief: "最終戰。六局五對五，拿下整座城。", size: 5, ai: 2, rounds: 3, duration: 110, goals: [bank(2500), score(65)] },
];
export const stageRules = (s: Stage): Rules => ({ ...rules, quick: true, gold: 100, size: s.size, bots: s.size * 2 - 1, ai: s.ai, rounds: s.rounds, duration: s.duration, prep: 9, ...s.rule });
export const starsOf = (s: Stage, g: Game, id: number) => { const t = g.ps[id].team, win = g.scores[t] > g.scores[1 - t]; return { win, flags: [win, ...s.goals.map((x) => x.ok(g, id))], stars: win ? 1 + s.goals.filter((x) => x.ok(g, id)).length : 0 }; };
