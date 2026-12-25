import type { Game } from "./game";
import { agents } from "../config/agents";
import { P, dir } from "./model";
/** 裳婷的殘影：以效果存在場上，但要讓畫面、名牌、腳步聲、輔助瞄準與 AI 都把它當成本人，
 *  所以在這裡轉成「假玩家」。編號固定為 100＋主人×8＋序號，連線時兩端一致。 */
export type Mirage = P & { sham: true; swing: boolean };
const cache = new WeakMap<Game, { map: Map<number, Mirage>; list: Mirage[] }>();
const none: Mirage[] = [];
export function mirages(g: Game): Mirage[] {
  let c = cache.get(g); const own = g.fx.some((f) => f.kind === "echo" && f.life > 0);
  if (!own && !c?.map.size) return none;
  if (!c) cache.set(g, (c = { map: new Map(), list: [] }));
  const live = new Set<number>(); c.list = [];
  for (const f of g.fx) {
    if (f.kind !== "echo" || f.life <= 0) continue; const p = g.ps[f.owner], id = 100 + p.id * 8 + f.stage; let m = c.map.get(id);
    if (!m) { m = { ...p, id, t: Object.fromEntries(Object.keys(p.t).map((k) => [k, 0])) as P["t"], cd: { ...p.cd }, st: { ...p.st }, assist: {}, history: [], by: {}, sham: true, swing: false }; c.map.set(id, m); }
    const d = dir(f.pitch), v = f.speed;
    Object.assign(m, { team: p.team, a: p.a, name: p.name, hp: p.hp, max: p.max, bag: p.bag, shield: p.shield, weapon: p.weapon, dead: 0, x: f.x, y: f.y, z: f.z, yaw: f.yaw, pitch: 0, vx: d.x * v, vy: 0, vz: d.z * v, ground: true, bar: 0, bot: true, stage: p.stage, swing: f.period > 0 });
    live.add(id); c.list.push(m);
  }
  for (const [id, m] of c.map) if (!live.has(id)) { m.dead = 1; c.map.delete(id); }
  return c.list;
}
/** 場上看起來像玩家的所有人 */
export const crowd = (g: Game): P[] => { const l = mirages(g); return l.length ? [...g.ps, ...l] : g.ps; };
export const pace = (p: P) => agents[p.a].speed;
