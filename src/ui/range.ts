import { gait } from "../config/agents";
import { agents } from "../config/agents";
import { levels } from "../config/ai";
import { FAR, modes, Range, routes, Setting } from "../career/range";
import { touch } from "../input/control";
import { icon } from "./icons";
import { seg } from "./lobby";
import { num, pct } from "./report";
const el = (id: string) => document.getElementById(id)!; let was = "";
const put = (id: string, s: string) => { const b = el(id); if (b.dataset.v !== s) { b.dataset.v = s; b.innerHTML = s; } };
/** 個人最佳：各特務的最高連段與反應靶成績，只存在這台裝置 */
export type Best = Record<string, { combo?: number; react?: number }>;
export const best = (): Best => { try { const v = JSON.parse(localStorage.yhRangeBest ?? "{}"); return v && typeof v === "object" ? v : {}; } catch { return {}; } };
export function mark(a: number, k: "combo" | "react", n: number) { const b = best(), o = (b[a] ??= {}); if (n <= (o[k] ?? 0)) return false; o[k] = Math.round(n); try { localStorage.yhRangeBest = JSON.stringify(b); } catch {} return true; }
const names = ["普攻", "Q", "E", "大招", "其他"];
/** 場內資訊：左上數據卡、上方路線或計時 */
export function drawRange(x: Range | undefined) {
  document.body.classList.toggle("range", !!x); if (!x) { if (was) for (const k of ["meter", "drill"]) { el(k).hidden = true; el(k).innerHTML = ""; delete el(k).dataset.v; } was = ""; return; }
  was = "on"; const f = x.flow, a = x.me.a, m = modes.find((m) => m.id === x.s.mode)!, total = x.sum.src.reduce((n, v) => n + v, 0), rec = best()[a] ?? {}; el("meter").hidden = false;
  put("meter", `<header><b>${m.name}</b><span>${agents[a].name}</span></header><strong class="${f.live ? "live" : ""}">${num(Math.round(f.n))}</strong><small>${f.live || !f.n ? "連段傷害" : "上一段連段"}</small><dl><div><dt>命中</dt><dd>${f.hits}</dd></div><div><dt>時間</dt><dd>${f.t.toFixed(1)} 秒</dd></div><div><dt>每秒</dt><dd>${num(Math.round(f.dps))}</dd></div><div><dt>單次最高</dt><dd>${num(Math.round(f.top))}</dd></div></dl>${f.keys ? `<p class="keys">${[...f.keys].slice(-12).map((k) => `<i class="k${k}">${icon(k === "A" ? "A" + a : a + k)}</i>`).join("")}</p>` : ""}${total ? `<ul>${x.sum.src.map((v, i) => (v >= 1 ? `<li style="--w:${(100 * v) / total}%"><span>${names[i]}</span><b>${num(Math.round(v))}</b></li>` : "")).join("")}</ul>` : ""}<footer><span>命中率 ${x.shots.shot ? pct(Math.min(x.shots.hit, x.shots.shot), x.shots.shot) : "—"}</span>${x.shots.head ? `<span>爆頭 ${x.shots.head}</span>` : ""}${x.sum.soak >= 1 ? `<span>護甲擋下 ${num(Math.round(x.sum.soak))}</span>` : ""}<span>最高連段 ${num(Math.max(x.fair ? rec.combo ?? 0 : 0, Math.round(x.best)))}</span></footer>`);
  const r = x.route; let s = "";
  if (x.s.mode === "combo" && r) { const ok = x.done || (x.g.tick - x.cleared) / x.g.r.hz < 1.6; s = `<div class="path ${ok ? "ok" : ""}">${[...r.k].map((k, i) => `<i class="${i < x.step || ok ? "on" : i === x.step ? "at" : ""}">${icon(k === "A" ? "A" + a : a + k)}<kbd>${k === "A" ? "普攻" : k}</kbd></i>`).join("")}</div><span>${ok ? "完成　" : ""}參考 ${num(r.n)} 傷害　${r.t} 秒${x.clears ? `　已完成 ${x.clears} 次` : ""}</span>`; }
  else if (x.s.mode === "react") { const t = x.trial; s = t.on ? `<b>${Math.ceil(t.t)}</b><span>打中 ${t.n}　平均 ${((60 - t.t) / Math.max(1, t.n)).toFixed(2)} 秒</span>` : t.over ? `<b>${t.score} 個</b><span>命中率 ${Math.round(t.acc * 100)}%　最佳 ${rec.react ?? t.score}　打中標靶再來一次</span>` : `<b>60 秒</b><span>打中標靶開始計時${rec.react ? `　最佳 ${rec.react} 個` : ""}</span>`; }
  else if (x.s.mode === "guard") s = `<b>${x.guard.ok}／${x.guard.try}</b><span>成功格擋　看到金光就${touch ? "按格擋鍵" : "按右鍵"}</span>`;
  else if (x.s.mode === "duel") s = `<b>${x.score.win}：${x.score.loss}</b><span>${levels[x.s.ai].name} AI　${x.s.foes} 人</span>`;
  put("drill", s); el("drill").hidden = !s;
}
const opt = (list: [string | number, string][], on: string | number) => list.map(([v, t]) => `<option value="${v}" ${String(v) === String(on) ? "selected" : ""}>${t}</option>`).join("");
const yes = (id: string, name: string, on: boolean) => `<label class="tick"><input type="checkbox" data-flag="${id}" ${on ? "checked" : ""}>${name}</label>`;
/** 設定頁：上半選模式，下半只列出這個模式用得到的選項 */
export function rangeHtml(s: Setting, hero: number) {
  const m = modes.find((m) => m.id === s.mode)!, has = (...l: string[]) => l.includes(s.mode), who = agents.map((a): [number, string] => [a.id, `${a.name}　${a.role}`]), r = routes(hero);
  return `<div class="cols"><div class="stack"><h3>練習項目</h3><div class="modes drills">${modes.map((o) => `<button data-drill="${o.id}" aria-pressed="${o.id === s.mode}"><b>${o.name}</b><span>${o.text}</span></button>`).join("")}</div></div><div class="stack"><h3>${m.name}設定</h3>
${has("combo") && r.length ? `<p class="lab">建議路線</p>${seg("route", r.map((o, i): [number, string] => [i, `${o.k.includes("R") ? "含大招" : "不含大招"}　${o.n}`]), Math.min(s.route, r.length - 1))}` : ""}
${has("still", "multi", "move") && (gait[hero].speed || has("still")) ? `<p class="lab">距離</p>${seg("far", FAR.map((d): [number, string] => [d, `${d} 公尺`]), s.far)}` : ""}
${has("move", "multi", "duel") ? `<p class="lab">${has("duel") ? "對手" : "標靶"}數量</p>${seg("num", [1, 2, 3, 4, 5].map((n): [number, string] => [n, `${n}`]), has("duel") ? s.foes : s.n)}` : ""}
${has("move") ? `<p class="lab">移動速度</p>${seg("pace", [[0, "慢"], [1, "中"], [2, "快"]], s.pace)}` : ""}
${has("duel") ? `<p class="lab">AI 難度</p>${seg("ai", levels.map((l, i): [number, string] => [i, l.name]), s.ai)}` : ""}
<p class="lab">${has("duel") ? "對手" : "標靶"}護甲</p>${seg("armor", [[0, "無"], [1, "輕甲"], [2, "重甲"]], s.armor)}
<p class="lab">我的武器</p>${seg("weapon", [[0, "一般"], [1, "精鍛"], [2, "名匠"]], s.weapon)}
<div class="picks"><label>我的特務<select id="rhero">${opt(who, hero)}</select></label><label>${has("duel") ? "對手" : "標靶"}特務<select id="rdummy">${opt(who, s.dummy)}</select></label></div>
<div class="ticks">${yes("free", "技能無冷卻", s.free)}${has("move") ? yes("hop", "標靶會跳躍與閃避", s.hop) : ""}${has("combo", "still", "move", "multi") ? yes("real", "標靶會被擊倒", s.real) : ""}${has("duel") ? yes("safe", "我不會倒下", s.safe) : ""}</div>
<p class="note2">數值與核心死鬥相同。練習不計入戰績與積分。</p></div></div>`;
}
