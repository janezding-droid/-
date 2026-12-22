import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously } from "firebase/auth";
import {
  type Database,
  getDatabase,
  ref,
  set,
  get,
  onValue,
  onDisconnect,
  remove,
  runTransaction,
} from "firebase/database";
import { Game } from "../core/game";
import { Input, empty, Action } from "../core/model";
import { Rules } from "../config/rules";
import { move } from "../core/move";
type Member = { hero: number; joined: number };
export async function connect(
  config: object,
  code: string,
  hero: number,
  r: Rules,
  status: (s: string, host: boolean, start: () => void) => void,
  begin: (room: Room) => void,
  local?: { db: Database; uid: string },
) {
  const db = local?.db ?? getDatabase(initializeApp(config));
  const uid = local?.uid ?? (await signInAnonymously(getAuth(db.app))).user.uid;
  const host = !code;
  code =
    code ||
    crypto
      .getRandomValues(new Uint32Array(1))[0]
      .toString(36)
      .padStart(7, "0")
      .toUpperCase();
  if (!/^[A-Z0-9]{5,9}$/.test(code)) throw Error("房號格式錯誤");
  const at = (s: string) => ref(db, "rooms/" + code + "/" + s);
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
  const size = Number((await get(at("size"))).val());
  await onDisconnect(at("members/" + uid)).remove();
  await set(at("members/" + uid), { hero, joined: Date.now() });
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
        Math.max(0, Math.min(5, Math.floor(members[u]?.hero || 0))),
      ),
    );
    room = new Room(game, host, id);
    if (host) {
      roster.forEach((u, j) => {
        if (j)
          onValue(at("inputs/" + u), (snap) => {
            const v = snap.val();
            if (!v || ![v.x, v.z, v.yaw, v.range].every(Number.isFinite))
              return;
            const act: Action | undefined = [
              "A",
              "B",
              "Q",
              "E",
              "R",
              "D",
              "F",
            ].includes(v.act)
              ? v.act
              : undefined;
            room.pending[j] = {
              x: Math.max(-1, Math.min(1, v.x)),
              z: Math.max(-1, Math.min(1, v.z)),
              yaw: v.yaw,
              act: act || room.pending[j]?.act,
              range: v.range,
              buy: Number.isInteger(v.buy) ? v.buy : room.pending[j]?.buy,
            };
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
        room.receive(JSON.parse(snap.val()));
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
export class Room {
  pending: Record<number, Input> = {};
  last: Record<number, number> = {};
  target?: Game;
  send: (v: unknown) => void = () => {};
  ticks = 0;
  constructor(
    public game: Game,
    public host: boolean,
    public id: number,
  ) {}
  receive(next: Game) {
    const old = this.game.ps;
    Object.assign(this.game, next);
    if (this.target && this.target.leg === next.leg)
      this.game.ps = next.ps.map((p, i) => ({
        ...p,
        x: old[i].dead && !p.dead ? p.x : old[i].x,
        z: old[i].dead && !p.dead ? p.z : old[i].z,
      }));
    this.target = next;
  }
  step(i: Input) {
    const g = this.game;
    this.ticks++;
    if (this.host) {
      this.pending[0] = i;
      for (const [j, last] of Object.entries(this.last))
        if (g.tick - last > 22) delete this.pending[+j];
      g.step(this.pending);
      for (const v of Object.values(this.pending)) {
        delete v.act;
        delete v.buy;
      }
      if (
        g.tick % Math.round(g.r.hz / g.r.snapshotHz) === 0 ||
        g.phase === "end"
      )
        this.send(JSON.stringify(g));
    } else {
      if (
        (i.act && i.act !== "A") ||
        i.buy != null ||
        this.ticks % 3 === 0 ||
        (i.act === "A" && !g.ps[this.id].cd.A && this.ticks % 2 === 0)
      )
        this.send(JSON.parse(JSON.stringify({ ...i, range: i.range ?? 8 })));
      g.ps.forEach((p, j) => {
        if (j === this.id && !p.dead && g.phase === "play")
          move(p, i, g.fx, g.attack, 1 / g.r.hz);
        const q = this.target!.ps[j];
        const a = j === this.id ? 0.09 : 0.26;
        p.x += (q.x - p.x) * a;
        p.z += (q.z - p.z) * a;
      });
    }
  }
}
