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
        new T.OctahedronGeometry(0.49),
        new T.MeshStandardMaterial({ color: agents[a].color }),
      );
    temp.position.y = 0.95;
    const fallback = new T.Group();
    fallback.add(temp);
    for (const [x, y, w, h] of [
      [0, 1.66, 0.38, 0.42],
      [-0.41, 1.19, 0.21, 0.67],
      [0.41, 1.19, 0.21, 0.67],
      [-0.17, 0.44, 0.21, 0.84],
      [0.17, 0.44, 0.21, 0.84],
    ]) {
      const part = new T.Mesh(new T.BoxGeometry(w, h, 0.32), temp.material);
      part.position.set(x, y, 0);
      fallback.add(part);
    }
    root.add(fallback);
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
        for (const c of m.animations) {
          clips[c.name] = mixer.clipAction(c);
          if (
            ["Attack", "Block", "Skill_Q", "Skill_E", "Hit"].includes(c.name)
          ) {
            const legs = /^(Shin|Thigh|Foot)/;
            const run = m.animations.find((a) => a.name === "Run")!;
            const stride = run.tracks
              .filter((t) => legs.test(t.name))
              .map((t) => t.clone().scale(c.duration / run.duration));
            clips[c.name + "Move"] = mixer.clipAction(
              new T.AnimationClip(c.name + "Move", c.duration, [
                ...c.tracks.filter((t) => !legs.test(t.name)),
                ...stride,
              ]),
            );
          }
        }
      })
      .catch(console.warn);
    let active: T.AnimationAction | undefined,
      prev = "";
    return {
      root,
      update(n: string, dt: number, flash: boolean, period = 1, speed = 0) {
        const action = (speed > 1 ? clips[n + "Move"] : null) ?? clips[n];
        if (action && action !== active) {
          active?.fadeOut(0.065);
          active = action;
          active
            .reset()
            .fadeIn(n === "Attack" || n === "Hit" ? 0.022 : 0.054)
            .play();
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
          if (flash && m.userData.base.r < 0.1 && m.userData.base.g < 0.1)
            m.emissive.setRGB(0.57, 0.28, 0.17);
          else m.emissive.copy(m.userData.base);
      },
    };
  }
}
