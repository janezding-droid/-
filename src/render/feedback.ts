import * as T from "three";
import { Game } from "../core/game";
import { play } from "../audio/sfx";
export class Feedback {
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
  }[] = [];
  rings: { v: T.Vector3; t: number }[] = [];
  run(g: Game, id: number, dt: number) {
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
      if (local || ["warn", "ult", "swing", "parry"].includes(k)) play(k);
      if (k === "ult" && id === e.id)
        this.ult = this.duration = [0.7, 0.8, 0.7, 0.8, 0.9, 0.7][g.ps[id].a];
      if (!hit && !parry && k !== "bank") continue;
      if (local) {
        this.stop = parry ? 0.06 : 0.034;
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
      this.labels.push({
        v: v.clone(),
        t: 0.72,
        n: parry
          ? "彈反"
          : k === "bank"
            ? "+" + e.n + " 入庫"
            : (k === "burst" ? "引爆 " : k === "counter" ? "反擊 " : "") + e.n,
        color,
        big: k !== "hit",
      });
      for (let j = 0; j < 10; j++)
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
