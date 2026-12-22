import * as T from "three";
import { Game } from "../core/game";
import { play } from "../audio/sfx";
import { angle, dist } from "../core/model";
export class Feedback {
  incoming: { angle: number; t: number }[] = [];
  kick = 0;
  confirm = 0;
  critical = false;
  rays: { x: number; z: number; yaw: number; t: number; a: number }[] = [];
  pulses: { x: number; z: number; t: number }[] = [];
  seq = 0;
  stop = 0;
  shake = 0;
  ult = 0;
  duration = 0;
  sparks: { v: T.Vector3; d: T.Vector3; t: number; color: string }[] = [];
  labels: {
    v: T.Vector3;
    n: string;
    t: number;
    color: string;
    big: boolean;
    dx: number;
  }[] = [];
  rings: { v: T.Vector3; t: number }[] = [];
  run(g: Game, id: number, dt: number) {
    this.kick = Math.max(0, this.kick - dt);
    this.confirm = Math.max(0, this.confirm - dt);
    this.incoming = this.incoming.filter((x) => (x.t -= dt) > 0);
    this.rays = this.rays.filter((x) => (x.t -= dt) > 0);
    this.pulses = this.pulses.filter((x) => (x.t -= dt) > 0);
    this.stop = Math.max(0, this.stop - dt);
    this.shake *= Math.exp(-dt * 15);
    this.ult = Math.max(0, this.ult - dt);
    for (const e of g.events) {
      if (e.seq <= this.seq) continue;
      this.seq = e.seq;
      const local = e.id === id || e.target === id,
        k = e.kind,
        parry = k === "parry",
        hit = ["hit", "counter", "crit", "burst"].includes(k);
      const me = g.ps[id],
        actor = g.ps[e.id];
      if (k === "swing") {
        this.rays.push({
          x: e.x,
          z: e.z,
          yaw: actor.yaw,
          a: actor.a,
          t: 0.115,
        });
        if (e.id === id) this.kick = 0.145;
      }
      if (hit && e.target === id) {
        this.incoming.push({ angle: angle(me, actor), t: 0.58 });
        this.incoming = this.incoming.slice(-4);
      }
      if (hit && e.id === id) {
        this.confirm = 0.16;
        this.critical = k !== "hit";
        play("confirm");
      }
      if (k === "kill" && e.id === id) {
        this.stop = 0.06;
        this.confirm = 0.3;
        this.critical = true;
      }
      if (k === "bank" || k === "loot" || k === "rare") {
        this.pulses.push({ x: e.x, z: e.z, t: 0.64 });
        if (!local) play(actor.team === me.team ? k : "alarm");
      }
      if (local || ["warn", "ult", "swing", "parry"].includes(k))
        play(
          hit && e.target === id ? "hurt" : k,
          local ? 1 : Math.max(0.08, 1 - dist(me, actor) / 19),
          local ? 0 : Math.sin(angle(me, actor) - me.yaw),
        );

      if (k === "ult" && id === e.id)
        this.ult = this.duration = [0.7, 0.8, 0.7, 0.8, 0.9, 0.7][g.ps[id].a];
      if (!hit && !parry && k !== "bank") continue;
      if (local) {
        this.stop = parry ? 0.06 : actor.a < 2 ? 0.04 : 0.03;
        this.shake = Math.min(0.113, 0.021 + e.n * 0.001);
      }
      const p = g.ps[e.id],
        v = new T.Vector3(parry ? p.x : e.x, 1.34, parry ? p.z : e.z),
        color = parry
          ? "#86ffff"
          : k === "hit"
            ? "#fff"
            : k === "burst"
              ? "#ff4065"
              : "#ffcf52";
      if (parry) this.rings.push({ v, t: 0.36 });
      if (local)
        this.labels.push({
          dx: ((e.seq % 3) - 1) * 34,
          v: v.clone(),
          t: 0.72,
          n: parry
            ? "彈反"
            : k === "bank"
              ? "+" + e.n + " 入庫"
              : (k === "burst"
                  ? "引爆 "
                  : k === "counter"
                    ? "反擊 "
                    : k === "crit"
                      ? "暴擊 "
                      : "") + e.n,
          color,
          big: k !== "hit",
        });
      this.labels = this.labels.slice(-8);
      for (let j = 0; j < (local ? 9 : 3) && this.sparks.length < 68; j++)
        this.sparks.push({
          v: v.clone(),
          t: 0.34,
          color,
          d: new T.Vector3(
            Math.sin(p.yaw) * 4 + Math.random() * 5 - 2.5,
            Math.random() * 7 - 2,
            -Math.cos(p.yaw) * 4 + Math.random() * 5 - 2.5,
          ),
        });
    }
    this.labels = this.labels.filter((a) => (a.t -= dt) > 0);
    this.sparks = this.sparks.filter((a) => {
      a.v.addScaledVector(a.d, dt);
      a.d.y -= dt * 19;
      return (a.t -= dt) > 0;
    });
    this.rings = this.rings.filter((a) => (a.t -= dt) > 0);
  }
}
