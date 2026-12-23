import * as T from "three";
import type { Game } from "../core/game";
import { P, angle, dist, dist3, wrap } from "../core/model";
import { agents, gait } from "../config/agents";
import { exits, solids, ramps, zone } from "../config/maps";
import { sight } from "../core/world";
import { objective } from "../ui/signals";
import type { View } from "./view";
import { hue } from "./vfx";
import { touch } from "../input/control";
let plan: HTMLCanvasElement | undefined;
/** 小地圖底圖：直接由碰撞資料繪製，明度代表高度 */
function base() {
  if (plan) return plan;
  plan = document.createElement("canvas"); plan.width = plan.height = 832; const c = plan.getContext("2d")!; c.scale(8, 8); c.translate(52, 52); c.fillStyle = "#1b2430"; c.fillRect(-52, -52, 104, 104); c.fillStyle = "#101720"; c.fillRect(-31, -2, 14, 4); c.fillRect(17, -2, 14, 4);
  for (const b of [...solids].sort((a, b) => a.t - b.t)) if (b.t > 0.5 && Math.abs(b.x) < 52 && Math.abs(b.z) < 52) { c.fillStyle = b.k === "deck" || b.k === "terrace" || b.k === "roof" ? "#40576a" : b.t > 6.5 && b.k === "tower" ? "#5d7a8f" : b.t < 1.6 ? "#4a4d55" : "#7d8794"; c.globalAlpha = b.k === "deck" ? 0.8 : 1; c.fillRect(b.x - b.w, b.z - b.h, b.w * 2, b.h * 2); }
  c.globalAlpha = 1; for (const b of ramps) { const l = c.createLinearGradient(b.x - b.w * b.dx!, b.z - b.h * b.dz!, b.x + b.w * b.dx!, b.z + b.h * b.dz!); l.addColorStop(0, "#26323f"); l.addColorStop(1, "#6d8799"); c.fillStyle = l; c.fillRect(b.x - b.w, b.z - b.h, b.w * 2, b.h * 2); }
  return plan;
}
const names = new Map<number, number>();
export function overlay(c: CanvasRenderingContext2D, view: View, g: Game, me: P, p: P, lobby: boolean) {
  const w = view.w, h = view.h, mid = w / 2, cy = h / 2, small = h < 560, s = small ? 0.8 : 1, fb = view.fb, cam = view.cam, t = view.time; c.clearRect(0, 0, w, h); if (lobby) return;
  c.textAlign = "center"; c.textBaseline = "middle"; c.lineCap = "round";
  const proj = (x: number, y: number, z: number) => { const v = new T.Vector3(x, y, z).project(cam); return { x: mid * (1 + v.x), y: cy * (1 - v.y), ok: v.z < 1 && Math.abs(v.x) < 0.96 && Math.abs(v.y) < 0.92, front: v.z < 1 }; };
  const text = (x: number, y: number, m: string, col: string, size: number, weight = 700) => { c.font = `${weight} ${size * s}px "Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui`; c.lineWidth = 3; c.strokeStyle = "#0a0d12c8"; c.lineJoin = "round"; c.strokeText(m, x, y); c.fillStyle = col; c.fillText(m, x, y); };
  const rim = (col: string, a: number, inner = 0.55) => { if (a <= 0.01) return; const r = c.createRadialGradient(mid, cy, Math.min(w, h) * inner, mid, cy, Math.hypot(w, h) * 0.56); r.addColorStop(0, col + "00"); r.addColorStop(1, col + Math.round(Math.min(1, a) * 255).toString(16).padStart(2, "0")); c.fillStyle = r; c.fillRect(0, 0, w, h); };
  if (fb.pulse) rim(fb.pulseColor, Math.min(1, fb.pulse * 1.6) * (0.4 + 0.12 * Math.sin(t * 24)), 0.42);
  if (fb.hurt) rim("#ff2038", fb.hurt * 0.75, 0.4);
  if (view.fpv && p.hp < p.max * 0.3) rim("#c40f28", 0.28 + 0.1 * Math.sin(t * 5), 0.5);
  if (view.fpv && p.t.block) rim(hue.parry, 0.28, 0.5); if (view.fpv && (p.t.mute || p.t.jam || p.t.slow)) rim(hue.control, 0.32, 0.45);
  if (fb.flash) { c.globalAlpha = fb.flash * 3.2; c.fillStyle = fb.flashColor; c.fillRect(0, 0, w, h); c.globalAlpha = 1; }
  // 衝刺速度線
  if (fb.speed > 0) { c.strokeStyle = "#ffffff"; for (let i = 0; i < 26; i++) { const a = i * 2.39996 + Math.floor(t * 30), r0 = Math.min(w, h) * (0.5 + ((i * 37) % 17) / 60), r1 = r0 + 60 + ((i * 53) % 90); c.globalAlpha = fb.speed * 1.3 * (0.3 + ((i * 29) % 10) / 16); c.lineWidth = 1.2; c.beginPath(); c.moveTo(mid + Math.cos(a) * r0 * 1.35, cy + Math.sin(a) * r0); c.lineTo(mid + Math.cos(a) * r1 * 1.35, cy + Math.sin(a) * r1); c.stroke(); } c.globalAlpha = 1; }
  // 名牌：隊友常駐，敵人僅在準星附近或受傷時出現
  for (const q of g.ps) {
    if (q === p || q.dead) continue; const v = proj(q.x, q.y + 2.05, q.z), ally = q.team === me.team, d = dist3(p, q); if (!v.ok) continue;
    if (!ally) { const f = proj(q.x, q.y + 1.1, q.z); if ((Math.hypot(f.x - mid, f.y - cy) < 90 || g.tick - (q.assist[me.id] ?? -999) < 150 || q.bag) && sight(p, q, g.fx)) names.set(q.id, t); if (t - (names.get(q.id) ?? -9) > 0.6) continue; }
    const k = Math.max(0.7, Math.min(1, 16 / d)), W = 58 * k * s, col = ally ? "#46f0d2" : "#ff4a5e"; text(v.x, v.y - 9 * k, agents[q.a].name + (q.bleed ? " ·" + q.bleed : ""), q.bag ? hue.loot : "#fff", 12.5 * k, 800); c.fillStyle = "#0a0d12b0"; c.fillRect(v.x - W / 2 - 1, v.y - 1, W + 2, 6 * k); c.fillStyle = col; c.fillRect(v.x - W / 2, v.y, (W * q.hp) / q.max, 4 * k); if (q.shield) { c.fillStyle = "#dff"; c.fillRect(v.x - W / 2, v.y, Math.min(W, (W * q.shield) / q.max), 1.6 * k); }
  }
  // 目標標記
  if (!me.dead) {
    const o = objective(g, p), v = proj(o.v.x, o.v.y + 1.9, o.v.z), m = Math.round(dist3(p, o.v)), dy = o.v.y - p.y, note = dy > 2 ? " ▲" : dy < -2 ? " ▼" : "";
    if (m > 3) { const pad = 46, inside = v.front && v.x > pad && v.x < w - pad && v.y > 70 && v.y < h - 90; let x = v.x, y = v.y; if (!inside) { const a = wrap(angle(p, o.v) - view.yaw); x = Math.abs(a) > 2.7 ? mid : a > 0 ? w - pad : pad; y = Math.abs(a) > 2.7 ? h * 0.72 : cy - Math.cos(a) * h * 0.12; c.save(); c.translate(x, y - 20); c.rotate(a); c.fillStyle = o.color; c.beginPath(); c.moveTo(0, -8); c.lineTo(6, 6); c.lineTo(-6, 6); c.fill(); c.restore(); } else { c.save(); c.translate(x, y); c.rotate(Math.PI / 4); c.strokeStyle = o.color; c.lineWidth = 2; c.strokeRect(-5, -5, 10, 10); c.restore(); } text(x, y + 16, m + "m" + note, o.color, 12, 800); }
  }
  for (const a of fb.labels) { const v = proj(a.v.x, a.v.y + (0.7 - a.t) * 1.1, a.v.z); if (!v.ok) continue; c.globalAlpha = Math.min(1, a.t * 4); text(v.x + a.dx, v.y, a.n, a.color, (a.big ? 24 : 17) * (1 + Math.max(0, a.t - 0.58) * 3), 900); c.globalAlpha = 1; }
  for (const a of fb.incoming) { const f = wrap(a.angle - view.yaw) - Math.PI / 2, r = Math.min(110, h * 0.19); c.globalAlpha = Math.min(1, a.t * 2.4); c.strokeStyle = "#ff3a50"; c.lineWidth = 6; c.beginPath(); c.arc(mid, cy, r, f - 0.34, f + 0.34); c.stroke(); c.globalAlpha = 1; }
  if (view.fpv) crosshair(c, view, g, p, mid, cy, s);
  if (fb.title.t > 0) { const u = 1.25 - fb.title.t, a = Math.min(1, u * 9) * Math.min(1, fb.title.t * 3), y = h * 0.29, x = mid + (1 - Math.min(1, u * 7)) * 60; c.globalAlpha = a; c.save(); c.translate(x, y); c.transform(1, 0, -0.14, 1, 0, 0); c.fillStyle = fb.title.color; const W = Math.min(w * 0.7, 460 * s) * Math.min(1, u * 5); c.globalAlpha = a * 0.85; c.fillRect(-W / 2, 25 * s, W, 3); c.globalAlpha = a; c.font = `900 ${46 * s}px "Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui`; c.lineWidth = 7; c.strokeStyle = "#0a0d12d0"; c.strokeText(fb.title.text, 0, 0); c.fillStyle = "#fff"; c.fillText(fb.title.text, 0, 0); c.restore(); c.globalAlpha = 1; }
  minimap(c, view, g, me, p, small);
}
function crosshair(c: CanvasRenderingContext2D, view: View, g: Game, p: P, x: number, y: number, s: number) {
  const fb = view.fb, w = gait[p.a], v = Math.hypot(p.vx, p.vz), gap = (4 + fb.spread * 15 + Math.min(1, v / 7) * 4 + (p.ground ? 0 : 5)) * s, cd = p.cd.A / Math.max(0.01, w.chain[p.stage]?.gap ?? 1);
  const bar = (a: number, r0: number, r1: number, col: string, l: number) => { c.beginPath(); c.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); c.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); c.strokeStyle = col; c.lineWidth = l; c.stroke(); };
  const charged = p.t.charge > 0 || p.t.counter > 0, col = charged ? hue.loot : "#ffffff"; c.lineCap = "butt";
  if (p.a < 2) { for (const a of [Math.PI * 0.25, Math.PI * 0.75]) for (const [k, l] of [["#0a0d12a0", 4], [col, 2]] as const) bar(a, gap + 2, gap + 9 * s, k, l); }
  else for (let i = 0; i < 4; i++) for (const [k, l] of [["#0a0d12a0", 4], [col, 2]] as const) if (!(p.a === 3 && i === 3)) bar((i * Math.PI) / 2, gap + 2, gap + 8 * s, k, l);
  c.fillStyle = "#0a0d12a0"; c.fillRect(x - 2, y - 2, 4, 4); c.fillStyle = col; c.fillRect(x - 1, y - 1, 2, 2);
  if (p.a === 3) for (const k of [1, 2]) bar(Math.PI / 2, gap + 8 + k * 9, gap + 10 + k * 9, "#ffffffb0", 8);
  if (cd > 0.02 && w.chain[0].gap > 0.8) { c.strokeStyle = "#ffffffb8"; c.lineWidth = 2; c.beginPath(); c.arc(x, y, gap + 13 * s, Math.PI * 0.75, Math.PI * (0.75 + 1.5 * (1 - cd))); c.stroke(); }
  if (fb.confirm > 0) { const u = fb.confirm / 0.2, k = fb.heavy ? hue.loot : "#fff"; for (let i = 0; i < 4; i++) bar(Math.PI / 4 + (i * Math.PI) / 2, 7 + (1 - u) * 5, 15 + (1 - u) * 5, k, fb.heavy ? 3.4 : 2.4); }
  if (fb.kill > 0) { const u = 1 - fb.kill / 0.9, r = 20 + u * 16; c.globalAlpha = Math.min(1, fb.kill * 2.4); c.strokeStyle = hue.danger; c.lineWidth = 3; for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + (i * Math.PI) / 2 + u * 0.4; c.beginPath(); c.arc(x, y, r, a - 0.35, a + 0.35); c.stroke(); } c.globalAlpha = 1; }
  if (p.bar) { const f = p.bar / g.extractTime(p); c.lineWidth = 5; c.strokeStyle = "#0a0d1290"; c.beginPath(); c.arc(x, y, 40, 0, 7); c.stroke(); c.strokeStyle = hue.loot; c.beginPath(); c.arc(x, y, 40, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, f)); c.stroke(); }
}
function minimap(c: CanvasRenderingContext2D, view: View, g: Game, me: P, p: P, small: boolean) {
  const safe = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--safe-l")) || 0, S = Math.min(small ? 104 : 168, view.h * 0.27), R = S / 2, X = 14 + safe + R, Y = 12 + R, k = R / 30, dot = (v: { x: number; z: number }, r: number, col: string, edge = false) => { let x = v.x - p.x, z = v.z - p.z; const l = Math.hypot(x, z); if (l > 28) { if (!edge) return; x *= 28 / l; z *= 28 / l; } c.fillStyle = col; c.beginPath(); c.arc(x, z, r, 0, 7); c.fill(); };
  c.save(); c.translate(X, Y); c.beginPath(); c.arc(0, 0, R, 0, 7); c.fillStyle = "#0c1218"; c.fill(); c.lineWidth = 2; c.strokeStyle = "#ffffff38"; c.stroke(); c.clip(); c.scale(k, k); c.rotate(-view.yaw); c.globalAlpha = 0.92; c.drawImage(base(), -52 - p.x, -52 - p.z, 104, 104); c.globalAlpha = 1;
  const e = exits[g.exit]; dot(e, 3, hue.loot, true); dot(e, 1.8, "#3a2c0c", true); for (const l of g.loot) dot(l, l.value >= 350 ? 1.9 : 1.2, l.value >= 350 ? "#ffe08a" : "#d9b45a", l.value >= 350); for (const m of g.packs) if (!m.cd) dot(m, 1, hue.ally);
  for (const q of g.ps) { if (q.dead || q === p) continue; const ally = q.team === me.team; if (!ally && !q.bag && !(dist(p, q) < 30 && sight(p, q, g.fx))) continue; if (q.bag) dot(q, 2.7, hue.loot, true); dot(q, 1.7, ally ? "#46f0d2" : "#ff4a5e", !!q.bag || ally); if (Math.abs(q.y - p.y) > 2.4 && dist(p, q) < 28) { c.save(); c.translate(q.x - p.x, q.z - p.z); c.rotate(view.yaw); c.fillStyle = "#fff"; c.font = "bold 3.6px system-ui"; c.fillText(q.y > p.y ? "▲" : "▼", 0, -3); c.restore(); } }
  c.restore(); c.save(); c.translate(X, Y); c.fillStyle = "#fff"; c.beginPath(); c.moveTo(0, -6); c.lineTo(4.4, 5); c.lineTo(0, 2.6); c.lineTo(-4.4, 5); c.fill(); c.restore();
  c.font = `700 ${small ? 10 : 12}px "Noto Sans TC",system-ui`; c.fillStyle = "#fff"; c.strokeStyle = "#0a0d12c0"; c.lineWidth = 3; c.strokeText(zone(p), X, Y + R + 10); c.fillText(zone(p), X, Y + R + 10);
}
export { touch };
