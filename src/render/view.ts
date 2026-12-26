import * as T from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import type { Game } from "../core/game";
import { Effect, P, dir, dist, eye, wrap } from "../core/model";
import { sprinting } from "../core/move";
import { crowd, Mirage } from "../core/mirage";
import { aimPoint, prey } from "../core/skills";
import { ray, floorAt } from "../core/world";
import { agents, areaOf, gait, melee, throwRange } from "../config/agents";
import { trail } from "../ai/path";
import { objective } from "../ui/signals";
import { Actor, AssetManager, Hands, damp, ghost } from "./assets";
import { within } from "./depot";
import { current, MapName } from "../config/maps";
import type { Cine } from "../replay/director";
import { Kinematics } from "./kinematics";
import { Feedback } from "./feedback";
import { SkillFx } from "./skillfx";
import { aim as preview, worn } from "./streetfx";
import { Particles, Ribbon, Stage, gateMaterial, hue, smokeMaterial } from "./vfx";
import { overlay } from "./overlay";
import { Control, touch } from "../input/control";
import { Thrift, cuts, guess, saveMode } from "./thrift";
const SUN = new T.Vector3(-0.52, 0.74, 0.43).normalize();
/** 用臨時畫布查顯示卡名稱，才能在建立主畫布前決定要不要反鋸齒 */
const machine = () => { let gpu = ""; try { const c = document.createElement("canvas").getContext("webgl2")!, x = c.getExtension("WEBGL_debug_renderer_info"); gpu = String(c.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : c.RENDERER)); c.getExtension("WEBGL_lose_context")?.loseContext(); } catch {} const n = navigator as unknown as { deviceMemory?: number }; return { gpu, memory: n.deviceMemory, cores: navigator.hardwareConcurrency }; };
const kept = () => { try { return localStorage.yhThrift; } catch { return undefined; } };
export const quality = () => Number(localStorage.yhQuality ?? (touch ? 0 : 1));
export class View {
  thrift!: Thrift; get cut() { return cuts[this.fixed ? 0 : this.thrift.level]; }
  /** 依實際幀時間調整節能級數 */
  pace(raw: number) { if (this.fixed || !this.thrift.feed(raw)) return; this.settle(); }
  settle() { try { localStorage.yhThrift = this.thrift.level; } catch {} this.resize(); this.thrift.rest(); }
  renderer: T.WebGLRenderer; scene = new T.Scene(); cam = new T.PerspectiveCamera(66, 1, 0.06, 260); hand = new T.Scene(); eyeCam = new T.PerspectiveCamera(62, 1, 0.02, 6);
  manager = new AssetManager(); actors = new Map<number, Actor>(); hands?: Hands; handsOf = -1; pool = new Map<number, Hands>();
  stage = new Stage(this.scene); dust = new Particles(touch ? 700 : 1500); skills = new SkillFx(this.stage, this.dust, this.manager); kin = new Kinematics(); fb = new Feedback(this);
  sun = new T.DirectionalLight(0xffe2bd, 3); vmSun = new T.DirectionalLight(0xffe8cf, 2.6); vmSky = new T.HemisphereLight(0xcfe2ff, 0x8a7a6a, 1.5); shade = 1;
  ribbon = new Ribbon(0.17); ribbons = new Map<number, Ribbon>(); lamps: { l: T.PointLight; t: number; d: number; p: number }[] = [];
  composer?: EffectComposer; bloom?: UnrealBloomPass; ctx: CanvasRenderingContext2D; w = 1; h = 1; dpr = 1; level = -1; frame = 0; yaw = 0; preview = 0; time = 0; prev = new Map<number, T.Vector3>(); lastDead = 0; fpv = true; route: { v: T.Vector3; y: number }[] = []; routeT = 0;
  constructor(canvas: HTMLCanvasElement, public overlayCanvas: HTMLCanvasElement) {
    this.thrift = new Thrift(kept() ?? guess(machine()), saveMode());
    this.renderer = new T.WebGLRenderer({ canvas, antialias: this.thrift.level < 2, powerPreference: "high-performance" });
    this.renderer.toneMapping = T.NeutralToneMapping; this.renderer.toneMappingExposure = 1.12; this.renderer.autoClear = false; this.renderer.shadowMap.type = T.PCFShadowMap;
    this.ctx = overlayCanvas.getContext("2d")!;
    const sky = new T.Mesh(new T.SphereGeometry(200, 32, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { sun: { value: SUN }, lite: this.plainSky }, vertexShader: "varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: "varying vec3 d;uniform vec3 sun;uniform float lite;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){vec3 v=normalize(d);float y=max(0.,v.y);vec3 c=mix(vec3(1.,.74,.52),vec3(.42,.66,.9),smoothstep(0.,.32,y));c=mix(c,vec3(.12,.3,.62),smoothstep(.25,.95,y));if(lite>.5){gl_FragColor=vec4(c+vec3(1.,.75,.45)*pow(max(0.,dot(v,sun)),14.)*.35,1.);return;}vec2 q=v.xz/(y+.22)*1.6;float f=n(q)*.5+n(q*2.1+3.)*.3+n(q*4.3)*.2;c=mix(c,vec3(1.,.93,.86),smoothstep(.5,.82,f)*.75*smoothstep(.02,.2,y));float s=max(0.,dot(v,sun));c+=vec3(1.,.75,.45)*(pow(s,14.)*.35+pow(s,900.)*6.);gl_FragColor=vec4(c,1.);}" }));
    sky.renderOrder = -1; sky.frustumCulled = false; sky.onBeforeRender = (_r, _s, c) => { sky.position.setFromMatrixPosition(c.matrixWorld); sky.updateMatrixWorld(); sky.modelViewMatrix.multiplyMatrices(c.matrixWorldInverse, sky.matrixWorld); }; this.scene.add(sky);
    const env = new T.Scene(); env.add(sky.clone()); const pm = new T.PMREMGenerator(this.renderer); const tex = pm.fromScene(env, 0.02).texture; pm.dispose();
    this.scene.environment = this.hand.environment = tex; this.scene.environmentIntensity = 0.8; this.hand.environmentIntensity = 0.65;
    this.scene.fog = new T.Fog(0xe2c5b0, 55, 235);
    this.scene.add(new T.HemisphereLight(0xe6ebf5, 0xb39c88, 2.25));
    const s = this.sun.shadow; s.camera.left = s.camera.bottom = -42; s.camera.right = s.camera.top = 42; s.camera.near = 10; s.camera.far = 150; s.bias = -0.0012; s.normalBias = 0.12; this.scene.add(this.sun, this.sun.target);
    const rimL = new T.DirectionalLight(0x7fc4ff, 0.5); rimL.position.set(4, 3, -6); this.scene.add(rimL);
    this.hand.add(this.vmSun, this.vmSun.target, this.vmSky, this.ribbon.mesh); this.scene.add(this.dust.mesh);
    for (let i = 0; i < (touch ? 1 : 3); i++) { const l = new T.PointLight(0xffffff, 0, 16, 1.8); this.scene.add(l); this.lamps.push({ l, t: 0, d: 1, p: 0 }); }
    
    this.resize(); addEventListener("resize", () => this.resize()); visualViewport?.addEventListener("resize", () => this.resize());
  }
  /** 切換場地模型。尚未載入時先保留目前場地，載好後才替換，畫面不會變空 */
  field(n: MapName, rank = 1) { this.shown = n; this.swap(); return this.manager.map(n, this.scene, () => this.swap(), rank); }
  /** 只下載與建立，不改變目前顯示的場地 */
  stock(n: MapName, rank: number) { return this.manager.map(n, this.scene, () => this.swap(), rank); }
  private swap() { const m = this.manager.maps; if (m.has(this.shown)) this.seen = this.shown; for (const [k, o] of m) o.visible = k === this.seen; this.renderer.shadowMap.needsUpdate = true; }
  seen: MapName | "" = "";
  /** 進場前把本場所有角色、場地與貼圖送進顯示卡並編譯著色器，避免開打後才逐一出現或卡頓 */
  async stagePrep(list: { id: number; a: number }[], own: number, tell: (s: string, u: number) => void) {
    for (const [k, a] of this.actors) if (!list.some((p) => p.id * 100 + p.a === k)) { this.scene.remove(a.root); this.actors.delete(k); }
    for (const p of list) { const k = p.id * 100 + p.a; if (!this.actors.has(k)) { const a = this.manager.actor(p.a); this.scene.add(a.root); this.actors.set(k, a); } }
    for (const a of this.actors.values()) a.thin(this.manager.low); this.pre(own); await new Promise((r) => setTimeout(r, 0));
    const tex = new Set<T.Texture>(); for (const s of [this.scene, this.hand, ...[...this.pool.values()].map((h) => h.root)]) s.traverse((o) => { if (o instanceof T.Mesh) for (const m of [o.material].flat() as unknown as Record<string, unknown>[]) for (const v of Object.values(m)) if (v instanceof T.Texture && v.image) tex.add(v); });
    let n = 0; for (const t of tex) { tell(`上傳貼圖 ${++n}／${tex.size}`, (n / tex.size) * 0.5); try { this.renderer.initTexture(t); } catch {} if (n % 3 === 0) await new Promise((r) => setTimeout(r, 0)); }
    tell("編譯著色器", 0.6); for (const a of this.actors.values()) a.root.visible = true; await this.warm([own]); tell("準備完成", 1);
  }
  /** 以 visualViewport 為準：行動瀏覽器工具列伸縮時畫布與觸控區保持一致 */
  resize() {
    const vw = Math.round(visualViewport?.width ?? innerWidth), vh = Math.round(visualViewport?.height ?? innerHeight), F = this.fixed, L = F ? 0 : this.thrift.level, q = L ? 0 : quality(), cut = cuts[L], w = F ? F[0] : vw, h = F ? F[1] : vh;
    if (w < 2 || h < 2) return;
    this.w = w; this.h = h; document.documentElement.style.setProperty("--vh", vh + "px"); document.documentElement.style.setProperty("--vw", vw + "px");
    this.renderer.setPixelRatio(F ? 1 : Math.min(devicePixelRatio, [touch ? 1 : 0.8, touch ? 1.4 : 1.5, 2][q]) * cut.pixel); this.renderer.setSize(w, h, false);
    for (const c of [this.renderer.domElement, this.overlayCanvas]) { const k = F ? Math.min(vw / w, vh / h) : 1; c.style.width = w * k + "px"; c.style.height = h * k + "px"; c.style.left = F ? (vw - w * k) / 2 + "px" : ""; c.style.top = F ? (vh - h * k) / 2 + "px" : ""; }
    this.dpr = F ? 1 : Math.min(devicePixelRatio, cut.over); this.dust.keep = cut.dust; const low = L > 1; this.plainSky.value = low ? 1 : 0; if (low !== this.manager.low) { this.manager.tune(this.manager.mode, low); if (low) for (const m of this.manager.maps.values()) void this.manager.lite(m); for (const a of this.actors.values()) a.thin(low); for (const h of this.pool.values()) h.thin(low); } this.overlayCanvas.width = w * this.dpr; this.overlayCanvas.height = h * this.dpr;
    // 直式或窄畫面放大垂直視角，維持水平視野
    const a = w / h; this.eyeCam.fov = a < 0.8 ? 78 : 62; for (const c of [this.cam, this.eyeCam]) { c.aspect = a; c.updateProjectionMatrix(); }
    if (q !== this.level) {
      this.level = q; this.manager.tune(q); this.renderer.shadowMap.enabled = this.sun.castShadow = q > 0; this.sun.shadow.mapSize.setScalar(q > 1 ? 3072 : touch ? 1024 : 2048); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null; this.renderer.shadowMap.autoUpdate = q > 1;
      this.scene.traverse((o) => { if (o instanceof T.Mesh) for (const m of Array.isArray(o.material) ? o.material : [o.material]) m.needsUpdate = true; });
      this.composer?.dispose(); this.composer = undefined; this.stage.gain = q > 0 ? 1 : 0.12;
      if (q > 0) {
        const t = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: q > 1 || !touch ? 4 : 2 }), c = (this.composer = new EffectComposer(this.renderer, t)), vm = new RenderPass(this.hand, this.eyeCam);
        vm.clear = false; vm.clearDepth = true; this.bloom = new UnrealBloomPass(new T.Vector2(w / 2, h / 2), 0.2, 0.42, 1.25); c.addPass(new RenderPass(this.scene, this.cam)); c.addPass(vm); c.addPass(this.bloom); c.addPass(new OutputPass());
      }
    }
    this.composer?.setPixelRatio(this.renderer.getPixelRatio()); this.composer?.setSize(w, h); this.bloom?.setSize(w * 0.6, h * 0.6);
  }
  /** 預先編譯所有特效著色器與道具，避免首次施放卡頓 */
  async warm(list: number[] = []) {
    const S = this.stage, v = { x: 0, y: -40, z: 0 }; S.begin(0); S.field("aim", v, 1, "#fff"); for (const k of ["dome", "pipe", "ball"] as const) S.shell(k, 0, v, 1, 1, "#fff"); for (const k of ["ball", "beam", "ring"] as const) S.glow(k, v, 1, 1, 1, "#fff");
    for (const n of this.manager.props.keys()) this.skills.prop(n, "#fff").position.set(0, -40, 0); for (const i of list) this.pre(i); await new Promise((r) => setTimeout(r, 30)); const a = [...this.pool.values()]; for (const h of a) this.hand.add(h.root); S.use("smoke", () => new T.Mesh(new T.IcosahedronGeometry(1, 5), smokeMaterial())).position.set(0, -40, 0); S.use("gate", () => { const m = new T.Mesh(new T.PlaneGeometry(1, 1), gateMaterial()); m.renderOrder = 2; return m; }).position.set(0, -40, 0);
    for (const [s, c] of [[this.scene, this.cam], [this.hand, this.eyeCam]] as const) await within(this.renderer.compileAsync(s, c), 15000, "編譯逾時").catch(console.warn); for (const h of a) h.root.removeFromParent(); this.handsOf = -1; S.begin(0); S.end();
  }
  snap(g: Game) { for (const p of crowd(g)) { const v = this.prev.get(p.id); if (v) v.set(p.x, p.y, p.z); else this.prev.set(p.id, new T.Vector3(p.x, p.y, p.z)); } }
  light(v: T.Vector3Like, c: string, power: number, d: number) { const s = this.lamps.reduce((a, b) => (a.t < b.t ? a : b)); s.l.position.set(v.x, v.y, v.z); s.l.color.set(c); s.p = power; s.t = s.d = d; }
  pre(a: number) { if (!this.pool.has(a)) { const h = this.manager.hands(a); h.thin(this.manager.low); this.pool.set(a, h); } return this.pool.get(a)!; }
  private plainSky = { value: 0 }; private sunlit = 1;
  /** 視圖模型空間 → 世界空間 */
  fpWorld(n: string) { const v = this.hands!.at(n); this.cam.updateMatrixWorld(); return this.cam.localToWorld(v.multiplyScalar(0.9)); }
  muzzle(p: P, me: P) { return p === me && this.fpv && this.hands ? this.fpWorld("FP_Muzzle") : this.actors.get(p.id * 100 + p.a)?.at("Muzzle_Socket") ?? new T.Vector3(p.x, p.y + 1.3, p.z); }
  muzzleFlash(p: P, k = 1) {
    const me = this.fpv && p.id === this.meId, v = me ? this.fpWorld("FP_Muzzle") : this.actors.get(p.id * 100 + p.a)?.at("Muzzle_Socket"); if (!v) return;
    const c = agents[p.a].color, d = dir(p.yaw, p.pitch); const hand = [7, 10, 12, 20, 23, 29].includes(p.a); this.skills.burst(v, c, (p.a === 5 ? 4 : hand ? 6 : 10) * k, 5 * k, 2, 0.045 * k * (hand ? 0.7 : 1), new T.Vector3(d.x, d.y, d.z)); if (hand) return; /* 弓、飛刀、符紙、標槍沒有槍口火光，免得蓋住飛出去的東西 */ if (p.a !== 5) { this.light(v, c, 9 * k, 0.12); this.fb.shock(v.clone(), c, 0.35 * k, 0.12); }
  }
  /** 突刺類普攻：沿準心衝出的一道槍芒，讓「刺出去」看得見 */
  stabs: { id: number; a: number; t: number }[] = [];
  private stab(g: Game, me: P, dt: number) {
    this.stabs = this.stabs.filter((s) => (s.t += dt) < 0.17 && !g.ps[s.id]?.dead);
    for (const s of this.stabs) {
      const p = g.ps[s.id], own = p === me && this.fpv, d = dir(own ? this.yaw : p.yaw, own ? this.cam.rotation.x : p.pitch), u = s.t / 0.17, v = own ? this.fpWorld("FP_Weapon_Tip") : this.actors.get(p.id * 100 + p.a)?.at("Weapon_Tip"); if (!v) continue;
      const c = agents[s.a].color, far = gait[s.a].range * 0.8, head = far * (1 - (1 - Math.min(1, u * 1.8)) ** 2), tail = far * Math.max(0, u * 1.7 - 0.7), l = Math.max(0.05, head - tail), mid = (head + tail) / 2, w = 0.05 * (1 - u);
      for (const [k, tone, power] of [[1, c, 3], [0.4, "#ffffff", 2.4]] as const) { const o = this.stage.glow("beam", { x: v.x + d.x * mid, y: v.y + d.y * mid, z: v.z + d.z * mid }, w * k, w * k, l, tone, power, 1 - u * 0.6); this.skills.aimed(o, own ? this.yaw : p.yaw, own ? this.cam.rotation.x : p.pitch); }
      // 繞著槍身的四道風線，第一人稱沿著準心看也看得到往前衝
      const side = new T.Vector3(-d.z, 0, d.x).normalize(), up = new T.Vector3().crossVectors(side, new T.Vector3(d.x, d.y, d.z)); for (let j = 0; j < 4; j++) { const q = j * 1.571 + 0.6 + s.t * 7, k = 0.24, m = 0.2 + (far - 0.2) * Math.min(1, u * 1.25), o = this.stage.glow("beam", new T.Vector3(v.x + d.x * m, v.y + d.y * m, v.z + d.z * m).addScaledVector(side, Math.cos(q) * k).addScaledVector(up, Math.sin(q) * k), 0.014, 0.014, 0.9 * (1 - u * 0.5), j % 2 ? "#ffffff" : c, 2.6, 0.9 * (1 - u)); this.skills.aimed(o, own ? this.yaw : p.yaw, own ? this.cam.rotation.x : p.pitch); }
      const r = 0.1 + u * 0.34, o = this.stage.glow("ring", { x: v.x + d.x * head, y: v.y + d.y * head, z: v.z + d.z * head }, r, r, r, c, 2.6 * (1 - u), 1 - u); this.skills.aimed(o, own ? this.yaw : p.yaw, own ? this.cam.rotation.x : p.pitch);
    }
  }
  /** 重播用：鏡頭種類與固定輸出尺寸 */
  shot: "fp" | "tp" | "orbit" = "fp"; fixed?: [number, number]; reel = false; spin = 0;
  /** 回合收尾特寫；由導播設定 */
  cine?: Cine; private cineKey = ""; private cineDir = 0;
  meId = 0; shown: MapName = "arena"; clean = false;
  draw(g: Game, id: number, ctl: Control, dt: number, lobby = false, alpha = 1) {
    if (!(dt > 0)) dt = 1e-5; // 零、負數或無效的間隔一律當作極短的一幀
    if (current !== this.shown) void this.field(current).catch(() => {});
    this.frame++; this.time += dt; this.meId = id;
    const me = g.ps[id], fb = this.fb, S = this.stage, still = this.cine?.kind === "kill" ? (this.cine.t < 1.1 ? 0.28 : 0.6) : fb.stop > 0 ? 0.04 : 1, adt = dt * still;
    const cine = lobby ? undefined : this.cine, own = me.dead || this.shot !== "fp" || cine ? undefined : me, spec = me.dead ? g.ps.find((a) => a.team === me.team && !a.dead && a !== me) : undefined; this.lastDead = me.dead ? this.lastDead + dt : 0;
    const follow = cine ? g.ps[cine.id] : own ?? (this.lastDead > 1.6 && spec ? spec : me);
    const bird = own?.t.scout ? g.fx.find((f) => f.owner === own.id && f.kind === "hawk") : undefined;
    this.fpv = !lobby && !!own && !bird; this.yaw = own ? ctl.yaw : follow.yaw;
    S.begin(dt); this.skills.dt = dt;
    if (!lobby) fb.run(g, id, dt); else fb.tick(dt);
    // ── 第三人稱角色
    for (const a of this.actors.values()) a.root.visible = false;
    const pos = (q: P) => { const v = this.prev.get(q.id); return v && dist(q, v) < 2 && (g.phase === "play" || (g.r.core && g.phase === "prep")) ? new T.Vector3(v.x + (q.x - v.x) * alpha, v.y + (q.y - v.y) * alpha, v.z + (q.z - v.z) * alpha) : new T.Vector3(q.x, q.y, q.z); };
    for (const q of lobby ? g.ps : crowd(g)) {
      if (lobby && q !== me) continue;
      const key = q.id * 100 + q.a; let a = this.actors.get(key); if (!a) { a = this.manager.actor(q.a); this.scene.add(a.root); this.actors.set(key, a); }
      a.root.visible = !(q === me && this.fpv); a.rimColor.set(lobby ? agents[q.a].color : q.team === me.team ? "#38f0d0" : "#ff2740"); a.rimPower.value = lobby ? 0.8 : q.team === me.team ? 0.45 : 0.8;
      const y = q === me && own ? ctl.yaw : q.yaw, s = Math.sin(y), c = Math.cos(y), f = q.vx * s - q.vz * c, r = q.vx * c + q.vz * s;
      if (lobby) { a.root.position.set(0, 0, 19); a.root.rotation.y = 0.32 + Math.sin(this.time * 0.4) * 0.12; a.update(dt, 0, 0, true, 0, false); continue; }
      a.root.position.copy(pos(q)); a.root.rotation.y = Math.PI - y + (q.t.spin && !q.dead ? this.time * 21 : 0);
      if (q.dead) { if (a.shot !== "Death") a.play("Death", true); if (a.time > 2.6) a.root.position.y -= (a.time - 2.6) * 0.7; } else if (a.shot === "Death") { a.shot = ""; for (const k of Object.values(a.clips)) { k.low.setEffectiveWeight(0); k.up.setEffectiveWeight(0); } }
      const moving = (g.phase === "play" || (g.r.core && g.phase !== "end")) && !q.dead; ghost(a.root, q.t.cloak ? (q.team === me.team || lobby ? 0.32 : dist(q, me) < 5 ? 0.22 : 0.04) : 1); if (moving && !q.ground && q.vy > 5 && a.air < 0.1 && !a.shot) a.play("Jump_Start"); if (moving && q.ground && a.air > 0.75 && !a.shot) a.play("Land");
      if ((q as Mirage).sham && (q as Mirage).swing && !a.shot.startsWith("Attack")) a.play("Attack_" + ((gait[q.a].chain.length > 1 ? q.stage : 0) + 1)); a.bare = !!q.t.bare; a.reveal(!!q.t.seen && q.team !== me.team && !q.dead); a.thin(this.manager.low); if (!this.idleActor(a, q, own ?? follow, adt)) { const rest = a.skipped; a.skipped = 0; a.update(adt + rest, moving ? f : 0, moving ? r : 0, q.ground, q.pitch, !!q.dead); }
      if (melee(q.a) && !(q === me && this.fpv)) { let b = this.ribbons.get(q.id); if (!b) { b = new Ribbon(0.2); this.scene.add(b.mesh); this.ribbons.set(q.id, b); } b.color.set(q.team === me.team ? agents[q.a].color : a.shot === "Attack_3" && gait[q.a].chain[2]?.block === false ? hue.danger : hue.parry); this.slash(b, a.shot, a.time, q.a, adt, () => [a!.at("Weapon_Base"), a!.at("Weapon_Tip")]); }
      if (!q.dead) {
        const v = a.root.position; if (q.bag) { const o = this.skills.prop("P_Loot" + (q.bag >= 350 ? 2 : q.bag >= 200 ? 1 : 0), hue.loot, 4); if (q !== me || !this.fpv) { o.position.set(v.x, v.y + 2.35, v.z); o.rotation.y = this.time * 2; o.scale.setScalar(0.8); } else o.visible = false; }
        if (q !== me || !this.fpv) worn(this.skills, g, me, q, v);
        if (q !== me || !this.fpv) { if (q.t.safe) S.shell("ball", 2, { x: v.x, y: v.y + 0.95, z: v.z }, 0.75, 1.1, "#a8d8ff", 0.6); if (q.shield) S.shell("ball", 0, { x: v.x, y: v.y + 0.95, z: v.z }, 0.8, 1.15, hue.ally, 0.9); if (q.t.blind > 0.3) { const o = S.glow("ring", { x: v.x, y: v.y + 1.95, z: v.z }, 0.26, 0.26, 0.26, "#ffe97a", 3); o.rotation.set(Math.PI / 2 + 0.3, 0, this.time * 5); } if (q.t.root) S.field("bagua", v, 0.9, "#ee62ff", 1.2); if (q.t.block) S.shell("ball", 2, { x: v.x, y: v.y + 1.05, z: v.z }, 0.72, 0.95, hue.parry, 1.1); if (q.t.buff && this.frame % 4 === 0) this.dust.add({ x: v.x + (Math.random() - 0.5), y: v.y + 0.2, z: v.z + (Math.random() - 0.5) }, { x: 0, y: 1.5, z: 0 }, new T.Color(hue.ally), 0.08, 0.7); if (q.bleed && this.frame % 9 === 0) this.dust.add({ x: v.x, y: v.y + 1.1, z: v.z }, { x: 0, y: -0.5, z: 0 }, new T.Color("#ff2747"), 0.07, 0.6, 0.05, 5); }
      }
    }
    // ── 鏡頭
    if (lobby) this.lobbyCam(dt, me); else if (cine) this.cineCam(cine, pos(g.ps[cine.id]), g.ps[cine.id], cine.by >= 0 ? pos(g.ps[cine.by]) : undefined); else if (bird) this.birdCam(bird, ctl, alpha); else if (own) this.fpCam(g, own, ctl, dt, adt, pos(own)); else if (this.shot === "orbit") this.orbitCam(pos(follow), dt); else this.tpCam(follow, pos(follow), dt);
    if (!lobby) {
      this.skills.items(g, follow); if (own && !bird) this.aim(g, own, ctl);
      if (own) this.guide(g, own, dt);
      for (const f of g.fx) { const p = g.ps[f.owner]; if (f.wait > 0) continue; if (f.kind.startsWith("cast")) this.skills.tell(g, me, f, this.muzzle(p, me)); else this.skills.draw(g, me, f, f.speed && f.time < 0.14 && !["ram", "meteor", "reflect", "shard", "bolt", "cavalry", "phalanx"].includes(f.kind) && !f.stage ? this.muzzle(p, me) : undefined); }
    }
    if (!lobby) this.stab(g, me, adt);
    for (const s of fb.shocks) { const u = 1 - s.t / s.d, r = s.r * (0.15 + 0.85 * (1 - (1 - u) ** 3)), o = S.glow("ring", s.v, r, r, r * (1 - u) + 0.01, s.c, 3 * (1 - u), 1 - u); if (s.face) o.quaternion.copy(this.cam.quaternion); else o.rotation.x = Math.PI / 2; }
    for (const m of S.slots.get("glowring")?.list ?? []) if (m.visible && m.userData.face) { m.quaternion.copy(this.cam.quaternion); m.userData.face = false; }
    S.end(); this.dust.update(adt);
    for (const s of this.lamps) { s.t = Math.max(0, s.t - dt); s.l.intensity = s.p * (s.t / s.d) ** 1.5; }
    // ── 陰影跟隨鏡頭，並對齊貼圖格避免閃爍
    if (this.level > 0) { const u = 84 / this.sun.shadow.mapSize.x, x = Math.round(this.cam.position.x / u) * u, z = Math.round(this.cam.position.z / u) * u; this.sun.target.position.set(x, 0, z); this.sun.position.set(x + SUN.x * 80, SUN.y * 80, z + SUN.z * 80); if (this.level === 1 && this.frame % (touch ? 3 : 2) === 0) this.renderer.shadowMap.needsUpdate = true; }
    this.hand.visible = this.fpv;
    if (this.composer) { this.composer.passes[1].enabled = this.fpv; this.composer.render(dt); if (this.fpv) fb.ultra.grade(this.renderer); }
    else { this.renderer.clear(); this.renderer.render(this.scene, this.cam); if (this.fpv) { this.renderer.clearDepth(); this.renderer.render(this.hand, this.eyeCam); fb.ultra.grade(this.renderer); } }
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); overlay(this.ctx, this, g, me, follow, lobby);
  }
  /** 節能時，鏡頭外或遠處的角色隔幾幀才更新一次骨架；累積的時間下次一併補上 */
  private idleActor(a: Actor, q: P, eyeOf: P, dt: number) {
    const n = this.cut.skip; if (n < 2 || !a.root.visible || a.shot === "Death") return false; const d = dir(this.yaw), x = q.x - this.cam.position.x, z = q.z - this.cam.position.z, off = x * d.x + z * d.z < -1.5, far = dist(q, eyeOf) > 16;
    if ((!off && !far) || (this.frame + q.id) % (off ? n * 2 : n) === 0) return false; a.skipped = Math.min(0.6, a.skipped + dt); return true;
  }
  slash(b: Ribbon, shot: string, t: number, a: number, dt: number, at: () => [T.Vector3, T.Vector3]) {
    const n = Number(shot.slice(-1)) - 1, w = shot.startsWith("Attack") ? gait[a].chain[Math.min(n, 2)].wind : 0, u = agents[a].skills.R.wind;
    const on = shot.startsWith("Attack") ? t > w * 0.45 && t < w + 0.16 : shot === "Ult_Cast" ? (t > u - 0.1 && t < u + 0.14) || (a === 0 && t > u + 0.17 && t < u + 0.36) : shot === "Skill_Q" ? (a === 0 || a === 6 || a === 8) && t > 0.28 && t < 0.56 : shot === "Skill_E" ? (a === 0 && t > 0.27 && t < 0.5) || ((a === 15 || a === 27) && t > 0.27 && t < 0.56) || ((a === 19 || a === 25) && t > 0.08 && t < 0.34) : false;
    if (on) { const [x, y] = at(); b.update(dt, x, y); } else b.update(dt);
  }
  fpCam(g: Game, p: P, ctl: Control, dt: number, adt: number, v: T.Vector3) {
    if (this.handsOf !== p.a) { this.hands?.root.removeFromParent(); this.hands = this.pre(p.a); this.hand.add(this.hands.root); this.handsOf = p.a; this.kin.reset(p); this.ribbon.pts = []; }
    const k = this.kin, h = this.hands!, live = g.phase === "play" || (g.r.core && g.phase !== "end"), run = live && Math.hypot(p.vx, p.vz) > 3 && sprinting(p, { x: p.vx / 7, z: p.vz / 7, yaw: ctl.yaw, pitch: 0 });
    if (Math.abs(k.y - p.y) > 6) k.reset(p);
    // 低幀率時拆成小步，鏡頭彈簧才不會發散
    const steps = Math.max(1, Math.ceil(dt / 0.034)); let hard = 0; for (let i = 0; i < steps; i++) { k.update(live ? p : { ...p, vx: 0, vz: 0 }, ctl.yaw, ctl.pitch, dt / steps, run); hard = Math.max(hard, k.landed); } k.landed = hard;
    const c = this.cam, y = ctl.yaw, r = k.cam;
    c.position.set(v.x + Math.cos(y) * r.x, (p.ground ? k.y : v.y) + 1.55 + r.y, v.z + Math.sin(y) * r.x); c.rotation.set(ctl.pitch + r.pitch, -y + r.yaw, r.roll, "YXZ");
    const base = Math.max(66, Math.min(82, (2 * Math.atan(Math.tan((94 * Math.PI) / 360) / c.aspect) * 180) / Math.PI)), fov = base + r.fov; if (Math.abs(c.fov - fov) > 0.02) { c.fov = fov; c.updateProjectionMatrix(); }
    h.bare = !!p.t.bare; h.update(adt, run && k.bob > 0.4); ghost(h.root, p.t.cloak ? 0.62 : 1); const near = touch && p.a === 12 ? 1 : 0; // 觸控時右手避開攻擊鍵
    const o = h.root, sp = h.sprint, ph = k.stride * Math.PI; o.position.set(k.hand.x - near * 0.1 + sp * Math.cos(ph) * 0.03, k.hand.y + near * 0.045 - sp * Math.abs(Math.sin(ph)) * 0.035, k.hand.z); o.rotation.set(k.hand.rx + sp * Math.sin(ph * 2) * 0.03, k.hand.ry + sp * Math.cos(ph) * 0.05, k.hand.rz, "YXZ"); o.updateMatrixWorld(true);
    // 手部光照與所在位置一致：進入陰影時同步變暗
    if (this.frame % (this.cut.skip * 2 - 1) === 0) this.sunlit = ray(eye(p), SUN, 70, g.fx).hit ? 0.16 : 1; const lit = this.sunlit; this.shade = damp(this.shade, lit, 7, dt); this.vmSun.intensity = 0.7 + 2.3 * this.shade; this.vmSky.intensity = 1.7 + 0.5 * this.shade; this.vmSun.position.copy(SUN).applyQuaternion(c.quaternion.clone().invert());
    if (melee(p.a)) { this.ribbon.color.set(agents[p.a].color); this.slash(this.ribbon, h.shot, h.time, p.a, adt, () => [h.at("FP_Weapon_Base"), h.at("FP_Weapon_Tip")]); } else this.ribbon.update(dt);
    // 技能蓄力時雙手聚能
    if (["Skill_Q", "Skill_E", "Ult_Cast"].includes(h.shot) && h.time < 0.8 && this.frame % 2 === 0) for (const n of ["FP_LeftHand_VFX", "FP_Weapon_Tip"]) { const q = this.fpWorld(n); this.dust.add({ x: q.x + (Math.random() - 0.5) * 0.12, y: q.y + (Math.random() - 0.5) * 0.12, z: q.z + (Math.random() - 0.5) * 0.12 }, { x: p.vx, y: 0.5 + p.vy * 0.5, z: p.vz }, new T.Color(agents[p.a].color), 0.03, 0.25); }
  }
  /** 操控靈鷹：緊跟在鷹後上方 */
  birdCam(f: Effect, ctl: Control, alpha: number) {
    const d = dir(ctl.yaw, ctl.pitch), u = (alpha - 1) / 60, v = dir(f.yaw, f.pitch), o = { x: f.x + v.x * f.speed * u, y: f.y + v.y * f.speed * u, z: f.z + v.z * f.speed * u }, back = Math.max(0.15, Math.min(1.5, ray(o, { x: -d.x, y: -d.y, z: -d.z }, 1.7).t - 0.2)), c = this.cam;
    c.position.set(o.x - d.x * back, o.y - d.y * back + 0.32 * (back / 1.5), o.z - d.z * back); c.rotation.set(ctl.pitch, -ctl.yaw, 0, "YXZ"); if (c.fov !== 78) { c.fov = 78; c.updateProjectionMatrix(); }
    const h = this.skills.prop("P_Hawk", agents[7].color, 3.4), t = this.time; h.position.set(o.x, o.y - 0.1, o.z); this.skills.aimed(h, f.yaw, f.pitch); h.rotateZ(Math.max(-0.6, Math.min(0.6, wrap(f.yaw - ctl.yaw) * 1.6))); h.scale.set(0.62 * (1 - 0.16 * Math.sin(t * 15)), 0.62 * (1 + 0.6 * Math.sin(t * 15)), 0.62);
  }
  tpCam(p: P, v: T.Vector3, dt: number) {
    const d = dir(p.yaw), o = { x: v.x, y: v.y + 1.75, z: v.z }, b = new T.Vector3(-d.x * 3.6 + Math.cos(p.yaw) * 0.7, 1.05, -d.z * 3.6 + Math.sin(p.yaw) * 0.7), l = b.length(); b.normalize();
    const t = Math.max(0.4, ray(o, b, l).t - 0.25), q = new T.Vector3(o.x + b.x * t, o.y + b.y * t, o.z + b.z * t); this.cam.position.lerp(q, 1 - Math.exp(-9 * dt)); if (this.cam.position.distanceTo(q) > 8) this.cam.position.copy(q);
    this.cam.lookAt(v.x + d.x * 3, v.y + 1.1, v.z + d.z * 3); if (this.cam.fov !== 62) { this.cam.fov = 62; this.cam.updateProjectionMatrix(); }
  }
  /** 收尾特寫：挑一個不被牆擋住的角度，緩慢推近 */
  private cineCam(c: Cine, v: T.Vector3, p: P, by?: T.Vector3) {
    const kill = c.kind === "kill", key = c.kind + c.id, base = kill && by ? Math.atan2(by.x - v.x, by.z - v.z) : Math.atan2(Math.sin(p.yaw), -Math.cos(p.yaw)), far = kill ? 3.5 : 2.5, h = kill ? 1.15 : 1.35, o = { x: v.x, y: v.y + 1.2, z: v.z };
    if (key !== this.cineKey) { this.cineKey = key; let best = -1; for (const a of kill ? [2.3, -2.3, 1.7, -1.7, 2.9, 1.1, -1.1, 0.5] : [0.42, -0.42, 0.1, 0.9, -0.9, 1.5, -1.5, 2.4]) { const y = base + a, t = Math.min(far, ...[0, 0.6, -0.6].map((k) => ray({ x: o.x + Math.cos(y) * k, y: o.y, z: o.z - Math.sin(y) * k }, { x: Math.sin(y), y: (h - 1.2) / far, z: Math.cos(y) }, far + 0.4).t)); if (t > best + 0.25) { best = t; this.cineDir = y; } } }
    const u = c.t / c.d, y = this.cineDir + (u - 0.5) * (kill ? 0.3 : 0.22), want = far * (1.08 - 0.26 * u), d = Math.max(0.9, Math.min(want, ray(o, { x: Math.sin(y), y: 0, z: Math.cos(y) }, far + 0.6).t - 0.3)), side = this.cam.aspect > 1.2 && !kill ? 0.62 : 0;
    this.cam.position.set(v.x + Math.sin(y) * d, v.y + h, v.z + Math.cos(y) * d); this.cam.lookAt(v.x + Math.cos(y) * -side, v.y + (kill ? 0.95 - 0.35 * u : 1.28), v.z - Math.sin(y) * -side); const f = this.cam.aspect < 1 ? 62 : 46; if (this.cam.fov !== f) { this.cam.fov = f; this.cam.updateProjectionMatrix(); }
  }
  /** 環繞鏡頭：在角色上方緩慢旋轉，碰到牆面自動拉近 */
  orbitCam(v: T.Vector3, dt: number) {
    this.spin += dt * 0.22; const o = { x: v.x, y: v.y + 1.7, z: v.z }, b = new T.Vector3(Math.sin(this.spin) * 5.6, 2.3, Math.cos(this.spin) * 5.6), l = b.length(); b.normalize();
    const t = Math.max(1.2, ray(o, b, l).t - 0.35), q = new T.Vector3(o.x + b.x * t, o.y + b.y * t, o.z + b.z * t); this.cam.position.lerp(q, 1 - Math.exp(-6 * dt)); if (this.cam.position.distanceTo(q) > 9) this.cam.position.copy(q);
    this.cam.lookAt(v.x, v.y + 1.1, v.z); const f = this.cam.aspect < 1 ? 74 : 58; if (this.cam.fov !== f) { this.cam.fov = f; this.cam.updateProjectionMatrix(); }
  }
  lobbyCam(dt: number, me: P) {
    const c = this.cam, was = this.preview; this.preview = Math.max(0, this.preview - dt); const a = this.actors.get(me.id * 100 + me.a);
    if (this.preview && !was) a?.play("Ult_Cast"); const u = this.preview ? Math.sin(Math.min(1, (2.4 - this.preview) / 0.5) * Math.PI * 0.5) * Math.min(1, this.preview / 0.4) : 0, wide = c.aspect > 1.2, x = wide ? 1.15 : 0;
    c.position.set(1.0 - u * 0.5 + Math.sin(this.time * 0.22) * 0.12, 1.42 - u * 0.35, 22.9 - u * 0.75); c.lookAt((wide ? -1.35 : 0) * (1 - u * 0.4), 1.05 + (wide ? 0 : -0.55), 19); void x; if (c.fov !== 42) { c.fov = 42; c.updateProjectionMatrix(); }
    if (a && this.preview && a.shot === "Ult_Cast") { const p = a.at("Weapon_Tip"); for (let i = 0; i < 2; i++) this.dust.add(p, { x: Math.random() - 0.5, y: Math.random(), z: Math.random() - 0.5 }, new T.Color(agents[me.a].color), 0.07, 0.5); }
  }
  /** 落點光環、拋物線與射程邊界；與實際施放共用 aimPoint() */
  aim(g: Game, p: P, ctl: Control) {
    const k = ctl.aim; if (!k || k === "取消") return;
    const key = p.a + k, S = this.stage, ready = (!p.cd[k as "Q"] || (p.t.again > 0 && p.again === k)) && !p.t.mute, c = ready ? agents[p.a].color : "#8a8f98", a = ready ? 1.2 : 0.6;
    if (key === "0R") { const q = prey(g, p, ctl.yaw, ctl.pitch); if (q) { S.field("danger", q, 1.1, "#ff4768", 1.6, 1); const o = S.glow("ring", { x: q.x, y: q.y + 1.1, z: q.z }, 0.8, 0.8, 0.8, "#ff4768", 3); o.quaternion.copy(this.cam.quaternion); } return; }
    if (p.a > 12 && preview(this.skills, g, p, key, ctl.yaw, c, a)) return;
    if (key in throwRange) {
      const v = aimPoint(p, key, g.fx, ctl.yaw, ctl.pitch), o = this.fpWorld("FP_LeftHand_VFX"), n = 14, l = o.distanceTo(new T.Vector3(v.x, v.y, v.z)); S.field("aim", v, areaOf[key], c, a);
      const lim = throwRange[key]; S.field("bell", { x: p.x, y: p.y, z: p.z }, lim, c, 0.16); S.glow("beam", { x: v.x, y: v.y + 1.2, z: v.z }, 0.03, 0.03, 2.4, c, 2, 0.8).rotation.x = Math.PI / 2;
      for (let j = 1; j < n; j++) { const u = (j + ((this.time * 2) % 1)) / n; if (u > 0.98) continue; const q = o.clone().lerp(new T.Vector3(v.x, v.y, v.z), u); q.y += Math.sin(u * Math.PI) * l * 0.13; S.glow("ball", q, 0.035, 0.035, 0.035, c, 2.6, 0.9); }
    } else if (key === "1E" || key === "3E" || key === "8Q" || key === "8E" || key === "8R" || key === "11Q" || key === "11R" || key === "12R" || key === "6E") { const w = ({ "1E": 2.1, "8Q": 1.9, "8R": 3.4, "11R": 2, "12R": 1.6, "6E": 1.4 } as Record<string, number>)[key] ?? 0.95, d = dir(ctl.yaw); S.field("lane", { x: p.x + d.x * 8, y: p.y, z: p.z + d.z * 8 }, w, c, a, 1, ctl.yaw, 8); }
    else if (key === "1R") { const d = dir(ctl.yaw); for (const [i, j] of [[4.6, 0], [-4.6, 0], [0, 4.6], [0, -4.6]]) { const x = p.x + d.x * i - d.z * j, z = p.z + d.z * i + d.x * j; S.field("aim", { x, y: floorAt(x, z, p.y + 0.3), z }, 4.7, c, a * 0.8); } }
    else if (key in areaOf) S.field("aim", p, areaOf[key], c, a);
    else { const d = dir(ctl.yaw, ctl.pitch), e = eye(p), h = ray(e, d, 60, g.fx), v = { x: e.x + d.x * h.t, y: e.y + d.y * h.t, z: e.z + d.z * h.t }, o = S.glow("ring", v, 0.5, 0.5, 0.5, c, 2.4); o.lookAt(v.x + h.n.x, v.y + h.n.y, v.z + h.n.z); }
  }
  /** 地面導引沿真實 3D 路徑（樓梯、夾層、地下道）前進 */
  guide(g: Game, p: P, dt: number) {
    if (g.r.core) return;
    if ((this.routeT -= dt) <= 0) { this.routeT = 0.35; const t = objective(g, p); this.route = dist(p, t.v) < 5 ? [] : trail(p, t.v, 16).map((v, i, l) => ({ v: new T.Vector3(v.x, v.y, v.z), y: Math.atan2((l[i + 1] ?? t.v).x - v.x, v.z - (l[i + 1] ?? t.v).z) })); }
    const c = p.bag ? hue.loot : p.team === g.attack ? "#ffdf9a" : "#8fe9ff"; this.route.forEach((r, i) => { if (i % 2 && i > 1) { const u = (this.time * 1.6 - i * 0.16) % 1; const m = this.stage.field("lane", r.v, 0.16, c, 0.55 * (1 - i / 18) * (0.4 + 0.6 * (u < 0 ? u + 1 : u)), -1, r.y, 0.42); m.position.y += 0.02; } });
  }
}
