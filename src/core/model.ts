import { agents } from "../config/agents";
import { point, V } from "../config/maps";
export type Action = "A" | "B" | "D" | "F" | "Q" | "E" | "R";
export type Input = {
  x: number;
  z: number;
  yaw: number;
  act?: Action;
  buy?: number;
  range?: number;
};
export const empty = (yaw = 0): Input => ({ x: 0, z: 0, yaw });
export function player(id: number, a: number, gold: number, bot = true) {
  let team = id % 2,
    hp = agents[a].hp;
  return {
    id,
    team,
    a,
    gold,
    bot,
    hp,
    max: hp,
    ...point((Math.floor(id / 2) - 1) * 5, team ? -14 : 14),
    yaw: team ? Math.PI : 0,
    vx: 0,
    vz: 0,
    dead: 0,
    deaths: 0,
    history: [] as { from: number; key: string; n: number; tick: number }[],
    kills: 0,
    score: 0,
    bag: 0,
    bar: 0,
    items: [0, 0, 0, 0],
    cd: { A: 0, B: 0, D: 0, Q: 0, E: 0, R: agents[a].skills.R.cd },
    t: {
      safe: 0,
      jam: 0,
      lock: 0,
      block: 0,
      counter: 0,
      dodge: 0,
      air: 0,
      mute: 0,
      weak: 0,
      bleed: 0,
      shield: 0,
      speed: 0,
      slow: 0,
      buff: 0,
      hit: 0,
    },
    shield: 0,
    bleed: 0,
    buffer: "" as Action | "",
    ttl: 0,
    anim: "Idle",
    intent: "",
    assist: {} as Record<number, number>,
    range: 8,
  };
}
export type P = ReturnType<typeof player>;
export type Effect = V & {
  owner: number;
  kind: string;
  yaw: number;
  time: number;
  life: number;
  r: number;
  damage: number;
  b: boolean;
  speed: number;
  hp: number;
  stage: number;
  hits: number[];
  wait: number;
  period: number;
};
export type Event = V & {
  kind: string;
  id: number;
  target: number;
  n: number;
  seq: number;
  source: string;
  tick: number;
};
export const dist = (a: V, b: V) => Math.hypot(b.x - a.x, b.z - a.z);
export const angle = (a: V, b: V) => Math.atan2(b.x - a.x, a.z - b.z);
export const offset = (a: V, yaw: number, d: number) =>
  point(a.x + Math.sin(yaw) * d, a.z - Math.cos(yaw) * d);
export const clamp = (v: number, m = 16.5) => Math.min(m, Math.max(-m, v));
export const near = <T extends V>(p: V, list: T[]) =>
  list.sort((a, b) => dist(p, a) - dist(p, b))[0] as T | undefined;
