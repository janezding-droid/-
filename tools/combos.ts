/** 替每位特務找出對站立標靶傷害最高的接技路線，寫入 src/config/combos.json。
 *  用法：node combos.cjs 起始特務 間隔 > 輸出；每行 [特務, [不含大招, 含大招]]。數值改動後要重跑。 */
import { Range, tidy, Route } from "../src/career/range";
import { agents, gait, throwRange } from "../src/config/agents";
import { angle, chest, dist, eye, lift, type Action, type Input } from "../src/core/model";
/** 依序按鍵，回傳造成的總傷害與最後一擊的秒數；某一招按不出來就回傳 undefined */
export function play(a: number, keys: string, tail = keys.includes("R") ? 2.6 : 1.2) {
  const x = Range.make(a, tidy({ mode: "combo" }), 7), g = x.g, p = x.me, q = g.ps[1], hz = g.r.hz; let k = 0, wait = 0, end = -1, first = -1;
  for (let n = 0; n < hz * 8; n++) {
    const key = keys[k] as Action | undefined, low = !!key && p.a + key in throwRange, to = low ? { x: q.x, y: q.y + 0.1, z: q.z } : chest(q), yaw = angle(p, q), go = !gait[a].speed && dist(p, q) > gait[a].range * 0.75 ? 1 : 0, i: Input = { x: Math.sin(yaw) * go, z: -Math.cos(yaw) * go, yaw, pitch: lift(eye(p), to), act: key }, was = x.run.keys.length;
    g.step({ ...x.before(), 0: i }); x.after(i);
    if (key && x.run.keys.length > was) { k++; wait = 0; if (first < 0) first = n; if (k >= keys.length) end = n; } else if (key && ++wait > hz * 1.3) return undefined;
    if (end >= 0 && n - end >= hz * tail) break;
  }
  if (end < 0) return undefined; const s = p.st, n = s.dmg; return { n: Math.round(n), cast: (end - first) / hz, t: x.flow.t + Math.max(0, (x.flow.from ? x.flow.from - first : 0)) / hz };
}
/** 兩個技能都用到的路線較有練習價值，傷害差一成以內就優先 */
const worth = (k: string, n: number) => n * (k.includes("Q") && k.includes("E") ? 1.1 : 1);
export function search(a: number): Route[] {
  const out: Route[] = [];
  for (const ult of [false, true]) {
    let best: Route | undefined; const walk = (keys: string) => {
      const r = keys ? play(a, keys) : { n: 0, cast: 0, t: 0 }; if (!r || r.cast > (ult ? 4.6 : 3.6)) return;
      if (keys && /[QE]/.test(keys) && (!ult || keys.includes("R")) && (!best || worth(keys, r.n) > worth(best.k, best.n) * 1.03 || (worth(keys, r.n) > worth(best.k, best.n) * 0.98 && keys.length < best.k.length))) best = { k: keys, n: r.n, t: +r.t.toFixed(1) };
      if (keys.length >= 6) return; for (const c of ult ? "AQER" : "AQE") { if (c === "R" && keys.includes("R")) continue; if (c !== "A" && keys.split(c).length > 3) continue; walk(keys + c); }
    }; walk(""); if (best && (!ult || !out[0] || (best as Route).n > out[0].n)) out.push(best);
  }
  return out;
}
if (process.argv[1]?.includes("combos")) for (let a = Number(process.argv[2] ?? 0); a < agents.length; a += Number(process.argv[3] ?? 1)) console.log(JSON.stringify([a, search(a)]));
