import { frame } from "../config/loot";
import { agents } from "../config/agents";
import { rules, Rules } from "../config/rules";
import { shop, has } from "../config/shop";
import { caches, meds, exits, spawns, useMap, V } from "../config/maps";
import { buy, interact, locked, newCore, resetCore, tickCore } from "./core";
import { Effect, Event, Input, P, player, dist, dist3, near, empty, angle, dir, body } from "./model";
import { move, shift } from "./move";
import { clear } from "./world";
import { decide } from "../ai/decide";
import { add, cast, steer, update } from "./skills";
import { heal } from "./hit";
import { again, busy, tick, mid } from "./street";
export type Loot = V & { value: number; drop: boolean };
/** 計時器倒數：只處理還在走的 */
const fade = (t: Record<string, number>, dt: number) => { for (const k in t) if (t[k] !== 0) t[k] = Math.max(0, t[k] - dt); };
export class Game {
  tick = 0; leg = 0; phase = "prep"; time: number; attack = 0; exit = 0; rotate = 0; spawn = 0; seed: number; seq = 0;
  scores = [0, 0]; ps: P[] = []; fx: Effect[] = []; events: Event[] = []; loot: Loot[] = [];
  packs: (V & { cd: number })[] = []; core = newCore();
  constructor(public r: Rules = { ...rules }, heroes = [2], people = heroes.length) {
    useMap(r.map); this.packs = meds.map((m) => ({ ...m, cd: 0 }));
    this.time = r.prep; this.seed = r.seed;
    for (let j = 0; j < Math.min(r.size * 2, heroes.length + r.bots); j++)
      this.ps.push(player(j, heroes[j] >= 0 ? heroes[j] : this.draft(j), r.gold, !(heroes[j] >= 0) || j >= people));
    for (const p of this.ps) this.vital(p);
    this.reset();
  }
  /** 核心死鬥的生命倍率 */
  vital(p: P) { p.max = p.hp = Math.round(agents[p.a].hp * this.r.vital * (this.r.core ? 1 : frame[p.a])); }
  /** 各局得分與擊殺，供結算逐局回顧 */
  legs: { s: number[]; k: number[]; t: number; a?: number; why?: string }[] = [];
  /** 機器人選角：同隊不重複，讓對局統計有意義 */
  draft(id: number) {
    const taken = this.ps.filter((p) => p.team === id % 2).map((p) => p.a), pool = agents.map((a) => a.id).filter((a) => !taken.includes(a));
    return pool[Math.floor(this.rand() * pool.length)];
  }
  rand() { this.seed = (Math.imul(1664525, this.seed) + 1013904223) >>> 0; return this.seed / 4294967296; }
  emit(kind: string, p: P, target = p, n = 0, source = "", at: V = target) {
    this.events.push({ kind, id: p.id, target: target.id, x: at.x, y: at.y, z: at.z, n, tick: this.tick, source, seq: ++this.seq });
    if (this.events.length > 48) this.events.shift();
  }
  addLoot(hot = false) {
    const spots = caches.filter((c) => (!hot || c.hot) && !this.loot.some((l) => dist3(c, l) < 1));
    if (!spots.length || this.loot.length >= this.r.maxLoot) return;
    const c = spots[Math.floor(this.rand() * spots.length)], v = this.rand(), w = this.r.weights;
    this.loot.push({ x: c.x, y: c.y, z: c.z, value: this.r.tiers[c.hot ? 2 : v < w[0] ? 0 : v < w[1] ? 1 : 2], drop: false });
  }
  reset() {
    this.attack = this.leg % 2; this.fx = []; this.loot = []; this.phase = "prep"; this.time = this.r.prep;
    this.rotate = this.r.rotate; this.spawn = this.r.lootEvery; this.exit = Math.floor(this.rand() * 4);
    if (this.r.core) return resetCore(this);
    this.addLoot(true);
    for (let i = 1; i < this.r.firstLoot; i++) this.addLoot();
    this.packs.forEach((m) => (m.cd = 0));
    this.ps.forEach((p) => {
      this.respawn(p, true);
      p.free = 1;
      const pool = shop.map((_, i) => i).filter((i) => !p.mods.includes(i));
      p.offer = Array.from({ length: Math.min(3, pool.length) }, () => pool.splice(Math.floor(this.rand() * pool.length), 1)[0]);
      if (p.bot) this.purchase(p, Math.floor(this.rand() * 3));
    });
  }
  /** 從三個改裝中挑選；首件免費，再挑需付金幣 */
  purchase(p: P, i: number) {
    const m = p.offer[i];
    if (this.phase !== "prep" || m === undefined || m < 0 || p.mods.includes(m) || p.mods.length >= this.r.maxMods || (!p.free && p.gold < this.r.extra)) return false;
    if (p.free) p.free = 0; else p.gold -= this.r.extra;
    p.mods.push(m); p.offer[i] = -1;
    return true;
  }
  respawn(p: P, reset = false) {
    const { id, a, gold, mods, offer, free, bot, kills, score, deaths, ack, name, st, weapon, armor, load, orb } = p, charge = p.cd.R;
    Object.assign(p, player(id, a, gold, bot), { mods, offer, free, kills, score, ack, name, st, weapon, armor, load, orb, deaths: reset && !this.r.core ? 0 : deaths }, spawns[this.r.core ? (p.team === this.attack ? 0 : 1) : id % 2][Math.floor(id / 2) % 5]); this.vital(p);
    if (this.r.core) { p.yaw = p.team === this.attack ? 0 : Math.PI; p.cd.R = 0; p.offer = []; p.free = 0; return; }
    if (!reset) p.cd.R = charge;
    if (this.r.quick) p.t.safe = this.r.protection;
    if (this.r.size === 1) p.x = 0;
  }
  extractTime(p: P) { if (this.r.core) return this.core.st === "live" ? this.r.defuse : this.r.plant; return this.r.extract * (has(p, "extract") ? 0.6 : 1); }
  inExit(p: P) { const e = exits[this.exit]; return dist(p, e) <= this.r.radius && Math.abs(p.y - e.y) < 2; }
  objective(p: P, dt: number) {
    if (!p.bag || p.team !== this.attack) return;
    if (!this.inExit(p)) { if (!has(p, "extract")) p.bar = Math.max(0, p.bar - dt * this.r.decay); }
    else if (!p.t.air && !p.t.mute && !p.t.jam) p.bar += dt;
    if (p.bar + 1e-8 >= this.extractTime(p)) {
      this.scores[p.team] += p.bag; p.score += p.bag; p.gold += p.bag;
      this.emit("bank", p, p, p.bag);
      p.bar = p.bag = 0;
    }
  }
  reach(p: P) {
    return near(p, this.loot.filter((l) => (p.team === this.attack || (this.r.recoverDrops && l.drop)) && Math.abs(l.y - p.y) < 1.6));
  }
  collect(p: P, range: number) {
    const l = this.reach(p);
    if (!l || dist(l, p) >= range * (has(p, "magnet") ? 2 : 1) || !clear({ x: p.x, y: p.y + 1.2, z: p.z }, { ...l, y: l.y + 0.7 }, this.fx)) return;
    this.loot.splice(this.loot.indexOf(l), 1);
    p.t.safe = 0;
    if (p.team === this.attack) { p.bag += l.value; p.st.loot++; } else { p.gold += this.r.salvage; p.st.save++; }
    this.emit(l.value >= 350 ? "rare" : "loot", p, p, l.value);
  }
  action(p: P, i: Input, dt: number) {
    const t = p.t;
    if (i.act && (!p.ttl || i.act !== "A")) { p.buffer = i.act; p.ttl = this.r.buffer; }
    const a = p.ttl > 0 ? p.buffer : "";
    p.ttl = Math.max(0, p.ttl - dt);
    if ((a === "D" || a === "B") && !p.cd[a] && t.lock <= 0.12 && !this.fx.some((f) => f.owner === p.id && f.kind.startsWith("cast"))) t.lock = 0;
    if (p.a > 12 && a && again(this, p, a)) { p.ttl = 0; p.buffer = ""; return; }
    if (busy(p)) { if (a && mid(this, p, a)) { p.ttl = 0; p.buffer = ""; } return; }
    // 渦旋步可取消普攻前搖
    if (p.a === 25 && a === "E" && !p.cd.E && t.lock) { const f = this.fx.find((f) => f.owner === p.id && f.kind === "castA"); if (f) { f.life = 0; t.lock = 0; } }
    // 操控靈鷹時，再按一次普攻或 Q 可提前引爆
    if (t.scout) { if (a === "A" || a === "Q") for (const f of this.fx) if (f.owner === p.id && f.kind === "hawk") f.stage = 9; p.ttl = 0; p.buffer = ""; return; }
    if (t.bind || t.spin || (t.rush && a !== "A")) return;
    if (!a || t.lock || t.mute || t.air || t.dodge || t.block) return;
    if (a === "F") this.collect(p, this.r.pickup);
    else if (p.cd[a] > 0 || locked(this, p, a) || (t.seal && a !== "A" && a !== "B") || (t.gag && (a === "E" || a === "R")) || (t.nododge && a === "D")) return;
    else if (a === "D") {
      if (has(p, "decoy")) add(this, p, "decoy", p, 0.6, 0.8);
      this.emit("dash", p);
      if (p.a === 7) t.speed = Math.max(t.speed, 1.6);
      t.dodge = this.r.dodge; p.cd.D = this.r.dodgeCD;
      const v = dir(Math.hypot(i.x, i.z) > 0.1 ? angle({ x: 0, z: 0 }, i) : p.yaw);
      p.vx = v.x * this.r.dodgeSpeed; p.vz = v.z * this.r.dodgeSpeed;
      if (!p.ground) p.vy = Math.max(p.vy, 0.5);
    } else if (a === "B") { t.block = this.r.block; p.cd.B = this.r.blockCD; t.combat = this.r.combat; this.emit("guard", p); }
    else if (!cast(this, p, a)) return;
    p.ttl = 0; p.buffer = "";
  }
  /** 角色互相推開，不重疊 */
  part(p: P, q: P) { if (p !== q && !q.dead && Math.abs(p.y - q.y) < 1.6 && dist(p, q) < 0.87) { const v = dir(angle(q, p)), n = 0.5 * (0.87 - dist(p, q)); shift(p, v.x * n, v.z * n, this.fx); } }
  /** 採買階段：可在閘門內自由走動佈防，不能攻擊 */
  muster(inputs: Record<number, Input>, dt: number) {
    for (const p of this.ps) {
      const i = p.bot ? decide(this, p) : inputs[p.id] || empty(p.yaw);
      if (!p.bot && i.buy != null) buy(this, p, i.buy);
      fade(p.t, dt);
      move(p, i, this.fx, this.r, dt);
      for (const q of this.ps) this.part(p, q);
    }
    if (this.time <= 0) { this.fx = this.fx.filter((f) => f.kind !== "gate"); this.time = this.r.duration; this.phase = "play"; this.emit("start", this.ps[0]); }
  }
  step(inputs: Record<number, Input> = {}) {
    if (this.phase === "end") return;
    useMap(this.r.map);
    const dt = 1 / this.r.hz;
    this.tick++; this.time -= dt;
    if (this.phase === "break") {
      // 回合已分勝負：放開操作，讓角色自然煞停、落地
      for (const p of this.ps) if (!p.dead) { for (const k of ["dodge", "rush", "air", "mute", "lock", "block"] as const) p.t[k] = Math.max(0, p.t[k] - dt); p.use = false; move(p, { ...empty(p.yaw), pitch: p.pitch }, this.fx, this.r, dt); }
      if (this.time <= 0) { this.leg++; this.reset(); } return;
    }
    if (this.phase === "prep" && this.r.core) return this.muster(inputs, dt);
    if (this.phase === "prep") {
      for (const p of this.ps) { const i = inputs[p.id]; if (i?.buy != null) this.purchase(p, i.buy); if (i) { p.yaw = i.yaw; p.pitch = i.pitch; } }
      if (this.time <= 0) {
        for (const p of this.ps) if (p.free) this.purchase(p, p.offer.findIndex((m) => m >= 0));
        this.time = this.r.duration; this.phase = "play"; this.emit("start", this.ps[0]);
      }
      return;
    }
    if (!this.r.core && (this.rotate -= dt) <= 0) { this.exit = (this.exit + 1 + Math.floor(this.rand() * 3)) % 4; this.rotate = this.r.rotate; this.emit("rotate", this.ps[0]); }
    if (!this.r.core && (this.spawn -= dt) <= 0) { this.addLoot(this.rand() < 0.3); this.spawn = this.r.lootEvery; }
    for (const m of this.packs) m.cd = Math.max(0, m.cd - dt);
    for (const p of this.ps) {
      if (p.dead) {
        if (p.dead > 0) { p.cd.R = Math.max(0, p.cd.R - dt); if ((p.dead -= dt) <= 0) this.respawn(p); }
        continue;
      }
      const t = p.t;
      p.st.time += dt; p.st.move += Math.hypot(p.vx, p.vz) * dt;
      fade(t, dt); fade(p.cd, dt);
      if (!t.shield) p.shield = 0;
      if (!t.bleed) p.bleed = 0;
      p.st.lone = p.a === 11 && !this.ps.some((q) => q !== p && !q.dead && q.team === p.team && dist(p, q) < 10) ? 1 : 0;
      if (p.a === 12 && !t.combat && p.hp < p.max && Math.hypot(p.vx, p.vz) < 0.5) heal(this, p, 6 * dt);
      if (!t.halo) p.halo = -1;
      tick(this, p, dt); if (p.dead) continue;
      let i = p.bot ? decide(this, p) : inputs[p.id] || empty(p.yaw);
      if (this.r.core && !p.bot && i.buy != null) buy(this, p, i.buy);
      if (this.r.core && interact(this, p, i, dt)) i = { ...i, x: 0, z: 0, act: undefined, jump: false };
      if (t.scout) { const f = this.fx.find((f) => f.owner === p.id && f.kind === "hawk"); if (f) steer(f, i.yaw, i.pitch, dt); }
      move(p, i, this.fx, this.r, dt);
      if (this.r.quick && !p.bot && !p.t.mute && !p.t.air && !p.t.dodge) this.collect(p, this.r.magnet);
      this.action(p, i, dt);
      for (const q of this.ps)
        this.part(p, q);
      for (const m of this.packs) if (!m.cd && p.hp < p.max && body(p, { ...m, y: m.y + 0.6 }) < 1.3) { heal(this, p, this.r.med); m.cd = this.r.medEvery; this.emit("med", p); }
    }
    update(this, dt);
    if (this.r.core) return tickCore(this, dt);
    for (const p of this.ps) if (!p.dead) this.objective(p, dt);
    if (this.time <= 0 || (this.ps.some((p) => p.team === this.attack) && !this.ps.some((p) => p.team === this.attack && p.dead >= 0)) || (this.r.goal > 0 && this.scores[this.attack] >= this.r.goal)) {
      this.phase = this.leg + 1 >= this.r.rounds * 2 ? "end" : "break";
      if (this.phase === "end") for (const p of this.ps) if (!p.dead) { p.vx = p.vy = p.vz = 0; p.ground = true; }
      const last = this.legs.reduce((a, l) => ({ s: [a.s[0] + l.s[0], a.s[1] + l.s[1]], k: [a.k[0] + l.k[0], a.k[1] + l.k[1]] }), { s: [0, 0], k: [0, 0] }), kills = [0, 1].map((t) => this.ps.reduce((n, p) => n + (p.team === t ? p.kills : 0), 0));
      this.legs.push({ s: this.scores.map((v, i) => v - last.s[i]), k: kills.map((v, i) => v - last.k[i]), t: Math.round(this.r.duration - Math.max(0, this.time)) });
      this.time = this.r.break; this.emit("over", this.ps[0]);
    }
  }
}
export { agents };
