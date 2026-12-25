/** 街區十七位的大招邊框圖樣。全部畫在準星之外；引數與 ultfx.ts 相同。 */
type C = CanvasRenderingContext2D; type Pt = { x: number; y: number; a: number };
export type Tools = { TAU: number; out: (u: number) => number; rnd: (i: number) => number; edge: (u: number, w: number, h: number) => Pt; spike: (c: C, p: Pt, wide: number, len: number, lean?: number) => void };
export type Art = (c: C, w: number, h: number, g: number, t: number, S: number, col: string) => void;
/** 大招離手後邊框保留的秒數 */
export const linger = [2.4, 1.6, 3.6, 4.6, 3, 5, 4.6, 2.6, 4, 2.2, 1.4, 5, 4, 3, 1.6, 3.1, 4.2];
export function street({ TAU, out, rnd, edge, spike }: Tools): Art[] {
  const poly = (c: C, l: number[][], fill = true) => { c.beginPath(); l.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); if (fill) { c.closePath(); c.fill(); } else c.stroke(); };
  const oval = (w: number, h: number, a: number, k: number): [number, number] => [w / 2 + Math.cos(a) * w * 0.5 * k, h / 2 + Math.sin(a) * h * 0.5 * k];
  return [
    // 貫成：兩側馬蹄印向前奔踏
    (c, w, h, g, t, S) => { for (let i = 0; i < 12; i++) { const k = i % 2 ? 1 : -1, v = (i / 12 + t * 0.55) % 1, u = out(g * 1.8), x = w / 2 + k * (w * 0.5 - S * (0.05 + (i % 4 > 1 ? 0.09 : 0))), y = h * v, r = S * 0.045 * u; c.lineWidth = r * 0.42; c.lineCap = "butt"; c.beginPath(); c.arc(x, y, r, 0.75, Math.PI - 0.75, true); c.stroke(); } },
    // 峻欽：岩塊自下緣升起
    (c, w, h, g, _t, S) => { for (let i = 0; i < 15; i++) { const u = out(g * 1.9 - Math.abs(i - 7) * 0.06), l = S * (0.1 + Math.abs(i - 7) * 0.035 + rnd(i) * 0.05) * u, x = (w * i) / 14.5, b = w / 34; poly(c, [[x - b, h], [x - b * 0.8, h - l * 0.86], [x - b * 0.2, h - l], [x + b * 0.7, h - l * 0.9], [x + b, h]]); } },
    // 勁樺：斧痕自兩側劈裂
    (c, w, h, g, _t, S) => { c.lineCap = "butt"; for (let i = 0; i < 8; i++) { const k = i % 2 ? 1 : -1, u = out(g * 2 - (i >> 1) * 0.12); let x = w / 2 + (k * w) / 2, y = h * (0.14 + (i >> 1) * 0.24); for (let j = 0; j < 5; j++) { const nx = x - k * S * 0.05 * u, ny = y + (j % 2 ? 1 : -1) * S * 0.035 * u; c.lineWidth = S * 0.022 * (1 - j / 5.5); c.beginPath(); c.moveTo(x, y); c.lineTo(nx, ny); c.stroke(); x = nx; y = ny; } } },
    // 茈菘：垂掛的紫藤花穗
    (c, w, h, g, t, S) => { for (let i = 0; i < 19; i++) { const e = Math.abs(i - 9) / 9, n = Math.round(3 + e * 7), x = (w * (i + 0.5)) / 19; for (let j = 0; j < n; j++) { const u = out(g * 2 - j * 0.09); if (u <= 0) continue; c.beginPath(); c.arc(x + Math.sin(t * 1.6 + i + j * 0.4) * S * 0.008 * j, S * 0.032 * j, S * 0.017 * u * (1 - j / (n + 3)), 0, TAU); c.fill(); } } },
    // 鴻罡：北斗七星連線環繞
    (c, w, h, g, t, S) => { const L = [[0, 0], [0.09, 0.03], [0.15, 0.08], [0.21, 0.13], [0.21, 0.22], [0.32, 0.24], [0.34, 0.14]]; for (const k of [0, 1]) { c.lineWidth = S * 0.005; const at = ([x, y]: number[]) => [k ? w - S * (0.05 + x) : S * (0.05 + x), k ? h - S * (0.08 + y) : S * (0.08 + y)], n = Math.min(7, Math.floor(g * 9)); if (n > 1) poly(c, L.slice(0, n).map(at), false); L.slice(0, n).forEach((q, j) => { const [x, y] = at(q), r = S * (0.017 + 0.005 * Math.sin(t * 7 + j)); poly(c, Array.from({ length: 8 }, (_, m) => [x + Math.cos((m * TAU) / 8) * r * (m % 2 ? 0.4 : 1.35), y + Math.sin((m * TAU) / 8) * r * (m % 2 ? 0.4 : 1.35)])); }); } },
    // 緻璞：玉片鑲滿四邊
    (c, w, h, g, t, S) => { for (let i = 0; i < 44; i++) { const p = edge(i / 44 + 0.006, w, h), u = out(g * 1.9 - rnd(i) * 0.6), l = S * (0.06 + rnd(i + 3) * 0.06) * u, b = S * 0.024, n = p.a + Math.PI / 2, X = Math.cos(p.a), Y = Math.sin(p.a), m = 0.75 + 0.25 * Math.sin(t * 3 + i); poly(c, [[p.x + Math.cos(n) * b, p.y + Math.sin(n) * b], [p.x + Math.cos(n) * b * 0.8 + X * l * 0.7 * m, p.y + Math.sin(n) * b * 0.8 + Y * l * 0.7 * m], [p.x + X * l * m, p.y + Y * l * m], [p.x - Math.cos(n) * b * 0.8 + X * l * 0.7 * m, p.y - Math.sin(n) * b * 0.8 + Y * l * 0.7 * m], [p.x - Math.cos(n) * b, p.y - Math.sin(n) * b]]); } },
    // 裳婷：綾帶自兩側飄入
    (c, w, h, g, t, S) => { for (let i = 0; i < 6; i++) { const k = i % 2 ? 1 : -1, u = out(g * 1.8 - (i >> 1) * 0.12), y0 = h * (0.12 + (i >> 1) * 0.36); c.beginPath(); for (let j = 0; j <= 22; j++) { const v = j / 11 > 1 ? 2 - j / 11 : j / 11, up = j > 11 ? 1 : 0, x = w / 2 + k * (w / 2 - S * 0.3 * v * u), y = y0 + Math.sin(v * 5 + t * 3 + i) * S * 0.05 * (0.4 + v) + (up ? S * 0.045 * (1 - v) : 0); j ? c.lineTo(x, y) : c.moveTo(x, y); } c.closePath(); c.fill(); } },
    // 哨虞：箭矢自上緣連番落下
    (c, w, h, g, t, S) => { for (let i = 0; i < 24; i++) { const x = (w * (i + 0.5)) / 24, e = Math.abs(i - 11.5) / 11.5, v = (rnd(i) + t * 1.5) % 1, l = S * 0.11, y = v * S * (0.12 + e * e * 0.7) * out(g * 1.6); c.fillRect(x - S * 0.002, y - l, S * 0.004, l); poly(c, [[x - S * 0.011, y - S * 0.02], [x + S * 0.011, y - S * 0.02], [x, y + S * 0.018]]); } },
    // 哨騎：兩側旌旗招展
    (c, w, h, g, t, S) => { for (let i = 0; i < 8; i++) { const k = i % 2 ? 1 : -1, j = i >> 1, u = out(g * 1.9 - j * 0.12), x = w / 2 + k * w * 0.5, y = h * (0.06 + j * 0.24), l = S * 0.2 * u; c.beginPath(); c.moveTo(x, y); for (let m = 0; m <= 8; m++) c.lineTo(x - (k * l * m) / 8, y + Math.sin(m * 0.7 - t * 6 + j) * S * 0.012 + (m === 8 ? 0 : 0)); c.lineTo(x - k * l * 0.74, y + S * 0.045); for (let m = 8; m >= 0; m--) c.lineTo(x - (k * l * m) / 8, y + S * 0.09 + Math.sin(m * 0.7 - t * 6 + j) * S * 0.012); c.closePath(); c.fill(); } },
    // 郡埕：整排矛尖自左右下緣刺出
    (c, w, h, g, t, S) => { for (let i = 0; i < 34; i++) { const u = i / 33, e = Math.abs(u - 0.5) * 2, l = S * (0.07 + 0.24 * e * e) * out(g * 2 - (1 - e) * 0.5) * (0.96 + 0.04 * Math.sin(t * 8 + i)), x = w * u, b = S * 0.011; c.fillRect(x - b * 0.35, h - l * 0.8, b * 0.7, l * 0.8); poly(c, [[x - b, h - l * 0.78], [x, h - l], [x + b, h - l * 0.78], [x, h - l * 0.7]]); } },
    // 辛符：墨跡潑染四角
    (c, w, h, g, t, S) => { for (let i = 0; i < 4; i++) { const x = i % 2 ? w : 0, y = i > 1 ? h : 0; for (let j = 0; j < 13; j++) { const a = rnd(i * 13 + j) * TAU, d = S * (0.02 + rnd(j + i * 7) * 0.27) * out(g * 1.8 - j * 0.03), r = S * (0.012 + rnd(j * 3 + i) * 0.06) * out(g * 2 - j * 0.05) * (0.95 + 0.05 * Math.sin(t * 3 + j)); c.beginPath(); c.ellipse(x + Math.cos(a) * d, y + Math.sin(a) * d, r * 1.3, r, a, 0, TAU); c.fill(); } } },
    // 崇役：王冠尖角圍成陣框
    (c, w, h, g, t, S) => { const u = out(g * 1.5), m = S * 0.02; c.lineWidth = S * 0.014; c.lineCap = "butt"; c.strokeRect(m, m, w - 2 * m, h - 2 * m); for (let i = 0; i < 26; i++) { const p = edge(i / 26 + 0.012, w, h); spike(c, { x: p.x + Math.cos(p.a) * m, y: p.y + Math.sin(p.a) * m, a: p.a }, S * 0.024, S * (i % 2 ? 0.07 : 0.12) * u * (0.95 + 0.05 * Math.sin(t * 5 + i))); } },
    // 鼎渝：雙刀水紋掠過上下緣
    (c, w, h, g, t, S) => { for (const k of [0, 1]) for (let i = 0; i < 3; i++) { const u = out(g * 1.8 - i * 0.12), y0 = k ? h : 0, s = k ? -1 : 1, H = S * (0.17 - i * 0.05) * u; c.beginPath(); c.moveTo(0, y0); for (let j = 0; j <= 34; j++) { const x = (w * j) / 34, e = Math.abs(j / 34 - 0.5) * 2; c.lineTo(x, y0 + s * (H * (0.25 + e * e) + Math.sin(j * 0.7 + t * (5 + i) * (k ? 1 : -1)) * S * 0.018 * u)); } c.lineTo(w, y0); c.closePath(); const a = c.globalAlpha; c.globalAlpha = a * (0.4 + i * 0.22); c.fill(); c.globalAlpha = a; } },
    // 彙靈：鎖鏈繞框，魂火上飄
    (c, w, h, g, t, S) => { const n = 52; c.lineWidth = S * 0.007; for (let i = 0; i < n * Math.min(1, g * 1.4); i++) { const p = edge(i / n + t * 0.012, w, h), r = S * 0.021; c.beginPath(); c.ellipse(p.x + Math.cos(p.a) * r, p.y + Math.sin(p.a) * r, r * 1.25, r * (i % 2 ? 0.7 : 0.28), Math.atan2(p.y - h / 2, p.x - w / 2) + Math.PI / 2, 0, TAU); c.stroke(); } for (let i = 0; i < 10; i++) { const k = i % 2 ? 1 : -1, v = (rnd(i) + t * 0.35) % 1, x = w / 2 + k * w * (0.38 + rnd(i + 4) * 0.1), y = h * (1 - v), r = S * 0.02 * out(g * 1.5) * (1 - v); poly(c, [[x, y - r * 2.4], [x + r, y], [x, y + r], [x - r, y]]); } },
    // 虹胤：四角烽火沖天
    (c, w, h, g, t, S) => { for (let i = 0; i < 28; i++) { const k = i % 2 ? 1 : -1, d = (i >> 1) / 14, x = w / 2 + k * (w * 0.5 - S * d * 0.42), l = S * (0.36 - d * 0.28 + rnd(i) * 0.08) * out(g * 1.6) * (0.72 + 0.28 * Math.sin(t * 12 + i * 2.7)), b = S * 0.028; c.beginPath(); c.moveTo(x - b, h); c.quadraticCurveTo(x - b * 0.9, h - l * 0.5, x + Math.sin(t * 8 + i) * b, h - l); c.quadraticCurveTo(x + b * 1.1, h - l * 0.45, x + b, h); c.fill(); } },
    // 陰嚎：鐘面倒數，刻痕逐格熄滅
    (c, w, h, g, t, S) => { c.lineCap = "butt"; for (let i = 0; i < 48; i++) { const a = (i / 48) * TAU - Math.PI / 2, on = i / 48 < g, [x0, y0] = oval(w, h, a, 1.02), [x1, y1] = oval(w, h, a, i % 4 ? 0.93 : 0.84 + 0.02 * Math.sin(t * 6)); c.lineWidth = S * (i % 4 ? 0.007 : 0.02) * (on ? 1 : 0.4); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); } },
    // 鷹橡：網格自四緣收緊
    (c, w, h, g, t, S) => { const u = out(g * 1.4), d = S * 0.055; c.lineWidth = S * 0.005; for (let i = 0; i < 40; i++) { const p = edge(i / 40, w, h), q = edge((i + 1.6) / 40, w, h), l = S * (0.16 + 0.03 * Math.sin(t * 3 + i)) * u; for (const [a, b] of [[p, q], [q, p]]) { c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x + Math.cos(b.a) * l, b.y + Math.sin(b.a) * l); c.stroke(); } } void d; },
  ];
}
