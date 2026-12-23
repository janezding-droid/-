import * as T from "three";
import { GLTF, GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import table from "../config/assets.json";
/** 素材下載站：排隊、優先序、停頓偵測、自動重試、完整性檢查與本機快取。
 *  檔案為 gzip 後的 GLB（.bin），清單與雜湊由 tools/pack.mjs 產生。 */
const files = table as unknown as Record<string, [size: number, hash: string]>;
export type State = "wait" | "net" | "retry" | "build" | "done" | "fail";
export type Job = { path: string; size: number; got: number; state: State; tries: number; rank: number; at: number; why: string; result: Promise<GLTF>; ok: (g: GLTF) => void; no: (e: unknown) => void };
export const STALL = 12000, TRIES = 5, LANES = 4;
const later = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
/** 限時等待：避免解碼器或驅動程式不回應時整頁卡死 */
export const within = <V>(p: Promise<V>, ms: number, why: string) => new Promise<V>((ok, no) => { const t = setTimeout(() => no(Error(why)), ms); p.then((v) => { clearTimeout(t); ok(v); }, (e) => { clearTimeout(t); no(e); }); });
export async function inflate(b: ArrayBuffer): Promise<ArrayBuffer> {
  const u = new Uint8Array(b); if (u[0] !== 0x1f || u[1] !== 0x8b) return b;
  if (typeof DecompressionStream !== "undefined") return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
  const { gunzipSync } = await import("three/examples/jsm/libs/fflate.module.js"); return gunzipSync(u).slice().buffer as ArrayBuffer;
}
const STORE = "yh-models";
export class Depot {
  jobs = new Map<string, Job>(); busy = 0; bytes = 0; loader = this.make();
  /** 各檔案內容相同的貼圖只保留一份，三張場地與所有特務共用顯示記憶體 */
  shared = new Map<string, T.Texture>();
  constructor() { void this.sweep(); addEventListener("online", () => { for (const j of this.jobs.values()) if (j.state === "retry") j.at = 0; }); }
  private make() { const d = new DRACOLoader().setDecoderPath("./draco/"); d.setWorkerLimit(Math.max(1, Math.min(3, (navigator.hardwareConcurrency || 4) - 2))); return new GLTFLoader().setDRACOLoader(d); }
  /** 清掉舊版本留下的快取 */
  private async sweep() { try { const c = await caches.open(STORE), live = new Set(Object.entries(files).map(([k, v]) => this.url(k, v[1]))); for (const r of await c.keys()) if (!live.has(r.url)) await c.delete(r); } catch {} }
  url(path: string, hash = files[path]?.[1] ?? "") { return new URL(`./assets/models/${path}.bin?v=${hash}`, location.href).href; }
  get(path: string, rank = 5): Promise<GLTF> {
    let j = this.jobs.get(path);
    if (!j || j.state === "fail") {
      const n = { path, size: files[path]?.[0] ?? 1, got: 0, state: "wait", tries: 0, rank, at: performance.now(), why: "" } as Job; n.result = new Promise((ok, no) => { n.ok = ok; n.no = no; }); n.result.catch(() => {});
      this.jobs.set(path, (j = n)); this.pump();
    } else j.rank = Math.min(j.rank, rank);
    return j.result;
  }
  /** 直到成功為止：場上已有佔位時，網路恢復後自動換成正式模型 */
  async sure(path: string, rank = 5): Promise<GLTF> { for (let n = 0; ; n++) try { return await this.get(path, rank); } catch { await later(Math.min(20000, 4000 + n * 4000)); } }
  private pump() {
    while (this.busy < LANES) {
      const j = [...this.jobs.values()].filter((j) => j.state === "wait").sort((a, b) => a.rank - b.rank)[0]; if (!j) return;
      // 有急件時，背景預載只用一條通道，把頻寬讓出來
      if (j.rank > 5 && this.busy > 0 && [...this.jobs.values()].some((q) => q.rank <= 5 && ["net", "retry"].includes(q.state))) return;
      this.busy++; j.state = "net"; void this.run(j).finally(() => { this.busy--; this.pump(); });
    }
  }
  private async run(j: Job) {
    for (;;) {
      try {
        j.state = "net"; const raw = await this.fetch(j); j.state = "build"; j.at = performance.now();
        const g = await within(inflate(raw).then((b) => this.loader.parseAsync(b, "./assets/models/")), 45000, "模型解碼逾時"); this.share(g.scene); j.state = "done"; j.got = j.size; j.ok(g); return;
      } catch (e) {
        j.why = e instanceof Error ? e.message : String(e); if (j.state === "build") { this.loader = this.make(); void this.forget(j.path); }
        if (++j.tries >= TRIES) { j.state = "fail"; console.warn("載入失敗", j.path, j.why); j.no(e); return; }
        j.state = "retry"; j.got = 0; j.at = performance.now() + Math.min(6000, 500 * 2 ** (j.tries - 1)); while (performance.now() < j.at) await later(120);
      }
    }
  }
  private async forget(path: string) { try { await (await caches.open(STORE)).delete(this.url(path)); } catch {} }
  private async fetch(j: Job) {
    const url = this.url(j.path); let store: Cache | undefined;
    try { store = await caches.open(STORE); const hit = await store.match(url); if (hit) { const b = await hit.arrayBuffer(); if (b.byteLength === j.size) { j.got = j.size; return b; } await store.delete(url); } } catch {}
    const stop = new AbortController(); let timer = 0; const beat = () => { j.at = performance.now(); clearTimeout(timer); timer = window.setTimeout(() => stop.abort(), STALL); };
    try {
      beat(); const res = await fetch(url, { signal: stop.signal, cache: j.tries ? "reload" : "default" }); if (!res.ok) throw Error("伺服器回應 " + res.status);
      const parts: Uint8Array[] = []; let n = 0;
      if (res.body) { const r = res.body.getReader(); for (;;) { const { done, value } = await r.read(); if (done) break; beat(); parts.push(value); n += value.length; this.bytes += value.length; j.got = Math.min(j.size, n); } } else { const b = new Uint8Array(await res.arrayBuffer()); parts.push(b); n = b.length; this.bytes += n; }
      const out = new Uint8Array(n); let o = 0; for (const p of parts) { out.set(p, o); o += p.length; }
      // 伺服器若自行解壓縮，長度會不同；以檔頭判斷是否為完整的 GLB
      if (n !== j.size && !(out[0] === 0x67 && n === new DataView(out.buffer).getUint32(8, true))) throw Error("檔案不完整");
      if (n === j.size) void store?.put(url, new Response(out.slice().buffer)).catch(() => {});
      return out.buffer as ArrayBuffer;
    } catch (e) { throw stop.signal.aborted ? Error("網路停頓") : e instanceof TypeError ? Error(navigator.onLine === false ? "目前沒有網路" : "連線中斷") : e; } finally { clearTimeout(timer); }
  }
  private share(root: T.Object3D) {
    const swap = (t: T.Texture | null) => {
      if (!t?.name) return t; const i = t.image as { width: number; height: number }, k = `${t.name}|${i.width}x${i.height}|${t.colorSpace}|${t.wrapS}|${t.wrapT}`, o = this.shared.get(k); if (!o) { this.shared.set(k, t); return t; }
      if (o !== t) t.dispose(); return o;
    };
    root.traverse((o) => { if (o instanceof T.Mesh) for (const m of [o.material].flat() as Record<string, unknown>[]) for (const s of ["map", "normalMap", "roughnessMap", "metalnessMap", "aoMap", "emissiveMap"]) if (m[s]) m[s] = swap(m[s] as T.Texture); });
  }
}
