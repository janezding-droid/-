import * as T from "three";
import { agents } from "../config/agents";
// Cut to a separate stage so neither world geometry nor the back of the head crosses the lens.
export class Portrait {
  stage = new T.Scene();
  camera = new T.PerspectiveCamera(42, 1, 0.04, 8);
  key = new T.DirectionalLight("#ffecd9", 2.7);
  rim = new T.DirectionalLight("#ffffff", 4);
  halo = new T.Mesh(
    new T.RingGeometry(0.84, 0.852, 96),
    new T.MeshBasicMaterial({
      side: T.DoubleSide,
      transparent: true,
      opacity: 0.68,
    }),
  );
  background = new T.Color();
  constructor() {
    this.stage.add(
      this.key,
      this.rim,
      this.halo,
      new T.HemisphereLight(0xe7f2ff, 0x6a7a9f, 2.25),
    );
    this.stage.background = this.background;
  }
  draw(
    renderer: T.WebGLRenderer,
    actor: T.Group,
    index: number,
    t: number,
    ctx: CanvasRenderingContext2D,
  ) {
    const agent = agents[index],
      color = new T.Color(agent.color);
    const w = ctx.canvas.width,
      h = ctx.canvas.height,
      cam = this.camera;
    const root = actor.parent!,
      previous = actor.rotation.clone(),
      position = actor.position.clone();
    this.stage.add(actor);
    actor.position.set(0, 0, 0);
    actor.rotation.set(0, 0, 0);
    actor.updateMatrixWorld(true);
    const anchor =
      actor
        .getObjectByName("Camera_Ult_Anchor")
        ?.getWorldPosition(new T.Vector3()) ?? new T.Vector3(-0.55, 1.6, 1.29);
    const focus =
      actor.getObjectByName("Helmet")?.getWorldPosition(new T.Vector3()) ??
      new T.Vector3(0, 1.54, 0);
    focus.y -= 0.103;
    focus.x += index === 1 ? 0 : 0.05;
    const smooth = t * t * (3 - 2 * t),
      theta =
        [-0.49, 0.18, 0.43, -0.42, -0.62, -0.32][index] * (1 - 0.77 * smooth);
    const radius =
      (2.06 - 0.49 * smooth + 0.19 * Math.max(0, (t - 0.83) / 0.17)) *
      (w / h < 1 ? 1.3 : 1);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    cam.position.set(
      Math.sin(theta) * radius,
      1.36 + 0.2 * smooth,
      Math.cos(theta) * radius,
    );
    cam.position.lerp(anchor, 0.085);
    cam.lookAt(focus);
    this.key.position.set(3, 4, 4);
    this.rim.color.copy(color);
    this.rim.position.set(-2, 2, -2);
    this.halo.position.set(0, 1.5, -0.6);
    this.halo.lookAt(cam.position);
    this.halo.material.color.copy(color);
    this.halo.scale.setScalar(0.86 + 0.18 * smooth);
    this.background.set("#0b182a").lerp(color, 0.045);
    renderer.render(this.stage, cam);
    root.add(actor);
    actor.rotation.copy(previous);
    actor.position.copy(position);
    ctx.save();
    const v = ctx.createRadialGradient(
      w * 0.52,
      h * 0.41,
      30,
      w * 0.52,
      h * 0.41,
      w * 0.64,
    );
    v.addColorStop(0, "transparent");
    v.addColorStop(1, "#010714ef");
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#040a13";
    ctx.fillRect(0, 0, w, h * 0.055);
    ctx.fillRect(0, h * 0.945, w, h * 0.06);
    ctx.textAlign = "left";
    ctx.fillStyle = agent.color;
    ctx.font = "bold " + Math.max(12, h * 0.029) + "px sans-serif";
    ctx.fillText("R   /   " + agent.name, w * 0.069, h * 0.71);
    ctx.fillStyle = "#fff";
    ctx.font = "italic 900 " + Math.max(20, h * 0.061) + "px sans-serif";
    ctx.fillText(agent.skills.R.name, w * 0.065, h * 0.8);
    ctx.fillStyle = agent.color;
    ctx.fillRect(w * 0.07, h * 0.839, w * 0.28 * smooth, 3);
    if (t > 0.91) {
      ctx.globalAlpha = (t - 0.91) * 5;
      ctx.fillRect(0, 0, w, h);
    }
    ctx.restore();
  }
}
