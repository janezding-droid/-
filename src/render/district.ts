import * as T from "three";
import { exits, walls } from "../config/maps";
import { bearing } from "../ai/path";
import { P, dist, offset } from "../core/model";
import { Game } from "../core/game";
import { solid } from "../core/move";
import { objective } from "../ui/signals";

function panel(text: string, subtitle: string, floor = false) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 160;
  const c = canvas.getContext("2d")!;
  c.fillStyle = "#091729";
  c.fillRect(0, 0, 512, 160);
  c.fillStyle = "#335168";
  for (let i = 0; i < 512; i += 24) c.fillRect(i, 0, 1, 160);
  c.fillStyle = "#75e8ff";
  c.fillRect(0, 0, 510, 5);
  c.font = "italic 900 94px sans-serif";
  c.fillText(text, 28, 112);
  c.font = "bold 26px monospace";
  c.fillText(subtitle, 236, 78);
  for (let i = 0; i < 16; i++) {
    c.fillStyle = i % 4 ? "#496577" : "#def7ff";
    c.fillRect(236 + i * 14, 96, 9, 21);
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return new T.Mesh(
    new T.PlaneGeometry(floor ? 3.2 : 2.65, floor ? 1 : 0.83),
    new T.MeshBasicMaterial({
      map,
      transparent: true,
      opacity: floor ? 0.7 : 0.9,
    }),
  );
}
export function district(scene: T.Scene) {
  for (const [i, e] of exits.entries()) {
    const sign = panel("0" + (i + 1), "VAULT  /  GATE", true);
    sign.position.set(e.x, 0.045, e.z);
    sign.rotation.x = -Math.PI / 2;
    scene.add(sign);
  }
  for (const [i, b] of walls.entries()) {
    const v = panel(
      ["A1", "B2", "B1", "A2", "W", "E", "S", "N"][i],
      i < 4 ? "YINGHAO   /   02" : "TRANSIT   /   09",
    );
    for (const sign of [-1, 1]) {
      const m = sign === 1 ? v : v.clone();
      if (b.w > b.h) {
        m.rotation.y = sign === 1 ? 0 : Math.PI;
        m.position.set(b.x, 1.12, b.z + sign * (b.h + 0.09));
      } else {
        m.rotation.y = (sign * Math.PI) / 2;
        m.position.set(b.x + sign * (b.w + 0.04), 1.1, b.z);
      }
      scene.add(m);
    }
  }
}
export function route(g: Game, p: P) {
  const { v, color } = objective(g, p),
    path: { x: number; z: number; dir: number; color: string }[] = [];
  let pos = { x: p.x, z: p.z };
  for (let i = 0; i < 15 && dist(pos, v) > 1; i++) {
    const dir = bearing(pos, v),
      next = offset(pos, dir, 0.55);
    if (solid(next, g.fx, 0.32) || path.some((a) => dist(a, next) < 0.22))
      break;
    pos = next;
    path.push({ ...pos, dir, color });
  }
  return path;
}
