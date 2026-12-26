import { agents } from "../config/agents";
import { levels } from "../config/ai";
import { Dossier, dossier, Fact, traits } from "../config/facts";
import { coreMap, mapName } from "../config/maps";
import { esc, Profile, tier } from "../career/profile";
import type { Game } from "../core/game";
import { streak, delta, expected, fit, foeElo, Kind, kindName, kinds, RANK_SIZE } from "../career/ranked";
import { pct, sign } from "./report";
import type { Person, Setup, State } from "../net/room";
import { icon } from "./icons";
/** 大廳各頁的版面。只產生 HTML，行為由 main.ts 接上。 */
export const modes = [
  { id: "core4", name: "核心死鬥", sub: "先拿 4 勝", text: "安裝或拆除核心，每 3 回合換邊" },
  { id: "core6", name: "核心死鬥", sub: "先拿 6 勝", text: "完整長局，每 5 回合換邊" },
  { id: "quick", name: "奪寶", sub: "快速賽", text: "陣亡可復活，三回合攻守互換" },
  { id: "classic", name: "奪寶", sub: "經典賽", text: "一局一條命，3 對 3 起" },
  { id: "custom", name: "奪寶", sub: "自訂", text: "自己決定時間與回合" },
];
/** 排位賽：賽制與人數固定，AI 強度依積分混搭 */
export const ranks: (typeof modes)[number][] = [
  { id: "rankcore", name: "排位", sub: "核心死鬥", text: "先拿 4 勝，每 3 回合換邊" },
  { id: "rankloot", name: "排位", sub: "奪寶", text: "三回合攻守互換，陣亡可復活" },
];
export const isRank = (id: string) => ranks.some((m) => m.id === id);
export const modeOf = (id: string) => [...modes, ...ranks].find((m) => m.id === id) ?? modes[0];
export const isCore = (id: string) => id === "core4" || id === "core6" || id === "rankcore";
export const setupText = (s: Setup) => { const m = modeOf(s.mode); return `${m.name}　${m.sub}　${s.size} 對 ${s.size}　${isRank(s.mode) ? "依積分配隊" : levels[s.ai].name + " AI"}`; };
const attr = (on: boolean, s: string) => (on ? s : "");
/** 職業篩選：三十位一次排不下，先挑職業再挑人；「常用」列出最近選過的 */
const roles = ["全部", "常用", ...new Set(agents.map((a) => a.role))]; let role = "全部";
export const setRole = (v: string) => { role = roles.includes(v) ? v : "全部"; };
/** 最近選過的特務，新的在前。大廳背景預載也只抓這幾位 */
export const recent = (): number[] => { try { const l = JSON.parse(localStorage.yhRecent ?? "[]"); return Array.isArray(l) ? l.filter((v) => Number.isInteger(v) && agents[v]).slice(0, 5) : []; } catch { return []; } };
export const remember = (i: number) => { try { localStorage.yhRecent = JSON.stringify([i, ...recent().filter((v) => v !== i)].slice(0, 5)); } catch {} };
/** 特務選擇列 */
export const rail = (on: number, taken: number[] = []) => {
  const last = recent(), list = role === "全部" ? agents : role === "常用" ? last.map((i) => agents[i]) : agents.filter((a) => a.role === role);
  return `<div class="roles" role="tablist" aria-label="職業">${roles.map((r) => `<button role="tab" data-role="${r}" aria-selected="${r === role}">${r}<small>${r === "全部" ? agents.length : r === "常用" ? last.length : agents.filter((a) => a.role === r).length}</small></button>`).join("")}</div><div class="rail" role="listbox" aria-label="特務">${list.map((a) => `<button data-hero="${a.id}" style="--c:${a.color}" role="option" aria-selected="${a.id === on}" ${attr(taken.includes(a.id) && a.id !== on, 'disabled title="隊友已選"')}>${icon("A" + a.id)}<b>${a.name}</b><small>${taken.includes(a.id) && a.id !== on ? "隊友已選" : a.role}</small></button>`).join("") || "<p>還沒有選過特務</p>"}</div>`;
};
export const bars = (a: number, core = true) => `<div class="traits">${traits(a, core).map(([n, v, u]) => `<div><span>${n}</span><i><u style="width:${Math.round(100 * Math.min(1, u))}%"></u></i><b>${v}</b></div>`).join("")}</div>`;
const stats = (f: Fact) => `<dl class="nums">${f.stats.map(([k, v]) => `<div class="${/傷害|爆炸|爆頭|火場|火海|碎片|每 0/.test(k) ? "hot" : ""}"><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
const fact = (key: string, art: string, f: Fact, cls = "") => `<section class="fact ${cls}"><div class="ico">${icon(art)}${key ? `<kbd>${key}</kbd>` : ""}</div><div class="say"><h4>${f.name}${f.tag ? `<em>${f.tag}</em>` : ""}</h4><p>${f.text}</p></div>${stats(f)}</section>`;
/** 特務資料卡：屬性條、被動、普攻、三技能 */
export function sheet(a: number, core = true, win = 4) {
  const d: Dossier = dossier(a, core, win), h = agents[a];
  return `<article class="dossier" style="--tone:${h.color}"><header><div class="ico">${icon("A" + a)}</div><div><h3>${h.name}</h3><span>${h.role}</span></div>${bars(a, core)}</header>${fact("被動", "star", d.passive, "passive")}${fact("普攻", "A" + a, d.basic)}${fact("Q", a + "Q", d.Q)}${fact("E", a + "E", d.E)}${fact("R", a + "R", d.R, "ultimate")}</article>`;
}
export const seg = (name: string, list: [string | number, string][], on: string | number) => `<div class="seg" role="radiogroup" aria-label="${name}">${list.map(([v, t]) => `<button role="radio" data-${name}="${v}" aria-checked="${String(v) === String(on)}">${t}</button>`).join("")}</div>`;
export const sizes: [number, string][] = [1, 2, 3, 4, 5].map((n) => [n, `${n} 對 ${n}`]);
export const aiList: [number, string][] = levels.map((l, i) => [i, l.name]);
export const chip = (p: Profile, lv: number) => `<i>${icon("career")}</i><b>${esc(p.name) || "未命名"}</b><span>死鬥 ${p.rank.core.rating}　奪寶 ${p.rank.loot.rating}　Lv ${lv}</span>`;
/** 單機設定頁 */
export const soloHtml = (s: Setup, hero: number, note: string) => `<div class="cols"><div class="stack"><h3>賽制</h3><div class="modes">${modes.map((m) => `<button data-mode="${m.id}" aria-pressed="${m.id === s.mode}"><b>${m.name}<em>${m.sub}</em></b><span>${m.text}</span></button>`).join("")}</div><h3>人數</h3>${seg("size", sizes, s.size)}<h3>AI 難度</h3>${seg("ai", aiList, s.ai)}<p class="note2">${note}</p>${attr(s.mode === "custom", '<button id="tune">調整時間與回合</button>')}</div><div class="stack"><h3>特務</h3>${rail(hero)}${mini(hero, isCore(s.mode))}</div></div>`;
/** 排位賽設定頁：兩種模式各自的積分與勝率，以及這一場大約的增減 */
export const rankedHtml = (p: Profile, on: Kind, hero: number) => {
  const l = p.rank[on], foe = fit(l.rating), n = l.all.g;
  return `<div class="cols"><div class="stack"><h3>模式</h3><div class="modes ladders">${kinds.map((k) => { const x = p.rank[k]; return `<button data-kind="${k}" aria-pressed="${k === on}"><b>${kindName[k]}<em>${tier(x.rating)}</em></b><strong>${x.rating}</strong><span>${x.all.g ? `${x.all.g} 場　勝率 ${pct(x.all.w, x.all.g)}` : "尚未排位"}</span></button>`; }).join("")}</div><dl class="odds"><div><dt>獲勝約</dt><dd class="up">${sign(delta(l.rating, foe, 1, n, l.run + 1))}</dd></div><div><dt>落敗約</dt><dd class="dn">${sign(delta(l.rating, foe, 0, n))}</dd></div><div><dt>預期勝率</dt><dd>${pct(expected(l.rating, foe))}</dd></div></dl><p class="note2">${RANK_SIZE} 對 ${RANK_SIZE}，隊友與對手由不同階級的 AI 混搭，兩隊平均積分都貼近你的積分。增減依你的積分與敵隊平均積分計算${n < 10 ? `，前 10 場為定位賽，變動較大（還剩 ${10 - n} 場）` : ""}。${l.run >= 3 ? `目前 ${l.run} 連勝，下一勝加分 ${streak(l.run + 1)} 倍` : "第 4 場連勝起，加分逐場提高，最多 3 倍"}。</p></div><div class="stack"><h3>特務</h3>${rail(hero)}${mini(hero, on === "core")}</div></div>`;
};
/** 未完成的排位：比分、特務與離開時間 */
export const heldHtml = (g: Game, at: number) => {
  const p = g.ps[0], a = agents[p.a], m = Math.round((Date.now() - at) / 60000), ago = m < 1 ? "剛剛離開" : m < 60 ? `${m} 分鐘前離開` : m < 2880 ? `${Math.round(m / 60)} 小時前離開` : `${Math.round(m / 1440)} 天前離開`, foe = Math.round(foeElo(g.r.elo, p.team));
  return `<div class="held" style="--c:${a.color}"><i>${icon("A" + p.a)}</i><div><h3>${kindName[g.r.core ? "core" : "loot"]}排位尚未打完</h3><strong><b>${g.scores[p.team]}</b><span>：</span><b class="foe">${g.scores[1 - p.team]}</b></strong><p>${a.name}　第 ${g.leg + 1} 回合　${p.kills} 擊倒 ${p.st.deaths} 陣亡<br>你的積分 ${g.r.elo[0]}　敵隊平均 ${foe}　${ago}</p></div></div><p class="note2">會從離開的那一刻接著打。打完或放棄後才能開始下一場排位。進度只存在這台裝置的這個瀏覽器，清除瀏覽資料會一起消失。</p>`;
};
/** 精簡特務卡，附完整數值入口 */
export const mini = (a: number, core = true) => `<div class="mini" style="--tone:${agents[a].color}"><div><h3>${agents[a].name}</h3><span>${agents[a].role}　${agents[a].passive}</span></div>${bars(a, core)}<button data-more="${a}">技能與數值</button></div>`;
export const joinHtml = (code: string, msg: string, busy: boolean) => `<div class="keypad"><p>向房主要四位數房號。</p><div class="slots" aria-label="房號">${[0, 1, 2, 3].map((i) => `<b class="${i === code.length ? "on" : ""}">${code[i] ?? ""}</b>`).join("")}</div><p class="warn" role="alert">${esc(msg)}</p><div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "清除", 0, "退格"].map((k) => `<button data-key="${k}" ${attr(busy, "disabled")}>${k}</button>`).join("")}</div></div>`;
const seat = (p: Person, host: boolean, mark?: number) => `<li class="${p.me ? "me" : ""}" style="--c:${agents[p.hero].color}"><i>${icon("A" + p.hero)}</i><div><b>${esc(p.name)}${p.host ? `<s title="房主">${icon("crown")}</s>` : ""}</b><span>${agents[p.hero].name}<q>　${agents[p.hero].role}</q>${mark ? `　${mark} 分` : ""}</span></div>${p.host ? "<em>房主</em>" : p.ready ? '<em class="ok">已準備</em>' : "<em>選角中</em>"}${host && !p.me ? `<button data-kick="${esc(p.uid)}" aria-label="移出 ${esc(p.name)}">移出</button>` : ""}</li>`;
/** 房間頁：兩隊座位、設定、選角 */
export function roomHtml(s: State, more: boolean) {
  const n = s.setup.size, me = s.me, mode = modeOf(s.setup.mode), core = isCore(s.setup.mode), rank = isRank(s.setup.mode), taken = me ? s.people.filter((p) => p.team === me.team && !p.me).map((p) => p.hero) : [], wait = s.people.filter((p) => !p.host && !p.ready).length;
  const team = (t: number) => { const l = s.people.filter((p) => p.team === t); return `<section class="team t${t}"><h3>${t ? "先守隊" : "先攻隊"}<small>${l.length}／${n}</small>${me && me.team !== t ? `<button data-team="${t}" ${attr(l.length >= n, "disabled")}>${icon("swap")}${l.length >= n ? "已滿" : "換到這隊"}</button>` : ""}</h3><ul>${l.map((p) => seat(p, s.host, rank ? p.rating[core ? 0 : 1] : 0)).join("")}${l.length < n ? `<li class="ai"><i>＋</i><div><b>AI 補位 ${n - l.length} 名</b></div></li>` : ""}</ul></section>`; };
  const pick = (k: string, list: [string | number, string][], on: string | number) => `<select data-set="${k}" aria-label="${{ mode: "賽制", size: "人數", ai: "AI 難度" }[k]}">${list.map(([v, t]) => `<option value="${v}" ${attr(String(v) === String(on), "selected")}>${t}</option>`).join("")}</select>`;
  return `<div class="cols room"><div class="stack"><div class="code"><span>房號</span><strong>${s.code}</strong><button id="copy">${icon("copy")}複製</button></div><div class="rules">${s.host ? pick("mode", [...modes, ...ranks].map((m) => [m.id, `${m.name}　${m.sub}`]), s.setup.mode) + (rank ? "" : pick("size", sizes, n) + pick("ai", aiList.map(([v, t]) => [v, t + " AI"]), s.setup.ai)) : `<p>${mode.name}　${mode.sub}　${n} 對 ${n}　${rank ? "依積分配隊" : levels[s.setup.ai].name + " AI"}</p>`}<p class="note2">${core ? mapName[coreMap(n)] : mapName.arena}${rank ? "。每人依自己的積分結算，中途離開計為落敗" : ""}</p></div><div class="teams">${team(0)}${team(1)}</div></div><div class="stack">${me ? `<h3>選擇特務</h3>${rail(me.hero, taken)}${more ? sheet(me.hero, core, s.setup.mode === "core6" ? 6 : 4) + '<button data-more="-1">收合數值</button>' : mini(me.hero, core)}` : "<p>等待房主安排座位</p>"}</div></div>
<footer><button id="quit">離開房間</button>${s.host ? `<button id="fire" class="primary" ${attr(wait > 0, "disabled")}>${wait ? `等待 ${wait} 人準備` : "開始對戰"}</button>` : `<button id="ready" class="primary" ${attr(!me, "disabled")}>${me?.ready ? "取消準備" : "準備"}</button>`}</footer>`;
}
