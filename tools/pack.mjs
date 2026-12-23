// 資產打包：僅做去重、貼圖轉 WebP 與 Draco，最後以 gzip 壓成 .bin（GitHub Pages 不壓縮 GLB），並輸出大小與雜湊清單 src/config/assets.json。骨架、NLA 動畫、掛點與原始貼圖一律保留。
// 用法：node tools/pack.mjs [raw 目錄]；輸出到 public/assets/models，並由 COL_* 節點產生 src/config/arena.json
import { readFileSync, readdirSync, writeFileSync, mkdirSync, statSync } from "node:fs";
import { join as path, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { dedup, draco, prune, resample, textureCompress } from "@gltf-transform/functions";
import { gzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import d from "draco3dgltf";
import sharp from "sharp";
const root = path(dirname(fileURLToPath(import.meta.url)), ".."), raw = process.argv[2] ?? path(root, "tools/raw");
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ "draco3d.encoder": await d.createEncoderModule(), "draco3d.decoder": await d.createDecoderModule() });
const inventory = (doc) => {
  const r = doc.getRoot();
  return { bones: r.listSkins().map((s) => s.listJoints().map((j) => j.getName()).sort()), clips: r.listAnimations().map((a) => a.getName()).sort(), nodes: r.listNodes().map((n) => n.getName()).filter((n) => /^(COL_|EXIT_|LOOT_|MED_|SPAWN_|FP_|VFX_|Weapon_|Muzzle)/.test(n)).sort(), textures: r.listTextures().length };
};
const list = {};
for (const f of readdirSync(raw).filter((f) => f.endsWith(".glb"))) {
  const doc = await io.read(path(raw, f)); const before = JSON.stringify(inventory(doc)), map = /^(urban|forge|citadel)/.test(f);
  if (f.startsWith("urban")) colliders(doc);
  if (/^(forge|citadel)/.test(f)) check(doc, f.slice(0, -4));
  await doc.transform(dedup({ keepUniqueNames: true }), prune({ keepLeaves: true, keepAttributes: true, keepExtras: true }), resample({ tolerance: 1e-4 }), textureCompress({ encoder: sharp, targetFormat: "webp", quality: 86, resize: [1024 * (map ? 2 : 1), 1024 * (map ? 2 : 1)] }), draco({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 12, quantizeColor: 8 }));
  const after = JSON.stringify(inventory(doc));
  if (before !== after) throw Error(f + " 打包後骨架／動畫／掛點不一致\n" + before + "\n" + after);
  const out = path(root, "public/assets/models", map ? "maps" : f.startsWith("props") ? "props" : "agents", f.slice(0, -4) + ".bin");
  mkdirSync(dirname(out), { recursive: true }); const zip = gzipSync(await io.writeBinary(doc), { level: 9 }); writeFileSync(out, zip); list[path(map ? "maps" : f.startsWith("props") ? "props" : "agents", f.slice(0, -4))] = [zip.length, createHash("sha1").update(zip).digest("hex").slice(0, 8)];
  console.log(f, (statSync(out).size / 1024).toFixed(0) + " KB", inventory(doc).clips.length + " clips");
}
writeFileSync(path(root, "src/config/assets.json"), JSON.stringify(list).replace(/\],/g, "],\n") + "\n");
/** 核心死鬥場地的碰撞由 *_layout.py 輸出，這裡核對模型內的碰撞節點與 JSON 完全一致 */
function check(doc, name) {
  const want = JSON.parse(readFileSync(path(root, `src/config/${name}.json`), "utf8")).solids, have = doc.getRoot().listNodes().filter((n) => n.getName().startsWith("COL_SOLID_"));
  if (have.length !== want.length) throw Error(name + " 碰撞數量不一致");
  for (const n of have) { const b = want[+n.getName().split("_")[3]], [x, y, z] = n.getTranslation(), [w, h, l] = n.getScale(); if ([x - b.x, z - b.z, w - b.w, l - b.h, y - h - b.b, y + h - b.t].some((v) => Math.abs(v) > 0.01)) throw Error(name + " 碰撞不一致：" + n.getName()); }
}
function colliders(doc) {
  const q = (n) => Math.round(n * 1000) / 1000, out = { solids: [], ramps: [], exits: [], loot: [], meds: [], spawns: [[], []] };
  for (const n of doc.getRoot().listNodes()) {
    const name = n.getName(), [x, y, z] = n.getTranslation().map(q), [w, h, l] = n.getScale(), p = { x, y, z };
    if (name.startsWith("COL_SOLID_")) out.solids.push({ x, z, w: q(w), h: q(l), b: q(y - h), t: q(y + h), k: name.split("_")[2] });
    else if (name.startsWith("COL_RAMP_")) {
      const r = n.getRotation(), a = Math.round((2 * Math.atan2(r[1], r[3])) / (Math.PI / 2)) & 3, side = a & 1;
      out.ramps.push({ x, z, w: q(side ? l : w), h: q(side ? w : l), b: q(y - h), t: q(y + h), dx: [1, 0, -1, 0][a], dz: [0, -1, 0, 1][a] });
    } else if (name.startsWith("EXIT_")) out.exits[+name.slice(5)] = p;
    else if (name.startsWith("LOOT_")) out.loot.push({ ...p, hot: name.includes("HOT") });
    else if (name.startsWith("MED_")) out.meds.push(p);
    else if (name.startsWith("SPAWN_")) out.spawns[+name[6]].push(p);
  }
  writeFileSync(path(root, "src/config/arena.json"), JSON.stringify(out).replace(/\},\{/g, "},\n{") + "\n");
  console.log("arena.json", out.solids.length, "solids", out.ramps.length, "ramps");
}
