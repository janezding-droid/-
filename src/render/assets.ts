import * as T from "three";
import { GLTFLoader, GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { agents } from "../config/agents";
import { walls } from "../config/maps";
export class AssetManager {
  loader = new GLTFLoader().setDRACOLoader(
    new DRACOLoader().setDecoderPath("./draco/"),
  );
  cache = new Map<string, Promise<GLTF>>();
  get(path: string) {
    if (!this.cache.has(path))
      this.cache.set(
        path,
        this.loader.loadAsync("./assets/models/" + path + ".glb"),
      );
    return this.cache.get(path)!;
  }
  map(scene: T.Scene) {
    const fallback = new T.Group();
    scene.add(fallback);
    for (const { x, z, w, h } of [...walls, { x: 0, z: 0, w: 18, h: 18 }]) {
      const box = new T.Mesh(
        new T.BoxGeometry(2 * w, 2, 2 * h),
        new T.MeshStandardMaterial({ color: 0x405268 }),
      );
      box.position.set(x, w === 18 ? -1 : 1, z);
      fallback.add(box);
    }
    this.get("maps/urban_arena")
      .then((m) => {
        scene.remove(fallback);
        scene.add(m.scene);
      })
      .catch(console.warn);
  }
  actor(a: number) {
    const root = new T.Group(),
      temp = new T.Mesh(
        new T.CapsuleGeometry(0.41, 1),
        new T.MeshStandardMaterial({ color: agents[a].color }),
      );
    temp.position.y = 0.95;
    root.add(temp);
    const mixer = new T.AnimationMixer(root),
      clips: Record<string, T.AnimationAction> = {},
      mats: T.MeshStandardMaterial[] = [];
    this.get("agents/" + a)
      .then((m) => {
        const obj = m.scene.clone();
        root.clear();
        root.add(obj);
        obj.traverse((o) => {
          if (o instanceof T.Mesh) {
            o.material = o.material.clone();
            o.material.userData.base = o.material.emissive.clone();
            mats.push(o.material);
          }
        });
        for (const c of m.animations) clips[c.name] = mixer.clipAction(c);
      })
      .catch(console.warn);
    let active: T.AnimationAction | undefined,
      prev = "";
    return {
      root,
      update(n: string, dt: number, flash: boolean, period = 1) {
        const action = clips[n];
        if (action && action !== active) {
          active?.fadeOut(0.09);
          active = action;
          active.reset().fadeIn(0.07).play();
          prev = n;
        }
        if (active) {
          active.setDuration(period);
          if (prev === "Death" || prev === "Ult_Cast" || prev === "Block") {
            active.setLoop(T.LoopOnce, 1);
            active.clampWhenFinished = true;
          }
        }
        mixer.update(dt);
        for (const m of mats)
          if (flash) m.emissive.setRGB(2, 2, 2);
          else m.emissive.copy(m.userData.base);
      },
    };
  }
}
