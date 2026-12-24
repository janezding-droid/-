import * as T from "three";
/** 極慢裝置：頂點量是最大負擔。載入後就地簡化網格，沿用原本的頂點資料，只換一份較短的索引，不必多下載模型。 */
type Simplifier = { ready: Promise<void>; simplify: (index: Uint32Array, pos: Float32Array, stride: number, target: number, error: number, flags: string[]) => [Uint32Array, number] };
let tool: Promise<Simplifier> | undefined;
// @ts-expect-error three 未附此模組的型別
const load = () => (tool ??= import("three/examples/jsm/libs/meshopt_simplifier.module.js").then(async (m) => { const s = (m as unknown as { MeshoptSimplifier: Simplifier }).MeshoptSimplifier; await s.ready; return s; }));
const made = new WeakMap<T.BufferGeometry, T.BufferGeometry>();
/** 已簡化的版本；尚未完成時回傳原本的 */
export const liteOf = (g: T.BufferGeometry) => made.get(g) ?? g;
const spots = new WeakMap<object, Float32Array>();
/** 位置攤平成浮點數；量化過的模型共用同一份，只轉一次 */
function flat(p: T.BufferAttribute | T.InterleavedBufferAttribute) { let a = spots.get(p); if (!a) { a = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { a[i * 3] = p.getX(i); a[i * 3 + 1] = p.getY(i); a[i * 3 + 2] = p.getZ(i); } spots.set(p, a); } return a; }
/** keep：保留的面數比例；error：相對於模型尺寸的最大誤差。每處理一段時間就讓出主執行緒 */
export async function lighten(list: T.BufferGeometry[], keep: number, error: number) {
  const todo = [...new Set(list)].filter((g) => !made.has(g) && (g.getIndex()?.count ?? 0) > 300); if (!todo.length) return;
  const s = await load(); let t = performance.now();
  for (const g of todo) {
    const ix = Uint32Array.from(g.getIndex()!.array), [out] = s.simplify(ix, flat(g.getAttribute("position")), 3, Math.floor((ix.length * keep) / 3) * 3, error, ["Sparse", "Prune", "Permissive"]), q = new T.BufferGeometry();
    for (const [n, a] of Object.entries(g.attributes)) q.setAttribute(n, a); q.setIndex(new T.BufferAttribute(g.getAttribute("position").count < 65536 ? Uint16Array.from(out) : Uint32Array.from(out), 1)); q.boundingBox = g.boundingBox; q.boundingSphere = g.boundingSphere; made.set(g, q);
    if (performance.now() - t > 24) { await new Promise((r) => setTimeout(r, 0)); t = performance.now(); }
  }
}
