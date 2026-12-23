import * as T from "three";
import { Game } from "../core/game";
import type { P } from "../core/model";
import { wrap } from "../core/model";
import type { Rules } from "../config/rules";
import type { Control } from "../input/control";
import type { View } from "../render/view";
import { sink } from "../audio/sfx";
import type { Clip } from "./tape";
export type Shot = "fp" | "tp" | "orbit";
const mix = (a: number, b: number, u: number) => a + (b - a) * u, turn = (a: number, b: number, u: number) => a + wrap(b - a) * u;
/** 重播一段高光：把存下的狀態逐格餵給同一套畫面與音效 */
export class Reel {
  g: Game; t = 0; at = 0; cam = { yaw: 0, pitch: 0, aim: "" }; gone: Set<number>; over = false; paused = false; after?: () => void;
  constructor(public view: View, public clip: Clip, r: Rules, public who = clip.star, public shot: Shot = "fp") {
    this.g = Object.create(Game.prototype) as Game; Object.assign(this.g, { r, leg: clip.leg, attack: clip.attack, exit: 0, loot: [], packs: [], legs: [], seq: 0, events: [], rotate: 0, spawn: 0, seed: 1 });
    this.gone = new Set(clip.frames[0].ps.filter((p) => p.dead).map((p) => p.id)); this.rewind();
  }
  get length() { return (this.clip.frames.length - 1) / this.clip.rate + 0.7; }
  rewind() {
    const v = this.view, f = this.clip.frames[0]; this.t = this.at = 0; this.over = false; v.fb.reset(); v.fb.seq = (f.ev[0]?.seq ?? 1) - 1; v.fb.round = this.clip.leg; v.shot = this.shot; v.spin = f.ps[this.who].yaw + 2.4; v.lastDead = 0; v.dust.life.fill(0); this.pose(0, 0, []); v.kin.reset(this.g.ps[this.who]); this.cam.yaw = this.g.ps[this.who].yaw; v.camPos.set(0, 0, 0);
  }
  private pose(k: number, u: number, ev: Game["events"]) {
    const F = this.clip.frames, a = F[Math.min(k, F.length - 1)], b = F[Math.min(k + 1, F.length - 1)], g = this.g;
    Object.assign(g, { tick: a.tick, time: mix(a.time, b.phase === a.phase ? b.time : a.time, u), phase: a.phase === "end" ? "break" : a.phase, core: { ...a.core, t: a.core.st === "live" && b.core.st === "live" ? mix(a.core.t, b.core.t, u) : a.core.t }, scores: a.scores, events: ev });
    g.ps = b.ps.map((q, i) => { const p = a.ps[i]; return { ...(p.dead ? p : q.dead ? p : q), yaw: turn(p.yaw, q.yaw, u), pitch: mix(p.pitch, q.pitch, u), ...(this.gone.has(q.id) ? { y: -60 } : {}), ...(k >= F.length - 2 || b.phase !== "play" ? { vx: k >= F.length - 2 ? 0 : q.vx, vz: k >= F.length - 2 ? 0 : q.vz } : {}), ...(k >= F.length - 2 && !p.dead ? { ground: true } : {}) } as P; });
    for (const p of a.ps) { const v = this.view.prev.get(p.id), y = this.gone.has(p.id) ? -60 : p.y; if (v) v.set(p.x, y, p.z); else this.view.prev.set(p.id, new T.Vector3(p.x, y, p.z)); }
    // 飛行物沿自身方向補間，慢速重播時不會跳格
    const s = u / this.clip.rate; g.fx = a.fx.map((f) => (f.speed && !(f.wait > 0) ? { ...f, x: f.x + Math.sin(f.yaw) * Math.cos(f.pitch) * f.speed * s, y: f.y + Math.sin(f.pitch) * f.speed * s, z: f.z - Math.cos(f.yaw) * Math.cos(f.pitch) * f.speed * s, time: f.time + s } : { ...f, time: f.time + s }));
  }
  /** 推進並繪製一格；回傳是否播完 */
  frame(dt: number) {
    if (this.paused) dt = 0; const F = this.clip.frames; this.t = Math.min(this.length, this.t + dt); const x = Math.min(F.length - 1, this.t * this.clip.rate), k = Math.floor(x), u = x - k, ev: Game["events"] = [];
    for (; this.at <= k; this.at++) ev.push(...F[this.at].ev); this.pose(k, u, ev);
    const me = this.g.ps[this.who]; this.cam.yaw = me.yaw; this.cam.pitch = me.pitch; this.view.draw(this.g, this.who, this.cam as unknown as Control, Math.max(dt, 0.00001), false, u); this.after?.();
    return (this.over = this.t >= this.length);
  }
}
export const formats = ["video/mp4;codecs=avc1.4d0028,mp4a.40.2", "video/mp4;codecs=avc1,mp4a", "video/mp4;codecs=avc1", "video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm", "video/mp4"];
export const mime = () => (typeof MediaRecorder === "undefined" ? "" : formats.find((f) => MediaRecorder.isTypeSupported(f)) ?? "");
/** 即時錄製：以固定解析度重播一次並輸出影片。切到背景時自動暫停。 */
export async function record(reel: Reel, size: [number, number], step: (u: number) => void, stop: AbortSignal): Promise<Blob> {
  const type = mime(), view = reel.view; if (!type) throw Error("這個瀏覽器不支援錄製影片，請改用新版 Chrome、Edge 或 Safari");
  const c = document.createElement("canvas"); [c.width, c.height] = size; const x = c.getContext("2d", { alpha: false })!; view.fixed = size; view.resize(); reel.rewind(); reel.paused = true;
  const wait = (n: number) => new Promise<void>((r) => { const f = () => (n-- > 0 ? requestAnimationFrame(f) : r()); f(); }), paint = () => { x.drawImage(view.renderer.domElement, 0, 0, size[0], size[1]); x.drawImage(view.overlayCanvas, 0, 0, size[0], size[1]); }; reel.after = paint; await wait(6);
  const video = c.captureStream(60), sound = sink(), all = new MediaStream([...video.getVideoTracks(), ...(sound?.getAudioTracks() ?? [])]), m = new MediaRecorder(all, { mimeType: type, videoBitsPerSecond: 12e6, audioBitsPerSecond: 160e3 }), parts: Blob[] = [];
  const hide = () => { if (document.hidden) { reel.paused = true; if (m.state === "recording") m.pause(); } else if (m.state === "paused") { m.resume(); reel.paused = false; } };
  try {
    const end = new Promise<void>((ok, no) => { m.onstop = () => ok(); m.onerror = () => no(Error("錄製中斷")); }); m.ondataavailable = (e) => { if (e.data.size) parts.push(e.data); };
    document.addEventListener("visibilitychange", hide); reel.rewind(); m.start(500); reel.paused = false;
    await new Promise<void>((ok, no) => { reel.after = () => { paint(); step(reel.t / reel.length); if (stop.aborted) no(Error("已取消")); else if (reel.over) ok(); }; });
    await wait(4); m.stop(); await end; return new Blob(parts, { type: type.split(";")[0] });
  } finally { document.removeEventListener("visibilitychange", hide); if (m.state !== "inactive") try { m.stop(); } catch {} for (const t of video.getTracks()) t.stop(); reel.after = undefined; view.fixed = undefined; view.resize(); }
}
