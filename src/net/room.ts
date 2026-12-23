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
import { Input, V, actions, player, P, Effect } from "../core/model";
import { rules, Rules } from "../config/rules";
import { agents } from "../config/agents";
import { useMap } from "../config/maps";
import { move } from "../core/move";
import { online, ROOT } from "./cloud";
import { clean } from "../career/profile";
type Member = { hero: number; joined: number; name?: string; rating?: number };
export async function connect(
  config: object,
  code: string,
  hero: number,
  r: Rules,
  status: (s: string, host: boolean, start: () => void) => void,
  begin: (room: Room) => void,
  me: { name: string; rating: number } = { name: "", rating: 1000 },
  local?: { db: Database; uid: string },
) {
  const { db, uid } = local ?? (await online(config));
  const host = !code;
  code =
    code ||
    crypto
      .getRandomValues(new Uint32Array(1))[0]
      .toString(36)
      .padStart(7, "0")
      .toUpperCase();
  if (!/^[A-Z0-9]{5,9}$/.test(code)) throw Error("房號格式錯誤");
  const at = (s: string) => ref(db, ROOT + "/rooms/" + code + "/" + s);
  if (host) {
    if (
      !(await runTransaction(at("host"), (v) => (v === null ? uid : undefined)))
        .committed
    )
      throw Error("房號占用");
    await onDisconnect(at("")).remove();
    await set(at("size"), r.size);
  } else if (
    !(await get(at("host"))).exists() ||
    (await get(at("roster"))).exists()
  )
    throw Error("房間不存在或已開戰");
  const size = Math.max(1, Math.min(5, Number((await get(at("size"))).val()) || 1));
  await onDisconnect(at("members/" + uid)).remove();
  await set(at("members/" + uid), { hero, joined: Date.now(), name: clean(me.name), rating: Math.round(me.rating) });
  let roster: string[] = [],
    members: Record<string, Member> = {},
    started = false,
    room: Room;
  onValue(at("members"), (s) => {
    members = s.val() || {};
    if (started) {
      if (host && room)
        roster.forEach((id, j) => (room.game.ps[j].bot = !members[id]));
      return;
    }
    const ids = Object.keys(members).sort(
      (a, b) => members[a].joined - members[b].joined || a.localeCompare(b),
    );
    if (host) ids.unshift(...ids.splice(ids.indexOf(uid), 1));
    status(
      "房號 " + code + " ｜ " + ids.length + " / " + size * 2,
      host,
      async () => {
        if (!host || !members[uid]) return;
        roster = ids.slice(0, size * 2);
        await set(at("roster"), roster);
      },
    );
  });
  onValue(at("roster"), async (s) => {
    if (!s.exists() || started) return;
    roster = s.val();
    started = true;
    const id = roster.indexOf(uid);
    if (id < 0) {
      status("房間已滿", false, () => {});
      await remove(at("members/" + uid));
      return;
    }
    const game = new Game(
      { ...r, size, bots: 2 * size - roster.length },
      roster.map((u) =>
        Math.max(0, Math.min(agents.length - 1, Math.floor(members[u]?.hero || 0))),
      ),
    );
    roster.forEach((u, j) => (game.ps[j].name = clean(String(members[u]?.name ?? ""))));
    room = new Room(game, host, id);
    room.rivals = roster.filter((_, j) => j % 2 !== id % 2).map((u) => Number(members[u]?.rating) || 1000);
    if (host) {
      roster.forEach((u, j) => {
        if (j)
          onValue(at("inputs/" + u), (snap) => {
            const v = snap.val();
            if (!v || ![v.x, v.z, v.yaw, v.pitch].every(Number.isFinite))
              return;
            const act = actions.find((a) => a === v.act), old = room.pending[j];
            room.pending[j] = {
              x: Math.max(-1, Math.min(1, v.x)),
              z: Math.max(-1, Math.min(1, v.z)),
              yaw: v.yaw,
              pitch: Math.max(-1.45, Math.min(1.45, v.pitch)),
              act: act || old?.act,
              jump: v.jump === true || old?.jump,
              use: v.use === true,
              buy: Number.isInteger(v.buy) ? v.buy : old?.buy,
            };
            game.ps[j].ack = Number(v.seq) || 0;
            room.last[j] = game.tick;
          });
      });
      room.send = (v) => set(at("state"), v);
      begin(room);
    } else {
      room.send = (v) => set(at("inputs/" + uid), v);
      onValue(at("state"), (snap) => {
        if (!snap.exists()) return;
        const first = !room.target;
        room.receive(unpack(snap.val(), room.target));
        if (first) begin(room);
      });
    }
  });
  onValue(at("host"), (snap) => {
    if (!snap.exists() && !host) {
      alert("房主已離線");
      location.reload();
    }
  });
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
  rivals: number[] = [];
  trail: Spot[] = [];
  fix: V = { x: 0, y: 0, z: 0 };
  constructor(public game: Game, public host: boolean, public id: number) {}
  receive(next: Game) {
    if (next.r) useMap(next.r.map);
    const old = this.game.ps, first = !this.target || this.target.leg !== next.leg, mine = old[this.id];
    const local = { yaw: mine.yaw, pitch: mine.pitch, vx: mine.vx, vy: mine.vy, vz: mine.vz, ground: mine.ground, jumps: mine.jumps };
    Object.assign(this.game, next);
    this.target = next;
    this.game.ps = next.ps.map((p) => ({ ...p }));
    if (first) { this.trail = []; this.fix = { x: 0, y: 0, z: 0 }; return; }
    this.game.ps.forEach((p, i) => { if (!p.dead && !old[i].dead) { p.x = old[i].x; p.y = old[i].y; p.z = old[i].z; } });
    // 本地預測：以房主確認的輸入序號比對當時位置，只補正真正的誤差
    const me = this.game.ps[this.id], srv = next.ps[this.id];
    if (me.dead || mine.dead) { this.trail = []; this.fix = { x: 0, y: 0, z: 0 }; return; }
    if (!srv.t.air && !srv.t.mute) Object.assign(me, local);
    const was = this.trail.find((s) => s.seq >= srv.ack) ?? mine;
    this.trail = this.trail.filter((s) => s.seq >= srv.ack);
    const e = { x: srv.x - was.x, y: srv.y - was.y, z: srv.z - was.z }, l = Math.hypot(e.x, e.y, e.z);
    if (l > 5) { me.x = srv.x; me.y = srv.y; me.z = srv.z; this.trail = []; this.fix = { x: 0, y: 0, z: 0 }; }
    else if (l > (Math.hypot(srv.vx, srv.vz) > 1 ? 0.3 : 0.05)) this.fix = e;
  }
  step(i: Input) {
    const g = this.game;
    this.ticks++;
    if (this.host) {
      this.pending[0] = i;
      for (const [j, last] of Object.entries(this.last)) if (g.tick - last > 22) delete this.pending[+j];
      g.step(this.pending);
      for (const v of Object.values(this.pending)) { delete v.act; delete v.buy; delete v.jump; }
      if (g.tick % Math.round(g.r.hz / (g.r.size > 3 ? 10 : g.r.snapshotHz)) === 0 || g.phase === "end") this.send(pack(g, this.sent++ % 12 === 0 || g.phase !== "play"));
      return;
    }
    if ((i.act && i.act !== "A") || i.jump || i.buy != null || this.ticks % 3 === 0 || (i.act === "A" && !g.ps[this.id].cd.A && this.ticks % 2 === 0))
      this.send(JSON.parse(JSON.stringify({ ...i, seq: this.ticks })));
    if (g.phase === "break" || g.phase === "end") { const me = g.ps[this.id]; me.vx = me.vz = 0; }
    // 快照之間本地續算時鐘，倒數不會一格一格跳
    if (g.phase === "play") { g.time = Math.max(0, g.time - 1 / g.r.hz); if (g.core.st === "live") g.core.t = Math.max(0, g.core.t - 1 / g.r.hz); }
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
