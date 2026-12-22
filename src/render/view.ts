import { district, route } from "./district";
import { markers } from "./markers";
import { Portrait } from "./portrait";
import * as T from "three";
import { Game } from "../core/game";
import { P, offset, dist } from "../core/model";
import { agents } from "../config/agents";
import { exits, walls } from "../config/maps";
import { solid, sight } from "../core/move";
import { AssetManager } from "./assets";
import { Feedback } from "./feedback";
import { Control, touch } from "../input/control";
const geo = {
  arc: new T.RingGeometry(0.89, 1, 32, 1, 0.18, Math.PI - 0.36).rotateX(
    -Math.PI / 2,
  ),
  box: new T.BoxGeometry(),
  gem: new T.OctahedronGeometry(0.5),
  orb: new T.SphereGeometry(0.5, 12, 9),
  ring: new T.RingGeometry(0.93, 1, 48).rotateX(-Math.PI / 2),
  disc: new T.CircleGeometry(1, 40).rotateX(-Math.PI / 2),
  beam: new T.CylinderGeometry(0.5, 0.5, 1, 14, 1, true),
};
export class View {
  portrait = new Portrait();
  preview = 0;
  renderer: T.WebGLRenderer;
  scene = new T.Scene();
  cam = new T.PerspectiveCamera(59, 1, 0.045, 100);
  manager = new AssetManager();
  actors = new Map<number, ReturnType<AssetManager["actor"]>>();
  pool: T.Mesh<T.BufferGeometry, T.MeshBasicMaterial>[] = [];
  used = 0;
  feedback = new Feedback();
  ctx: CanvasRenderingContext2D;
  time = 0;
  constructor(canvas: HTMLCanvasElement, overlay: HTMLCanvasElement) {
    this.renderer = new T.WebGLRenderer({
      canvas,
      antialias: !touch,
      powerPreference: "high-performance",
    });
    this.ctx = overlay.getContext("2d")!;
    this.scene.background = new T.Color(0x142843);
    this.scene.fog = new T.FogExp2(0x193859, 0.033);
    this.scene.add(new T.HemisphereLight(0xcceaff, 0x637fbb, 1.52));
    const sun = new T.DirectionalLight(0xffe4c2, 2.05);
    sun.position.set(-9, 15, 5);
    this.scene.add(sun);
    const rim = new T.DirectionalLight(0x46ceff, 2.25);
    rim.position.set(2, 4, -7);
    this.scene.add(rim);
    this.manager.map(this.scene);
    district(this.scene);
    const resize = () => {
      const w = innerWidth,
        h = innerHeight;
      this.renderer.setPixelRatio(
        Math.min(
          devicePixelRatio,
          [0.75, touch ? 1.15 : 1.45, 2][Number(localStorage.yhQuality ?? 1)] ||
            1,
        ),
      );
      this.renderer.setSize(w, h);
      this.cam.aspect = w / h;
      this.cam.updateProjectionMatrix();
      overlay.width = w;
      overlay.height = h;
    };
    resize();
    window.addEventListener("resize", resize);
  }
  shape(
    k: keyof typeof geo,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: string,
    o = 1,
    yaw = 0,
  ) {
    let m = this.pool[this.used++];
    if (!m) {
      m = new T.Mesh<T.BufferGeometry, T.MeshBasicMaterial>(
        geo[k],
        new T.MeshBasicMaterial({ transparent: true, side: T.DoubleSide }),
      );
      this.scene.add(m);
      this.pool.push(m);
    }
    m.visible = true;
    m.geometry = geo[k];
    m.position.set(x, y, z);
    m.rotation.set(0, -yaw, 0);
    m.scale.set(w, h, d);
    m.material.color.set(c);
    m.material.opacity = o;
    m.material.depthWrite = o > 0.88;
    return m;
  }
  draw(g: Game, id: number, ctl: Control, dt: number, lobby = false) {
    this.time += dt;
    this.used = 0;
    const fb = this.feedback;
    if (!lobby) fb.run(g, id, dt);
    if (lobby && this.preview) this.preview = Math.max(0, this.preview - dt);
    const shot = lobby ? this.preview : fb.ult;
    document.body.classList.toggle("cinematic", shot > 0);
    const me = g.ps[id],
      p = me.dead
        ? (g.ps.find((a) => a.team === me.team && !a.dead) ?? me)
        : me;
    const y = me === p ? ctl.yaw : p.yaw,
      ex = exits[g.exit],
      teal = "#56ffe3",
      red = "#ff425d",
      gold = "#ffce61";
    const side = (q: P) => (q.team === me.team ? teal : red);
    for (const [key, a] of this.actors) a.root.visible = false;
    for (const q of g.ps) {
      if (lobby && q !== me) continue;
      const key = q.id * 20 + q.a;
      if (!this.actors.has(key)) {
        const a = this.manager.actor(q.a);
        this.scene.add(a.root);
        this.actors.set(key, a);
      }
      const a = this.actors.get(key)!,
        t = q.t;
      a.root.visible = true;
      if (!fb.stop) {
        a.root.position.set(
          q.x,
          t.air ? 0.66 * Math.sin(t.air * 2.55) : 0,
          q.z,
        );
        a.root.rotation.z =
          lobby || q.dead
            ? 0
            : t.dodge
              ? -0.23
              : Math.max(
                  -0.105,
                  Math.min(
                    0.105,
                    (q.vx * Math.cos(q.yaw) + q.vz * Math.sin(q.yaw)) * 0.018,
                  ),
                );
        a.root.rotation.y = lobby
          ? -0.38 + Math.sin(this.time * 0.54) * 0.24
          : Math.PI - (q === me ? y : q.yaw);
      }
      const n =
        q === me && shot
          ? "Ult_Cast"
          : q.dead
            ? "Death"
            : t.block
              ? "Block"
              : t.lock
                ? q.anim
                : t.hit
                  ? "Hit"
                  : Math.hypot(q.vx, q.vz) > 0.8
                    ? "Run"
                    : "Idle";
      a.update(
        n,
        fb.stop ? 0 : dt,
        !!t.hit,
        n === "Ult_Cast"
          ? lobby
            ? 2.6
            : agents[q.a].skills.R.wind
          : n === "Run"
            ? Math.max(0.34, 2.8 / Math.max(1, Math.hypot(q.vx, q.vz)))
            : n === "Attack"
              ? 0.24
              : n === "Block"
                ? 0.5
                : n === "Idle"
                  ? 2
                  : n === "Hit"
                    ? 0.13
                    : n.startsWith("Skill")
                      ? 0.48
                      : 0.75,
        Math.hypot(q.vx, q.vz),
      );
      this.shape("disc", q.x, 0.039, q.z, 0.68, 1, 0.53, "#02091a", 0.51);
      if (!q.dead && !lobby) {
        this.shape("ring", q.x, 0.056, q.z, 0.63, 1, 0.63, side(q), 0.84);
        if (t.safe)
          this.shape("ring", q.x, 0.17, q.z, 0.77, 1, 0.77, "#b0dcff", 0.65);
        if (t.block || q.shield)
          this.shape("orb", q.x, 1, q.z, 2, 2.45, 2, teal, 0.27);
        if (q.bag)
          this.shape(
            "gem",
            q.x,
            2.42,
            q.z,
            0.39,
            0.6,
            0.39,
            gold,
            0.96,
            this.time * 2,
          );
      }
    }
    if (!lobby) {
      if (ctl.aim && ctl.aim !== "取消") {
        const target = offset(me, y, ctl.range),
          center = offset(me, y, ctl.range / 2);
        this.shape("ring", target.x, 0.14, target.z, 1.2, 1, 1.2, teal);
        this.shape(
          "box",
          center.x,
          0.15,
          center.z,
          0.095,
          0.06,
          ctl.range,
          teal,
          0.78,
          y,
        );
      }
      for (const a of fb.rays)
        if (a.a >= 2) {
          const v = offset(a, a.yaw, 1.01);
          this.shape(
            "orb",
            v.x,
            1.12,
            v.z,
            0.49,
            0.36,
            0.72,
            "#ffedb1",
            a.t * 8,
            a.yaw,
          );
        }
      for (const v of fb.pulses) {
        const r = 0.4 + (0.64 - v.t) * 4;
        this.shape("ring", v.x, 0.21, v.z, r, 1, r, gold, v.t * 1.5);
        this.shape("beam", v.x, 2, v.z, 0.6, 4, 0.6, gold, v.t);
      }
      if (!me.dead && (!me.bar || dist(me, ex) > g.r.radius)) {
        for (const [j, v] of route(g, me).entries())
          if (j % 3 === 1) {
            for (const sign of [-1, 1]) {
              const q = offset(v, v.dir + (sign * Math.PI) / 2, 0.115);
              this.shape(
                "box",
                q.x,
                0.067,
                q.z,
                0.075,
                0.024,
                0.38,
                v.color,
                0.56 + 0.32 * Math.sin(j * 0.66 - this.time * 5),
                v.dir - sign * 0.72,
              );
            }
          }
      }
      const r = g.r.radius;
      this.shape("ring", ex.x, 0.08, ex.z, r, 1, r, teal);
      this.shape("beam", ex.x, 1.48, ex.z, 2 * r, 3, 2 * r, teal, 0.13);
      this.shape("beam", ex.x, 5, ex.z, 0.22, 10, 0.22, teal, 0.48);
      for (const m of g.packs)
        if (!m.cd)
          for (const w of [0.18, 0.7])
            this.shape(
              "box",
              m.x,
              0.72,
              m.z,
              w,
              0.88 - w,
              0.17,
              "#7dff9c",
              1,
              this.time,
            );
      for (const l of g.loot) {
        const c =
          l.value >= 350 ? gold : l.value >= 200 ? "#d68cff" : "#95edff";
        this.shape(
          "gem",
          l.x,
          0.87 + 0.14 * Math.sin(this.time * 3),
          l.z,
          0.72,
          1.12,
          0.72,
          c,
          1,
          this.time * 1.7,
        );
        this.shape("beam", l.x, 1.9, l.z, 0.12, 3.8, 0.12, c, 0.42);
        this.shape("ring", l.x, 0.063, l.z, 0.73, 1, 0.73, c);
      }
      for (const f of g.fx) {
        if (f.wait > 0) continue;
        const { x, z, r, kind: k } = f,
          c = agents[g.ps[f.owner].a].color;
        if (k === "wall" || f.hp > 0) {
          if (k === "barrel")
            this.shape("ring", x, 0.12, z, 3.6, 1, 3.6, red, 0.73);
          this.shape(
            "box",
            x,
            0.86,
            z,
            1.04,
            1.72,
            1.04,
            k === "barrel" ? red : "#4c6074",
          );
          this.shape("box", x, 1.47, z, 1.08, 0.12, 1.08, c);
          if (k === "tower") this.shape("box", x, 1.85, z, 0.38, 0.38, 1.66, c);
          continue;
        }
        if (f.speed) {
          this.shape(
            k === "ring" ? "ring" : "orb",
            x,
            1,
            z,
            r * 1.88,
            0.46,
            1.12,
            c,
            0.94,
            f.yaw,
          );
          const v = offset(f, f.yaw, -0.83);
          this.shape(
            "box",
            v.x,
            1.02,
            v.z,
            0.056,
            0.056,
            2.12,
            "#fffbdb",
            0.95,
            f.yaw,
          );
          this.shape("box", v.x, 1, v.z, r, 0.11, 1.74, c, 0.46, f.yaw);
          continue;
        }
        if (k === "basic") {
          const t = f.time / 0.12;
          this.shape(
            "arc",
            x,
            0.95 + t * 0.4,
            z,
            r,
            1,
            r,
            c,
            1 - t * 0.75,
            f.yaw,
          );
          const v = offset(f, f.yaw + (t - 0.5) * 2.55, r * 0.95);
          this.shape("orb", v.x, 1 + t * 0.4, v.z, 0.35, 0.21, 0.36, "#ffffff");
          continue;
        }
        if (k === "whip") {
          for (const a of [0, Math.PI / 2])
            this.shape("box", x, 1, z, 0.22, 0.18, 12, c, 0.87, f.yaw + a);
          continue;
        }
        if (k === "castA") continue;
        const caster = g.ps[f.owner],
          col = caster.team === me.team ? teal : "#ff843e";
        if (k.startsWith("cast")) {
          const key = caster.a + k.slice(-1),
            progress = f.time / (f.life + f.time);
          const circle = (v: { x: number; z: number }, radius: number) => {
            this.shape("disc", v.x, 0.085, v.z, radius, 1, radius, col, 0.16);
            this.shape("ring", v.x, 0.116, v.z, radius, 1, radius, col, 0.92);
            this.shape(
              "ring",
              v.x,
              0.135,
              v.z,
              radius * progress,
              1,
              radius * progress,
              "#ffffff",
              0.75,
            );
          };
          if (key === "1R") {
            circle(offset(caster, f.yaw, 4.6), 4.55);
            circle(offset(caster, f.yaw, -4.6), 4.55);
          } else if (key === "0Q") {
            for (const dir of [f.yaw, f.yaw + Math.PI / 2])
              this.shape(
                "box",
                caster.x,
                0.13,
                caster.z,
                2.3,
                0.035,
                12,
                col,
                0.28,
                dir,
              );
          } else if (["0E", "0R", "1E", "2R", "3E", "4E"].includes(key)) {
            const width = (
              {
                "0E": 1.1,
                "0R": 3,
                "1E": 4.2,
                "2R": 1.66,
                "3E": 1.44,
                "4E": 4.16,
              } as Record<string, number>
            )[key];
            const v = offset(caster, f.yaw, 10);
            this.shape(
              "box",
              v.x,
              0.105,
              v.z,
              width,
              0.045,
              20,
              col,
              0.18,
              f.yaw,
            );
            const front = offset(caster, f.yaw, 20 * progress);
            this.shape(
              "box",
              front.x,
              0.13,
              front.z,
              width,
              0.04,
              0.14,
              col,
              0.9,
              f.yaw,
            );
          } else if (key === "3Q")
            this.shape(
              "arc",
              caster.x,
              0.1,
              caster.z,
              5.1,
              1,
              5.1,
              col,
              0.9,
              f.yaw,
            );
          else
            circle(
              r === 1 ? caster : f,
              (
                {
                  "1Q": 3.1,
                  "2Q": 0.7,
                  "2E": 3.6,
                  "3R": 5,
                  "4Q": 3.85,
                  "4R": 5.9,
                  "5Q": 6,
                  "5E": 5,
                  "5R": 5,
                } as Record<string, number>
              )[key] || r,
            );
          continue;
        }
        this.shape("ring", x, 0.1, z, r, 1, r, col, 0.91);
        this.shape("disc", x, 0.082, z, r, 1, r, col, 0.17);
        if (k === "void")
          this.shape("orb", x, 1, z, r * 0.68, r * 0.68, r * 0.68, "#0c0423");
        if (["spikes", "swords", "quake", "net", "flag"].includes(k))
          for (let j = 0; j < 9; j++) {
            const v = offset(f, this.time * 2 + j * 0.698, r);
            this.shape("gem", v.x, 0.87, v.z, 0.23, 1.62, 0.23, c, 0.86);
          }
      }
      for (const a of fb.sparks)
        this.shape(
          "box",
          a.v.x,
          a.v.y,
          a.v.z,
          0.058,
          0.06,
          0.24,
          a.color,
          0.98,
        );
      for (const a of fb.rings) {
        const r = (0.37 - a.t) * 7;
        this.shape(
          "ring",
          a.v.x,
          1,
          a.v.z,
          r,
          1,
          r,
          teal,
          a.t * 2.7,
        ).rotation.x = 1.1;
      }
    }
    for (let j = this.used; j < this.pool.length; j++)
      this.pool[j].visible = false;
    const cam = this.cam,
      shake = () => fb.shake * (Math.random() - 0.5);
    if (lobby) {
      cam.position.set(p.x + 0.68, 1.38, p.z + 2.88);
      cam.lookAt(p.x - Math.min(2.08, cam.aspect * 0.96), 1.02, p.z);
    } else {
      const arm = offset(offset(p, y, -4.15), y + Math.PI / 2, 1.05);
      let a = 0;
      for (let j = 0.04; j <= 1.001; j += 0.04) {
        if (
          Math.abs(p.z + (arm.z - p.z) * j) > 16.76 ||
          Math.abs(p.x + (arm.x - p.x) * j) > 16.76 ||
          solid(
            { x: p.x + (arm.x - p.x) * j, z: p.z + (arm.z - p.z) * j },
            g.fx,
            0.18,
          )
        )
          break;
        a = j;
      }
      cam.position.set(
        p.x + (arm.x - p.x) * a + shake(),
        1.56 + a * (0.36 + 4.15 * Math.sin(ctl.pitch)) + shake(),
        p.z + (arm.z - p.z) * a,
      );
      const target = offset(p, y, 9);
      const fov = (ctl.held ? 56 : 59) + fb.kick * 7;
      if (Math.abs(cam.fov - fov) > 0.03) {
        cam.fov += (fov - cam.fov) * (1 - Math.exp(-dt * 16));
        cam.updateProjectionMatrix();
      }
      cam.lookAt(
        target.x,
        1.04 - 9 * Math.tan(ctl.pitch - 0.105) + fb.kick * 0.47,
        target.z,
      );
    }
    if (shot) {
      this.ctx.clearRect(0, 0, innerWidth, innerHeight);
      this.portrait.draw(
        this.renderer,
        this.actors.get(me.id * 20 + me.a)!.root,
        me.a,
        1 - shot / (lobby ? 2.6 : fb.duration),
        this.ctx,
      );
      return;
    }
    this.renderer.render(this.scene, cam);
    const ctx = this.ctx,
      w = innerWidth,
      h = innerHeight;
    ctx.clearRect(0, 0, w, h);
    if (lobby) return;
    markers(ctx, cam, g, p, y, fb);
    const s = Math.min(148, h * 0.265),
      ox = 18 + s / 2,
      oz = 18 + s / 2,
      k = s / 36;
    ctx.save();
    ctx.translate(ox, oz);
    ctx.fillStyle = "#071321d9";
    ctx.fillRect(-s / 2, -s / 2, s, s);
    ctx.scale(k, k);
    ctx.fillStyle = "#53667a";
    for (const b of walls) ctx.fillRect(b.x - b.w, b.z - b.h, b.w * 2, b.h * 2);
    const dot = (v: { x: number; z: number }, r: number, c: string) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(v.x, v.z, r, 0, 7);
      ctx.fill();
    };
    dot(ex, 2, teal);
    dot(ex, 1.44, "#102d3a");
    for (const l of g.loot) dot(l, 0.89, gold);
    for (const m of g.packs) if (!m.cd) dot(m, 0.5, "#80ff9c");
    for (const q of g.ps)
      if (!q.dead && (q.team === me.team || q.bag || dist(p, q) < 9)) {
        if (q.bag) dot(q, 2.34, gold);
        dot(q, 1.24, side(q));
        dot(offset(q, q.yaw, 1.48), 0.42, side(q));
      }
    dot(p, 0.8, "white");
    dot(offset(p, y, 1.7), 0.47, "white");
    ctx.restore();
  }
}
