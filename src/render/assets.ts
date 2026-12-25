import * as T from "three";
import { clone as skinClone } from "three/examples/jsm/utils/SkeletonUtils.js";
import { agents } from "../config/agents";
import { Depot } from "./depot";
import { lighten, liteOf } from "./lite";
import type { MapName } from "../config/maps";
export const files: Record<MapName, string> = { arena: "urban_arena", forge: "forge", citadel: "citadel" };
const light = (n: string) => `mix(vec3(.47,.41,.36),vec3(.72,.745,.77),${n}.y*.5+.5)+vec3(.95,.84,.7)*max(0.,dot(${n},vec3(-.519,.739,.429)))`;
/** 低負擔材質：極慢裝置使用。每個像素只取一次貼圖；角色的光照與敵我邊緣光在頂點算完，場地依面朝向打光（簡化後的網格沒有可靠的頂點法線） */
export function plain(full: T.MeshStandardMaterial, rimC?: T.Color, rimP?: { value: number }, hit?: { value: number }) {
  const k = new T.MeshBasicMaterial({ map: full.map, color: full.color.clone(), vertexColors: full.vertexColors, side: full.side }); k.name = full.name; k.polygonOffset = full.polygonOffset; k.polygonOffsetFactor = full.polygonOffsetFactor; k.polygonOffsetUnits = full.polygonOffsetUnits; const actor = !!rimC;
  k.onBeforeCompile = (s) => {
    if (actor) { s.uniforms.rimC = { value: rimC }; s.uniforms.rimP = rimP!; s.uniforms.hitF = hit!; }
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 litC;" + (actor ? "varying vec3 rimV;uniform vec3 rimC;uniform float rimP,hitF;" : ""))
      .replace("#include <project_vertex>", `#include <project_vertex>
${actor ? "vec3 vn=normalize(transformedNormal);vec3 wn=normalize((vec4(vn,0.)*viewMatrix).xyz);float rk=pow(1.-clamp(dot(normalize(-mvPosition.xyz),vn),0.,1.),3.);rimV=rimC*rk*rimP+vec3(1.,.82,.7)*hitF*(.35+rk);" : ""}
${actor ? "litC=" + light("wn") : "litC=(modelMatrix*vec4(transformed,1.)).xyz"};`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 litC;" + (actor ? "varying vec3 rimV;" : "")).replace("#include <opaque_fragment>", actor ? "outgoingLight=outgoingLight*litC+rimV;\n#include <opaque_fragment>" : `vec3 fn=normalize(cross(dFdx(litC),dFdy(litC)));outgoingLight*=(${light("fn")});\n#include <opaque_fragment>`);
  };
  k.customProgramCacheKey = () => (actor ? "plain-actor" : "plain"); return k;
}
/** 隱身：整體淡出並加強邊緣光 */
export function ghost(root: T.Object3D, alpha: number) {
  if (root.userData.ghost === alpha) return; root.userData.ghost = alpha;
  root.traverse((o) => { if (o instanceof T.SkinnedMesh) { const m = o.material as T.MeshStandardMaterial; m.transparent = alpha < 1; m.opacity = alpha; m.depthWrite = alpha > 0.5; m.needsUpdate = true; } });
}
/** 下半身骨骼：與上半身分層混合，移動中施法時雙腿仍照步伐擺動 */
const legs = /^(Root|pelvis|thigh|calf|foot|ball)/;
/** 每個循環的實際步幅（公尺），取自 tools/blender/make_agents.py 的 gait()，用來把步頻鎖定到移速 */
const stride: Record<string, number> = { Run_F: 3.33, Run_B: 2, Strafe_L: 2.22, Strafe_R: 2.22 };
const locomotion = ["Idle", "Run_F", "Run_B", "Strafe_L", "Strafe_R", "Jump_Air"];
export const damp = (a: number, b: number, k: number, dt: number) => b + (a - b) * Math.exp(-k * dt);
/** 邊緣光：敵紅友青，讓角色從沉穩的場景明度中跳出來 */
function rim(m: T.MeshStandardMaterial, color: T.Color, power: { value: number }, flash: { value: number }) {
  m.onBeforeCompile = (s) => {
    s.uniforms.rimC = { value: color }; s.uniforms.rimP = power; s.uniforms.hitF = flash;
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform vec3 rimC;uniform float rimP;uniform float hitF;")
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\nfloat rimK=pow(1.-saturate(dot(normalize(vViewPosition),normal)),3.);totalEmissiveRadiance+=rimC*rimK*rimP+vec3(1.,.82,.7)*hitF*(.35+rimK);");
  };
  m.customProgramCacheKey = () => "rim";
}
/** 把整張場地依 14 公尺格切塊：視錐外的不畫，其餘由近到遠繪製，被牆擋住的像素不再重複著色 */
function split(root: T.Object3D, cell = 14) {
  const list: T.Mesh[] = []; root.traverse((o) => { if (o instanceof T.Mesh && (o.material as T.Material).name !== "Skyline") list.push(o); });
  for (const m of list) {
    const g = m.geometry as T.BufferGeometry, pos = g.getAttribute("position"), ix = g.getIndex(); if (!ix || ix.count < 600) continue;
    const cells = new Map<number, number[]>(); for (let i = 0; i < ix.count; i += 3) { const a = ix.getX(i), b = ix.getX(i + 1), c = ix.getX(i + 2), k = Math.floor((pos.getX(a) + pos.getX(b) + pos.getX(c)) / 3 / cell) * 64 + Math.floor((pos.getZ(a) + pos.getZ(b) + pos.getZ(c)) / 3 / cell); let l = cells.get(k); if (!l) cells.set(k, (l = [])); l.push(a, b, c); }
    const v = new T.Vector3();
    for (const l of cells.values()) { const q = new T.BufferGeometry(); for (const [n, a] of Object.entries(g.attributes)) q.setAttribute(n, a); q.setIndex(l); const box = new T.Box3(); for (const i of l) box.expandByPoint(v.fromBufferAttribute(pos, i)); q.boundingBox = box; q.boundingSphere = box.getBoundingSphere(new T.Sphere()); const o = new T.Mesh(q, m.material); o.castShadow = m.castShadow; o.receiveShadow = m.receiveShadow; o.position.copy(m.position); o.quaternion.copy(m.quaternion); o.scale.copy(m.scale); o.renderOrder = m.renderOrder; o.matrixAutoUpdate = false; o.updateMatrix(); m.parent!.add(o); }
    m.removeFromParent();
  }
}
export class AssetManager {
  depot = new Depot();
  props = new Map<string, T.Object3D>();
  get(path: string, rank = 5) { return this.depot.get(path, rank); }
  maps = new Map<string, T.Object3D>(); mode = -1; swap = new Map<T.Material, T.Material[]>();
  /** 場地材質等級：0 流暢（漫反射，省去環境反射與法線）、1 折衷（保留法線）、2 完整 PBR */
  low = false;
  /** low：改用逐頂點光照 */
  tune(mode = this.mode, low = this.low) {
    this.mode = mode; this.low = low;
    for (const m of this.maps.values()) m.traverse((o) => {
      if (!(o instanceof T.Mesh)) return; const shape = (o.userData.shape ??= o.geometry) as T.BufferGeometry; o.geometry = low ? liteOf(shape) : shape; const full = (o.userData.full ??= o.material) as T.MeshStandardMaterial; if (full.name.startsWith("Glow") || ["Signs", "Skyline"].includes(full.name) || (full.name === "Glass" && !low)) { if (full.name === "Glass") o.material = full; return; }
      let l = this.swap.get(full); if (!l) { const mk = (n: boolean) => { const k = new T.MeshLambertMaterial({ map: full.map, normalMap: n ? full.normalMap : null, color: full.color.clone().multiplyScalar(n ? 1.12 : 1.16), vertexColors: full.vertexColors, side: full.side }); k.name = full.name; if (full.normalScale) k.normalScale.copy(full.normalScale); k.polygonOffset = full.polygonOffset; k.polygonOffsetFactor = full.polygonOffsetFactor; k.polygonOffsetUnits = full.polygonOffsetUnits; return k; }; this.swap.set(full, (l = [mk(false), mk(true), full])); }
      o.material = low ? (l[3] ??= plain(full)) : l[mode] ?? full;
    });
  }
  /** 產生並套用簡化網格；完成前先用原本的 */
  async lite(map: T.Object3D) { const l: T.BufferGeometry[] = []; map.traverse((o) => { if (o instanceof T.Mesh) l.push((o.userData.shape ??= o.geometry) as T.BufferGeometry); }); await lighten(l, 0.15, 0.006).catch(console.warn); if (this.low) this.tune(); }
  /** 場地：下載、設定材質並切塊，只做一次 */
  private making = new Map<string, Promise<void>>();
  map(name: MapName, scene: T.Scene, ready: () => void, rank = 1) {
    if (this.maps.has(name)) return Promise.resolve();
    const now = this.making.get(name), src = this.get("maps/" + files[name], rank); if (now) return now;
    const job = src.then((m) => {
      m.scene.traverse((o) => {
        if (!(o instanceof T.Mesh)) return;
        const a = o.material as T.MeshStandardMaterial, glow = a.name.startsWith("Glow") || a.name === "Signs";
        o.castShadow = !glow && !["Paint", "Skyline"].includes(a.name); o.receiveShadow = !glow && a.name !== "Skyline";
        if (a.name === "Paint" || glow) { a.polygonOffset = true; a.polygonOffsetFactor = -4; a.polygonOffsetUnits = -4; if (a.name.startsWith("Glow")) a.emissiveIntensity *= 0.55; if (a.name === "Signs") a.emissiveIntensity *= 0.8; }
        for (const t of [a.map, a.normalMap, a.roughnessMap]) if (t) t.anisotropy = 4;
        if (a.name === "Skyline") a.fog = true;
      });
      split(m.scene, matchMedia("(pointer: coarse)").matches ? 22 : 14); m.scene.visible = false; this.maps.set(name, m.scene); this.tune(); scene.add(m.scene); ready(); if (this.low) return this.lite(m.scene);
    }).finally(() => this.making.delete(name));
    this.making.set(name, job); return job;
  }
  /** 技能道具 */
  loadProps(rank = 2, street = false) {
    return Promise.all([this.get("props/props", rank), street ? this.get("props/props_street", rank) : undefined]).then(([m, s]) => {
      for (const c of m.scene.children) this.props.set(c.name, c);
      if (!s || this.props.has("S_Horse")) return;
      // 街區道具的檔案只有幾何，材質沿用同名的共用材質
      const mats = new Map<string, T.Material>(); m.scene.traverse((o) => { if (o instanceof T.Mesh) mats.set((o.material as T.Material).name, o.material as T.Material); });
      s.scene.traverse((o) => { if (o instanceof T.Mesh) o.material = mats.get((o.material as T.Material).name) ?? o.material; }); for (const c of s.scene.children) this.props.set(c.name, c);
    });
  }
  /** 技能道具實例；發光件可逐一上色 */
  prop(name: string) {
    const src = this.props.get(name), g = new T.Group(), glow: T.MeshStandardMaterial[] = [];
    if (!src) return { g, glow };
    const c = src.clone(true);
    c.traverse((o) => { if (o instanceof T.Mesh) { o.castShadow = true; if ((o.material as T.Material).name.startsWith("Glow")) { o.material = (o.material as T.MeshStandardMaterial).clone(); glow.push(o.material); o.castShadow = false; } } });
    g.add(c);
    return { g, glow };
  }
  actor(a: number) { return new Actor(this, a); }
  hands(a: number) { return new Hands(this, a); }
}
/** 模型尚未就緒時的半透明輪廓；載入後自動換成正式模型 */
function placeholder(tag: string) {
  const g = new T.Group(), m = new T.Mesh(new T.CapsuleGeometry(0.36, 1, 4, 12), new T.MeshBasicMaterial({ color: 0x9fc4d6, transparent: true, opacity: 0.28, depthWrite: false }));
  m.position.y = 0.86; g.add(m); g.name = "PLACEHOLDER_" + tag; return g;
}
/** 顯形剪影的材質：只在被場景遮住時畫出 */
const shade = new T.MeshBasicMaterial({ color: "#ff3a55", transparent: true, opacity: 0.6, depthFunc: T.GreaterDepth, depthWrite: false, fog: false });
type Pair = { low: T.AnimationAction; up: T.AnimationAction; len: number };
export class Actor {
  root = new T.Group();
  mixer?: T.AnimationMixer;
  clips: Record<string, Pair> = {};
  bones: Record<string, T.Object3D> = {};
  sockets: Record<string, T.Object3D> = {};
  rimColor = new T.Color(); rimPower = { value: 0.5 }; flash = { value: 0 };
  phase = 0; idle = 0; shot = ""; time = 0; weight = 0; air = 0; w: Record<string, number> = { Idle: 1 };
  lean = 0; hold = false; skipped = 0; private skins: { o: T.SkinnedMesh; full: T.Material; shape: T.BufferGeometry; low?: T.Material }[] = []; private isLow = false;
  /** 切換逐頂點光照 */
  thin(low: boolean) { if (low === this.isLow || !this.skins.length) return; this.isLow = low; const put = () => { for (const s of this.skins) s.o.geometry = this.isLow ? liteOf(s.shape) : s.shape; }; if (low) void lighten(this.skins.map((s) => s.shape), 0.13, 0.05).then(put).catch(console.warn); put(); const g = this.root.userData.ghost; for (const s of this.skins) s.o.material = low ? (s.low ??= plain(s.full as T.MeshStandardMaterial, this.rimColor, this.rimPower, this.flash)) : s.full; if (g !== undefined) { this.root.userData.ghost = undefined; ghost(this.root, g); } }
  constructor(m: AssetManager, public a: number) {
    const temp = placeholder(agents[a].name);
    this.root.add(temp);
    m.depot.sure("agents/" + a).then((g) => {
      const o = skinClone(g.scene);
      this.root.remove(temp); this.root.add(o);
      o.traverse((c) => {
        this.bones[c.name] = c;
        if (/^(Weapon_|Muzzle|VFX_)/.test(c.name)) this.sockets[c.name] = c;
        if (c instanceof T.SkinnedMesh) {
          c.castShadow = true; c.receiveShadow = true; c.boundingSphere = new T.Sphere(new T.Vector3(0, 1, 0), 2.4);
          const k = (c.material as T.MeshStandardMaterial).clone(); c.material = k;
          if (!k.name.startsWith("Glow")) { rim(k, this.rimColor, this.rimPower, this.flash); this.skins.push({ o: c, full: k, shape: c.geometry }); }
        }
      });
      this.mixer = new T.AnimationMixer(o);
      for (const c of g.animations) {
        const cut = (f: boolean) => { const x = this.mixer!.clipAction(new T.AnimationClip(c.name + (f ? "_L" : "_U"), c.duration, c.tracks.filter((t) => legs.test(t.name) === f))); x.play(); x.setEffectiveWeight(0); x.setEffectiveTimeScale(0); return x; };
        this.clips[c.name] = { low: cut(true), up: cut(false), len: c.duration };
      }
    }).catch(console.warn);
  }
  /** 武器離手（勁樺擲斧）時把武器骨骼縮到看不見 */
  bare = false;
  /** 顯形：隔牆也看得到的單色剪影，只畫被遮住的部分 */
  private sil: T.SkinnedMesh[] = [];
  reveal(on: boolean) {
    if (on && !this.sil.length) for (const s of this.skins) { const m = new T.SkinnedMesh(liteOf(s.shape), shade); m.bind(s.o.skeleton, s.o.bindMatrix); m.frustumCulled = false; m.renderOrder = 4; s.o.parent!.add(m); this.sil.push(m); }
    for (const m of this.sil) m.visible = on;
  }
  play(name: string, hold = false) { if (!this.clips[name]) return; if (this.shot && this.shot !== name) this.fade(this.shot); this.shot = name; this.time = 0; this.hold = hold; }
  private fade(n: string) { const c = this.clips[n]; c.low.setEffectiveWeight(0); c.up.setEffectiveWeight(0); }
  /** 在模型空間對骨骼追加旋轉 */
  private twist(name: string, q: T.Quaternion) {
    const b = this.bones[name]; if (!b) return;
    const p = new T.Quaternion(); for (let n = b.parent; n && n !== this.root; n = n.parent) p.premultiply(n.quaternion);
    b.quaternion.premultiply(p.clone().invert().multiply(q).multiply(p));
  }
  /** f／s：沿視線與右側的速度。八方向由四個循環依速度比例混合，步頻鎖定位移。 */
  update(dt: number, f: number, s: number, ground: boolean, pitch: number, dead: boolean) {
    if (!this.mixer) return;
    const v = Math.hypot(f, s), k = Math.min(1, v / 1.6), sum = (Math.abs(f) + Math.abs(s)) || 1;
    const want: Record<string, number> = { Idle: 1 - k, Run_F: (k * Math.max(0, f)) / sum, Run_B: (k * Math.max(0, -f)) / sum, Strafe_R: (k * Math.max(0, s)) / sum, Strafe_L: (k * Math.max(0, -s)) / sum, Jump_Air: 0 };
    this.air = damp(this.air, ground ? 0 : 1, 14, dt);
    let step = 0, run = 0;
    for (const n of locomotion) { const c = this.w[n] ?? 0; this.w[n] = damp(c, want[n] * (1 - this.air) + (n === "Jump_Air" ? this.air : 0), 13, dt); if (stride[n]) { step += stride[n] * want[n]; run += want[n]; } }
    this.phase = (this.phase + (v * dt) / (run > 0.01 ? step / run : 2.4)) % 1;
    this.idle += dt;
    if (this.shot) { this.time += dt; const c = this.clips[this.shot]; if (!this.hold && this.time > c.len) { this.fade(this.shot); this.shot = ""; this.weight = 0; } }
    const c = this.shot ? this.clips[this.shot] : undefined, end = c && !this.hold ? Math.min(1, (c.len - this.time) / 0.13) : 1;
    this.weight = c ? Math.min(end, damp(this.weight, 1, 34, dt)) : 0;
    const full = this.shot === "Death", up = this.weight, low = full ? up : up * (1 - k * (this.shot === "Dodge" ? 0.35 : 1)) * (1 - this.air);
    const upper = this.shot === "Land" ? up * (1 - k) * 0.8 : up;
    let total = 0; for (const n of locomotion) total += this.w[n];
    for (const n of locomotion) {
      const p = this.clips[n]; if (!p) continue;
      const w = this.w[n] / (total || 1), t = stride[n] ? this.phase * p.len : this.idle % p.len;
      p.low.time = p.up.time = t; p.low.setEffectiveWeight(w * (1 - low)); p.up.setEffectiveWeight(w * (1 - upper));
    }
    if (c) { c.low.time = c.up.time = Math.min(this.time, c.len - 1e-3); c.low.setEffectiveWeight(low); c.up.setEffectiveWeight(upper); }
    this.mixer.update(0); if (this.bare) this.bones.weapon?.scale.setScalar(0.001);
    this.flash.value = damp(this.flash.value, 0, 12, dt);
    if (dead) return;
    // 俯仰瞄準分攤到三節脊椎；側跑時骨盆轉向，胸腔補償以維持朝向
    this.lean = damp(this.lean, Math.max(-1.1, Math.min(1.1, pitch)), 18, dt);
    const x = new T.Vector3(1, 0, 0), y = new T.Vector3(0, 1, 0), fix = (this.w.Strafe_L - this.w.Strafe_R) * -0.36 * up;
    for (const [n, w] of [["spine_01", 0.22], ["spine_02", 0.3], ["spine_03", 0.33]] as const) this.twist(n, new T.Quaternion().setFromAxisAngle(x, -this.lean * w).multiply(new T.Quaternion().setFromAxisAngle(y, fix * w)));
    this.root.updateMatrixWorld(true);
  }
  at(name: string) { const o = this.sockets[name]; return o ? o.getWorldPosition(new T.Vector3()) : this.root.position.clone().add(new T.Vector3(0, 1.2, 0)); }
}
/** 第一人稱雙手與武器 */
export class Hands {
  root = new T.Group();
  mixer?: T.AnimationMixer;
  clips: Record<string, T.AnimationAction> = {};
  sockets: Record<string, T.Object3D> = {};
  glow: T.MeshStandardMaterial[] = [];
  /** 武器離手 */
  bare = false; private grip?: T.Object3D;
  private skins: { o: T.SkinnedMesh; full: T.Material; shape: T.BufferGeometry; low?: T.Material }[] = []; private isLow = false;
  /** 低負擔：雙手也用頂點光照與簡化網格 */
  thin(low = this.isLow) {
    this.isLow = low; if (!this.skins.length) return; const put = () => { for (const s of this.skins) { s.o.geometry = this.isLow ? liteOf(s.shape) : s.shape; if (!s.full.name.startsWith("Glow")) s.o.material = this.isLow ? (s.low ??= plain(s.full as T.MeshStandardMaterial, new T.Color(0), { value: 0 }, { value: 0 })) : s.full; } };
    if (low) void lighten(this.skins.map((s) => s.shape), 0.3, 0.012).then(put).catch(console.warn); put();
  }
  shot = ""; time = 0; idle = 0; sprint = 0; charge = 0; prev = ""; mix = 1; hold = 0;
  constructor(m: AssetManager, public a: number) {
    m.depot.sure("agents/" + a + "_fp").then((g) => {
      const o = skinClone(g.scene); o.rotation.y = Math.PI; o.position.x = a === 18 || a === 20 || a === 27 || a === 29 ? 0.09 : a === 19 || a === 25 ? 0.05 : 0; if (a === 19 || a === 25) { o.position.y = -0.08; o.position.z = -0.17; } this.root.add(o); // 長弓與玉槌靠右、雙刀放低，別擋準星
      o.traverse((c) => {
        if (c.name.startsWith("FP_")) this.sockets[c.name] = c; if (c.name === "weapon") this.grip = c;
        if (c instanceof T.SkinnedMesh) { c.frustumCulled = false; const k = (c.material as T.MeshStandardMaterial).clone(); c.material = k; if (k.name.startsWith("Glow")) { k.userData.base = k.emissiveIntensity; this.glow.push(k); } this.skins.push({ o: c, full: k, shape: c.geometry }); }
      });
      this.thin(); this.mixer = new T.AnimationMixer(o);
      for (const c of g.animations) { const x = this.mixer.clipAction(c); x.play(); x.setEffectiveWeight(0); x.setEffectiveTimeScale(0); this.clips[c.name] = x; }
    }).catch(console.warn);
  }
  /** 凱輒投槍後不再把整隻手收到畫面外取槍，改為原地重新長出標槍並接回待機 */
  len(n: string) { const l = this.clips[n]?.getClip().duration ?? 0; return this.a === 12 && n === "Attack_1" ? Math.min(l, 0.5) : l; }
  play(n: string) { if (!this.clips[n]) return; this.prev = this.shot; this.hold = this.time; this.mix = 0; this.shot = n; this.time = 0; }
  update(dt: number, running: boolean) {
    if (!this.mixer) return;
    this.idle += dt; this.time += dt; this.mix = Math.min(1, this.mix + dt / 0.05);
    this.sprint = damp(this.sprint, running && !this.shot ? 1 : 0, 11, dt);
    const l = this.len(this.shot);
    if (this.shot && this.time >= l) { this.shot = ""; this.prev = ""; this.mix = 1; }
    const out = this.shot ? Math.min(1, (l - this.time) / (this.a === 12 && this.shot === "Attack_1" ? 0.24 : 0.12)) * this.mix : 0, old = this.prev && this.mix < 1 ? 1 - this.mix : 0;
    for (const [n, c] of Object.entries(this.clips)) {
      const base = (1 - out) * (1 - old);
      const w = n === "Idle" ? base * (1 - this.sprint) : n === "Sprint" ? base * this.sprint : n === this.shot ? out : n === this.prev ? old * (1 - out) : 0;
      c.time = n === this.shot ? Math.min(this.time, l - 1e-3) : n === this.prev ? Math.min(this.hold, this.len(n) - 1e-3) : this.idle % c.getClip().duration;
      c.setEffectiveWeight(w);
    }
    this.mixer.update(0); if (this.bare) this.grip?.scale.setScalar(0.001);
    this.charge = damp(this.charge, 0, 5, dt);
    for (const m of this.glow) m.emissiveIntensity = m.userData.base * (this.a === 5 ? 0.6 : 1) * (0.42 + Math.min(1.2, this.charge) * 0.5);
    this.root.updateMatrixWorld(true);
  }
  at(n: string) { return this.sockets[n]?.getWorldPosition(new T.Vector3()) ?? new T.Vector3(0.2, -0.2, -0.6); }
}
