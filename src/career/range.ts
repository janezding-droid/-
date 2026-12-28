import { eloOf, levels } from "../config/ai";
import { agents, gait, LOAD } from "../config/agents";
import { coreRules, formats, plate } from "../config/core";
import { rules } from "../config/rules";
import { nodes, travel } from "../ai/path";
import { Game } from "../core/game";
import { angle, dist, empty, type Input, type P, type V } from "../core/model";
import { floorAt } from "../core/world";
import book from "../config/combos.json";
/** 練習場：核心死鬥的數值，場地用要塞的長走道。沒有回合與勝負，不計入任何紀錄。
 *  0 號是玩家，單數座位是標靶或對手，其餘雙數座位停用。 */
export const modes = [
  { id: "combo", name: "接技", text: "照著建議路線接招，看總傷害與連段時間" },
  { id: "still", name: "固定靶", text: "標靶站著不動，選距離練準度與測傷害" },
  { id: "move", name: "移動靶", text: "標靶左右跑動，可加上跳躍與閃避" },
  { id: "multi", name: "多靶", text: "多個標靶站在一起，測範圍技能" },
  { id: "react", name: "反應靶", text: "60 秒內打中越多越好，打中就換位置" },
  { id: "guard", name: "格擋", text: "對手不時出手，看準金光格擋" },
  { id: "duel", name: "人機對練", text: "選難度與人數，倒下後兩秒再來" },
] as const;
export type Mode = (typeof modes)[number]["id"];
export type Setting = { mode: Mode; far: number; n: number; /** 人機對練的對手人數 */ foes: number; pace: number; hop: boolean; dummy: number; ai: number; free: boolean; real: boolean; armor: number; weapon: number; safe: boolean; route: number };
export const FAR = [3, 5, 10, 15, 20, 25];
const base: Setting = { mode: "combo", far: 10, n: 3, foes: 1, pace: 1, hop: false, dummy: 0, ai: 2, free: false, real: false, armor: 0, weapon: 0, safe: false, route: 0 };
const whole = (v: unknown, lo: number, hi: number, d: number) => (Number.isInteger(v) && (v as number) >= lo && (v as number) <= hi ? (v as number) : d);
/** 讀回存下的設定；欄位壞掉時用預設值 */
export function tidy(v: unknown): Setting {
  const s = (v && typeof v === "object" ? v : {}) as Partial<Setting>;
  return { mode: modes.find((m) => m.id === s.mode)?.id ?? base.mode, far: FAR.includes(s.far as number) ? s.far! : base.far, n: whole(s.n, 1, 5, base.n), foes: whole(s.foes, 1, 5, 1), pace: whole(s.pace, 0, 2, 1), hop: s.hop === true, dummy: whole(s.dummy, 0, agents.length - 1, 0), ai: whole(s.ai, 0, levels.length - 1, 2), free: s.free === true, real: s.real === true, armor: whole(s.armor, 0, 2, 0), weapon: whole(s.weapon, 0, 2, 0), safe: s.safe === true, route: whole(s.route, 0, 1, 0) };
}
/** 走道起點與方向 */
export const lane = { x: -13.38, y: 0, z: -31.91, yaw: 1.178 };
export const REACT_TIME = 60;
/** 建議路線：對站立標靶實際模擬後，傷害最高的打法。k 為按鍵順序，n 為總傷害，t 為秒數 */
export type Route = { k: string; n: number; t: number };
export const routes = (a: number): Route[] => (book as Route[][])[a] ?? [];
const at = (d: number, side: number): V => { const x = lane.x + Math.sin(lane.yaw) * d + Math.cos(lane.yaw) * side, z = lane.z - Math.cos(lane.yaw) * d + Math.sin(lane.yaw) * side; return { x, z, y: floorAt(x, z, 0.4, []) }; };
/** 多靶的站位（往前、往右）：前兩個距離近，範圍技能一次能打到幾個看得出來 */
const flock = [[0, 0], [1.4, 1.6], [1.4, -1.6], [3.4, 0.2], [-1.2, 3.2]];
export class Range {
  /** 停手多久算一段連段結束（秒） */ static GAP = 2.2;
  run = { n: 0, hits: 0, from: 0, last: -9999, top: 0, keys: "" }; best = 0; prior: Range["run"] | undefined;
  /** 本次練習的累計：依來源的傷害、被護甲護盾擋下的量 */ sum = { src: [0, 0, 0, 0, 0], soak: 0 };
  step = 0; done = false; /** 剛完成一次建議路線的時刻 */ cleared = -9999; clears = 0;
  trial = { on: false, t: 0, n: 0, last: 0, over: false, score: 0, acc: 0 }; shots = { shot: 0, hit: 0, head: 0 }; guard = { try: 0, ok: 0 }; score = { win: 0, loss: 0 };
  private wait = new Map<number, number>(); private anchor = new Map<number, V>(); private way = new Map<number, number>(); private seq = 0; private was = { dmg: 0, src: [0, 0, 0, 0, 0], soak: 0, shot: 0, hit: 0, head: 0, parry: 0 }; private buf = ""; private ttl = 0; private beat = 0;
  constructor(public g: Game, public s: Setting) { this.setup(); }
  static make(hero: number, s: Setting, seed = 1) { const g = new Game({ ...rules, ...coreRules, ...formats.core4, map: "citadel", size: 5, bots: 0, range: true, seed, ai: s.ai }, [hero, ...Array(9).fill(s.dummy)], 10); g.fx = []; g.phase = "play"; g.core.st = ""; g.core.by = -1; return new Range(g, s); }
  get me() { return this.g.ps[0]; } get melee() { return !gait[this.me.a].speed; }
  get foes() { return this.g.ps.filter((p) => p.id % 2 === 1 && (p.id - 1) / 2 < this.count); }
  get count() { return this.s.mode === "duel" ? this.s.foes : this.s.mode === "move" || this.s.mode === "multi" ? this.s.n : 1; }
  get route(): Route | undefined { const l = routes(this.me.a); return l[Math.min(this.s.route, l.length - 1)]; }
  /** 這一段連段能不能算進個人最佳：限接技模式、一般武器、正常冷卻、標靶無護甲 */
  get fair() { return this.s.mode === "combo" && !this.s.free && !this.s.weapon && !this.s.armor && !this.s.real; }
  get acc() { return this.shots.shot ? Math.min(1, this.shots.hit / this.shots.shot) : 0; }
  /** 換模式或設定後重新佈置，統計歸零。特務與標靶的角色不在這裡換，那要重新載入模型 */
  setup() {
    const g = this.g, p = this.me; g.fx = []; g.loot = []; g.r.ai = this.s.ai; g.r.elo = this.s.mode === "duel" ? g.ps.map((q) => (q.id % 2 ? eloOf(this.s.ai) : 0)) : [];
    this.run = { n: 0, hits: 0, from: 0, last: -9999, top: 0, keys: "" }; this.prior = undefined; this.best = 0; this.sum = { src: [0, 0, 0, 0, 0], soak: 0 }; this.step = 0; this.done = false; this.cleared = -9999; this.clears = 0; this.trial = { on: false, t: 0, n: 0, last: 0, over: false, score: 0, acc: 0 }; this.shots = { shot: 0, hit: 0, head: 0 }; this.guard = { try: 0, ok: 0 }; this.score = { win: 0, loss: 0 };
    this.wait.clear(); this.anchor.clear(); this.way.clear(); this.beat = 0; this.buf = ""; this.ttl = 0;
    this.home(); for (const q of g.ps) if (q !== p) this.park(q); for (const q of this.foes) this.arrive(q); this.sync();
  }
  /** 玩家回到走道起點 */
  home() { const g = this.g, p = this.me; g.respawn(p, true); Object.assign(p, { ...at(0, 0), yaw: lane.yaw, pitch: 0, bot: false, dead: 0 }); this.kit(p, this.s.weapon, 0); p.orb = this.s.mode === "duel" ? 0 : 9; if (this.s.mode === "duel") p.t.safe = 1.5; }
  private kit(p: P, weapon: number, armor: number) { p.weapon = weapon; p.armor = armor ? plate[armor] : 0; p.load = LOAD; }
  private park(q: P) { q.dead = -1; q.bot = false; q.x = 60 + q.id; q.y = -40; q.z = 60; q.vx = q.vy = q.vz = 0; }
  /** 標靶就位：依模式決定站哪裡 */
  private arrive(q: P) {
    const g = this.g, j = (q.id - 1) / 2, m = this.s.mode, d = this.melee ? 2.2 : 7; g.respawn(q, true); q.name = ""; this.kit(q, m === "duel" ? this.s.weapon : 0, this.s.armor); if (m === "duel") q.orb = 0;
    let v = m === "combo" ? at(d, 0) : m === "guard" ? at(2.4, 0) : m === "move" ? at((this.melee ? 4 : this.s.far) + (j >> 1) * 2.5, (j % 2 ? 1 : -1) * Math.ceil(j / 2) * 2.4) : m === "multi" ? at((this.melee ? 4 : Math.max(6, this.s.far)) + flock[j][0], flock[j][1]) : m === "react" ? this.next() : at(this.s.far, 0);
    if (m === "duel") { const p = this.me, l = nodes.filter((n) => { const x = dist(n, p); return x > 13 && x < 24 && Math.abs(n.y - p.y) < 3 && !g.ps.some((o) => o !== q && !o.dead && dist(o, n) < 2); }); for (let k = 0; k < 12 && l.length; k++) { const n = l[Math.floor(g.rand() * l.length)]; if (travel(n, p) < 40) { v = { x: n.x, y: n.y, z: n.z }; break; } } q.t.safe = 0.6; }
    Object.assign(q, v, { yaw: 0, bot: m === "duel", vx: 0, vy: 0, vz: 0 }); q.yaw = angle(q, this.me); this.anchor.set(q.id, v); this.way.set(q.id, j % 2 ? -1 : 1);
  }
  /** 反應靶的下一個位置：離上一個至少三公尺 */
  private next(): V { const g = this.g, old = this.g.ps[1]; let v = at(8, 0); for (let k = 0; k < 20; k++) { const d = this.melee ? 3 + g.rand() * 7 : 6 + g.rand() * 19; v = at(d, (g.rand() * 2 - 1) * Math.min(5, d * 0.6)); if (dist(v, old) > 3) break; } return v; }
  private sync() { const s = this.me.st; this.was = { dmg: s.dmg, src: [...s.src], soak: this.soaked(), shot: s.shot, hit: s.hit, head: s.head, parry: s.parry }; this.seq = this.g.seq; }
  private soaked() { return this.g.ps.reduce((n, q) => n + (q.id % 2 ? q.st.soak : 0), 0); }
  before(): Record<number, Input> {
    const g = this.g, p = this.me, s = this.s, dt = 1 / g.r.hz, out: Record<number, Input> = {}, idle = (g.tick - this.run.last) / g.r.hz > Range.GAP; g.time = 1; p.gold = 0;
    if (p.dead) { const w = (this.wait.get(0) ?? 2) - dt; this.wait.set(0, w); if (w <= 0) { this.wait.delete(0); this.home(); } }
    else {
      p.load = LOAD; if (s.mode !== "duel" || s.free) p.orb = 9; if (s.mode !== "duel" || s.safe) p.hp = p.max;
      if (s.free || (s.mode === "combo" && idle && !p.t.lock)) for (const k of ["Q", "E", "R"] as const) p.cd[k] = Math.min(p.cd[k], s.free ? 0.15 : 0);
    }
    // 彙靈的大招會叫起停用座位的隊友，過幾秒送回去
    for (const q of g.ps) if (q !== p && q.id % 2 === 0 && !q.dead) { const w = (this.wait.get(q.id) ?? 6) - dt; this.wait.set(q.id, w); if (w <= 0) { this.wait.delete(q.id); this.park(q); } }
    for (const q of this.foes) {
      if (q.dead) { const w = (this.wait.get(q.id) ?? (s.mode === "duel" ? 2 : 1.2)) - dt; this.wait.set(q.id, w); if (w <= 0 && !p.dead) { this.wait.delete(q.id); this.arrive(q); if (s.mode === "duel") p.hp = p.max; } continue; }
      if (s.mode === "duel") { q.load = LOAD; continue; }
      if (!s.real || s.mode === "react" || s.mode === "guard") { q.hp = q.max; if (s.armor && idle) q.armor = plate[s.armor]; }
      const a = this.anchor.get(q.id)!, off = dist(q, a), face = angle(q, p), i = empty(face), rest = g.tick - (q.assist[0] ?? -9999) > g.r.hz * 1.2;
      if (s.mode === "move") {
        const side = (q.x - a.x) * Math.cos(lane.yaw) + (q.z - a.z) * Math.sin(lane.yaw), deep = (q.x - a.x) * Math.sin(lane.yaw) - (q.z - a.z) * Math.cos(lane.yaw); let w = this.way.get(q.id)!;
        if (side > 3.2) w = -1; else if (side < -3.2) w = 1; else if (g.rand() < 0.008 * (s.pace + 1) || (Math.hypot(q.vx, q.vz) < 0.2 && g.rand() < 0.1)) w = -w; this.way.set(q.id, w);
        const v = [0.45, 0.72, 1][s.pace], back = Math.max(-0.5, Math.min(0.5, -deep)); i.x = Math.cos(lane.yaw) * w * v + Math.sin(lane.yaw) * back; i.z = Math.sin(lane.yaw) * w * v - Math.cos(lane.yaw) * back;
        if (s.hop) { if (g.rand() < 0.012) i.jump = true; if (g.rand() < 0.008) i.act = "D"; }
      } else if (s.mode === "guard") {
        const d = dist(q, p), reach = gait[q.a].speed ? 8 : gait[q.a].range * 0.75; if (d > reach) { i.x = Math.sin(face) * 0.7; i.z = -Math.cos(face) * 0.7; } else if ((this.beat -= dt) <= 0 && !q.cd.A && !q.t.lock) { i.act = "A"; this.beat = 1.3 + g.rand() * 1.6; this.guard.try++; }
      } else if (rest && off > 0.35) { const b = angle(q, a), v = Math.min(1, off); i.x = Math.sin(b) * v; i.z = -Math.cos(b) * v; if (off > 9) Object.assign(q, a); }
      out[q.id] = i;
    }
    return out;
  }
  /** 每一刻之後：統計傷害、命中與按鍵順序 */
  after(i: Input) {
    const g = this.g, p = this.me, s = p.st, hz = g.r.hz, soak = this.soaked(), got = Math.max(0, s.dmg - this.was.dmg) + Math.max(0, soak - this.was.soak), hits = g.events.filter((e) => e.seq > this.seq && e.id === 0 && ["hit", "head", "crit", "counter", "burst"].includes(e.kind)).length;
    s.src.forEach((v, k) => (this.sum.src[k] += Math.max(0, v - this.was.src[k]))); this.sum.soak += Math.max(0, soak - this.was.soak);
    if (g.phase !== "play") g.phase = "play";
    // 只收實際放出來的招：緩衝被消耗才算，冷卻中亂按不計
    const had = i.act && (!(this.ttl > 0) || i.act !== "A") ? i.act : this.ttl > 0 ? this.buf : "", fired = !!had && "AQER".includes(had) && p.buffer === "" && !p.ttl && !p.t.scout; this.buf = p.buffer; this.ttl = p.ttl;
    if ((g.tick - this.run.last) / hz > Range.GAP && this.run.n) { this.prior = this.run; this.run = { n: 0, hits: 0, from: 0, last: -9999, top: 0, keys: "" }; this.step = 0; this.done = false; }
    if (fired) {
      if (this.run.keys.length < 24) this.run.keys += had; const r = this.route;
      if (r && !this.done) { if (had === r.k[this.step]) this.step++; else if (had !== "A") this.step = had === r.k[0] ? 1 : 0; if (this.step >= r.k.length) { this.done = true; this.clears++; this.cleared = g.tick; } }
      if (!this.run.n) this.run.last = g.tick;
    } else if (!this.run.n && this.run.keys && (g.tick - this.run.last) / hz > Range.GAP) { this.run.keys = ""; this.step = 0; this.done = false; }
    if (got > 0) { const r = this.run; if (!r.n) r.from = g.tick; r.n += got; r.last = g.tick; r.top = Math.max(r.top, got); this.best = Math.max(this.best, r.n); }
    this.run.hits += hits;
    this.shots.shot += s.shot - this.was.shot; this.shots.hit += s.hit - this.was.hit; this.shots.head += s.head - this.was.head; this.guard.ok += s.parry - this.was.parry;
    for (const e of g.events) if (e.seq > this.seq && e.kind === "kill" && this.s.mode === "duel") { if (e.target === 0) this.score.loss++; else if (e.id === 0) this.score.win++; }
    if (this.s.mode === "react") {
      const t = this.trial; if (t.over) t.last += 1 / hz;
      if (hits && got > 0 && (!t.over || t.last > 2.5)) { if (!t.on) { this.trial = { on: true, t: REACT_TIME, n: 0, last: 0, over: false, score: 0, acc: 0 }; this.shots = { shot: 1, hit: 1, head: 0 }; } this.trial.n++; const q = g.ps[1], v = this.next(); g.respawn(q, true); Object.assign(q, v, { bot: false, yaw: angle(v, p) }); this.anchor.set(1, v); }
      const n = this.trial; if (n.on && (n.t -= 1 / hz) <= 0) this.trial = { on: false, t: 0, n: n.n, last: 0, over: true, score: n.n, acc: this.acc };
    }
    this.sync(); return false;
  }
  /** 目前連段的秒數與每秒傷害 */
  get flow() { const r = this.run.n ? this.run : this.prior ?? this.run, t = Math.max(0, r.last - r.from) / this.g.r.hz; return { ...r, t, dps: t > 0.4 ? r.n / t : r.n, live: !!this.run.n }; }
}
