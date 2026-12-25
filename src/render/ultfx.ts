import * as T from "three";
import { agents } from "../config/agents";
import { icon } from "../ui/icons";
import { linger as more, street } from "./streetult";
/** 大招演出：蓄力時畫面四周收攏成主色，離手瞬間爆開，場地型大招在持續期間保留淡色邊框。
 *  每名特務有自己的邊框圖樣，全部畫在準星之外；同時繪於疊層畫布，高光影片也會錄到。 */
export const linger = [2, 1.1, 6, 2.6, 3.5, 3.5, 3, 3.2, 2.3, 4.6, 5, 4.5, 1.5, ...more];
type C = CanvasRenderingContext2D; type Pt = { x: number; y: number; a: number };
const TAU = Math.PI * 2, clamp = (v: number) => Math.max(0, Math.min(1, v)), out = (u: number) => 1 - (1 - clamp(u)) ** 3, rnd = (i: number) => { const v = Math.sin(i * 127.1) * 43758.5453; return v - Math.floor(v); };
/** 畫面邊緣一圈的點，a 為朝向中心的角度 */
const edge = (u: number, w: number, h: number): Pt => { const l = 2 * (w + h), d = (((u % 1) + 1) % 1) * l, p = d < w ? { x: d, y: 0 } : d < w + h ? { x: w, y: d - w } : d < 2 * w + h ? { x: 2 * w + h - d, y: h } : { x: 0, y: l - d }; return { ...p, a: Math.atan2(h / 2 - p.y, w / 2 - p.x) }; };
const spike = (c: C, p: Pt, wide: number, len: number, lean = 0) => { const n = p.a + Math.PI / 2; c.beginPath(); c.moveTo(p.x + Math.cos(n) * wide, p.y + Math.sin(n) * wide); c.lineTo(p.x + Math.cos(p.a + lean) * len, p.y + Math.sin(p.a + lean) * len); c.lineTo(p.x - Math.cos(n) * wide, p.y - Math.sin(n) * wide); c.closePath(); c.fill(); };
/** g：展開程度 0–1；t：時間；S：短邊長度 */
type Art = (c: C, w: number, h: number, g: number, t: number, S: number, col: string) => void;
export const art: Art[] = [
  // 右鋭：兩側血色月牙交錯劈入
  (c, w, h, g, _t, S) => { for (let i = 0; i < 10; i++) { const k = i % 2 ? 1 : -1, j = i >> 1, u = out(g * 2 - j * 0.14); if (u <= 0) continue; const flip = j % 2 ? 1 : -1, x0 = w / 2 + k * (w * 0.5 + S * 0.02), y0 = h * (0.1 + j * 0.2) - flip * S * 0.13, x1 = x0 - k * S * (0.27 - (j % 2) * 0.07) * u, y1 = y0 + flip * S * 0.3 * u, mx = (x0 + x1) / 2, my = (y0 + y1) / 2, b = S * 0.03; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(mx - k * b * 2.2, my - flip * b * 1.6, x1, y1); c.quadraticCurveTo(mx - k * b * 0.5, my - flip * b * 0.1, x0, y0 + flip * b * 1.3); c.fill(); } },
  // 鑫鎧：巨劍自上緣墜下、自下緣刺出
  (c, w, h, g, _t, S) => { for (let i = 0; i < 10; i++) { const top = i < 5, j = i % 5, off = [0.05, 0.15, 0.26, 0.85, 0.95][j], u = out(g * 1.9 - (j % 3) * 0.2 - (top ? 0 : 0.25)), l = S * (0.3 - Math.abs(off - 0.5) * -0.12) * u, b = S * 0.018, x = w * off, y = top ? 0 : h, k = top ? 1 : -1; c.beginPath(); c.moveTo(x - b, y); c.lineTo(x - b, y + k * l * 0.86); c.lineTo(x, y + k * l); c.lineTo(x + b, y + k * l * 0.86); c.lineTo(x + b, y); c.fill(); c.fillRect(x - b * 3.2, y + k * l * 0.2 - b / 2, b * 6.4, b); } },
  // 衛亭：弩臂框角與三道貫穿矢
  (c, w, h, g, t, S) => { const u = out(g * 1.5), m = S * (0.16 - 0.1 * u), l = S * 0.2; c.lineWidth = S * 0.012; c.lineCap = "butt"; for (const [x, y, i, j] of [[m, m, 1, 1], [w - m, m, -1, 1], [m, h - m, 1, -1], [w - m, h - m, -1, -1]]) { c.beginPath(); c.moveTo(x + i * l * u, y); c.lineTo(x, y); c.lineTo(x, y + j * l * u); c.stroke(); } for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { const v = (t * 1.6 + i / 3) % 1, x = w / 2 + k * (w * 0.5 - v * w * 0.17), y = h * (0.38 + i * 0.12); c.globalAlpha = Math.min(1, g * 2) * (1 - v); spike(c, { x, y, a: k > 0 ? Math.PI : 0 }, S * 0.01, S * 0.17); } },
  // 城礫：鐵釘自四緣反覆竄出
  (c, w, h, g, t, S) => { for (let i = 0; i < 56; i++) { const p = edge(i / 56 + 0.004, w, h), b = 0.62 + 0.38 * Math.sin(t * 9 + i * 2.4); spike(c, p, S * 0.022, S * (0.1 + rnd(i) * 0.12) * out(g * 1.6 - rnd(i + 9) * 0.5) * b, (rnd(i + 3) - 0.5) * 0.5); } },
  // 釋弘：渦流向內旋轉
  (c, w, h, g, t, S) => { c.lineCap = "round"; for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU - t * 1.7, r0 = 1.12 - 0.18 * out(g), l = 0.62; c.lineWidth = S * (0.006 + rnd(i) * 0.012); c.beginPath(); for (let j = 0; j <= 8; j++) { const q = a + (j / 8) * l, r = r0 + 0.12 - (j / 8) * 0.2 * out(g * 1.4), x = w / 2 + Math.cos(q) * w * 0.52 * r, y = h / 2 + Math.sin(q) * h * 0.55 * r; j ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } },
  // 雨槐：靜滯鐘面，刻度逐一點亮
  (c, w, h, g, t, S) => { c.lineCap = "butt"; for (let i = 0; i < 60; i++) { const on = i / 60 < g * 1.4; if (!on) continue; const a = (i / 60) * TAU - Math.PI / 2, big = i % 5 === 0, r0 = 0.99, r1 = big ? 0.86 : 0.93, X = (r: number) => w / 2 + Math.cos(a) * w * 0.5 * r, Y = (r: number) => h / 2 + Math.sin(a) * h * 0.5 * r; c.lineWidth = S * (big ? 0.013 : 0.005); c.beginPath(); c.moveTo(X(r0), Y(r0)); c.lineTo(X(r1), Y(r1)); c.stroke(); } c.lineWidth = S * 0.006; for (const k of [0, 1]) { const a = Math.floor(t * 4) * 0.21 + k * Math.PI; c.beginPath(); c.ellipse(w / 2, h / 2, w * 0.46, h * 0.46, 0, a, a + 0.9 * out(g)); c.stroke(); } },
  // 炳漢：火舌自下緣與兩側竄升
  (c, w, h, g, t, S) => { for (let i = 0; i < 34; i++) { const u = i / 33, side = i % 6 === 0, p = side ? { x: i % 12 ? 0 : w, y: h * (0.3 + rnd(i) * 0.7), a: -Math.PI / 2 + (i % 12 ? 0.5 : -0.5) } : { x: w * u, y: h + S * 0.02, a: -Math.PI / 2 }, l = S * (0.1 + 0.2 * Math.abs(u - 0.5) * 1.6 + rnd(i) * 0.07) * out(g * 1.5) * (0.72 + 0.28 * Math.sin(t * 13 + i * 3.1)), b = S * 0.032, sway = Math.sin(t * 7 + i) * b; c.beginPath(); c.moveTo(p.x - b, p.y); c.quadraticCurveTo(p.x - b * 1.3 + sway, p.y - l * 0.5, p.x + sway * 1.6 + Math.cos(p.a) * l * 0.5, p.y - l); c.quadraticCurveTo(p.x + b * 1.2 + sway, p.y - l * 0.42, p.x + b, p.y); c.fill(); } },
  // 雁序：羽毛沿邊緣斜掠
  (c, w, h, g, t, S) => { for (let i = 0; i < 26; i++) { const v = (rnd(i) + t * (0.12 + rnd(i + 5) * 0.12)) % 1, p = edge(v, w, h), d = S * (0.03 + rnd(i + 2) * 0.1), x = p.x + Math.cos(p.a) * d, y = p.y + Math.sin(p.a) * d, l = S * (0.07 + rnd(i + 7) * 0.06) * out(g * 1.6 - rnd(i) * 0.4), a = p.a + 1.15; if (l <= 0) continue; c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(-l, 0); c.quadraticCurveTo(0, -l * 0.32, l, 0); c.quadraticCurveTo(0, l * 0.2, -l, 0); c.fill(); c.restore(); } },
  // 彥帛：三層浪頭自下湧起
  (c, w, h, g, t, S) => { const a0 = c.globalAlpha; for (let k = 0; k < 3; k++) { c.globalAlpha = a0 * (0.34 + k * 0.24); const H = S * (0.2 - k * 0.055) * out(g * 1.4 - k * 0.12); c.beginPath(); c.moveTo(0, h); for (let i = 0; i <= 40; i++) { const x = (w * i) / 40, u = Math.abs(i / 40 - 0.5) * 2, y = h - H * (0.35 + 0.95 * u * u) - Math.abs(Math.sin(i * 0.52 + t * (3 + k) + k)) * S * 0.035 * out(g); c.lineTo(x, y); } c.lineTo(w, h); c.fill(); } c.globalAlpha = a0; c.lineWidth = S * 0.008; for (const m of [0, 1]) for (let i = 0; i < 4; i++) { const r = S * (0.05 + i * 0.035) * out(g * 1.5); c.beginPath(); c.arc(m ? w : 0, S * 0.02, r, 0, TAU); c.stroke(); } },
  // 盟煦：日芒自上緣傾瀉
  (c, w, h, g, t, S) => { const a0 = c.globalAlpha; for (let i = 0; i < 17; i++) { const a = Math.PI * (0.04 + (0.92 * i) / 16), l = S * (i % 2 ? 0.26 : 0.4) * out(g * 1.4) * (0.9 + 0.1 * Math.sin(t * 5 + i)), x = w / 2 + Math.cos(a) * w * 0.42, d = Math.abs(i - 8) / 8; c.globalAlpha = a0 * (0.35 + 0.65 * d); spike(c, { x, y: 0, a: Math.PI / 2 - Math.cos(a) * -0.55 }, S * 0.02, l * (0.42 + 0.7 * d)); } c.globalAlpha = a0; c.lineWidth = S * 0.01; c.beginPath(); c.arc(w / 2, -S * 0.32, S * 0.4 * out(g), 0.2, Math.PI - 0.2); c.stroke(); },
  // 官儀：八卦爻環繞行
  (c, w, h, g, t, S) => { const tri = [7, 3, 5, 1, 6, 2, 4, 0]; for (let i = 0; i < 8; i++) { const u = out(g * 2 - i * 0.12), a = (i / 8) * TAU + t * 0.22, x = w / 2 + Math.cos(a) * w * 0.44, y = h / 2 + Math.sin(a) * h * 0.42, L = S * 0.085 * u; c.save(); c.translate(x, y); c.rotate(Math.atan2(y - h / 2, x - w / 2) + Math.PI / 2); for (let j = 0; j < 3; j++) { const yy = (j - 1) * S * 0.028; if ((tri[i] >> j) & 1) c.fillRect(-L, yy, L * 2, S * 0.012); else { c.fillRect(-L, yy, L * 0.84, S * 0.012); c.fillRect(L * 0.16, yy, L * 0.84, S * 0.012); } } c.restore(); } c.lineWidth = S * 0.005; c.beginPath(); c.ellipse(w / 2, h / 2, w * 0.495, h * 0.49, 0, 0, TAU * out(g)); c.stroke(); },
  // 勇智：四組狼爪撕開畫面四角
  (c, w, h, g, _t, S) => { for (let k = 0; k < 4; k++) { const sx = k % 2 ? 1 : -1, sy = k < 2 ? -1 : 1; for (let i = 0; i < 3; i++) { const u = out(g * 2 - k * 0.18 - i * 0.05); if (u <= 0) continue; const x0 = w / 2 + sx * (w * 0.5 - S * (0.02 + i * 0.075)), y0 = h / 2 + sy * h * 0.5, x1 = x0 + sx * S * -0.05 + sx * S * 0.12, y1 = y0 - sy * S * (0.36 - i * 0.05) * u, b = S * 0.015; c.beginPath(); c.moveTo(x0 - b, y0); c.quadraticCurveTo(x0 - sx * S * 0.05 - b, (y0 + y1) / 2, x1, y1); c.quadraticCurveTo(x0 - sx * S * 0.05 + b, (y0 + y1) / 2, x0 + b, y0); c.fill(); } } },
  // 凱輒：帶刺樹根自四角攀生
  (c, w, h, g, t, S) => { c.lineCap = "round"; const n = 16; for (let k = 0; k < 16; k++) { const sx = k & 1 ? 1 : -1, sy = k & 2 ? 1 : -1, m = n * out(g * 1.5 - (k >> 2) * 0.12); let x = w / 2 + (sx * w) / 2, y = h / 2 + (sy * h) / 2, a = Math.atan2(-sy, -sx * 1.4) + [-0.62, -0.24, 0.16, 0.6][k >> 2]; for (let i = 0; i < m; i++) { a += Math.sin(i * 1.05 + k * 1.7) * 0.26 + Math.sin(t * 2.4 + i * 0.5 + k) * 0.03; const l = S * (0.017 + rnd(k) * 0.01) * Math.min(1, m - i), nx = x + Math.cos(a) * l, ny = y + Math.sin(a) * l; c.lineWidth = S * 0.022 * (1 - i / n) + 1; c.beginPath(); c.moveTo(x, y); c.lineTo(nx, ny); c.stroke(); if (i % 2 && i > 1) spike(c, { x: nx, y: ny, a: a + (i % 4 > 1 ? 1.35 : -1.35) }, S * 0.007, S * 0.034); x = nx; y = ny; } } },
  ...street({ TAU, out, rnd, edge, spike }),
];
const pics = new Map<string, HTMLImageElement>();
/** 圖示轉成圖片供畫布使用 */
const pic = (k: string, col: string) => { const id = k + col; let i = pics.get(id); if (!i) { i = new Image(); i.src = "data:image/svg+xml," + encodeURIComponent(icon(k).replace("<svg", `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" fill="none" stroke="${col}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"`).replaceAll('class="f"', `fill="${col}" stroke="none"`)); pics.set(id, i); } return i; };
export type Call = { a: number; t: number; ally: boolean };
export class Ultra {
  a = -1; t = 0; wind = 1; keep = 1; calls: Call[] = [];
  /** 主色濾鏡：在 3D 畫面上乘色，中央保持清楚 */
  private tint = new T.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, blending: T.CustomBlending, blendSrc: T.ZeroFactor, blendDst: T.SrcColorFactor, toneMapped: false, uniforms: { c: { value: new T.Color() }, k: { value: 0 }, b: { value: 0 } }, vertexShader: "varying vec2 v; void main(){ v = position.xy; gl_Position = vec4(position.xy, 0., 1.); }", fragmentShader: "varying vec2 v; uniform vec3 c; uniform float k, b; void main(){ float d = length(v * vec2(.86, .92)); float e = smoothstep(.28, 1.12, d); vec3 f = mix(vec3(1.), c * 1.15 + .1, k * (.22 + .78 * e)); f *= 1. - b * e * .72; gl_FragColor = vec4(f, 1.); }" });
  private quad = new T.Scene(); private eye = new T.Camera();
  constructor() { const m = new T.Mesh(new T.PlaneGeometry(2, 2), this.tint); m.frustumCulled = false; this.quad.add(m); }
  start(a: number, wind: number) { this.a = a; this.t = 0; this.wind = Math.max(0.2, wind); this.keep = linger[a]; }
  call(a: number, ally: boolean) { this.calls = [...this.calls.slice(-1), { a, t: 0, ally }]; }
  reset() { this.a = -1; this.calls = []; }
  tick(dt: number) { this.t += dt; if (this.a >= 0 && this.t > this.wind + this.keep) this.a = -1; for (const q of this.calls) q.t += dt; this.calls = this.calls.filter((q) => q.t < 1.9); }
  /** 強度：蓄力漸強、離手衝到頂、持續期間淡淡保留、結尾淡出 */
  get power() { if (this.a < 0) return 0; const u = this.t / this.wind, r = this.t - this.wind; return u < 1 ? 0.25 + 0.75 * u * u : Math.min(1, (this.keep - r) / 0.45) * (0.34 + 0.66 * Math.exp(-r * 3.2)); }
  /** 3D 畫面完成後呼叫 */
  grade(r: T.WebGLRenderer) { const p = this.power; if (p < 0.01) return; (this.tint.uniforms.c.value as T.Color).set(agents[this.a].color).convertLinearToSRGB(); this.tint.uniforms.k.value = p * 0.8; this.tint.uniforms.b.value = this.t < this.wind ? p * 0.9 : p * 0.45; r.render(this.quad, this.eye); }
  draw(c: C, w: number, h: number, time: number, small: boolean, own = true, news = true) {
    const S = Math.min(w, h), p = own ? this.power : 0;
    if (p > 0.01) {
      const col = agents[this.a].color, u = this.t / this.wind, r = this.t - this.wind, g = c.createRadialGradient(w / 2, h / 2, S * 0.42, w / 2, h / 2, Math.hypot(w, h) * 0.54), hex = (v: number) => Math.round(clamp(v) * 255).toString(16).padStart(2, "0");
      c.save(); g.addColorStop(0, col + "00"); g.addColorStop(0.7, col + hex(p * 0.2)); g.addColorStop(1, col + hex(p * 0.72)); c.fillStyle = g; c.fillRect(0, 0, w, h);
      // 專屬圖樣：底層主色、上層亮色細一階，做出立體感
      const grow = u < 1 ? u * 0.62 : Math.min(1, 0.62 + r * 3); for (const [k, tone, a] of [[1, col, 0.85], [0.82, "#fffdf6", 0.75]] as const) { c.save(); c.globalAlpha = clamp(p * 1.15) * a; c.fillStyle = c.strokeStyle = tone; if (k === 1) { c.shadowColor = col; c.shadowBlur = small ? 0 : S * 0.02; } else { c.translate(w / 2, h / 2); c.scale(1.035, 1.045); c.translate(-w / 2, -h / 2); } art[this.a](c, w, h, grow * k, time, S, col); c.restore(); }
      // 蓄力時光點向中心匯聚；離手瞬間放射線炸開
      if (u < 1) { c.strokeStyle = col; c.lineCap = "round"; for (let i = 0; i < 22; i++) { const v = (rnd(i) + u * 1.7) % 1, a = rnd(i + 40) * TAU, q = 1.15 - v * 0.62; c.globalAlpha = v * p; c.lineWidth = S * 0.005; c.beginPath(); c.moveTo(w / 2 + Math.cos(a) * w * 0.55 * q, h / 2 + Math.sin(a) * h * 0.55 * q); c.lineTo(w / 2 + Math.cos(a) * w * 0.55 * (q + 0.07), h / 2 + Math.sin(a) * h * 0.55 * (q + 0.07)); c.stroke(); } }
      else if (r < 0.38) { const v = r / 0.38; c.globalAlpha = (1 - v) * 0.5; c.fillStyle = col; c.fillRect(0, 0, w, h); c.strokeStyle = "#fff"; for (let i = 0; i < 30; i++) { const a = (i / 30) * TAU + rnd(i) * 0.2, q = 0.42 + out(v) * 0.55 + rnd(i + 3) * 0.1; c.globalAlpha = 1 - v; c.lineWidth = S * 0.007 * (1 - v) + 1; c.beginPath(); c.moveTo(w / 2 + Math.cos(a) * w * 0.55 * q, h / 2 + Math.sin(a) * h * 0.55 * q); c.lineTo(w / 2 + Math.cos(a) * w * 0.55 * (q + 0.16), h / 2 + Math.sin(a) * h * 0.55 * (q + 0.16)); c.stroke(); } }
      c.restore();
      const T1 = 1.5; if (this.t < T1) this.slab(c, w, h, S, small, col);
    }
    if (news) { const top = this.a >= 0 && own && this.t < 1.5 ? h * 0.24 + (small ? 26 : 40) : small ? 78 : 112; this.calls.forEach((q, i) => this.shout(c, w, q, small, i, top)); }
  }
  /** 大招名稱：斜切色塊配圖示，自左掃入 */
  private slab(c: C, w: number, h: number, S: number, small: boolean, col: string) {
    const v = this.t, a = Math.min(1, v * 10) * Math.min(1, (1.5 - v) * 4), H = small ? 40 : 62, y = h * 0.24, x = w / 2 - (1 - out(v * 5)) * S * 0.5 + v * S * 0.02, name = agents[this.a].skills.R.name; c.save(); c.globalAlpha = a; c.font = `900 ${H * 0.72}px "Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui`; c.textAlign = "left"; c.textBaseline = "middle"; const tw = c.measureText(name).width, W = tw + H * 2.1, L = x - W / 2, sk = H * 0.28;
    const band = (dx: number, l: number, f: string) => { c.fillStyle = f; c.beginPath(); c.moveTo(L + dx + sk, y - H / 2); c.lineTo(L + dx + l + sk, y - H / 2); c.lineTo(L + dx + l - sk, y + H / 2); c.lineTo(L + dx - sk, y + H / 2); c.fill(); };
    band(0, W, "#0b0e14e6"); band(0, H * 1.25, col); band(W + H * 0.1, H * 0.13, col); c.fillStyle = "#fff"; c.fillText(name, L + H * 1.52, y + H * 0.03); const i = pic(this.a + "R", "#0b0e14"); if (i.complete && i.naturalWidth) c.drawImage(i, L + H * 0.18, y - H * 0.43, H * 0.86, H * 0.86); c.restore();
  }
  /** 其他人施放大招的全場通報 */
  private shout(c: C, w: number, q: Call, small: boolean, i: number, top: number) {
    const a = Math.min(1, q.t * 9) * Math.min(1, (1.9 - q.t) * 3), f = small ? 12 : 15, H = f * 1.9, y = top + i * (H + 5), ag = agents[q.a], edgeC = q.ally ? "#46f0d2" : "#ff4a5e", m = `${q.ally ? "我方" : "敵方"} ${ag.name}　${ag.skills.R.name}`; c.save(); c.globalAlpha = a; c.font = `800 ${f}px "Noto Sans TC","PingFang TC",system-ui`; c.textAlign = "left"; c.textBaseline = "middle"; const W = c.measureText(m).width + H + 22, x = w / 2 - W / 2 + (1 - out(q.t * 6)) * 40; c.fillStyle = "#0b0e14e0"; c.fillRect(x, y, W, H); c.fillStyle = edgeC; c.fillRect(x, y, 4, H); c.fillStyle = ag.color; c.fillRect(x + 4, y, H, H); const p = pic(q.a + "R", "#0b0e14"); if (p.complete && p.naturalWidth) c.drawImage(p, x + 4 + H * 0.1, y + H * 0.1, H * 0.8, H * 0.8); c.fillStyle = "#fff"; c.fillText(m, x + H + 14, y + H * 0.54); c.restore();
  }
}
