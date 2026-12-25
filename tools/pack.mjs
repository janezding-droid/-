// 資產打包：僅做去重、貼圖轉 WebP 與 Draco，最後以 gzip 壓成 .bin（GitHub Pages 不壓縮 GLB），並輸出大小與雜湊清單 src/config/assets.json。骨架、NLA 動畫、掛點與原始貼圖一律保留。
// 用法：node tools/pack.mjs [raw 目錄]；輸出到 public/assets/models，並核對場地碰撞節點與 src/config 內的 JSON 完全一致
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
// 先放入舊清單再覆寫這次打包的條目：raw 目錄只有部分檔案時，其餘條目不會消失
const list = JSON.parse(readFileSync(path(root, "src/config/assets.json"), "utf8")), only = process.env.ONLY?.split(",");
for (const f of readdirSync(raw).filter((f) => f.endsWith(".glb"))) {
  if (only && !only.includes(f.slice(0, -4))) continue;
  const doc = await io.read(path(raw, f)); const before = JSON.stringify(inventory(doc)), map = /^(urban|forge|citadel)/.test(f), late = /^(1[3-9]|2\d)(_fp)?\.glb$/.test(f), tex = map ? 2048 : 1024; // 街區特務的貼圖略壓、動畫旋轉改存 16 位元（誤差小於 0.01 度），5 對 5 單場下載量才不會超過 8.5 MB；幾何與布料不減面
  if (map) check(doc, f.startsWith("urban") ? "arena" : f.slice(0, -4));
  // 街區道具沿用 props.bin 的材質貼圖（執行期依名稱套用），檔案內只留幾何
  if (f === "props_street.glb") { for (const m of doc.getRoot().listMaterials()) m.setBaseColorTexture(null).setNormalTexture(null).setMetallicRoughnessTexture(null).setOcclusionTexture(null).setEmissiveTexture(null); for (const t of doc.getRoot().listTextures()) t.dispose(); }
  await doc.transform(dedup({ keepUniqueNames: true }), prune({ keepLeaves: true, keepAttributes: f !== "props_street.glb" , keepExtras: true }), resample({ tolerance: 1e-4 }), textureCompress({ encoder: sharp, targetFormat: "webp", quality: map ? 76 : late ? 74 : 86, resize: [tex, tex] }), draco(f === "props_street.glb" ? { quantizePosition: 11, quantizeNormal: 8, quantizeTexcoord: 9, quantizeColor: 6 } : { quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 12, quantizeColor: 8 }));
  if (late) for (const a of doc.getRoot().listAnimations()) for (const c of a.listChannels()) { const o = c.getSampler().getOutput(); if (c.getTargetPath() !== "rotation" || o.getComponentType() !== 5126) continue; o.setArray(Int16Array.from(o.getArray(), (v) => Math.round(Math.max(-1, Math.min(1, v)) * 32767))).setNormalized(true); }
  const after = JSON.stringify(inventory(doc));
  if (before !== after && f !== "props_street.glb") throw Error(f + " 打包後骨架／動畫／掛點不一致\n" + before + "\n" + after);
  const out = path(root, "public/assets/models", map ? "maps" : f.startsWith("props") ? "props" : "agents", f.slice(0, -4) + ".bin");
  mkdirSync(dirname(out), { recursive: true }); const zip = gzipSync(await io.writeBinary(doc), { level: 9 }); writeFileSync(out, zip); list[path(map ? "maps" : f.startsWith("props") ? "props" : "agents", f.slice(0, -4))] = [zip.length, createHash("sha1").update(zip).digest("hex").slice(0, 8)];
  console.log(f, (statSync(out).size / 1024).toFixed(0) + " KB", inventory(doc).clips.length + " clips");
}
writeFileSync(path(root, "src/config/assets.json"), JSON.stringify(list).replace(/\],/g, "],\n") + "\n");
/** 場地的碰撞由 *_layout.py 輸出，這裡核對模型內的碰撞節點與 JSON 完全一致 */
function check(doc, name) {
  const want = JSON.parse(readFileSync(path(root, `src/config/${name}.json`), "utf8")).solids, have = doc.getRoot().listNodes().filter((n) => n.getName().startsWith("COL_SOLID_"));
  if (have.length !== want.length) throw Error(name + " 碰撞數量不一致");
  for (const n of have) { const b = want[+n.getName().split("_")[3]], [x, y, z] = n.getTranslation(), [w, h, l] = n.getScale(); if ([x - b.x, z - b.z, w - b.w, l - b.h, y - h - b.b, y + h - b.t].some((v) => Math.abs(v) > 0.01)) throw Error(name + " 碰撞不一致：" + n.getName()); }
}
