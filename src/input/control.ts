import { Action, Input, angle, dist, offset } from "../core/model";
import { Game } from "../core/game";
import { sight } from "../core/move";
export const touch = navigator.maxTouchPoints > 0;
const keys: Record<string, Action> = {
  KeyQ: "Q",
  KeyE: "E",
  KeyR: "R",
  KeyF: "F",
  Space: "D",
};
export class Control {
  fingers = new Map<
    number,
    { x: number; y: number; k: string; start: number }
  >();
  yaw = 0;
  pitch = 0.19;
  held = false;
  down = new Set<string>();
  queue: { action: Action; time: number }[] = [];
  press(action: Action) {
    const time = performance.now();
    this.queue = this.queue.filter(
      (x) => time - x.time < 150 && x.action !== action,
    );
    if (action === "B" || action === "D") this.queue.unshift({ action, time });
    else this.queue.push({ action, time });
    this.queue = this.queue.slice(0, 4);
    const node = document.querySelector<HTMLElement>("[data-k=" + action + "]");
    const key = document.getElementById("key" + action);
    for (const b of [node, key])
      b?.animate(
        [
          { filter: "brightness(2)", scale: ".91" },
          { filter: "brightness(1)", scale: "1" },
        ],
        { duration: 135 },
      );
  }
  consume() {
    const now = performance.now();
    while (this.queue.length) {
      const e = this.queue.shift()!;
      if (now - e.time < 150) return e.action;
    }
    return this.held ? ("A" as const) : undefined;
  }
  buy?: number;
  stick = { x: 0, z: 0 };
  range = 8;
  aim = "";
  active = false;
  reset() {
    this.fingers.clear();
    this.held = false;
    this.down.clear();
    this.queue = [];
    this.stick = { x: 0, z: 0 };
    this.aim = "";
    document.querySelector<HTMLElement>("#nub")!.style.display = "none";
  }
  turn(x: number, y: number, s = 0.003) {
    this.yaw += x * s;
    this.pitch = Math.max(-0.16, Math.min(0.65, this.pitch + y * s));
  }
  constructor(
    canvas: HTMLCanvasElement,
    toggle: (s: string, on?: boolean) => void,
  ) {
    const game = document.querySelector<HTMLElement>("#controls")!;
    window.addEventListener("keydown", (e) => {
      if (e.code === "F3" || e.code === "Tab") e.preventDefault();
      if (e.repeat) return;
      if (["F3", "KeyB", "Tab", "Escape"].includes(e.code))
        toggle(e.code, true);
      if (!this.active) return;
      this.down.add(e.code);
      if (keys[e.code]) this.press(keys[e.code]);
    });
    window.addEventListener("keyup", (e) => {
      this.down.delete(e.code);
      if (e.code === "Tab") toggle("Tab", false);
    });
    window.addEventListener("blur", () => this.reset());
    window.oncontextmenu = (e) => e.preventDefault();
    window.addEventListener("mousemove", (e) => {
      if (this.active && document.pointerLockElement)
        this.turn(e.movementX, e.movementY);
    });
    canvas.onpointerdown = (e) => {
      if (!this.active || e.pointerType === "touch") return;
      if (!document.pointerLockElement) {
        canvas.requestPointerLock?.()?.catch(() => {});
      }
      if (e.button === 0) {
        this.held = true;
        this.press("A");
      }
      if (e.button === 2) this.press("B");
    };
    window.addEventListener("pointerup", (e) => {
      if (e.button === 0 && e.pointerType !== "touch") this.held = false;
    });
    const fingers = this.fingers;
    const nub = document.querySelector<HTMLElement>("#nub")!;
    game.onpointerdown = (e) => {
      if (!this.active) return;
      const k =
        (e.target as HTMLElement).closest("button")?.dataset.k ||
        (e.clientX < innerWidth * 0.43 ? "walk" : "look");
      game.setPointerCapture(e.pointerId);
      fingers.set(e.pointerId, {
        x: e.clientX,
        y: e.clientY,
        k,
        start: this.yaw,
      });
      if (k === "walk") {
        nub.style.cssText =
          "display:block;left:" + e.clientX + "px;top:" + e.clientY + "px";
      } else if (k === "A") {
        this.held = true;
        this.press("A");
      } else if (["B", "D", "F"].includes(k)) this.press(k as Action);
      else if (k.length === 1) this.aim = k;
    };
    game.onpointermove = (e) => {
      const f = fingers.get(e.pointerId);
      if (!f) return;
      const x = e.clientX - f.x,
        y = e.clientY - f.y;
      if (f.k === "walk") {
        const d = Math.max(43, Math.hypot(x, y));
        this.stick = { x: x / d, z: y / d };
        nub.firstElementChild!.setAttribute(
          "style",
          "transform:translate(" + (x / d) * 40 + "px," + (y / d) * 40 + "px)",
        );
      }
      if (f.k === "look") {
        this.turn(x, y, 0.005);
        f.x = e.clientX;
        f.y = e.clientY;
      }
      if (["Q", "E", "R"].includes(f.k)) {
        this.yaw = f.start + x * 0.011;
        this.range = Math.max(1, Math.min(12, 8 - y * 0.065));
        this.aim = y > 58 ? "取消" : f.k;
      }
    };
    game.onpointercancel = game.onpointerup = (e: PointerEvent) => {
      const f = fingers.get(e.pointerId);
      if (!f) return;
      if (f.k === "walk") {
        this.stick = { x: 0, z: 0 };
        nub.style.display = "none";
      }
      if (f.k === "A") this.held = false;
      if (["Q", "E", "R"].includes(f.k)) {
        if (e.type === "pointerup" && this.aim !== "取消")
          this.press(f.k as Action);
        else this.yaw = f.start;
        this.aim = "";
      }
      fingers.delete(e.pointerId);
    };
  }
  read(g: Game, id: number): Input {
    const p = g.ps[id],
      h = (k: string) => Number(this.down.has("Key" + k));
    if (touch && this.active && !this.aim) {
      let best = 0.23;
      for (const q of g.ps)
        if (!q.dead && q.team !== p.team && dist(q, p) < 17) {
          const a = angle(p, q) - this.yaw,
            d = Math.atan2(Math.sin(a), Math.cos(a));
          if (Math.abs(d) < best && sight(p, q, g.fx)) {
            best = Math.abs(d);
            this.yaw += d * 0.124;
            this.range = dist(q, p);
          }
        }
    }
    const x = this.active ? h("D") - h("A") + this.stick.x : 0,
      z = this.active ? h("S") - h("W") + this.stick.z : 0,
      c = Math.cos(this.yaw),
      s = Math.sin(this.yaw),
      buy = this.buy;
    this.buy = undefined;
    return {
      yaw: this.yaw,
      x: c * x - s * z,
      z: s * x + c * z,
      act: this.active ? this.consume() : undefined,
      range: touch
        ? this.range
        : Math.max(1, Math.min(12, 1.5 / Math.max(0.1, Math.tan(this.pitch)))),
      buy,
    };
  }
}
