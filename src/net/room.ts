import {
  type Database,
  ref,
  set,
  get,
  onValue,
  onDisconnect,
  remove,
  runTransaction,
} from "firebase/database";
import { Game } from "../core/game";
import { Input, V, actions, dir, player, P, Effect } from "../core/model";
import { steer } from "../core/skills";
import { rules, Rules } from "../config/rules";
import { useMap } from "../config/maps";
import { move } from "../core/move";
import { admit, online, ROOT } from "./cloud";
import { clean } from "../career/profile";
import { seatElo, START } from "../career/ranked";
import { arrange, lineup, Member, Seats, Wish } from "./seats";
/** 房間設定，只有房主能改 */
export type Setup = { mode: string; size: number; ai: number };
/** 本人的排位積分：核心死鬥、奪寶 */
export type Marks = [number, number];
export type Person = { uid: string; name: string; rating: Marks; team: number; hero: number; ready: boolean; host: boolean; me: boolean };
export type State = { code: string; host: boolean; setup: Setup; people: Person[]; me?: Person };
export type Hooks = { change: (s: State) => void; begin: (room: Room) => void; closed: (why: string) => void };
export type Party = { code: string; host: boolean; wish: (w: Partial<Pick<Wish, "hero" | "team" | "ready">>) => void; setup: (s: Setup) => void; start: (r: Rules) => Promise<void>; kick: (uid: string) => void; leave: () => Promise<void> };
/** 房號四位數字：手機可直接用數字鍵盤輸入 */
export const CODE = /^\d{4}$/;
/** 客人自報的積分：格式不對就當作起始分 */
const fair = (v: unknown): Marks => { const l = Array.isArray(v) ? v : [], f = (x: unknown) => (typeof x === "number" && x >= 100 && x <= 4900 ? Math.round(x) : START); return [f(l[0]), f(l[1])]; };
const roll = () => String(crypto.getRandomValues(new Uint32Array(1))[0] % 10000).padStart(4, "0");
/** 建立（code 留空）或加入房間。進房後才選特務與隊伍。 */
export async function connect(config: object, code: string, me: { name: string; rating: Marks; hero: number }, setup: Setup, hooks: Hooks, local?: { db: Database; uid: string }): Promise<Party> {
  if (local) await admit(local); const { db, uid } = local ?? (await online(config)), host = !code, node = (s = "") => ref(db, `${ROOT}/rooms/${code}/${s}`), subs: (() => void)[] = [];
  if (host) {
    let got = false;
    for (let i = 0; i < 24 && !got; i++) { code = roll(); got = (await runTransaction(node("host"), (v) => (v === null ? uid : undefined))).committed; }
    if (!got) throw Error("目前房間過多，請稍後再試");
    await onDisconnect(node()).remove(); await set(node("size"), setup.size);
  } else {
    if (!CODE.test(code)) throw Error("房號是四位數字");
    if (!(await get(node("host"))).exists()) throw Error("找不到這個房間");
    if ((await get(node("roster"))).exists()) throw Error("這個房間已經開戰");
    const size = Number((await get(node("size"))).val()) || 1; if (Object.keys((await get(node("members"))).val() ?? {}).length >= size * 2) throw Error("房間已滿");
  }
  await onDisconnect(node("members/" + uid)).remove();
  await set(node("members/" + uid), { hero: me.hero, joined: Date.now(), name: clean(me.name), rating: Math.round(Math.max(0, Math.min(5000, Math.max(...me.rating)))) });
  let members: Record<string, Member> = {}, wishes: Record<string, Partial<Wish>> = {}, seats: Seats = {}, rule = setup, started = false, gone = false, room: Room | undefined, order: string[] = [], seen = false;
  let mine: Wish = { hero: me.hero, team: -1, ready: false, n: Date.now(), rk: me.rating }, marks: Record<string, Marks> = {};
  await set(node("inputs/" + uid), mine);
  const stop = () => { for (const f of subs.splice(0)) f(); }, close = (why: string) => { if (gone) return; gone = true; stop(); hooks.closed(why); };
  const show = () => {
    if (started || gone) return;
    const people = Object.entries(seats).filter(([u]) => members[u]).map(([u, s]): Person => ({ uid: u, name: clean(String(members[u].name ?? "")) || "無名特務", rating: marks[u] ?? [START, START], team: s.t, hero: s.h, ready: s.ok, host: u === boss, me: u === uid }));
    hooks.change({ code, host, setup: rule, people, me: people.find((p) => p.me) });
  };
  let boss = host ? uid : "";
  /** 房主：重新排座位並公布 */
  const settle = () => { if (!host || started || gone) return; seats = arrange(uid, members, wishes, rule.size, seats); marks = Object.fromEntries(Object.keys(seats).map((u) => [u, fair(wishes[u]?.rk)])); void set(node("lobby"), { setup: rule, seats, marks }); show(); };
  subs.push(onValue(node("members"), (s) => {
    members = s.val() || {};
    if (started) { if (host && room) order.forEach((u, j) => { if (u) room!.game.ps[j].bot = !members[u]; }); return; }
    if (members[uid]) seen = true; else if (seen && !host) return close("你已被房主移出房間");
    if (host) settle(); else show();
  }));
  if (host) subs.push(onValue(node("inputs"), (s) => { if (started) return; const v = s.val() || {}; wishes = { ...v, [uid]: mine }; settle(); }));
  else {
    subs.push(onValue(node("lobby"), (s) => { const v = s.val(); if (!v || started) return; rule = { ...rule, ...v.setup }; seats = v.seats ?? {}; marks = v.marks ?? {}; show(); }));
    subs.push(onValue(node("host"), (s) => { boss = s.val() ?? ""; if (!s.exists()) close("房主已離開，房間關閉"); else show(); }));
  }
  const play = (game: Game) => {
    const id = order.indexOf(uid); room = new Room(game, host, id); order.forEach((u, j) => { if (u) game.ps[j].name = clean(String(members[u]?.name ?? "")); });
    return room;
  };
  subs.push(onValue(node("roster"), (s) => {
    if (!s.exists() || started || host) return;
    started = true; order = s.val().who; if (order.indexOf(uid) < 0) return close("房間已滿");
    const heroes: number[] = s.val().heroes, now = play(new Game({ ...rules, size: order.length / 2, bots: 0 }, heroes.map((h) => (h < 0 ? 0 : h)), heroes.length));
    now.send = (v) => void set(node("inputs/" + uid), v);
    subs.push(onValue(node("state"), (snap) => { if (!snap.exists()) return; const first = !now.target, next = unpack(snap.val(), now.target); if (!next.r) return; now.receive(next); // 第一份必須帶完整規則
      if (first) hooks.begin(now); }));
  }));
  return {
    code, host,
    wish(w) { const s = seats[uid]; mine = { hero: s?.h ?? mine.hero, team: s?.t ?? -1, ready: s?.ok ?? false, ...w, n: mine.n + 1, rk: me.rating }; if (host) { wishes = { ...wishes, [uid]: mine }; settle(); } else void set(node("inputs/" + uid), mine); },
    setup(s) { if (!host || started) return; rule = { ...s, size: Math.max(s.size, Math.ceil(Object.keys(members).length / 2)) }; void set(node("size"), rule.size); settle(); },
    kick(u) { if (host && u !== uid) void remove(node("members/" + u)); },
    async start(r) {
      if (!host || started || !members[uid]) return;
      started = true; const l = lineup(seats, rule.size); order = l.who; await set(node("roster"), l);
      const now = play(new Game({ ...r, size: rule.size, bots: 0, ai: rule.ai, elo: r.std ? seatElo(order.map((u) => (u ? marks[u][r.core ? 0 : 1] : 0))) : [] }, l.heroes, l.heroes.length));
      order.forEach((u, j) => {
        if (!u || u === uid) return;
        subs.push(onValue(node("inputs/" + u), (snap) => {
          const v = snap.val(); if (!v || ![v.x, v.z, v.yaw, v.pitch].every(Number.isFinite)) return;
          const act = actions.find((a) => a === v.act), old = now.pending[j];
          now.pending[j] = { x: Math.max(-1, Math.min(1, v.x)), z: Math.max(-1, Math.min(1, v.z)), yaw: v.yaw, pitch: Math.max(-1.45, Math.min(1.45, v.pitch)), act: act || old?.act, jump: v.jump === true || old?.jump, use: v.use === true };
          now.order(j, v.list, v.total); now.game.ps[j].ack = Number(v.seq) || 0; now.last[j] = now.game.tick;
        }));
      });
      now.send = (v) => void set(node("state"), v); now.guests = () => order.map((u, j) => (u && u !== uid && members[u] ? j : -1)).filter((j) => j >= 0);
      now.send(pack(now.game, true)); hooks.begin(now); // 先送出開場狀態，訪客可與房主同時載入
    },
    async leave() { if (gone) return; gone = true; stop(); await onDisconnect(node(host ? "" : "members/" + uid)).cancel(); await remove(node(host ? "" : "members/" + uid)); },
  };
}
type Spot = V & { seq: number };
const r3 = (v: number) => (Number.isInteger(v) ? v : Math.round(v * 1000) / 1000);
const lean = <T extends object>(o: T) => Object.fromEntries(Object.entries(o).filter(([, v]) => v).map(([k, v]) => [k, typeof v === "number" ? r3(v) : v]));
/** 精簡快照：略去零值計時器與僅房主需要的欄位；規則、統計、逐局資料每秒才附一次。10 人局約省七成流量。 */
export function pack(g: Game, full = true) {
  const ps = g.ps.map((p) => { const { t, cd, assist, buffer, ttl, st, history, max, hp, ...o } = p; void assist; void buffer; void ttl; const c: Record<string, unknown> = { ...o, hp: r3(hp), max, t: lean(t), cd: lean(cd) }; for (const k of ["x", "y", "z", "vx", "vy", "vz", "yaw", "pitch", "dead", "bar", "shield"]) c[k] = r3(c[k] as number); if (p.dead) c.history = history; if (full) c.st = { ...st, ...lean(st), src: st.src.map(Math.round) }; return c; });
  const fx = g.fx.map(({ hits, ...f }) => { void hits; return lean(f); }), { r, legs, events, seed, ...o } = g; void seed;
  return JSON.stringify({ ...o, time: r3(g.time), rotate: r3(g.rotate), spawn: 0, packs: g.packs.map((m) => (m.cd ? 1 : 0)), ps, fx, events: events.filter((e) => g.tick - e.tick < 45).map((e) => ({ ...e, x: r3(e.x), y: r3(e.y), z: r3(e.z) })), ...(full ? { r, legs } : {}) });
}
const zero = { t: player(0, 0, 0).t, cd: Object.fromEntries(Object.keys(player(0, 0, 0).cd).map((k) => [k, 0])) as P["cd"] };
const fxZero: Effect = { owner: 0, kind: "", x: 0, y: 0, z: 0, yaw: 0, pitch: 0, time: 0, life: 0, r: 0, damage: 0, b: false, speed: 0, hp: 0, stage: 0, hits: [], wait: 0, period: 0, vy: 0 };
export function unpack(s: string, old?: Game): Game {
  const g = JSON.parse(s);
  g.packs = old?.packs && old.packs.length === g.packs.length ? old.packs.map((m, i) => ({ ...m, cd: g.packs[i] })) : new Game({ ...(g.r ?? old?.r ?? rules), size: 1, bots: 0 }).packs.map((m, i) => ({ ...m, cd: g.packs[i] }));
  g.ps = g.ps.map((p: P, i: number) => ({ ...player(p.id, p.a, 0), ...(old?.ps[i] ? { st: old.ps[i].st } : {}), ...p, t: { ...zero.t, ...p.t }, cd: { ...zero.cd, ...p.cd } }));
  g.fx = g.fx.map((f: Effect) => ({ ...fxZero, ...f }));
  if (!g.r && old) { g.r = old.r; g.legs = old.legs; }
  return g;
}
export class Room {
  pending: Record<number, Input> = {};
  last: Record<number, number> = {};
  target?: Game;
  send: (v: unknown) => void = () => {};
  ticks = 0;
  sent = 0;
  trail: Spot[] = [];
  /** 連續幾份快照都對不上：雙方被牆角隔在兩側時，平滑補正拉不回來，改為直接對齊 */
  private apart = 0;
  fix: V = { x: 0, y: 0, z: 0 };
  /** 採買清單：訪客每次都附上最近十二筆與累計筆數，中途漏收也能補齊；房主逐刻執行 */
  private list: number[] = []; private total = 0; private seen: Record<number, number> = {}; private queue: Record<number, number[]> = {};
  order(j: number, list: unknown, total: unknown) {
    if (!Array.isArray(list) || !Number.isInteger(total)) return; const had = this.seen[j] ?? 0, fresh = Math.max(0, Math.min(12, list.length, (total as number) - had)); if (!fresh) return;
    this.seen[j] = total as number; (this.queue[j] ??= []).push(...list.slice(-fresh).filter((n) => Number.isInteger(n) && n >= 0 && n < 8)); this.queue[j] = this.queue[j].slice(-24);
  }
  /** 仍在房內的訪客座位 */
  guests: () => number[] = () => [];
  constructor(public game: Game, public host: boolean, public id: number) {}
  /** 房主載入完成後等所有訪客就緒（收到第一份操作輸入）才開始計時，慢裝置不會一進場就錯過採買 */
  async gather(tell: (ready: number, all: number) => void, limit = 45000) {
    if (!this.host) return; const from = performance.now();
    for (;;) { const l = this.guests(), n = l.filter((j) => this.last[j] !== undefined).length; if (n >= l.length || performance.now() - from > limit) return; tell(n + 1, l.length + 1); await new Promise((r) => setTimeout(r, 200)); }
  }
  receive(next: Game) {
    if (next.r) useMap(next.r.map);
    const sham = this.game.fx.filter((f) => f.kind === "echo"), old = this.game.ps, first = !this.target || this.target.leg !== next.leg, mine = old[this.id];
    const local = { yaw: mine.yaw, pitch: mine.pitch, vx: mine.vx, vy: mine.vy, vz: mine.vz, ground: mine.ground, jumps: mine.jumps };
    Object.assign(this.game, next);
    this.target = next;
    this.game.ps = next.ps.map((p) => ({ ...p }));
    // 殘影和真人用同一套平滑方式，否則訪客一眼就看得出哪個在跳格
    this.game.fx = next.fx.map((f) => { const o = f.kind === "echo" ? sham.find((s) => s.owner === f.owner && s.stage === f.stage) : undefined; return f.kind === "echo" ? { ...f, ...(o ? { x: o.x, y: o.y, z: o.z } : {}) } : f; });
    if (first) { this.trail = []; this.fix = { x: 0, y: 0, z: 0 }; return; }
    this.game.ps.forEach((p, i) => { if (!p.dead && !old[i].dead) { p.x = old[i].x; p.y = old[i].y; p.z = old[i].z; } });
    // 本地預測：以房主確認的輸入序號比對當時位置，只補正真正的誤差
    const me = this.game.ps[this.id], srv = next.ps[this.id];
    if (me.dead || mine.dead) { this.trail = []; this.fix = { x: 0, y: 0, z: 0 }; return; }
    // 連斬與操控靈鷹時身體由房主決定，不套用本地視角
    if (srv.t.bind || srv.t.scout) { me.x = srv.x; me.y = srv.y; me.z = srv.z; this.trail = []; this.fix = { x: 0, y: 0, z: 0 }; return; }
    if (!srv.t.air && !srv.t.mute) Object.assign(me, local);
    const was = this.trail.find((s) => s.seq >= srv.ack) ?? mine;
    this.trail = this.trail.filter((s) => s.seq >= srv.ack);
    const e = { x: srv.x - was.x, y: srv.y - was.y, z: srv.z - was.z }, l = Math.hypot(e.x, e.y, e.z);
    this.apart = l > 0.35 ? this.apart + 1 : 0;
    if (l > 5 || this.apart > 9) { this.apart = 0; me.x = srv.x; me.y = srv.y; me.z = srv.z; this.trail = []; this.fix = { x: 0, y: 0, z: 0 }; }
    else if (l > (Math.hypot(srv.vx, srv.vz) > 1 ? 0.3 : 0.05)) this.fix = e;
  }
  step(i: Input) {
    const g = this.game;
    this.ticks++;
    if (this.host) {
      this.pending[this.id] = i;
      for (const [j, last] of Object.entries(this.last)) if (g.tick - last > 45) delete this.pending[+j];
      for (const [j, l] of Object.entries(this.queue)) if (l.length) this.pending[+j] = { ...(this.pending[+j] ?? { x: 0, z: 0, yaw: g.ps[+j].yaw, pitch: g.ps[+j].pitch }), buy: l.shift() };
      g.step(this.pending);
      for (const v of Object.values(this.pending)) { delete v.act; delete v.buy; delete v.jump; }
      if (g.tick % Math.round(g.r.hz / (g.r.size > 3 ? 10 : g.r.snapshotHz)) === 0 || g.phase === "end") this.send(pack(g, this.sent++ % 12 === 0 || g.phase !== "play"));
      return;
    }
    if (i.buy != null) { this.list = [...this.list, i.buy].slice(-12); this.total++; }
    if ((i.act && i.act !== "A") || i.jump || i.buy != null || this.ticks % 3 === 0 || (i.act === "A" && !g.ps[this.id].cd.A && this.ticks % 2 === 0))
      this.send(JSON.parse(JSON.stringify({ ...i, buy: undefined, seq: this.ticks, ...(this.total ? { list: this.list, total: this.total } : {}) })));
    if (g.phase === "break" || g.phase === "end") { const me = g.ps[this.id]; me.vx = me.vz = 0; }
    // 快照之間本地續算時鐘，倒數不會一格一格跳
    if (g.phase === "play") { g.time = Math.max(0, g.time - 1 / g.r.hz); if (g.core.st === "live") g.core.t = Math.max(0, g.core.t - 1 / g.r.hz); }
    // 自己操控的靈鷹在快照之間本地續飛
    if (g.ps[this.id].t.scout) for (const f of g.fx) if (f.owner === this.id && f.kind === "hawk") { const d = 1 / g.r.hz; steer(f, i.yaw, i.pitch, d); const v = dir(f.yaw, f.pitch); f.x += v.x * f.speed * d; f.y += v.y * f.speed * d; f.z += v.z * f.speed * d; }
    g.fx.forEach((f, j) => { if (f.kind !== "echo") return; const q = this.target!.fx[j]; if (!q || q === f) return; const l = 1 / g.r.hz, d = dir(q.pitch); f.period = Math.max(0, f.period - l); q.x += d.x * q.speed * l * 0.8; q.z += d.z * q.speed * l * 0.8; for (const a of ["x", "y", "z"] as const) f[a] += (q[a] - f[a]) * 0.24; });
    g.ps.forEach((p, j) => {
      const q = this.target!.ps[j];
      if (j === this.id) {
        if (p.dead || !(g.phase === "play" || (g.r.core && g.phase === "prep"))) return;
        for (const k of Object.keys(p.t) as (keyof typeof p.t)[]) p.t[k] = Math.max(0, p.t[k] - 1 / g.r.hz);
        if (p.use) return;
        move(p, i, g.fx, g.r, 1 / g.r.hz);
        for (const a of ["x", "y", "z"] as const) { const d = this.fix[a] * 0.14; p[a] += d; this.fix[a] -= d; for (const s of this.trail) s[a] += d; }
        this.trail.push({ x: p.x, y: p.y, z: p.z, seq: this.ticks });
        if (this.trail.length > 90) this.trail.shift();
      } else {
        const l = 1 / g.r.hz;
        // 其他玩家：外推快照速度並平滑靠攏
        if (g.phase === "play" || g.r.core) { q.x += q.vx * l * 0.8; q.z += q.vz * l * 0.8; }
        for (const a of ["x", "y", "z"] as const) p[a] += (q[a] - p[a]) * 0.24;
      }
    });
  }
}
