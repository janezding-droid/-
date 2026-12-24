/** 自動節能：依實際幀時間逐級減輕畫面負擔，讓極慢的裝置也能操作。
 *  0 依畫質設定；1 關閉後製與陰影；2 再改用逐頂點光照、降低解析度與更新頻率；3 最低負擔。 */
export type Save = "auto" | "off" | "max";
export const saveMode = (): Save => { try { const v = localStorage.yhSave; return v === "off" || v === "max" ? v : "auto"; } catch { return "auto"; } };
/** 解析度倍率、覆蓋層像素比上限、粒子保留比例、介面更新間隔（毫秒）、遠處角色動畫間隔（幀） */
export const cuts = [{ pixel: 1, over: 2, dust: 1, hud: 0, skip: 1 }, { pixel: 0.8, over: 1.5, dust: 0.6, hud: 60, skip: 2 }, { pixel: 0.72, over: 1, dust: 0.3, hud: 110, skip: 3 }, { pixel: 0.55, over: 1, dust: 0.12, hud: 160, skip: 4 }];
export type Machine = { gpu: string; memory?: number; cores?: number };
/** 首次開啟時依硬體資訊推估起點，避免極慢裝置連大廳都卡住 */
export const guess = (m: Machine) => /swiftshader|llvmpipe|softpipe|software|basic render/i.test(m.gpu) ? 3 : (m.memory ?? 8) <= 1 || (m.cores ?? 8) <= 1 ? 3 : (m.memory ?? 8) <= 2 || (m.cores ?? 8) <= 2 ? 2 : 0;
export class Thrift {
  level: number; private sum = 0; private n = 0; private good = 0; private floor = 0; private since = 0; private hold = 0;
  constructor(start: number, public mode: Save = "auto") { this.level = mode === "off" ? 0 : mode === "max" ? 3 : Math.max(0, Math.min(3, Math.round(start) || 0)); }
  /** 載入、切換分頁或剛換級後先觀望，不把一次性的卡頓算進去 */
  rest(s = 1.5) { this.hold = Math.max(this.hold, s); this.sum = this.n = 0; }
  set(mode: Save) { const was = this.level; this.mode = mode; if (mode !== "auto") this.level = mode === "max" ? 3 : 0; this.floor = this.good = 0; this.rest(); return was !== this.level; }
  /** 每幀餵入實際耗時（秒）；回傳 true 表示級數改變 */
  feed(raw: number) {
    if (this.mode !== "auto" || !(raw > 0) || raw > 3) return false;
    if (this.hold > 0) { this.hold -= raw; return false; }
    this.sum += raw; this.n++; this.since += raw; if (this.sum < 1.4 || this.n < 4) return false;
    const fps = this.n / this.sum; this.sum = this.n = 0;
    if (fps < 26 && this.level < 3) {
      // 剛調回較高級數就變慢：記住這一級撐不住，之後不再嘗試
      if (this.since < 20) this.floor = Math.min(3, this.level + 1);
      this.level = Math.min(3, this.level + (fps < 9 ? 3 : fps < 16 ? 2 : 1)); this.good = this.since = 0; this.rest(1); return true;
    }
    this.good = fps > 52 ? this.good + 1 : 0;
    if (this.good >= 14 && this.level > this.floor) { this.level--; this.good = this.since = 0; this.rest(1.5); return true; }
    return false;
  }
}
