import { agents } from "../config/agents";
import { Game } from "../core/game";
import { Input, P, empty, Effect } from "../core/model";
import { coreRules, formats, gain, trim } from "../config/core";
import { rules } from "../config/rules";
import { ramps, solids, useMap } from "../config/maps";
gain.fill(1); trim.fill(1);
// 把要塞的障礙全部移除，只留地板，當作淨空的測試場
useMap("citadel"); solids.splice(0, solids.length, { x: 0, z: 0, w: 50, h: 50, b: -1, t: 0, k: "ground" }); ramps.splice(0); useMap("forge"); useMap("citadel");
/** 兩隊各兩人；0 與 2 為甲隊，1 與 3 為乙隊，2 與 3 預設已倒地。相距三公尺面對面 */
export const field = (a: number, b = 1, c = 9, d = 3) => {
  const g = new Game({ ...rules, ...coreRules, ...formats.core4, map: "citadel", size: 2, bots: 0, seed: 3 }, [a, b, c, d], 4); g.phase = "play"; g.time = 9999; g.fx = [];
  const x = 0, z = 20; g.ps.forEach((p, i) => { Object.assign(p, { x: x + (i > 1 ? 4 : 0), y: 0, z: z - (i % 2 ? 3 : 0), ground: true, yaw: i % 2 ? Math.PI : 0, pitch: 0 }); p.load = 3; p.orb = 9; p.t.safe = 0; }); g.ps[2].dead = g.ps[3].dead = -1;
  const [p, q, m, n] = g.ps; return { g, p, q, m, n, run: (sec: number, i: Partial<Input> = {}, j: Partial<Input> = {}, k: Partial<Input> = {}) => { for (let l = 0; l < Math.round(sec * 60); l++) g.step({ 0: { ...empty(p.yaw), pitch: p.pitch, ...i }, 1: { ...empty(q.yaw), pitch: q.pitch, ...j }, 2: { ...empty(m.yaw), pitch: m.pitch, ...k } }); } };
};
export const tough = (q: P) => { q.hp = q.max = 99999; };
/** 直接在場上放一個效果 */
export const put = (g: Game, p: P, kind: string, x: number, z: number, hp: number): Effect => { const f: Effect = { kind, x, y: 0, z, yaw: 0, pitch: 0, r: 0.6, life: 30, damage: 0, b: false, speed: 0, owner: p.id, hp, hits: [], stage: 0, time: 0, wait: 0, period: 0, vy: 0 }; g.fx.push(f); return f; };
/** 設定檔裡的技能傷害；平衡調整後測試不必跟著改數字 */
export const dmg = (a: number, k: "Q" | "E" | "R", n = 1) => Math.round(agents[a].skills[k].damage * n);
