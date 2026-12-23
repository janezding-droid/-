import type { Game } from "../core/game";
import type { P } from "../core/model";
import { agents } from "../config/agents";
import { shop } from "../config/shop";
import { axes, esc, grade, mvp, Outcome, overall, Profile, rate, tier } from "../career/profile";
import { starsOf, Stage } from "../career/stages";
import { icon } from "./icons";
export const pct = (a: number, b = 1) => (b ? Math.round((100 * a) / b) + "%" : "—"), num = (v: number) => Math.round(v).toLocaleString("zh-TW"), kda = (k: number, a: number, d: number) => ((k + a) / Math.max(1, d)).toFixed(2), sign = (v: number) => (v > 0 ? "+" : "") + v;
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
/** 兩隊數據表。full＝結算完整欄位；否則為對戰中的精簡版。 */
export function teamTable(g: Game, id: number, full: boolean) {
  const top = full ? mvp(g).id : -1, cell = (v: string | number) => `<td>${v}</td>`, me = g.ps[id].team, head = full ? ["評分", "擊倒", "陣亡", "助攻", "交付", "傷害", "承傷", "治療", "命中", "爆頭", "彈反", "攔截"] : ["擊倒", "陣亡", "助攻", "交付", "傷害"];
  const row = (q: P) => { const s = q.st, base = [q.kills, s.deaths, s.assist, num(q.score), num(s.dmg)]; return `<tr class="${q.id === id ? "me" : ""}"><th scope="row"><i style="background:${agents[q.a].color}"></i>${agents[q.a].name}<small>${esc(q.name) || (q.id === id ? "你" : "AI")}${q.id === top ? " · 最有價值" : ""}</small></th>${full ? cell(`<b>${grade(q, g)}</b>`) : ""}${base.map(cell).join("")}${full ? [num(s.taken), num(s.heal), s.shot ? pct(Math.min(1, s.hit / s.shot)) : "—", s.head, s.parry, s.stop].map(cell).join("") : cell(`<span class="mods">${q.mods.map((m) => icon(shop[m].icon)).join("")}</span>`)}</tr>`; };
  const team = (t: number) => `<tr class="cap ${t === me ? "" : "foe"}"><th>${t === me ? "我方" : "敵方"}　${num(g.scores[t])}</th>${head.map((h) => `<td>${h}</td>`).join("")}${full ? "" : "<td>改裝</td>"}</tr>${g.ps.filter((q) => q.team === t).sort((a, b) => (full ? grade(b, g) - grade(a, g) : b.score + b.kills * 50 - a.score - a.kills * 50)).map(row).join("")}`;
  return `<div class="wide"><table class="stat">${team(me)}${team(1 - me)}</table></div>`;
}
export function radar(v: number[], old?: number[]) {
  const pt = (i: number, r: number) => { const a = (i * Math.PI) / 3 - Math.PI / 2; return `${(110 + Math.cos(a) * r).toFixed(1)},${(100 + Math.sin(a) * r).toFixed(1)}`; }, poly = (x: number[]) => x.map((n, i) => pt(i, 12 + n * 0.66)).join(" "), ring = (n: number) => `<polygon points="${poly(Array(6).fill(n))}" class="grid"/>`;
  return `<svg class="radar" viewBox="0 0 220 200" role="img" aria-label="${axes.map((a, i) => a + v[i]).join("，")}">${[25, 50, 75, 99].map(ring).join("")}${old ? `<polygon points="${poly(old)}" class="old"/>` : ""}<polygon points="${poly(v)}" class="now"/>${axes.map((a, i) => { const [x, y] = pt(i, 92).split(","); return `<text x="${x}" y="${y}">${a} ${v[i]}</text>`; }).join("")}</svg>`;
}
export const tabs = (names: string[], bodies: string[], on = 0) => `<div class="tabs" role="tablist">${names.map((n, i) => `<button role="tab" aria-selected="${i === on}" data-tab="${i}">${n}</button>`).join("")}</div>${bodies.map((b, i) => `<div class="tab" data-pane="${i}" ${i === on ? "" : "hidden"}>${b}</div>`).join("")}`;
export function bindTabs(root: HTMLElement, open?: (i: number) => void) { root.querySelectorAll<HTMLElement>("[data-tab]").forEach((b) => (b.onclick = () => { root.querySelectorAll<HTMLElement>("[data-tab]").forEach((x) => x.setAttribute("aria-selected", String(x === b))); root.querySelectorAll<HTMLElement>("[data-pane]").forEach((x) => (x.hidden = x.dataset.pane !== b.dataset.tab)); open?.(+b.dataset.tab!); })); }
const bar = (n: string, v: number, max: number, t: string) => `<div class="bar"><span>${n}</span><i><u style="width:${max ? (100 * v) / max : 0}%"></u></i><b>${t}</b></div>`;
export const facts = (l: [string, string | number][]) => `<div class="facts">${l.map(([k, v]) => `<div><b>${v}</b><span>${k}</span></div>`).join("")}</div>`;
/** 完整結算：總覽、個人表現、逐局 */
export function report(g: Game, id: number, o: Outcome, pr: Profile, stage?: Stage) {
  const p = g.ps[id], s = p.st, a = agents[p.a], m = Math.max(0.5, s.time / 60), names = [a.weapon, "Q " + a.skills.Q.name, "E " + a.skills.E.name, "R " + a.skills.R.name, "改裝與反傷"], max = Math.max(...s.src, 1), avg = (f: (q: P) => number) => g.ps.reduce((n, q) => n + f(q), 0) / g.ps.length;
  const vs = (n: string, v: number, b: number, d = 0, less = false) => `<tr><th>${n}</th><td>${v.toFixed(d)}</td><td>${b.toFixed(d)}</td><td class="${v >= b !== less ? "up" : "dn"}">${sign(Math.round(b ? (100 * (v - b)) / b : 0))}%</td></tr>`;
  const st = stage && starsOf(stage, g, id), cut = [0, 1].map((t) => (t === p.team ? 0 : 1));
  const mine = `${st ? `<ul class="goals"><li class="${st.flags[0] ? "ok" : ""}">${icon("star")}獲勝</li>${stage!.goals.map((x, i) => `<li class="${st.flags[i + 1] ? "ok" : ""}">${icon("star")}${x.text}</li>`).join("")}</ul>` : ""}
<div class="split"><div><h3>傷害來源</h3>${s.src.map((v, i) => bar(names[i], v, max, `${num(v)}　${pct(v, s.dmg)}`)).join("")}<h3>與全場平均比較</h3><table class="cmp"><tr><td></td><td>你</td><td>平均</td><td>差距</td></tr>${vs("每分鐘傷害", s.dmg / m, avg((q) => (q.st.dmg / Math.max(30, q.st.time)) * 60))}${vs("每分鐘擊倒", p.kills / m, avg((q) => (q.kills / Math.max(30, q.st.time)) * 60), 2)}${vs("交付分數", p.score, avg((q) => q.score))}${vs("承受傷害", s.taken, avg((q) => q.st.taken), 0, true)}</table></div>
<div>${radar(o.after, o.before)}<p class="note">能力值 ${overall(o.before)} → ${overall(o.after)}</p>${facts([["存活時間", clock(s.time)], ["移動距離", num(s.move) + " m"], ["最高連殺", s.best], ["命中率", s.shot ? pct(Math.min(1, s.hit / s.shot)) : "—"], ["爆頭", s.head], ["完美彈反", s.parry], ["攔下攜寶者", s.stop], ["取得寶物", s.loot], ["回收掉落", s.save], ["護盾吸收", num(s.soak)], ["治療隊友", num(s.heal)], ["施放 Q／E／R", s.cast.join("／")]])}</div></div>`;
  const peak = Math.max(1, ...g.legs.flatMap((l) => l.s)); let run = [0, 0];
  const legs = `<div class="wide"><table class="stat"><tr class="cap"><th>局</th><td>你方</td><td>敵方</td><td>得分對比</td><td>擊倒</td><td>累計</td><td>用時</td></tr>${g.legs.map((l, i) => { run = [run[0] + l.s[cut[0] ? 1 : 0], run[1] + l.s[cut[0] ? 0 : 1]]; const [x, y] = cut[0] ? [1, 0] : [0, 1]; return `<tr><th>第 ${i + 1} 局　${i % 2 === p.team ? "奪寶" : "防守"}</th><td>${l.s[x]}</td><td>${l.s[y]}</td><td><span class="duel"><i style="width:${(100 * l.s[x]) / peak}%"></i><i class="foe" style="width:${(100 * l.s[y]) / peak}%"></i></span></td><td>${l.k[x]} : ${l.k[y]}</td><td>${run[0]} : ${run[1]}</td><td>${clock(l.t)}</td></tr>`; }).join("")}</table></div>`;
  const head = `<div class="sum"><div class="big">${o.grade}<span>本場評分${o.mvp ? "　最有價值" : ""}</span></div><div>${g.r.std ? `<b class="${o.dr >= 0 ? "up" : "dn"}">${sign(o.dr)}</b><span>積分 ${pr.rating}　${tier(pr.rating)}</span>` : `<b>${stage ? "關卡" : "自訂"}</b><span>不計積分</span>`}</div><div><b>+${o.xp}</b><span>經驗${o.up ? "　升級" : ""}</span></div>${st ? `<div class="stars">${[0, 1, 2].map((i) => `<s class="${i < st.stars ? "ok" : ""}">${icon("star")}</s>`).join("")}</div>` : ""}<div id="sync"></div></div>`;
  return head + tabs(["總覽", "我的表現", "逐局"], [teamTable(g, id, true), mine, legs]);
}
export { rate };
