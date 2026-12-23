import arena from "./arena.json";
/** 由 tools/pack.mjs 從 urban_arena.glb 的 COL_／EXIT_／LOOT_／MED_／SPAWN_ 節點產生，請勿手改 arena.json。 */
export type V = { x: number; y: number; z: number };
export type Box = { x: number; z: number; w: number; h: number; b: number; t: number; k?: string; dx?: number; dz?: number };
export const point = (x: number, z: number, y = 0): V => ({ x, y, z });
export const solids: Box[] = arena.solids;
export const ramps: Box[] = arena.ramps;
export const exits: V[] = arena.exits;
export const meds: V[] = arena.meds;
export const caches: (V & { hot: boolean })[] = arena.loot;
export const spawns: V[][] = arena.spawns;
export const limit = 51.5;
export const zone = (v: V) =>
  v.y < -1 ? "地下捷徑" : Math.abs(v.x) < 14.5 && Math.abs(v.z) < 12.5 ? (v.y > 3 ? "中庭夾層" : "中庭主廳")
  : v.x < -16 ? (v.y > 3 ? "西巷屋頂" : "西巷夜市") : v.x > 35 ? (v.y > 6 ? "東塔" : v.y > 3 ? "東廊高台" : "東側坡道")
  : v.x > 14.5 ? (v.y > 3 ? "東側天橋" : "東廊通道") : v.z > 0 ? "南廣場" : "北廣場";
