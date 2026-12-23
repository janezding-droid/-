import * as T from "three";
import type { Game } from "../core/game";
import { agents, areaOf } from "../config/agents";
import { Effect, P, dir, dist } from "../core/model";
import { exits } from "../config/maps";
import type { AssetManager } from "./assets";
import { Particles, Stage, hue } from "./vfx";
const rnd = (n = 1) => (Math.random() - 0.5) * 2 * n, V = (x: number, y: number, z: number) => new T.Vector3(x, y, z);
const col = new T.Color();
const controlKinds = ["net", "sanctum", "void", "sound", "chime"], controlCasts = ["4Q", "4E", "4R", "5E"];
/** 每位特務的 Q／E／R 各有獨立造型：道具、地面紋理、殼層與粒子皆不共用 */
export class SkillFx {
  dt = 0; seen = new WeakMap<Effect, number>();
  constructor(public stage: Stage, public dust: Particles, public assets: AssetManager) {}
  prop(name: string, color?: string, power = 3) {
    const h = this.stage.use("prop" + name, () => { const p = this.assets.prop(name); p.g.userData.glow = p.glow; p.g.userData.empty = !p.g.children.length; return p.g; });
    if (h.userData.empty) { const p = this.assets.prop(name); if (p.g.children.length) { h.add(...p.g.children); h.userData.glow = p.glow; h.userData.empty = false; } }
    h.rotation.set(0, 0, 0); h.scale.setScalar(1);
    if (color) for (const m of h.userData.glow as T.MeshStandardMaterial[]) { m.emissive.set(color); m.emissiveIntensity = power; }
    return h;
  }
  /** 每秒 n 顆的穩定噴發 */
  emit(n: number, f: () => void) { let k = n * this.dt; k = Math.floor(k) + (Math.random() < k % 1 ? 1 : 0); while (k-- > 0) f(); }
  aimed(o: T.Object3D, yaw: number, pitch: number) { o.rotation.set(-pitch, Math.PI - yaw, 0, "YXZ"); }
  items(g: Game, me: P) {
    const s = this.stage, e = exits[g.exit], t = s.time;
    s.field("exit", e, g.r.radius, hue.loot, 1.2); s.shell("pipe", 1, e, g.r.radius, 3.4, hue.loot, 0.55); s.glow("beam", { x: e.x, y: 16, z: e.z }, 0.16, 0.16, 32, hue.loot, 1.6, 0.5).rotation.x = Math.PI / 2;
    this.emit(7, () => this.dust.add({ x: e.x + rnd(2.6), y: 0.1, z: e.z + rnd(2.6) }, { x: 0, y: 1.4, z: 0 }, col.set(hue.loot), 0.13, 1.8));
    for (const m of g.packs) if (!m.cd) { const o = this.prop("P_Med", hue.ally, 2.6); o.position.set(m.x, m.y + 0.12 + 0.05 * Math.sin(t * 2), m.z); o.rotation.y = t * 0.7; s.field("aim", m, 0.8, hue.ally, 0.35); }
    for (const l of g.loot) {
      const k = l.value >= 350 ? 2 : l.value >= 200 ? 1 : 0, c = k === 2 ? hue.loot : k === 1 ? "#ffb0ff" : "#ffe9b0", o = this.prop("P_Loot" + k, c, 2.4 + k), far = Math.min(1, dist(l, me) / 14);
      o.position.set(l.x, l.y + 0.92 + 0.08 * Math.sin(t * 2.2 + l.x), l.z); o.rotation.y = t * 1.1;
      s.field("aim", l, 0.6 + k * 0.12, c, 0.5); s.glow("beam", { x: l.x, y: l.y + 2.6 + k, z: l.z }, 0.03 + k * 0.016, 0.03 + k * 0.016, 3.6 + k * 2, c, 1.7, 0.2 + far * 0.45).rotation.x = Math.PI / 2;
      this.emit(2 + k * 4, () => this.dust.add({ x: l.x + rnd(0.4), y: l.y + 0.5, z: l.z + rnd(0.4) }, { x: 0, y: 0.8, z: 0 }, col.set(c), 0.07, 1));
    }
  }
  tell(g: Game, me: P, f: Effect, muzzle: T.Vector3) {
    const p = g.ps[f.owner], ally = p.team === me.team, k = f.kind.slice(-1), key = p.a + k, u = f.time / (f.time + Math.max(f.life, 0) + 1e-3), s = this.stage;
    if (p === me && k === "A") return;
    const c = ally ? agents[p.a].color : f.b ? hue.parry : controlCasts.includes(key) ? hue.control : hue.danger;
    // 起手閃光：金＝可格擋，猩紅＝必須閃避，紫＝控場
    if (!ally) {
      const pw = k === "A" ? 1 : 1.5; if (k !== "A" || p.a < 2 || !f.b) { const h = s.glow("ball", muzzle, 0.07 * pw * (0.6 + u), 0.07 * pw * (0.6 + u), 0.07 * pw * (0.6 + u), c, 4); h.scale.multiplyScalar(1 + 0.4 * Math.sin(s.time * 50)); const r = s.glow("ring", muzzle, 1, 1, 1, c, 2.4, 1 - u); r.scale.setScalar(0.12 + 0.5 * pw * (1 - u)); r.userData.face = true; }
    }
    if (k === "A") return;
    this.emit(60, () => { const a = Math.random() * 6.28, r = 0.7 + Math.random() * 0.6, o = V(Math.cos(a) * r, rnd(0.6), Math.sin(a) * r); this.dust.add(muzzle.clone().add(o), o.multiplyScalar(-3.4), col.set(c), 0.045, 0.28, 0.05); });
    const mode = ally ? "aim" : f.b ? "parry" : controlCasts.includes(key) ? "net" : "danger", a = ally ? 0.55 : 1.15;
    if (key === "1R") { const d = dir(f.yaw); for (const q of [-4.6, 4.6]) s.field(mode, { x: p.x + d.x * q, y: p.y, z: p.z + d.z * q }, 4.7, c, a, u); }
    else if (key === "0Q") for (const y of [0, Math.PI / 2]) s.field("lane", p, 1.25, c, a, u, f.yaw + y, 6.4);
    else if (key === "1E" || key === "3E") { const w = key === "1E" ? 2.1 : 0.95, d = dir(f.yaw); s.field("lane", { x: p.x + d.x * 9, y: p.y, z: p.z + d.z * 9 }, w, c, a, u, f.yaw, 9); }
    else if (key in areaOf && key !== "2Q") s.field(mode, f, areaOf[key], c, a, u);
    else if (key === "3Q") s.field(mode, p, 5.4, c, a * 0.8, u);
    else if (!ally && k !== "Q") { const d = dir(p.yaw, p.pitch), b = s.glow("beam", { x: p.x + d.x * 8, y: p.y + 1.45 + d.y * 8, z: p.z + d.z * 8 }, 0.02 + u * 0.03, 0.02 + u * 0.03, 15, c, 2.2, 0.25 + u * 0.6); this.aimed(b, p.yaw, p.pitch); }
  }
  draw(g: Game, me: P, f: Effect, from?: T.Vector3) {
    const p = g.ps[f.owner], ally = p.team === me.team, base = agents[p.a].color, s = this.stage, t = s.time, k = f.kind, d = dir(f.yaw, f.pitch), D = this.dust;
    const c = ally ? base : controlKinds.includes(k) ? hue.control : f.b ? hue.parry : hue.danger, first = !this.seen.has(f); if (first) this.seen.set(f, t);
    const zone = ally ? (["flag", "sanctum", "stasis"].includes(k) ? hue.ally : base) : c;
    const age = Math.min(1, f.time * 5), fade = Math.min(1, f.life * 3), at = V(f.x, f.y, f.z);
    if (from && f.time < 0.14) at.lerp(from, 1 - f.time / 0.14);
    if (f.speed && f.time < 0.012 && !from) return;
    const tail = (n: number, size: number, life: number, spread = 0.04, grav = 0) => this.emit(n, () => D.add({ x: at.x + rnd(spread) - d.x * Math.random() * f.speed * this.dt, y: at.y + rnd(spread) - d.y * Math.random() * f.speed * this.dt, z: at.z + rnd(spread) - d.z * Math.random() * f.speed * this.dt }, { x: rnd(spread * 8), y: rnd(spread * 8), z: rnd(spread * 8) }, col.set(c), size, life, 0, grav));
    const tracer = (l: number, w: number, tone = c, power = 3) => { const b = s.glow("beam", { x: at.x - d.x * l * 0.5, y: at.y - d.y * l * 0.5, z: at.z - d.z * l * 0.5 }, w, w, l, tone, power); this.aimed(b, f.yaw, f.pitch); return b; };
    switch (k) {
      case "basic":
        if (p.a === 2) { const o = this.prop("P_Dragon", c, 4); o.position.copy(at); o.scale.set(0.35, 0.35, 0.5); this.aimed(o, f.yaw, f.pitch); tracer(3.4, 0.018); tracer(1.4, 0.04, "#ffffff", 2.5); tail(70, 0.07, 0.25); }
        if (p.a === 3) { const o = this.prop("P_Boulder", c, 3); o.position.copy(at); o.scale.setScalar(0.3); o.rotation.set(-t * 9, Math.PI - f.yaw, 0); tail(60, 0.14, 0.35, 0.12, -1); this.emit(22, () => D.add(at, { x: rnd(0.3), y: 0.4, z: rnd(0.3) }, col.set("#4d4540"), 0.35, 0.7, 0, 0, 1)); }
        if (p.a === 4) for (const j of [0, 1, 2]) { const o = s.glow("ring", at, 1, 1, 1, c, 2.6 - j * 0.6, 0.95 - j * 0.25), r = (0.16 + Math.min(f.time * 1.6, 0.34)) * (1 - j * 0.24); o.position.addScaledVector(V(d.x, d.y, d.z), -j * 0.3); o.scale.set(r, r, r * 2); this.aimed(o, f.yaw, f.pitch); }
        if (p.a === 5) { const o = s.glow("ring", at, 0.2, 0.2, 0.2, c, 3.6); o.rotation.set(Math.PI / 2 - f.pitch, 0, t * 20 + f.yaw, "YXZ"); s.glow("ball", at, 0.07, 0.05, 0.07, "#ffffff", 3); tracer(1.5, 0.03, c, 2); tail(40, 0.06, 0.2); }
        break;
      case "splash": s.shell("ball", 3, at, f.r * (0.35 + f.time * 5), f.r * (0.35 + f.time * 5), "#ff8a30", 1 - f.time / 0.16); break;
      case "whip": { const u = f.time / 0.24; for (const y of [0, Math.PI / 2]) s.field("lane", p, 1.1, c, 0.7 * (1 - u), 1, f.yaw + y, 6.4); for (let j = 0; j < 4; j++) { const y = f.yaw + (j * Math.PI) / 2, a = dir(y), o = this.prop("P_Crescent", c, 4 * (1 - u * 0.5)), q = 1.8 + u * 4.2; o.position.set(p.x + a.x * q, p.y + 1.05, p.z + a.z * q); this.aimed(o, y, 0); o.rotation.z = j % 2 ? 1.15 : -1.15; o.scale.set(1.15, 1, 1.15); } this.emit(p === me ? 160 : 380, () => { const j = Math.floor(Math.random() * 4), a = dir(f.yaw + (j * Math.PI) / 2), r = 2 + Math.random() * 4; D.add({ x: p.x + a.x * r + rnd(0.3), y: p.y + 0.9 + rnd(0.3), z: p.z + a.z * r + rnd(0.3) }, { x: a.x * 7, y: 1 + rnd(2), z: a.z * 7 }, col.set(c), 0.06, 0.35, 0.06, 6); }); break; }
      case "ring": { for (let j = 0; j < 3; j++) { const o = this.prop("P_Crescent", c, 4.5); o.position.copy(at); o.rotation.set(0.35, t * 22 + (j * Math.PI * 2) / 3, 0); o.scale.setScalar(0.3); } const o = s.glow("ring", at, 0.42, 0.42, 0.42, c, 2.4); o.rotation.x = Math.PI / 2 + 0.35; tail(110, 0.07, 0.3, 0.3); break; }
      case "moon": { const o = this.prop("P_Crescent", c, 6), w = f.r * 1.05; o.position.copy(at); this.aimed(o, f.yaw, f.pitch); o.rotation.z = f.stage ? 0.7 : -0.7; o.scale.set(w, 1, w); const e = this.prop("P_Crescent", "#ffffff", 1.6); e.position.copy(at).addScaledVector(V(d.x, d.y, d.z), -0.5); e.rotation.copy(o.rotation); e.scale.set(w * 0.85, 0.5, w * 0.7); tail(170, 0.09, 0.45, 0.9, 2); break; }
      case "swords": s.field("swords", { x: p.x, y: p.y, z: p.z }, f.r, zone, 1.1 * fade); for (let j = 0; j < 7; j++) { const a = t * 2.4 + (j * Math.PI * 2) / 7, o = this.prop("P_Sword", zone, 3.5); o.position.set(p.x + Math.cos(a) * f.r * 0.86 * age, p.y + 0.75 + 0.12 * Math.sin(t * 3 + j), p.z + Math.sin(a) * f.r * 0.86 * age); o.rotation.y = -a; o.scale.setScalar(0.92 * age * fade); } break;
      case "reflect": { const o = this.prop("P_Sword", c, 4); o.position.copy(at); this.aimed(o, f.yaw, f.pitch); o.rotateX(Math.PI / 2); o.scale.setScalar(0.85); tracer(2.6, 0.04); tail(60, 0.07, 0.25); break; }
      case "ram": { for (let j = -2; j <= 2; j++) { const a = dir(f.yaw + Math.PI / 2), o = this.prop("P_Rock" + ((j + 3) % 3), zone, 2.6), h = 0.8 - Math.abs(j) * 0.12 + 0.1 * Math.sin(t * 30 + j * 2); o.position.set(at.x + a.x * j * 0.85, at.y - 0.25, at.z + a.z * j * 0.85); o.rotation.set(-0.35, Math.PI - f.yaw + j, 0); o.scale.set(0.8, h, 0.8); } s.field("lane", { x: at.x - d.x * 2.2, y: at.y, z: at.z - d.z * 2.2 }, 2.1, zone, 1, 1, f.yaw, 2.6); this.emit(130, () => { const a = dir(f.yaw + Math.PI / 2), r = rnd(2); D.add({ x: at.x + a.x * r, y: at.y + 0.2, z: at.z + a.z * r }, { x: d.x * 5 + rnd(2), y: 2 + Math.random() * 4, z: d.z * 5 + rnd(2) }, col.set(Math.random() < 0.5 ? zone : "#8d7a5e"), 0.09, 0.5, 0.03, 12); }); this.emit(30, () => D.add({ x: at.x + rnd(1.8), y: at.y + 0.3, z: at.z + rnd(1.8) }, { x: rnd(1), y: 1, z: rnd(1) }, col.set("#7a6c58"), 0.8, 0.9, 0, 0, 1)); break; }
      case "quake": { const u = f.time / 0.38; s.field("quake", f, f.r, zone, 1.4 * (1 - u * 0.7), u); s.shell("pipe", 1, at, f.r * (0.5 + u * 0.5), 2.6 * (1 - u), zone, 1); const o = this.prop("P_Sword", zone, 5); o.position.set(f.x, f.y + 1.2 + Math.max(0, 0.12 - f.time) * 60, f.z); o.rotation.set(Math.PI, 1, 0.08); o.scale.setScalar(2.1 * Math.min(1, (1 - u) * 3)); if (first) for (let j = 0; j < 46; j++) { const a = Math.random() * 6.28, r = Math.random() * f.r; D.add({ x: f.x + Math.cos(a) * r, y: f.y + 0.1, z: f.z + Math.sin(a) * r }, { x: Math.cos(a) * 3, y: 4 + Math.random() * 6, z: Math.sin(a) * 3 }, col.set(j % 3 ? "#8d7a5e" : zone), 0.13, 0.8, 0.04, 14); } break; }
      case "tower": { const b = this.prop("P_TowerBase", zone, 3), h = this.prop("P_TowerHead", zone, 3), y = f.y + 0.93; b.position.copy(at); b.scale.setScalar(age); h.position.set(f.x, y * age + f.y * (1 - age), f.z); h.rotation.y = Math.PI - f.yaw + (f.period > 0 ? 0 : Math.sin(t) * 0.7); h.scale.setScalar(age); s.field("aim", f, 0.9, ally ? base : hue.danger, 0.5); break; }
      case "bolt": tracer(1.3, 0.02); tracer(0.5, 0.045, "#ffffff", 2.4); tail(24, 0.05, 0.16); break;
      case "barrel": { const o = this.prop("P_Barrel", c, 2 + 3 * (Math.sin(f.time * f.time * 34) > 0 ? 1 : 0)), h = Math.max(0, 1 - f.time * 5); o.position.set(f.x, f.y + h * h * 2.4, f.z); o.rotation.set(h * 3, f.yaw, 0); s.field(ally ? "aim" : "danger", f, 4, ally ? base : hue.danger, 0.9, 1 - f.life / 1.2); this.emit(40, () => D.add({ x: f.x + 0.09, y: f.y + 1.1, z: f.z + 0.03 }, { x: rnd(1), y: 1.6, z: rnd(1) }, col.set("#ffb03a"), 0.05, 0.3, 0.04, 5)); break; }
      case "blast": case "riposte": case "decoyburst": { const u = Math.min(1, f.time / 0.16), w = f.r * (0.4 + u * 0.6), q = k === "blast" ? "#ff7a26" : k === "riposte" ? hue.parry : base; s.shell("ball", k === "blast" ? 3 : 2, { ...f, y: f.y + 0.6 }, w, w * 0.8, q, 1.6 * (1 - u)); s.field(k === "blast" ? "quake" : "bell", f, f.r, q, 1.5 * (1 - u), u); if (first) for (let j = 0; j < (f.r > 3 ? 60 : 24); j++) { const a = Math.random() * 6.28, b = Math.random() * 1.4, q2 = (3 + Math.random() * 8) * (f.r / 3.5); D.add({ x: f.x, y: f.y + 0.5, z: f.z }, { x: Math.cos(a) * Math.cos(b) * q2, y: Math.sin(b) * q2, z: Math.sin(a) * Math.cos(b) * q2 }, col.set(k === "blast" ? (j % 3 ? "#ff8a2a" : "#ffe08a") : q), 0.13, 0.55, 0.06, 7, 0, 2); if (k === "blast" && j % 4 === 0) D.add({ x: f.x + rnd(1), y: f.y + 0.6, z: f.z + rnd(1) }, { x: rnd(1.6), y: 1.6, z: rnd(1.6) }, col.set("#3d3633"), 1.3, 1.2, 0, 0, 1); } break; }
      case "fire": s.field("fire", f, f.r * 1.1, ally ? "#ff9a3a" : hue.danger, fade); if (!ally && f.r > 2) s.field("danger", f, f.r, hue.danger, 0.4, 1); this.emit(f.r * 6, () => D.add({ x: f.x + rnd(f.r * 0.7), y: f.y + 0.1, z: f.z + rnd(f.r * 0.7) }, { x: rnd(0.3), y: 1.4 + Math.random(), z: rnd(0.3) }, col.set(Math.random() < 0.6 ? "#ff7a26" : "#ffd070"), 0.12, 0.7)); break;
      case "dragon": { const o = this.prop("P_Dragon", c, 6); o.position.copy(at); this.aimed(o, f.yaw, f.pitch); o.rotateZ(t * 16); o.scale.set(2.1, 2.1, 1.9); tracer(7, 0.07, c, 3.4); tracer(3, 0.13, "#ffffff", 1.6); for (let j = 0; j < 5; j++) { const a = t * 34 + j * 1.25, u = V(-d.z, 0, d.x), w = V(d.x, d.y, d.z).cross(u); D.add(at.clone().addScaledVector(u, Math.cos(a) * 0.55).addScaledVector(w, Math.sin(a) * 0.55), { x: 0, y: 0, z: 0 }, col.set(c), 0.12, 0.42); } break; }
      case "wall": { const o = this.prop("P_Rock" + (Math.round(Math.abs(f.x * 7)) % 3), zone, 2.2), h = Math.min(1, f.time * 7) * Math.min(1, f.life * 4); o.position.set(f.x, f.y - (1 - h) * 2.2, f.z); o.rotation.y = f.x * 3; o.scale.set(0.98, 1, 0.98); if (first) for (let j = 0; j < 12; j++) D.add({ x: f.x + rnd(0.5), y: f.y + 0.2, z: f.z + rnd(0.5) }, { x: rnd(2), y: 2 + Math.random() * 3, z: rnd(2) }, col.set("#8a7460"), 0.5, 0.8, 0, 6, 1); break; }
      case "spike": s.field("spikes", f, f.r, zone, 1.5 * (1 - f.time / 0.22), f.time / 0.2); if (first) this.burst({ x: p.x + d.x * 1.5, y: p.y + 0.2, z: p.z + d.z * 1.5 }, zone, 30, 7, 10); break;
      case "spikes": s.field("spikes", f, 5.4, zone, 1.1 * fade); if (!ally) s.field("danger", f, f.r, hue.danger, 0.6, 1); for (let j = 0; j < 17; j++) { const a = j * 2.39996, r = 5 * Math.sqrt((j + 0.5) / 17), ph = (f.time * 2 + j * 0.13) % 1, h = ph < 0.14 ? ph / 0.14 : Math.max(0, 1 - (ph - 0.14) * 1.5), o = this.prop("P_Spike", zone, 3); o.position.set(f.x + Math.cos(a) * r, f.y - 2.1 * (1 - h * fade), f.z + Math.sin(a) * r); o.rotation.y = a * 3; } break;
      case "meteor": { const o = this.prop("P_Boulder", c, 4); o.position.set(at.x, at.y + 0.9, at.z); o.rotation.set(0, Math.PI - f.yaw, 0, "YXZ"); o.rotateX(f.time * 17); o.scale.setScalar(0.95); this.emit(90, () => D.add({ x: at.x + rnd(0.7), y: at.y + Math.random() * 1.7, z: at.z + rnd(0.7) }, { x: -d.x * 3 + rnd(1), y: 1.5 + rnd(1), z: -d.z * 3 + rnd(1) }, col.set(Math.random() < 0.5 ? "#ff6a1c" : "#ffc04a"), 0.2, 0.6)); this.emit(20, () => D.add({ x: at.x, y: at.y + 1.3, z: at.z }, { x: rnd(0.6), y: 1.4, z: rnd(0.6) }, col.set("#352e2b"), 1, 1.2, 0, 0, 1)); break; }
      case "shard": { const o = this.prop("P_Boulder", c, 4); o.position.copy(at); o.scale.setScalar(0.28); o.rotation.set(t * 12, f.yaw, 0); tail(40, 0.1, 0.3, 0.1); break; }
      case "net": s.field("net", f, f.r, zone, 1.3 * age * fade); for (let j = 0; j < 6; j++) { const a = (j * Math.PI) / 3 + t * 0.25, e = V(f.x + Math.cos(a) * f.r * 0.94, f.y, f.z + Math.sin(a) * f.r * 0.94), top = V(f.x, f.y + 3.4 * age, f.z), m = e.clone().lerp(top, 0.5), l = e.distanceTo(top), b = s.glow("beam", m, 0.02, 0.02, l, zone, 2.6, 0.8 * fade); b.lookAt(top); for (let q = 0; q < 5; q++) { const o = s.glow("ring", e.clone().lerp(top, (q + ((t * 0.7) % 1)) / 5), 0.12, 0.12, 0.12, zone, 2, fade); o.lookAt(top); o.rotateY(q % 2 ? Math.PI / 2 : 0); } } s.glow("ball", { x: f.x, y: f.y + 3.4 * age, z: f.z }, 0.16, 0.16, 0.16, zone, 4); break;
      case "sound": case "chime": { const big = k === "chime"; for (let j = 0; j < 4; j++) { const o = s.glow("ring", at, 1, 1, 1, big ? "#f3d8ff" : c, (big ? 4 : 2.6) * (1 - j * 0.2), 0.9 - j * 0.2), r = f.r * (0.5 + Math.min(0.5, f.time * 1.6)) * (1 - j * 0.12); o.position.addScaledVector(V(d.x, d.y, d.z), -j * 0.42); o.scale.set(r, r, r * 1.6); this.aimed(o, f.yaw, f.pitch); } if (big) s.shell("ball", 3, at, f.r * 0.8, f.r * 0.8, c, 0.35); tail(big ? 90 : 40, 0.07, 0.35, f.r * 0.7); break; }
      case "void": { const w = f.r, h = f.y + 1.7; s.field("void", f, w, ally ? base : hue.control, 1.2 * fade); const o = s.use("hole", () => { const m = new T.Mesh(new T.IcosahedronGeometry(1, 4), new T.MeshBasicMaterial({ color: 0x030008 })); return m; }); o.position.set(f.x, h, f.z); o.scale.setScalar(0.35 + w * 0.13); s.shell("ball", 3, { x: f.x, y: h, z: f.z }, 0.42 + w * 0.155, 0.42 + w * 0.155, base, 1.5); for (let j = 0; j < 3; j++) { const q = s.glow("ring", { x: f.x, y: h, z: f.z }, 1, 1, 1, j ? base : "#ffd9ff", 3 - j, 0.9); q.scale.set(0.6 + w * (0.2 + j * 0.09), 0.6 + w * (0.2 + j * 0.09), 1.4); q.rotation.set(1.25 + j * 0.12, 0.2, t * (4 - j)); } this.emit(110, () => { const a = Math.random() * 6.28, r = w * (0.7 + Math.random() * 0.5), e = V(f.x + Math.cos(a) * r, f.y + Math.random() * 3, f.z + Math.sin(a) * r), v = V(f.x, h, f.z).sub(e).multiplyScalar(1.7).add(V(-Math.sin(a) * 4, 0, Math.cos(a) * 4)); D.add(e, v, col.set(base), 0.06, 0.5, 0.07); }); break; }
      case "flag": { const b = dir(p.yaw + 2.4), o = this.prop("P_Banner", zone, 2.6); o.position.set(p.x + b.x * 0.9, p.y + (1 - age) * 3, p.z + b.z * 0.9); o.rotation.y = Math.PI - p.yaw; s.field("flag", p, f.r, zone, 0.95 * fade); s.shell("pipe", 1, p, f.r, 1.5, zone, 0.45 * fade); this.emit(16, () => D.add({ x: p.x + rnd(f.r * 0.7), y: p.y + 0.1, z: p.z + rnd(f.r * 0.7) }, { x: 0, y: 1.6, z: 0 }, col.set(zone), 0.09, 1.2)); break; }
      case "sanctum": s.field("sanctum", f, f.r, zone, 1.15 * fade); s.shell("dome", 0, f, f.r * age, f.r * 0.72 * age, zone, 0.55 * fade); break;
      case "stasis": { s.field("stasis", f, f.r, zone, 1.2 * fade); s.shell("dome", 2, f, f.r * age, f.r * 0.8 * age, zone, 0.6 * fade); for (const [j, w] of [[0, 0.72], [1, 0.5]] as const) { const o = this.prop("P_Dial", zone, 2.4); o.position.set(f.x, f.y + 2.5 + j * 0.9, f.z); o.scale.setScalar(f.r * w * age); o.rotation.set(j ? 0.18 : -0.12, t * (j ? -1.4 : 0.8), 0.1); } break; }
      case "decoy": s.shell("ball", 2, { x: f.x, y: f.y + 0.95, z: f.z }, 0.42, 0.95, base, 0.7 + 0.5 * Math.sin(t * 30)); s.field("aim", f, 3.2 * (1 - f.life / 0.8), base, 0.7); break;
    }
  }
  burst(p: T.Vector3Like, c: string, n: number, speed: number, grav = 9, size = 0.07, bias?: T.Vector3) {
    for (let i = 0; i < n; i++) { const v = V(rnd(), rnd(), rnd()).normalize().multiplyScalar(speed * (0.3 + Math.random() * 0.7)); if (bias) v.addScaledVector(bias, speed * 0.6); this.dust.add(p, v, col.set(i % 4 ? c : "#ffffff"), size * (0.6 + Math.random() * 0.8), 0.22 + Math.random() * 0.3, 0.075, grav, 0, 2.5); }
  }
}
