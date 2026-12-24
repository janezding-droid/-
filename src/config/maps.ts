import arena from "./arena.json";
import forge from "./forge.json";
import citadel from "./citadel.json";
/** 場地資料由 tools/pack.mjs 從 GLB 的具名節點產生，請勿手改 arena.json 與 forge.json。
 *  以下匯出為即時綁定：useMap() 切換後，所有模組讀到的都是目前場地。 */
export type V = { x: number; y: number; z: number };
/** 方體：中心 x z、半尺寸 w h、底 b、頂 t。a 為水平旋轉（弧度）；p 為凸多邊形輪廓（此時 w h 是外框）；dx dz 為上坡方向（旋轉方體以自身座標計） */
export type Box = { x: number; z: number; w: number; h: number; b: number; t: number; k?: string; dx?: number; dz?: number; a?: number; p?: number[][] };
export type Rect = { x0: number; x1: number; z0: number; z1: number };
export type Gate = Rect & { side: number };
export type MapName = "arena" | "forge" | "citadel";
/** 守點：站位、注視點（ly 為注視高度）；high 表示高處架點 */
export type Hold = V & { tag: string; lx: number; lz: number; ly?: number; high?: boolean };
export type Tact = { stage: V[][]; plant: V[][]; smoke: V[][] };
type Area = Rect & { name: string };
type Data = { solids: Box[]; ramps: Box[]; exits: V[]; meds: V[]; loot: (V & { hot: boolean })[]; spawns: V[][]; sites?: Rect[]; gates?: Gate[]; holds?: Hold[]; limit?: number; tact?: Tact; areas?: Area[] };
export const point = (x: number, z: number, y = 0): V => ({ x, y, z });
const all = { arena, forge, citadel } as unknown as Record<MapName, Data>;
/** 場地名稱與適用人數：核心死鬥三對三以下在工坊，四對四以上在要塞 */
export const mapName: Record<MapName, string> = { arena: "英灝城", forge: "英灝工坊", citadel: "英灝要塞" };
export const coreMap = (size: number): MapName => (size > 3 ? "citadel" : "forge");
export let current: MapName = "arena", solids: Box[] = all.arena.solids, ramps: Box[] = all.arena.ramps, exits: V[] = arena.exits, meds: V[] = arena.meds, caches: (V & { hot: boolean })[] = arena.loot, spawns: V[][] = arena.spawns, limit = 51.5;
export let tact: Tact = { stage: [[], []], plant: [[], []], smoke: [[], []] }, areas: Area[] = [];
export let sites: Rect[] = [], gates: Gate[] = [], holds: Hold[] = [];
const watch: (() => void)[] = [];
/** 場地切換時重建各模組的快取（碰撞格、導航點） */
export const onMap = (f: () => void) => { watch.push(f); f(); };
export function useMap(n: MapName) {
  if (n === current || !all[n]) return;
  const m = all[n]; current = n; solids = m.solids; ramps = m.ramps; exits = m.exits; meds = m.meds; caches = m.loot; spawns = m.spawns; limit = m.limit ?? 51.5; sites = m.sites ?? []; gates = m.gates ?? []; holds = m.holds ?? []; tact = m.tact ?? tact; areas = m.areas ?? [];
  watch.forEach((f) => f());
}
export const inRect = (v: V, r: Rect) => v.x >= r.x0 && v.x <= r.x1 && v.z >= r.z0 && v.z <= r.z1;
export const siteOf = (v: V) => (Math.abs(v.y) < 2.2 ? sites.findIndex((s) => inRect(v, s)) : -1);
const coreZone = (v: V) => (siteOf(v) >= 0 ? "AB"[siteOf(v)] + " 區核心座" : areas.find((a) => inRect(v, a))?.name ?? "");
export const zone = (v: V) => areas.length ? coreZone(v) :
  v.y < -1 ? "地下捷徑" : Math.abs(v.x) < 14.5 && Math.abs(v.z) < 12.5 ? (v.y > 3 ? "中庭夾層" : "中庭主廳")
  : v.x < -16 ? (v.y > 3 ? "西巷屋頂" : "西巷夜市") : v.x > 35 ? (v.y > 6 ? "東塔" : v.y > 3 ? "東廊高台" : "東側坡道")
  : v.x > 14.5 ? (v.y > 3 ? "東側天橋" : "東廊通道") : v.z > 0 ? "南廣場" : "北廣場";
