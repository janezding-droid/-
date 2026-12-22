import { agents } from "../config/agents";
import { rules, Rules } from "../config/rules";
import { buy, mods } from "../config/shop";
import { caches, meds, exits, V } from "../config/maps";
import {
  Effect,
  Event,
  Input,
  P,
  player,
  dist,
  near,
  empty,
  angle,
  offset,
} from "./model";
import { move, shift, sight } from "./move";
import { decide } from "../ai/brain";
import { cast, update } from "./skills";
import { heal } from "./hit";
export class Game {
  tick = 0;
  leg = 0;
  phase = "prep";
  time: number;
  attack = 0;
  exit = 0;
  rotate = 0;
  spawn = 0;
  seed: number;
  seq = 0;
  scores = [0, 0];
  ps: P[] = [];
  fx: Effect[] = [];
  events: Event[] = [];
  loot: (V & { value: number; drop: boolean })[] = [];
  packs = meds.map((m) => ({ ...m, cd: 0 }));
  constructor(
    public r: Rules = { ...rules },
    heroes = [2],
  ) {
    this.time = r.prep;
    this.seed = r.seed;
    for (let j = 0; j < Math.min(r.size * 2, heroes.length + r.bots); j++)
      this.ps.push(
        player(
          j,
          heroes[j] ?? (heroes[0] + Math.floor(j / 2) * 2) % 6,
          r.gold,
          j >= heroes.length,
        ),
      );
    this.reset();
  }
  rand() {
    this.seed = (Math.imul(1664525, this.seed) + 1013904223) >>> 0;
    return this.seed / 4294967296;
  }
  emit(kind: string, p: P, target = p, n = 0, source = "") {
    this.events.push({
      kind,
      id: p.id,
      target: target.id,
      x: target.x,
      z: target.z,
      n,
      tick: this.tick,
      source,
      seq: ++this.seq,
    });
    if (this.events.length > 36) this.events.shift();
  }
  addLoot() {
    const spots = caches.filter((c) => !this.loot.some((l) => dist(c, l) < 1));
    if (!spots.length || this.loot.length >= this.r.maxLoot) return;
    const v = this.rand();
    this.loot.push({
      ...spots[Math.floor(this.rand() * spots.length)],
      value:
        this.r.tiers[v < this.r.weights[0] ? 0 : v < this.r.weights[1] ? 1 : 2],
      drop: false,
    });
  }
  reset() {
    this.attack = this.leg % 2;
    this.fx = [];
    this.loot = [];
    this.phase = "prep";
    this.time = this.r.prep;
    this.rotate = this.r.rotate;
    this.spawn = this.r.lootEvery;
    this.exit = Math.floor(this.rand() * 4);
    for (let i = 0; i < 4; i++) this.addLoot();
    this.packs.forEach((m) => (m.cd = 0));
    this.ps.forEach((p) => {
      this.respawn(p, true);
      if (p.bot) for (const j of [0, 1, 0, 1]) this.purchase(p, j);
    });
  }
  purchase(p: P, i: number) {
    if (buy(p, i, this.r, this.attack, this.phase))
      p.hp = p.max = Math.round(agents[p.a].hp * mods(p, this.attack).hp);
  }
  respawn(p: P, reset = false) {
    const { id, a, gold, items, bot, kills, score, deaths } = p,
      charge = p.cd.R;
    Object.assign(p, player(id, a, gold, bot), {
      items,
      kills,
      score,
      deaths: reset ? 0 : deaths,
    });
    if (!reset) p.cd.R = charge;
    if (this.r.quick) p.t.safe = this.r.protection;
    p.x = (Math.floor(id / 2) - (this.r.size - 1) / 2) * 5;
    p.hp = p.max = Math.round(agents[a].hp * mods(p, this.attack).hp);
  }
  objective(p: P, dt: number) {
    if (!p.bag || p.team !== this.attack) return;
    if (dist(p, exits[this.exit]) > this.r.radius)
      p.bar = Math.max(0, p.bar - dt * this.r.decay);
    else if (!p.t.air && !p.t.mute && !p.t.jam) p.bar += dt;
    if (p.bar + 1e-8 >= this.r.extract) {
      this.scores[p.team] += p.bag;
      p.score += p.bag;
      p.gold += p.bag;
      this.emit("bank", p, p, p.bag);
      p.bar = p.bag = 0;
    }
  }
  collect(p: P, range: number) {
    const l = near(
      p,
      this.loot.filter(
        (l) => p.team === this.attack || (this.r.recoverDrops && l.drop),
      ),
    );
    if (l && dist(l, p) < range && sight(p, l, this.fx)) {
      this.loot.splice(this.loot.indexOf(l), 1);
      p.t.safe = 0;
      if (p.team === this.attack) p.bag += l.value;
      else p.gold += this.r.salvage;
      this.emit(l.value >= 350 ? "rare" : "loot", p, p, l.value);
    }
  }
  action(p: P, i: Input, dt: number) {
    const t = p.t;
    if (i.act && (!p.ttl || i.act !== "A")) {
      p.buffer = i.act;
      p.ttl = this.r.buffer;
    }
    const a = p.ttl > 0 ? p.buffer : "";
    p.ttl = Math.max(0, p.ttl - dt);
    if (
      (a === "D" || a === "B") &&
      !p.cd[a] &&
      t.lock <= 0.09 &&
      !this.fx.some((f) => f.owner === p.id && f.kind.startsWith("cast"))
    )
      t.lock = 0;
    if (!a || t.lock || t.mute || t.air || t.dodge || t.block) return;
    if (a === "F") {
      this.collect(p, this.r.pickup);
    } else if (p.cd[a] > 0) return;
    else if (a === "D") {
      this.emit("dash", p);
      t.dodge = this.r.dodge;
      p.cd.D = this.r.dodgeCD * mods(p, this.attack).dodge;
      const v = offset(
        p,
        Math.hypot(i.x, i.z) > 0.1 ? angle({ x: 0, z: 0 }, i) : p.yaw,
        16,
      );
      p.vx = v.x - p.x;
      p.vz = v.z - p.z;
    } else if (a === "B") {
      t.block = this.r.block;
      p.cd.B = this.r.blockCD;
      this.emit("guard", p);
    } else cast(this, p, a);
    p.ttl = 0;
    p.buffer = "";
  }
  step(inputs: Record<number, Input> = {}) {
    if (this.phase === "end") return;
    const dt = 1 / this.r.hz;
    this.tick++;
    this.time -= dt;
    if (this.phase === "break") {
      if (this.time <= 0) {
        this.leg++;
        this.reset();
      }
      return;
    }
    if (this.phase === "prep") {
      for (const p of this.ps) {
        const i = inputs[p.id];
        if (i?.buy != null) this.purchase(p, i.buy);
        if (i) p.yaw = i.yaw;
      }
      if (this.time <= 0) {
        this.time = this.r.duration;
        this.phase = "play";
      }
      return;
    }
    if ((this.rotate -= dt) <= 0) {
      this.exit = (this.exit + 1 + Math.floor(this.rand() * 3)) % 4;
      this.rotate = this.r.rotate;
    }
    if ((this.spawn -= dt) <= 0) {
      this.addLoot();
      this.spawn = this.r.lootEvery;
    }
    for (const m of this.packs) m.cd = Math.max(0, m.cd - dt);
    for (const p of this.ps) {
      if (p.dead) {
        if (p.dead > 0) {
          p.cd.R = Math.max(0, p.cd.R - dt);
          if ((p.dead -= dt) <= 0) this.respawn(p);
        }
        continue;
      }
      const t = p.t;
      for (const k of Object.keys(t) as (keyof typeof t)[])
        t[k] = Math.max(0, t[k] - dt);
      for (const k of Object.keys(p.cd) as (keyof typeof p.cd)[])
        p.cd[k] = Math.max(0, p.cd[k] - dt);
      if (!t.shield) p.shield = 0;
      if (!t.bleed) p.bleed = 0;
      const i = p.bot ? decide(this, p) : inputs[p.id] || empty(p.yaw);
      move(p, i, this.fx, this.attack, dt);
      if (this.r.quick && !p.bot && !p.t.mute && !p.t.air && !p.t.dodge)
        this.collect(p, 1.18);
      this.action(p, i, dt);
      for (const q of this.ps)
        if (p !== q && !q.dead && dist(p, q) < 0.87) {
          const v = offset(p, angle(q, p), 0.5 * (0.87 - dist(p, q)));
          shift(p, v.x - p.x, v.z - p.z, this.fx);
        }
      for (const m of this.packs)
        if (!m.cd && p.hp < p.max && dist(m, p) < 1.3) {
          heal(this, p, this.r.med);
          m.cd = this.r.medEvery;
        }
    }
    update(this, dt);
    for (const p of this.ps) if (!p.dead) this.objective(p, dt);
    if (
      this.time <= 0 ||
      (this.ps.some((p) => p.team === this.attack) &&
        !this.ps.some((p) => p.team === this.attack && p.dead >= 0)) ||
      (this.r.goal > 0 && this.scores[this.attack] >= this.r.goal)
    ) {
      this.phase = this.leg + 1 >= this.r.rounds * 2 ? "end" : "break";
      this.time = this.r.break;
    }
  }
}
