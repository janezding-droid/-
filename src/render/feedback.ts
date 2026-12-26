import * as T from "three";
import type { Game } from "../core/game";
import { gait, agents, melee } from "../config/agents";
/** 突刺動作的招式段數（雙刃與劈砍由刀光表現） */
const lunge: Record<number, number[]> = { 8: [2], 11: [0, 1], 13: [0, 1], 22: [0, 1] };
import { angle, dist, dist3, wrap, Event } from "../core/model";
import { play, voice } from "../audio/sfx";
import { hue } from "./vfx";
import type { View } from "./view";
import { Ultra } from "./ultfx";
export type Label = { v: T.Vector3; n: string; t: number; color: string; big: boolean; dx: number };
const hits = ["hit", "head", "counter", "crit", "burst"];
/** 事件 → 動畫、特效、音效、鏡頭回饋。模擬層只產生事件，不依賴此檔。 */
export class Feedback {
  seq = 0; stop = 0; slow = 0; confirm = 0; heavy = false; kill = 0; spread = 0; aim = 0; flash = 0; flashColor = "#fff"; pulse = 0; pulseColor = "#fff"; hurt = 0; speed = 0; blind = 0; blindMax = 1; beep = 0; count = 0; round = -1; medal = { n: 0, t: 0, head: false, k: "", c: "#fff" };
  incoming: { angle: number; t: number }[] = []; labels: Label[] = []; shocks: { v: T.Vector3; t: number; d: number; c: string; r: number; face: boolean }[] = []; title = { text: "", sub: "", t: 0, color: "" };
  ultra = new Ultra();
  constructor(public view: View) {}
  reset() { this.seq = 0; this.count = 0; this.round = -1; this.medal.t = 0; this.stop = this.slow = this.kill = this.confirm = this.pulse = this.hurt = this.flash = 0; this.labels = []; this.incoming = []; this.shocks = []; this.title.t = 0; this.ultra.reset(); }
  tick(dt: number) {
    for (const k of ["stop", "slow", "confirm", "kill", "flash", "pulse", "hurt", "speed", "blind"] as const) this[k] = Math.max(0, this[k] - dt);
    this.spread *= Math.exp(-dt * 9); this.title.t = Math.max(0, this.title.t - dt); this.ultra.tick(dt);
    this.incoming = this.incoming.filter((x) => (x.t -= dt) > 0); this.labels = this.labels.filter((x) => (x.t -= dt) > 0); this.shocks = this.shocks.filter((x) => (x.t -= dt) > 0);
  }
  run(g: Game, id: number, dt: number) {
    if (g.r.core) { this.slow = 0; this.stop = Math.min(this.stop, 0.012); }
    if (this.round !== g.leg) { this.round = g.leg; this.count = 0; this.ultra.reset(); } if (g.ps[id].dead) this.ultra.a = -1; this.medal.t = Math.max(0, this.medal.t - dt);
    this.tick(dt); this.blind = g.ps[id].t.blind > 0 && !g.ps[id].dead ? Math.min(this.blind, g.ps[id].t.blind + 0.05) : 0;
    // 嗶聲對齊倒數：每秒一響，最後十秒每半秒，最後五秒每四分之一秒
    const left = g.core.t, every = left > 10 ? 1 : left > 5 ? 0.5 : 0.25, mark = g.core.st === "live" ? Math.ceil(left / every) * every : -1;
    if (mark !== this.beep && mark > 0) { this.beep = mark; const me = g.ps[id], d = dist3(me, g.core); voice("beep", Math.max(0.12, 1 - d / 60), Math.sin(wrap(angle(me, g.core) - this.view.yaw)), d); }
    for (const e of g.events) if (e.seq > this.seq) { this.seq = e.seq; if (g.tick - e.tick < 40) this.handle(g, id, e); }
  }
  shock(v: T.Vector3, c: string, r: number, d = 0.35, face = true) { this.shocks.push({ v, t: d, d, c, r, face }); }
  handle(g: Game, id: number, e: Event) {
    const view = this.view, me = g.ps[id], a = g.ps[e.id], q = g.ps[e.target], k = e.kind, mine = e.id === id, onMe = e.target === id, at = new T.Vector3(e.x, e.y, e.z), kin = view.kin, fx = view.skills;
    const near = Math.max(0, 1 - dist3(me, e) / 46), pan = mine || dist(me, e) < 0.5 ? 0 : Math.sin(wrap(angle(me, e) - view.yaw)), far = dist3(me, e), snd = (n: string, gain = 1) => voice(n, (mine || onMe ? 1 : near * near * 0.9) * gain, pan, far);
    const actor = view.actors.get(a.id * 100 + a.a), other = view.actors.get(q.id * 100 + q.a);
    const act = (n: string) => { if (mine) view.hands?.play(n); actor?.play(n); };
    if (k === "swing") {
      const chain = gait[a.a].chain.length > 1; act("Attack_" + ((chain ? e.n : 0) + 1)); snd("swing_" + gait[a.a].sound, e.n === 2 ? 1.25 : 1);
      if (mine) { this.spread = Math.min(1, this.spread + gait[a.a].recoil * 0.6); if (melee(a.a)) kin.shake = Math.max(kin.shake, 0.006); }
    } else if (k === "release") {
      if (e.source === "A" && !melee(a.a)) { snd("fire_" + gait[a.a].sound); if (mine) { kin.recoil(gait[a.a].recoil); kin.shake = Math.max(kin.shake, gait[a.a].recoil * 0.02); } view.muzzleFlash(a); }
      if (e.source !== "A") { snd("cast_" + a.a + e.source); if (mine) { kin.recoil(e.source === "R" ? 1.5 : 0.8); kin.shake = Math.max(kin.shake, e.source === "R" ? 0.14 : 0.04); if (e.source === "R") kin.fov += 13; view.hands && (view.hands.charge = 1); } if (e.source === "R") view.light(at.clone().setY(at.y + 1.5), agents[a.a].color, 30, 0.45); }
      if (e.source === "A" && lunge[a.a]?.includes(gait[a.a].chain.length > 1 ? a.stage : 0)) view.stabs.push({ id: a.id, a: a.a, t: 0 });
    } else if (k === "warn") { act(e.source === "Q" ? "Skill_Q" : "Skill_E"); snd("charge", 0.7); if (mine && view.hands) view.hands.charge = 0.7; }
    else if (k === "ult") {
      act("Ult_Cast"); snd("ult_" + a.a, 1.2); const s = agents[a.a].skills.R;
      if (mine) { kin.ultT = kin.ultD = s.wind + 0.12; this.ultra.start(a.a, s.wind); if (view.hands) view.hands.charge = 2.2; kin.shake = 0.03; } else this.ultra.call(a.a, a.team === me.team);
      this.shock(at.clone().setY(at.y + 0.2), agents[a.a].color, 5, 0.6, false);
    } else if (k === "shot" && e.source === "blade") snd("fire_blade");
    else if (k === "shot") { snd("fire_heavy"); act("Attack_1"); if (mine) { kin.recoil(2.2); kin.shake = 0.08; kin.fov += 2.5; } view.muzzleFlash(a, mine ? 0.7 : 2); }
    else if (k === "slash") { act("Attack_" + (e.n === 5 ? 3 : 1 + ((e.n + 1) % 2))); snd("swing_blade", e.n === 1 || e.n === 5 ? 1.5 : 1.1); if (mine) { kin.shake = Math.max(kin.shake, e.n === 1 || e.n === 5 ? 0.09 : 0.04); kin.recoil(0.7); if (e.n === 5) kin.fov += 9; } }
    else if (k === "scout") { snd("cast_7Q", 0.9); if (mine) { this.flash = 0.12; this.flashColor = "#dff0b0"; this.speed = 0.4; } }
    else if (k === "mend") { for (let i = 0; i < 8; i++) fx.dust.add({ x: q.x + (Math.random() - 0.5) * 0.7, y: q.y + 0.3, z: q.z + (Math.random() - 0.5) * 0.7 }, { x: 0, y: 2.2, z: 0 }, new T.Color("#47fac5"), 0.08, 0.6); }
    else if (k === "dash") { act("Dodge"); snd("dash"); if (mine) this.speed = 0.3; for (let i = 0; i < 14; i++) fx.dust.add({ x: a.x + (Math.random() - 0.5) * 0.7, y: a.y + 0.2 + Math.random() * 1.5, z: a.z + (Math.random() - 0.5) * 0.7 }, { x: a.vx * 0.3, y: 0, z: a.vz * 0.3 }, new T.Color(agents[a.a].color), 0.06, 0.3, 0.12); }
    else if (k === "guard") { act("Block"); snd("guard"); }
    else if (k === "parry") {
      act("Parry_Success"); snd("parry", 1.3); const d = new T.Vector3(q.x - a.x, 0, q.z - a.z).normalize(), v = new T.Vector3(a.x, a.y + 1.35, a.z).addScaledVector(d, 0.8);
      fx.burst(v, hue.parry, 34, 9, 8, 0.075); this.shock(v, hue.parry, 2.6, 0.38); this.shock(v.clone(), "#ffffff", 1.3, 0.2); view.light(v, hue.parry, 40, 0.3); other?.play("Hit");
      if (mine) { this.flash = 0.13; this.flashColor = "#fff3cf"; this.stop = 0.1; this.slow = 0.26; kin.shake = 0.05; this.label(v, "完美彈反", hue.parry, true, 0); }
      if (onMe) { this.stop = 0.06; kin.shake = 0.06; this.label(v, "遭彈反", "#ff8f9c", true, 0); }
    } else if (hits.includes(k)) {
      const v = new T.Vector3(q.x, q.y + (k === "head" ? 1.62 : 1.15), q.z), w = Math.min(1, e.n / 70), d = new T.Vector3(q.x - a.x, 0.2, q.z - a.z).normalize(), c = k === "burst" ? "#ff4065" : k === "hit" ? "#ffe2b8" : hue.loot;
      fx.burst(v, c, 8 + Math.round(w * 22), 5 + w * 6, 10, 0.05 + w * 0.03, d); if (w > 0.45 || k !== "hit") this.shock(v, c, 0.8 + w, 0.2);
      if (other) { other.flash.value = 1; if (e.n > 14 && !q.dead) { if (!["Block", "Ult_Cast", "Skill_Q", "Skill_E"].includes(other.shot)) other.play("Hit"); } }
      snd(e.source === "basic" || e.source === "splash" ? "impact_" + gait[a.a].sound : "hit_" + (({ shard: "meteor", snare: "seal" } as Record<string, string>)[e.source] ?? e.source), 0.7 + w * 0.6); if (k === "head") snd("head_flesh", mine || onMe ? 1.25 : 0.9);
      if (mine) { this.confirm = 0.2; this.heavy = k !== "hit"; if (k === "head") play("headshot", 1.1); else play("confirm", 0.8); this.stop = Math.max(this.stop, melee(a.a) && e.source === "basic" ? 0.03 + w * 0.055 : w > 0.5 ? 0.035 : 0); kin.shake = Math.max(kin.shake, 0.012 + w * 0.045); this.label(v, (k === "burst" ? "引爆 " : k === "counter" ? "反擊 " : "") + e.n, k === "hit" ? "#ffffff" : c, k !== "hit", ((e.seq % 3) - 1) * 28); }
      if (onMe) { this.incoming.push({ angle: angle(me, a), t: 0.75 }); this.incoming = this.incoming.slice(-4); this.hurt = Math.min(0.8, 0.3 + w * 0.5); kin.shake = Math.max(kin.shake, 0.03 + w * 0.07); view.hands && !view.hands.shot && view.hands.play("Hit"); play("hurt", 0.7 + w * 0.5); }
    } else if (k === "kill") {
      other?.play("Death", true); const v = new T.Vector3(q.x, q.y + 1.1, q.z); fx.burst(v, agents[q.a].color, 46, 8, 5, 0.09); this.shock(v, agents[q.a].color, 3, 0.5); view.light(v, agents[q.a].color, 26, 0.35); snd("kill_world");
      if (mine) { this.count = Math.min(5, this.count + 1); this.medal = { n: this.count, t: 1.9, head: g.events.some((x) => x.kind === "head" && x.id === id && x.target === q.id && x.tick === e.tick), k: e.source, c: agents[q.a].color }; this.kill = 0.9; this.stop = 0.075; this.slow = 0.3; play("kill_" + this.count); }
    } else if (k === "impact") { fx.burst(at, agents[a.a].color, e.source === "bolt" ? 5 : 14, 5, 9, 0.055); this.shock(at, agents[a.a].color, 0.7, 0.2); for (let i = 0; i < 3; i++) fx.dust.add(at, { x: (Math.random() - 0.5) * 1.5, y: 0.7, z: (Math.random() - 0.5) * 1.5 }, new T.Color("#8b8378"), 0.35, 0.6, 0, 0, 1); snd("impact_wall", 0.7); }
    else if (k === "ricochet") { fx.burst(at, agents[a.a].color, 18, 7, 7); this.shock(at, agents[a.a].color, 1, 0.22); snd("ricochet"); }
    else if (k === "boom") { snd("boom", 1.3); view.light(at.clone().setY(at.y + 1), "#ff8a3a", 60, 0.45); this.shock(at.clone().setY(at.y + 0.15), "#ffb060", 6, 0.5, false); kin.shake = Math.max(kin.shake, 0.12 * near * near); }
    else if (k === "bank" || k === "loot" || k === "rare" || k === "med") { const c = k === "med" ? hue.ally : hue.loot, v = at.clone().setY(at.y + 0.9); for (let i = 0; i < 24; i++) fx.dust.add({ x: at.x + (Math.random() - 0.5), y: at.y + 0.1, z: at.z + (Math.random() - 0.5) }, { x: 0, y: 2 + Math.random() * 3.5, z: 0 }, new T.Color(c), 0.09, 0.7, 0.05); this.shock(v, c, k === "bank" ? 4 : 1.6, 0.45, false); if (a.team === me.team) play(k, mine ? 1 : 0.6); else if (k !== "med") play("alarm", 0.6); if (mine) { this.pulse = 0.35; this.pulseColor = c; if (k === "bank") this.label(v, "+" + e.n + " 入庫", hue.loot, true, 0); } }
    else if (k === "flick") snd("swing_" + gait[a.a].sound, 0.9);
    else if (k === "slam" && e.source === "volley") { snd("hit_volley", 1.6); kin.shake = Math.max(kin.shake, 0.05 * near * near); }
    else if (k === "slam") { snd("cast_6E", 1.3); this.shock(at.clone().setY(at.y + 0.2), "#ff8a4a", 5.5, 0.45, false); view.light(at.clone().setY(at.y + 1), "#ff7a3a", 40, 0.35); if (mine) { kin.dip.v -= 2.4; kin.shake = 0.13; } else kin.shake = Math.max(kin.shake, 0.08 * near * near); }
    else if (k === "flash") { snd("flash", 1.3); view.light(at, "#fff2b0", 90, 0.3); }
    else if (k === "blinded") { if (onMe) { this.blind = me.t.blind; this.blindMax = Math.max(0.4, me.t.blind); play("blinded"); } if (mine) this.label(new T.Vector3(q.x, q.y + 1.6, q.z), "致盲", "#ffe97a", true, 0); }
    else if (k === "mark" && e.source === "seen") { snd("seen", mine ? 1 : 0.8); this.shock(new T.Vector3(q.x, q.y + 1.1, q.z), "#ff5a6e", 1.3, 0.35); if (onMe) { play("seen"); this.label(new T.Vector3(q.x, q.y + 1.7, q.z), "位置暴露", "#ff8f9c", true, 0); } }
    else if (k === "break") { snd("break", 1.1); fx.burst(at, agents[q.a].color, 30, 7, 9, 0.09); this.shock(at, agents[q.a].color, 1.8, 0.3); for (let i = 0; i < 4; i++) fx.dust.add(at, { x: (Math.random() - 0.5) * 3, y: 1.2, z: (Math.random() - 0.5) * 3 }, new T.Color("#7a7068"), 0.7, 0.8, 0, 0, 1); if (mine && e.source !== "jade" && e.source !== "vow") this.label(at, e.source === "echo" ? "殘影" : "摧毀", hue.loot, true, 0); }
    else if (k === "toll") { voice("toll", Math.max(0.25, near) * (e.source === "knell" ? 1.4 : 0.9), pan, far); if (e.source === "knell") { view.light(at.clone().setY(at.y + 1.5), agents[a.a].color, 60, 0.6); this.shock(at.clone().setY(at.y + 1), agents[a.a].color, 30, 0.7, false); kin.shake = Math.max(kin.shake, 0.1 * near); } }
    else if (k === "heed") { snd("heed"); this.shock(new T.Vector3(q.x, q.y + 1.3, q.z), "#ffc23a", 1.6, 0.3); }
    else if (k === "revive") { voice("revive", Math.max(0.3, near), pan, far); view.light(at.clone().setY(at.y + 1), "#38f0d0", 50, 0.8); this.shock(at.clone().setY(at.y + 0.2), "#38f0d0", 4, 0.8, false); other?.play("Jump_Start"); if (other) other.shot = ""; }
    else if (k === "chirp" || k === "rewrite" || k === "soul" || k === "recall") { snd(k === "recall" ? "recall_horn" : k, k === "recall" ? 1.2 : 1); this.shock(at.clone().setY(at.y + 0.9), agents[a.a].color, k === "chirp" ? 2.2 : 2.6, 0.5, k !== "chirp"); }
    else if (k === "mark") { this.shock(new T.Vector3(q.x, q.y + 1.2, q.z), "#a4dc4f", 1.6, 0.4); snd("mark", 0.9); if (onMe) play("mark"); }
    else if (k === "snare") { this.shock(new T.Vector3(q.x, q.y + 0.3, q.z), "#ee62ff", 3.2, 0.45, false); snd("snare", 1.2); }
    else if (k === "blink") { snd("cast_10E"); if (mine) { this.speed = 0.35; this.flash = 0.1; this.flashColor = "#e8b0ff"; kin.reset(me); } }
    else if (k === "planting") { snd("planting", 1.1); act("Skill_Q"); } else if (k === "defusing") { snd("defusing", 1.1); act("Block"); }
    else if (k === "plant") { play("plant"); this.shock(at.clone().setY(at.y + 0.8), hue.danger, 5, 0.7, false); } else if (k === "defuse") { play("defuse"); this.shock(at.clone().setY(at.y + 0.8), hue.ally, 6, 0.8, false); }
    else if (k === "drop") snd("guard", 0.8);
    else if (k === "coreboom") { play("coreboom"); view.light(at.clone().setY(at.y + 2), "#ffb060", 160, 1); this.shock(at.clone().setY(at.y + 0.6), "#ffd08a", 20, 1.1, false); kin.shake = Math.max(kin.shake, 0.32 * Math.max(0.25, near)); this.flash = 0.16; this.flashColor = "#ffe2b8"; }
    else if (k === "aegis") { this.shock(at.clone().setY(at.y + 1), "#9fe8ff", 2.2, 0.5); snd("guard", 1.2); }
    else if (k === "start") play("start"); else if (k === "rotate") play("rotate", 0.7); else if (k === "over") play("over");
  }
  label(v: T.Vector3, n: string, color: string, big: boolean, dx: number) { this.labels.push({ v: v.clone().setY(v.y + 0.35), n, t: 0.7, color, big, dx }); this.labels = this.labels.slice(-6); }
}
