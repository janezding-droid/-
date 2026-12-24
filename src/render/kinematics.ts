import type { P } from "../core/model";
import { damp } from "./assets";
const spring = (s: { x: number; v: number }, to: number, k: number, d: number, dt: number) => { for (let i = 0, h = dt / 3; i < 3; i++) { s.v += ((to - s.x) * k - s.v * d) * h; s.x += s.v * h; } return s.x; };
/** 第一人稱體感：步伐起伏、橫移側傾、武器慣性、落地下沉、後座與視野推拉 */
export class Kinematics {
  stride = 0; y = 0; roll = 0; fov = 0; bob = 0; amount = Number(localStorage.yhMotion ?? 1);
  dip = { x: 0, v: 0 }; swayX = { x: 0, v: 0 }; swayY = { x: 0, v: 0 }; slide = { x: 0, v: 0 }; push = { x: 0, v: 0 }; kick = { x: 0, v: 0 }; lift = { x: 0, v: 0 };
  ground = true; fall = 0; yaw = 0; pitch = 0; first = true; step = 0; steps = 0; shake = 0; ultT = 0; ultD = 1;
  cam = { x: 0, y: 0, roll: 0, pitch: 0, yaw: 0, fov: 0 }; hand = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 };
  landed = 0;
  reset(p: P) { this.y = p.y; this.first = true; this.heal(); }
  /** 任何無效數值都歸零；否則會永久留在彈簧裡，手部從此消失 */
  heal() {
    for (const s of [this.dip, this.swayX, this.swayY, this.slide, this.push, this.kick, this.lift]) if (!Number.isFinite(s.x + s.v)) s.x = s.v = 0;
    for (const k of ["stride", "y", "roll", "fov", "bob", "fall", "shake", "ultT", "amount"] as const) if (!Number.isFinite(this[k])) this[k] = k === "amount" ? 1 : 0;
  }
  recoil(n: number) { this.kick.v += n * 5.2; this.push.v += n * 1.5; }
  update(p: P, yaw: number, pitch: number, dt: number, sprint: boolean) {
    // 手機時鐘只精確到毫秒，兩幀可能同一時刻；間隔為零時不可拿來當除數
    if (!(dt > 1e-6) || !Number.isFinite(yaw + pitch)) return; this.heal(); if (!Number.isFinite(this.yaw + this.pitch)) this.first = true;
    const m = this.amount, sin = Math.sin(yaw), cos = Math.cos(yaw), f = p.vx * sin - p.vz * cos, s = p.vx * cos + p.vz * sin, v = Math.hypot(f, s), move = Math.min(1, v / 5) * (p.ground ? 1 : 0);
    if (this.first) { this.yaw = yaw; this.pitch = pitch; this.first = false; this.ground = p.ground; }
    this.landed = 0;
    if (!this.ground && p.ground) { this.landed = Math.min(1, Math.abs(this.fall) / 13); this.dip.v -= this.landed * 2.6; this.lift.v -= this.landed * 1.9; }
    if (this.ground && !p.ground && p.vy > 3) this.lift.v -= 0.7;
    this.ground = p.ground; this.fall = p.vy;
    // 台階平滑，垂直落差大時直接跟隨
    this.y = p.ground && Math.abs(this.y - p.y) < 0.7 ? damp(this.y, p.y, 20, dt) : p.y;
    this.stride += (v * dt * (p.ground ? 1 : 0)) / (sprint ? 1.95 : 1.62);
    if (Math.floor(this.stride) !== this.steps) { this.steps = Math.floor(this.stride); this.step++; }
    this.bob = damp(this.bob, move * (sprint ? 1.35 : 1) * (p.t.dodge ? 0 : 1), 12, dt);
    const ph = this.stride * Math.PI, bx = Math.cos(ph), by = Math.abs(Math.sin(ph));
    this.roll = damp(this.roll, (-s / 7) * 0.036 * (p.ground ? 1 : 0.4) + (p.t.dodge ? -Math.sign(s) * 0.035 * (Math.abs(s) > 4 ? 1 : 0) : 0), 11, dt);
    const dy = Math.atan2(Math.sin(yaw - this.yaw), Math.cos(yaw - this.yaw)) / dt, dp = (pitch - this.pitch) / dt; this.yaw = yaw; this.pitch = pitch;
    const clamp = (a: number, l: number) => Math.max(-l, Math.min(l, a));
    spring(this.swayX, clamp(-dy * 0.0105, 0.075), 190, 19, dt); spring(this.swayY, clamp(-dp * 0.0095, 0.06), 190, 19, dt);
    // 橫移慣性：武器落後身體，急停時俐落越過中心再回正
    spring(this.slide, clamp(-s * 0.0072, 0.055), 230, 17, dt); spring(this.push, clamp(-f * 0.0026, 0.024), 210, 20, dt);
    spring(this.dip, 0, 150, 15, dt); spring(this.lift, p.ground ? 0 : clamp(-p.vy * 0.006, 0.05), 170, 16, dt); spring(this.kick, 0, 260, 24, dt);
    this.shake = damp(this.shake, 0, 13, dt); this.ultT = Math.max(0, this.ultT - dt);
    const u = this.ultT ? 1 - this.ultT / this.ultD : 0, ult = this.ultT ? -9 * Math.min(1, u * 3) * (u < 0.86 ? 1 : (1 - u) / 0.14) : 0;
    this.fov = damp(this.fov, (sprint ? 4.5 : 0) + (p.t.dodge ? 15 : 0) + ult, p.t.dodge ? 26 : 9, dt);
    const r = () => (Math.random() - 0.5) * this.shake;
    this.cam.x = bx * 0.017 * this.bob * m + r() * 0.5; this.cam.y = (by * 0.034 - 0.017) * this.bob * m + this.dip.x + r() * 0.5;
    this.cam.roll = (this.roll + bx * 0.0035 * this.bob) * m + r() * 0.25; this.cam.pitch = this.kick.x * 0.055 + this.dip.x * 0.14 * m + r() * 0.12 + (this.ultT ? 0.018 * Math.sin(Math.min(1, u * 1.2) * Math.PI) : 0); this.cam.yaw = r() * 0.12; this.cam.fov = this.fov;
    const w = this.bob * (0.55 + 0.45 * m), br = Math.sin(performance.now() * 0.0017) * 0.0025;
    // 8 字形擺動：水平一週、垂直兩週
    this.hand.x = this.swayX.x + this.slide.x + bx * 0.02 * w; this.hand.y = this.swayY.x + this.lift.x - Math.abs(bx) * 0.021 * w + 0.008 * w + br + this.dip.x * 0.35;
    this.hand.z = this.push.x + this.kick.x * 0.055 + (p.t.dodge ? 0.035 : 0); this.hand.rx = -this.swayY.x * 1.3 + this.kick.x * 0.2 + Math.sin(ph * 2) * 0.012 * w - this.lift.x * 0.9; this.hand.ry = this.swayX.x * 1.5 + bx * 0.018 * w; this.hand.rz = -this.slide.x * 2.1 + this.roll * -0.9 + bx * 0.022 * w;
  }
}
