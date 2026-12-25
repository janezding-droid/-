import { Action, Input, angle, chest, dist3, eye, lift, wrap } from "../core/model";
import type { P } from "../core/model";
import type { Game } from "../core/game";
import { locked } from "../core/core";
import { gait, throwRange } from "../config/agents";
import { sight } from "../core/world";
import { crowd } from "../core/mirage";
/** 主要指標為觸控才啟用觸控介面；有滑鼠的觸控筆電維持鍵鼠 */
export const touch = matchMedia("(hover: none) and (pointer: coarse)").matches || (navigator.maxTouchPoints > 0 && !matchMedia("(pointer: fine)").matches);
const keys: Record<string, Action> = { ShiftLeft: "D", ShiftRight: "D", KeyF: "F" };
const skillKeys: Record<string, "Q" | "E" | "R"> = { KeyQ: "Q", KeyE: "E", KeyR: "R" };
type Finger = { x: number; y: number; k: string; yaw: number; pitch: number; moved: number; t: number };
export class Control {
  fingers = new Map<number, Finger>(); yaw = 0; pitch = 0; held = false; down = new Set<string>(); queue: { action: Action; time: number }[] = []; hop = 0;
  /** 上一幀耗時（毫秒）：幀率越低，按鍵保留越久，避免還沒處理就過期 */
  lag = 16; get keep() { return 170 + this.lag * 2.5; }
  /** 採買依序排隊，連點多件不會互相覆蓋 */
  buys: number[] = []; set buy(n: number | undefined) { if (n !== undefined && this.buys.length < 12) this.buys.push(n); } get buy() { return this.buys[0]; }
  stick = { x: 0, z: 0 }; aim = ""; active = false; hero = 2; sens = Number(localStorage.yhSens ?? 1); assist = Number(localStorage.yhAim ?? (touch ? 2 : 1)); drag = 1; lock = -1; bear = 0; moved = 0; canceled = false;
  press(action: Action) {
    const time = performance.now(); this.queue = this.queue.filter((x) => time - x.time < this.keep && x.action !== action);
    if (action === "B" || action === "D") this.queue.unshift({ action, time }); else this.queue.push({ action, time });
    this.queue = this.queue.slice(0, 4); this.pop(action);
  }
  jump() { this.hop = performance.now(); this.pop("J"); }
  private pop(k: string) { for (const b of [document.querySelector<HTMLElement>(`[data-k=${k}]`), document.getElementById("key" + k)]) b?.animate([{ transform: "scale(.9)", filter: "brightness(1.9)" }, { transform: "scale(1)", filter: "brightness(1)" }], { duration: 140 }); }
  consume() { const now = performance.now(); while (this.queue.length) { const e = this.queue.shift()!; if (now - e.time < this.keep) return e.action; } return this.held && !this.aim ? ("A" as const) : undefined; }
  reset() { this.fingers.clear(); this.held = false; this.down.clear(); this.queue = []; this.stick = { x: 0, z: 0 }; this.aim = ""; this.hop = 0; const n = document.getElementById("nub"); if (n) n.style.display = "none"; }
  turn(x: number, y: number, s = 0.0022) { s *= this.drag; this.moved = performance.now(); this.yaw = wrap(this.yaw + x * s * this.sens); this.pitch = Math.max(-1.42, Math.min(1.42, this.pitch - y * s * this.sens)); }
  constructor(canvas: HTMLCanvasElement, toggle: (s: string, on?: boolean) => void) {
    const pad = document.querySelector<HTMLElement>("#controls")!, nub = document.querySelector<HTMLElement>("#nub")!, f = this.fingers;
    addEventListener("keydown", (e) => {
      if (["F3", "Tab", "Space"].includes(e.code)) e.preventDefault(); if (e.repeat) return;
      if (["F3", "KeyB", "Tab", "Escape"].includes(e.code)) toggle(e.code, true); if (e.code === "KeyH") toggle("H", true);
      if (!this.active) return; this.down.add(e.code);
      if (e.code === "Space") this.jump(); if (keys[e.code]) this.press(keys[e.code]);
      if (e.code === "KeyX") this.cancel(); const s = skillKeys[e.code]; if (s) this.begin(s);
    });
    addEventListener("keyup", (e) => { this.down.delete(e.code); if (e.code === "Tab") toggle("Tab", false); const s = skillKeys[e.code]; if (s && this.aim === s) { this.aim = ""; if (this.active) this.press(s); } });
    addEventListener("blur", () => this.reset()); addEventListener("contextmenu", (e) => e.preventDefault());
    addEventListener("mousemove", (e) => { if (this.active && document.pointerLockElement && Math.abs(e.movementX) < 400) this.turn(e.movementX, e.movementY); });
    canvas.addEventListener("pointerdown", (e) => {
      if (!this.active || e.pointerType === "touch") return;
      if (!document.pointerLockElement) { try { (canvas.requestPointerLock() as unknown as Promise<void>)?.catch?.(() => {}); } catch {} return; }
      if (e.button === 0) { if (this.aim) { const s = this.aim as Action; this.aim = ""; this.press(s); } else { this.held = true; this.press("A"); } }
      if (e.button === 2) { if (this.aim) this.cancel(); else this.press("B"); }
    });
    addEventListener("pointerup", (e) => { if (e.button === 0 && e.pointerType !== "touch") this.held = false; });
    // ── 觸控：左側浮動搖桿；右側任意處轉向；按鈕可按住拖曳瞄準
    pad.addEventListener("pointerdown", (e) => {
      if (!this.active) return; e.preventDefault(); const k = (e.target as HTMLElement).closest<HTMLElement>("[data-k]")?.dataset.k ?? (e.clientX < innerWidth * 0.42 ? "walk" : "look");
      if (k === "walk" && [...f.values()].some((v) => v.k === "walk")) return; try { pad.setPointerCapture(e.pointerId); } catch {}
      f.set(e.pointerId, { x: e.clientX, y: e.clientY, k, yaw: this.yaw, pitch: this.pitch, moved: 0, t: performance.now() });
      if (k === "walk") { nub.style.display = "block"; nub.style.left = e.clientX + "px"; nub.style.top = e.clientY + "px"; (nub.firstElementChild as HTMLElement).style.transform = ""; }
      else if (k === "A") { this.held = true; this.press("A"); } else if (k === "J") this.jump(); else if (k === "B" || k === "D" || k === "F") this.press(k); else if (k === "Q" || k === "E" || k === "R") this.begin(k);
    });
    pad.addEventListener("pointermove", (e) => {
      const v = f.get(e.pointerId); if (!v) return; const x = e.clientX - v.x, y = e.clientY - v.y;
      if (v.k === "walk") { const l = Math.hypot(x, y), m = Math.max(46, l), dead = l < 7 ? 0 : 1; this.stick = { x: (x / m) * dead, z: (y / m) * dead }; (nub.firstElementChild as HTMLElement).style.transform = `translate(${(x / m) * 42}px,${(y / m) * 42}px)`; nub.classList.toggle("run", l > 40 && y < -20); return; }
      // 轉向：慢移精準、快甩加速；瞄準技能時降低靈敏度
      const cb = document.getElementById("cancel")!.getBoundingClientRect(), over = "QER".includes(v.k) && this.aim !== "" && e.clientX > cb.left - 14 && e.clientX < cb.right + 14 && e.clientY > cb.top - 14 && e.clientY < cb.bottom + 14;
      if (over) { this.aim = "取消"; this.yaw = v.yaw; this.pitch = v.pitch; v.x = e.clientX; v.y = e.clientY; document.getElementById("cancel")!.classList.add("over"); return; }
      if (this.aim === "取消" && "QER".includes(v.k)) { this.aim = v.k; document.getElementById("cancel")!.classList.remove("over"); }
      const q = Math.hypot(x, y), s = (this.aim ? 0.0036 : 0.0046) * (1 + Math.min(0.9, q / 26)); this.turn(x, y, s); v.moved += q; v.x = e.clientX; v.y = e.clientY;
    });
    const end = (e: PointerEvent) => {
      const v = f.get(e.pointerId); if (!v) return; f.delete(e.pointerId);
      if (v.k === "walk") { this.stick = { x: 0, z: 0 }; nub.style.display = "none"; } if (v.k === "A") this.held = false;
      if (v.k === "Q" || v.k === "E" || v.k === "R") { if (e.type === "pointerup" && this.aim === v.k) this.press(v.k); this.aim = ""; document.getElementById("cancel")!.classList.remove("over"); }
    };
    pad.addEventListener("pointerup", end); pad.addEventListener("pointercancel", end);
  }
  ready = (_: string) => true;
  /** 按住預覽、放開施放；冷卻中不進入瞄準 */
  begin(k: "Q" | "E" | "R") { if (this.ready(k)) this.aim = k; else this.pop(k); }
  cancel() { this.aim = ""; }
  /** 輔助瞄準：靠近目標時降低轉向靈敏度、跟隨目標橫移、平順拉近準星。只作用於看得見的敵人，煙幕與隱身會中斷。 */
  private help(g: Game, p: P) {
    const L = this.assist, now = performance.now(); this.drag = 1; if (!L || !this.active || p.dead || g.phase !== "play" || (this.aim && p.a + this.aim in throwRange)) { this.lock = -1; return; }
    const w = gait[p.a], o = eye(p), cone = (L > 1 ? 0.2 : 0.1) * (this.held ? 1.3 : 1); let best = cone, id = -1, who: P | undefined, dy = 0, dp = 0, size = 0;
    for (const q of crowd(g)) {
      const d = dist3(q, p); if (q.dead || q.team === p.team || (q.t.cloak && d > 5) || d > (w.speed ? Math.min(62, w.range) : w.range * 2.2)) continue;
      const lead = w.speed ? (d / w.speed) * (L > 1 ? 0.85 : 0.5) : 0, v = { x: q.x + q.vx * lead, y: q.y, z: q.z + q.vz * lead }, a = wrap(angle(p, v) - this.yaw), lo = lift(o, { ...v, y: v.y + 1.05 }) - this.pitch, hi = lift(o, { ...v, y: v.y + 1.58 }) - this.pitch, b = lo > 0 ? lo : hi < 0 ? hi : 0, m = Math.hypot(a, b) - (q.id === this.lock ? 0.02 : 0);
      if (m < best && sight(p, q, g.fx)) { best = m; id = q.id; who = q; dy = a; dp = b; size = 0.42 / Math.max(1, d); }
    }
    const track = id >= 0 && id === this.lock ? wrap(angle(p, who!) - this.bear) : 0; this.lock = id; if (!who) return; this.bear = angle(p, who);
    const near_ = 1 - best / cone, live = touch || this.held || now - this.moved < 260; if (best < size * 2.6 + 0.012) this.drag = L > 1 ? 0.45 : 0.7;
    if (!live) return;
    const k = (L > 1 ? (this.held ? 0.17 : 0.075) : this.held ? 0.07 : 0.025) * (0.35 + 0.65 * near_), dead = Math.abs(dy) < size * 0.35 ? 0 : dy;
    this.yaw = wrap(this.yaw + dead * k + track * (L > 1 ? 0.62 : 0.28) * near_); this.pitch = Math.max(-1.42, Math.min(1.42, this.pitch + dp * k));
  }
  read(g: Game, id: number): Input {
    const p = g.ps[id], h = (k: string) => Number(this.down.has(k)); this.ready = (k) => p.t.again > 0 && p.again === k ? !p.dead : p.cd[k as "Q"] < 0.17 && !locked(g, p, k) && !p.t.seal && !(p.t.gag && k !== "Q") && !p.dead && g.phase === "play";
    if (p.dead) this.aim = "";
    let x = this.active ? h("KeyD") - h("KeyA") + this.stick.x : 0, z = this.active ? h("KeyS") - h("KeyW") + this.stick.z : 0; const l = Math.hypot(x, z); if (l > 1) { x /= l; z /= l; }
    this.help(g, p);
    const c = Math.cos(this.yaw), s = Math.sin(this.yaw), buy = this.buys.shift(), jump = this.active && performance.now() - this.hop < this.keep - 40; if (jump && (p.ground || p.jumps === 1)) this.hop = 0;
    return { yaw: this.yaw, pitch: this.pitch, x: c * x - s * z, z: s * x + c * z, act: this.active ? this.consume() : undefined, jump: jump || undefined, buy, use: (g.r.core && this.active && (this.down.has("KeyF") || [...this.fingers.values()].some((f) => f.k === "F"))) || undefined };
  }
}
