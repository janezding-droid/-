import { agents } from "../config/agents";
import { V } from "../config/maps";
export type { V };
export type Action = "A" | "B" | "D" | "F" | "Q" | "E" | "R";
export const actions: Action[] = ["A", "B", "D", "F", "Q", "E", "R"];
export type Input = { x: number; z: number; yaw: number; pitch: number; act?: Action; jump?: boolean; buy?: number; use?: boolean; seq?: number };
export const empty = (yaw = 0): Input => ({ x: 0, z: 0, yaw, pitch: 0 });
export const EYE = 1.55;
/** 整場累積的個人統計；src 依序為普攻、Q、E、R、其他（反傷、改裝） */
export const stats = () => ({ dmg: 0, taken: 0, soak: 0, heal: 0, deaths: 0, assist: 0, shot: 0, hit: 0, head: 0, parry: 0, stop: 0, loot: 0, save: 0, streak: 0, best: 0, time: 0, move: 0, plant: 0, defuse: 0, lone: 0, src: [0, 0, 0, 0, 0], cast: [0, 0, 0] });
export type Stats = ReturnType<typeof stats>;
export function player(id: number, a: number, gold: number, bot = true) {
  const team = id % 2, hp = agents[a].hp;
  return {
    id, team, a, gold, bot, hp, max: hp,
    x: 0, y: 0, z: team ? -46 : 46, vx: 0, vy: 0, vz: 0, ground: true, jumps: 0,
    yaw: team ? Math.PI : 0, pitch: 0,
    dead: 0, deaths: 0, kills: 0, score: 0, bag: 0, bar: 0,
    history: [] as { from: number; key: string; n: number; tick: number }[],
    mods: [] as number[], offer: [] as number[], free: 1,
    combo: 0, stage: 0, ack: 0, name: "", st: stats(),
    cd: { A: 0, B: 0, D: 0, Q: 0, E: 0, R: agents[a].skills.R.cd, aegis: 0 },
    t: { safe: 0, jam: 0, lock: 0, block: 0, counter: 0, dodge: 0, air: 0, mute: 0, weak: 0, bleed: 0, shield: 0, speed: 0, slow: 0, buff: 0, root: 0, blind: 0, mark: 0, cloak: 0, seal: 0, rush: 0, hit: 0, combat: 0, charge: 0, coyote: 0, chain: 0, icd: 0, ward: 0, bind: 0, chill: 0, tag: 0, haste: 0, frenzy: 0, swift: 0, halo: 0, stream: 0, hooked: 0, prey: 0, wet: 0, scout: 0, spin: 0,
      // 通用狀態：顯形、中毒、死期、禁步、封印 E 與 R、著火
      seen: 0, poison: 0, doom: 0, nododge: 0, gag: 0, burn: 0,
      // 街區特務：可再按一次的時限、蓄勢、固守、舉盾、引導、逆流架勢、急流、雙刀、玉片、玉碎、分魂、戍堡、受戍令增益、帥令、獵徑、空手、星光、岳勢
      again: 0, steady: 0, brace: 0, carry: 0, channel: 0, stance: 0, flow: 0, twin: 0, jade: 0, vow: 0, bond: 0, rally: 0, orders: 0, decree: 0, hunt: 0, bare: 0, star: 0, rage: 0, fetter: 0 },
    shield: 0, frost: 0, halo: -1, prey: -1, armor: 0, weapon: 0, load: 0, orb: 0, use: false, bleed: 0, buffer: "" as Action | "", ttl: 0, anim: "", intent: "", assist: {} as Record<number, number>,
    /** gauge：各特務被動的累積量；doom：死期層數；again：可再按一次的按鍵；by：各狀態由誰施加；heed：已響應帥令的隊友；once：本回合用過的一次性效果；chip：玉片承受的小傷害；mem：被動記住的對象 */
    gauge: 0, doom: 0, again: "" as "" | "Q" | "E" | "R", by: {} as Record<string, number>, heed: 0, once: 0, chip: 0, mem: -1,
  };
}
export type P = ReturnType<typeof player>;
export type Effect = V & {
  owner: number; kind: string; yaw: number; pitch: number; time: number; life: number; r: number; damage: number; b: boolean;
  speed: number; hp: number; stage: number; hits: number[]; wait: number; period: number; vy: number;
};
export type Event = V & { kind: string; id: number; target: number; n: number; seq: number; source: string; tick: number };
export const dist = (a: V, b: V) => Math.hypot(b.x - a.x, b.z - a.z);
export const dist3 = (a: V, b: V) => Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);
export const angle = (a: { x: number; z: number }, b: { x: number; z: number }) => Math.atan2(b.x - a.x, a.z - b.z);
export const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
/** 視線方向：pitch 向上為正 */
export const dir = (yaw: number, pitch = 0): V => ({ x: Math.sin(yaw) * Math.cos(pitch), y: Math.sin(pitch), z: -Math.cos(yaw) * Math.cos(pitch) });
export const offset = (a: V, yaw: number, d: number, pitch = 0): V => { const v = dir(yaw, pitch); return { x: a.x + v.x * d, y: a.y + v.y * d, z: a.z + v.z * d }; };
export const eye = (p: V): V => ({ x: p.x, y: p.y + EYE, z: p.z });
export const chest = (p: V): V => ({ x: p.x, y: p.y + 1.1, z: p.z });
export const lift = (a: V, b: V) => Math.atan2(b.y - a.y, dist(a, b));
/** 點到線段的水平距離與沿線比例；線段以中心、方向、半長表示 */
export function along(v: V, c: { x: number; z: number; yaw: number }, half: number) {
  const x = Math.sin(c.yaw), z = -Math.cos(c.yaw), u = Math.max(-half, Math.min(half, (v.x - c.x) * x + (v.z - c.z) * z)); return { u, d: Math.hypot(v.x - c.x - x * u, v.z - c.z - z * u) };
}
/** 點到角色膠囊體中軸的距離 */
export const body = (p: V, v: V) => Math.hypot(v.x - p.x, v.z - p.z, v.y - Math.max(p.y + 0.3, Math.min(p.y + 1.55, v.y)));
export const near = <T extends V>(p: V, list: T[]) => list.reduce<T | undefined>((m, v) => (!m || dist3(p, v) < dist3(p, m) ? v : m), undefined);
