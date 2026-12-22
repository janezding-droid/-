import * as T from "three";
import { Game } from "../core/game";
import { angle, dist, P } from "../core/model";
import { agents } from "../config/agents";
import { sight } from "../core/move";
import { objective } from "../ui/signals";
import { Feedback } from "./feedback";
export function markers(
  c: CanvasRenderingContext2D,
  cam: T.Camera,
  g: Game,
  p: P,
  yaw: number,
  fb: Feedback,
) {
  const w = c.canvas.width,
    h = c.canvas.height,
    mid = w / 2,
    cy = h / 2,
    small = h < 550,
    scale = small ? 0.82 : 1;
  const busy: number[][] = [];
  const project = (x: number, y: number, z: number) => {
    const v = new T.Vector3(x, y, z).project(cam);
    return {
      x: mid * (1 + v.x),
      y: cy * (1 - v.y),
      ok: v.z > 0 && v.z < 1 && Math.abs(v.x) < 0.95 && Math.abs(v.y) < 0.9,
    };
  };
  function reserve(x: number, y: number, r: number, s: number) {
    for (let i = 0; i < 5; i++) {
      if (y < 16) return -1;
      const conflict = busy.find(
        ([a, b, u, v]) => Math.abs(a - x) < u + r && Math.abs(b - y) < s + v,
      );
      if (!conflict) {
        busy.push([x, y, r, s]);
        return y;
      }
      y = conflict[1] - conflict[3] - s - 3;
    }
    return -1;
  }
  c.save();
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.lineJoin = "round";
  const text = (x: number, y: number, t: string, col: string, size: number) => {
    c.font = "800 " + size * scale + "px system-ui";
    c.lineWidth = 3;
    c.strokeStyle = "#031222e8";
    c.strokeText(t, x, y);
    c.fillStyle = col;
    c.fillText(t, x, y);
  };
  const bar = (x: number, y: number, w: number, h: number, col: string) => {
    c.fillStyle = col;
    c.beginPath();
    c.roundRect(x, y, w, h, Math.min(h / 2, 5));
    c.fill();
  };
  const arc = (
    x: number,
    y: number,
    r: number,
    a: number,
    b: number,
    col: string,
    l: number,
  ) => {
    c.beginPath();
    c.strokeStyle = col;
    c.lineWidth = l;
    c.arc(x, y, r, a, b);
    c.stroke();
  };
  busy.push([mid, small ? 37 : 51, 129, small ? 36 : 54]);
  const target = objective(g, p),
    t = target.v,
    u = project(t.x, 2, t.z),
    meters = Math.round(dist(t, p));
  for (const q of g.ps
    .filter((q) => q !== p && !q.dead)
    .sort((a, b) => b.bag - a.bag || dist(a, p) - dist(b, p))) {
    const v = project(q.x, 2.29, q.z),
      friendly = q.team === p.team;
    if (!v.ok || (!q.bag && !friendly && !sight(p, q, g.fx))) continue;
    const l = reserve(v.x, v.y, 52 * scale, 14 * scale);
    if (l < 0) continue;
    const width = scale * (q.bag ? 104 : 78),
      col = friendly ? "#36efeb" : "#ff5967";
    text(
      v.x,
      l - 7,
      agents[q.a].name +
        (q.bag ? "  ◆" + q.bag : "") +
        (q.bleed ? " · " + q.bleed + "血" : ""),
      q.bag ? "#ffda62" : "#fff",
      15,
    );
    bar(v.x - width / 2 - 1, l + 3, width + 2, 7, "#05131eef");
    bar(v.x - width / 2, l + 4, (width * q.hp) / q.max, 5, col);
  }
  if (meters > 1) {
    const label = target.name + "  " + meters + "m";
    if (u.ok && u.x > 84 && u.x < w - 84 && u.y > 90 && u.y < h - 75) {
      const y = reserve(u.x, u.y - 32, 72, 12);
      if (y > 0) {
        bar(u.x - 67, y - 12, 134, 24, "#07121ee6");
        text(u.x, y, label, target.color, 14);
      }
    } else {
      const a = angle(p, t) - yaw,
        side = Math.sin(a),
        front = Math.cos(a);
      const x =
          Math.abs(side) < 0.25 && front < 0 ? mid : side >= 0 ? w - 72 : 72,
        y = x === mid ? h * 0.73 : cy - front * h * 0.13;
      bar(x - 57, y - 14, 114, 28, "#040e1ee8");
      text(x, y, label, target.color, 13);
      c.save();
      c.translate(
        x + (x === mid ? 0 : x > mid ? 55 : -55),
        y + (x === mid ? 22 : 0),
      );
      c.rotate(a);
      c.fillStyle = target.color;
      c.beginPath();
      c.moveTo(0, -14);
      c.lineTo(-8, 7);
      c.lineTo(0, 3);
      c.lineTo(8, 7);
      c.fill();
      c.restore();
    }
  }
  for (const f of g.fx)
    if (
      f.kind.startsWith("cast") &&
      f.kind !== "castA" &&
      g.ps[f.owner].team !== p.team
    ) {
      const q = g.ps[f.owner],
        v = project(f.x, 0.56, f.z);
      if (!v.ok) continue;
      const y = reserve(v.x, v.y, 63, 11);
      if (y > 0)
        text(
          v.x,
          y,
          agents[q.a].name +
            " " +
            f.kind.slice(-1) +
            " · " +
            f.life.toFixed(1) +
            "s",
          "#ffb14a",
          14,
        );
    }
  for (const a of fb.labels) {
    const v = project(a.v.x, a.v.y + 0.35 + (0.72 - a.t) * 1.6, a.v.z);
    if (!v.ok) continue;
    const x = v.x + a.dx,
      y = reserve(x, v.y, 31, a.big ? 16 : 10);
    if (y > 0) {
      c.globalAlpha = Math.min(1, a.t * 4);
      text(
        x,
        y,
        a.n,
        a.color,
        (a.big ? 29 : 20) * (1 + Math.max(0, a.t - 0.56) * 2),
      );
      c.globalAlpha = 1;
    }
  }
  c.lineCap = "round";
  for (const a of fb.incoming) {
    const phi = a.angle - yaw - Math.PI / 2;
    c.globalAlpha = Math.min(1, a.t * 3);
    arc(mid, cy, Math.min(78, h * 0.15), phi - 0.61, phi + 0.61, "#ff4959", 5);
  }
  c.globalAlpha = 1;
  if (p.bar)
    arc(
      mid,
      cy,
      34,
      -Math.PI / 2,
      -Math.PI / 2 + 2 * Math.PI * Math.min(1, p.bar / g.r.extract),
      "#48fff1",
      4,
    );
  for (let i = 0; i < 4; i++) {
    const draw = (
      phi: number,
      gap: number,
      len: number,
      col: string,
      width: number,
    ) => {
      c.beginPath();
      c.moveTo(mid + gap * Math.cos(phi), cy + gap * Math.sin(phi));
      c.lineTo(
        mid + (gap + len) * Math.cos(phi),
        cy + (gap + len) * Math.sin(phi),
      );
      c.strokeStyle = col;
      c.lineWidth = width;
      c.stroke();
    };
    const phi = (i * Math.PI) / 2;
    draw(phi, 6 + fb.kick * 67, 7, "#0c1829", 4);
    draw(phi, 6 + fb.kick * 67, 7, "#edffff", 2);
    if (fb.confirm > 0)
      draw(phi + Math.PI / 4, 9, 10, fb.critical ? "#ffd846" : "white", 3);
  }
  bar(mid - 1.5, cy - 1.5, 3, 3, "#ffc858");
  c.restore();
}
