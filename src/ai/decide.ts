import type { Game } from "../core/game";
import type { Input, P } from "../core/model";
import { LAG } from "../config/ai";
import { lvOf, think, trial } from "./brain";
import { duel, memory } from "./ranks/duel";
/** 八階 AI 的入口。think() 負責走位、採買、地圖戰術，duel() 依階級加上瞄準、接技、攻防節奏與隊伍配合。
 *  每一刻形成的指令都要排隊 0.15 秒才會送進遊戲，任何一階都不能更快。 */
export class Motor {
  private fifo: { at: number; input: Input }[] = [];
  private last = -1;
  pending() { return this.fifo.map((item) => item.input); }
  push(tick: number, hz: number, order: Input, still: Input) {
    // 重生或換局造成跳刻時，舊指令全部作廢
    if (this.last + 1 !== tick) this.fifo = [];
    this.last = tick; this.fifo.push({ at: tick + Math.ceil(LAG * hz), input: { ...order } });
    return this.fifo[0].at <= tick ? this.fifo.shift()!.input : still;
  }
}
type State = { mind: ReturnType<typeof memory>; motor: Motor; last: number; leg: number };
const states = new WeakMap<P, State>();
export function decide(g: Game, p: P): Input {
  const alt = trial.use?.(g, p); if (alt) return alt;
  let s = states.get(p);
  if (!s || s.leg !== g.leg || s.last + 1 !== g.tick) states.set(p, (s = { mind: memory(), motor: new Motor(), last: g.tick, leg: g.leg }));
  s.last = g.tick;
  const input = { ...think(g, p) }, { x, z, act } = input;
  duel(g, p, input, s.mind, s.motor.pending(), lvOf(g, p));
  if (!g.r.core) carry(p, input, { x, z, act }, s.mind.gap);
  return s.motor.push(g.tick, g.r.hz, input, { x: 0, z: 0, yaw: p.yaw, pitch: p.pitch });
}
/** 奪寶：勝負看交付分數，不看擊倒。帶著寶物、去撿寶物或要回血時，腳步照原本的路線走，只有手上照打。 */
const errands = ["撤離", "拾取", "回收", "治療", "護送"];
function carry(p: P, i: Input, was: Pick<Input, "x" | "z" | "act">, gap: number) {
  if (was.act === "F") { i.act = "F"; i.x = was.x; i.z = was.z; return; }
  if (!p.bag && (!errands.includes(p.intent) || gap < 3)) return;
  i.x = was.x; i.z = was.z; if (p.bag && was.act === "D") i.act = "D";
}
