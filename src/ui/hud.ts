import type { Game } from "../core/game";
import { agents } from "../config/agents";
import { shop } from "../config/shop";
import { charge, fuseText, gear, orbs } from "../config/core";
import { LOAD, Qcd, SIEGE } from "../config/agents";
import { locked as spent, owned, price, quickBuy, shopping } from "../core/core";
import { siteOf } from "../config/maps";
import { dist, eye } from "../core/model";
import { Control, touch } from "../input/control";
import { type Fall, fall, objective, skill } from "./signals";
import { icon } from "./icons";
import { play } from "../audio/sfx";
import { teamTable } from "./report";
import { esc } from "../career/profile";
import { levelAt, levels } from "../config/ai";
export const el = (s: string) => document.getElementById(s)!;
const prev = new Map<string, string>();
function put(id: string, s: string) { if (prev.get(id) !== s) { prev.set(id, s); el(id).innerHTML = s; } }
const keys = ["Q", "E", "R", "B", "D"] as const, label = { Q: "Q", E: "E", R: "R", B: "右鍵", D: "Shift" };
let seq = 0, noteUntil = 0, feedUntil = 0, points = "", owner: Game | undefined, feed: string[] = [], rank = 0, hero = -1, draft = "";
const ping = (id: string) => el(id).animate([{ transform: "translateX(-50%) scale(1.12)" }, { transform: "translateX(-50%) scale(1)" }], { duration: 220 });
let shop_: { g: Game; id: number; c: Control } | undefined;
/** 按下的瞬間就登記，不等放開；畫面重畫或掉幀都不會漏掉 */
el("draft").addEventListener("pointerdown", (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-pick]"); if (!b || b.disabled || !shop_) return; e.preventDefault(); e.stopPropagation();
  if (b.dataset.pick === "all") quickBuy.forEach((i) => (shop_!.c.buy = i)); else shop_.c.buy = +b.dataset.pick!; play(shop_.g.r.core ? "buy" : "pick"); b.classList.add("hit");
});
/** 被動的累積量：只在有內容時顯示 */
function meter(p: Game["ps"][number]) {
  if (p.a === 14 && p.gauge >= 0.6) return "守崖"; if (p.a === 15 && p.gauge >= 1) return "岳勢 " + Math.round(p.gauge); if (p.a === 17 && p.gauge) { let n = 0; for (let b = p.gauge; b; b &= b - 1) n++; return n > 6 ? "七星齊聚" : "七星 " + n; }
  if (p.a === 23 && p.gauge) return "墨染 " + p.gauge; if (p.t.hunt) return "獵徑就緒"; if (p.t.flow && p.gauge) return "急流就緒"; if (p.t.steady) return "蓄勢"; return "";
}
let wreck: Fall | undefined, fell = -1;
/** 右側的陣亡卡：對手頭像、剩餘血量、各招傷害長條 */
function card(g: Game, p: Game["ps"][number]) {
  if (!p.dead) { fell = -1; return ""; } if (fell !== p.st.deaths) { fell = p.st.deaths; wreck = fall(g, p); } if (!wreck) return "";
  const w = wreck, k = g.ps[w.by], a = agents[k.a], top = w.rows[0].n, who = esc(k.name) || (g.r.elo[k.id] ? levels[levelAt(g.r.elo[k.id])].name + " AI" : a.role);
  return `<header style="--c:${a.color}"><i>${icon("A" + k.a)}</i><div><b>${a.name}</b><span>${who}</span></div><u><i style="width:${(100 * w.left) / w.max}%"></i></u><em>${w.left ? `剩 ${w.left}` : "同歸於盡"}</em></header><ol>${w.rows.map((r) => `<li style="--c:${agents[g.ps[r.from].a].color};--w:${(100 * r.n) / top}%"><i>${icon(r.icon)}</i><span>${r.name}${r.hits > 1 ? `<small>×${r.hits}</small>` : ""}${r.from !== w.by ? `<small>${agents[g.ps[r.from].a].name}</small>` : ""}</span><b>${r.n}</b></li>`).join("")}</ol><footer><span>合計</span><b>${w.total}</b></footer><p>${w.tip}</p>`;
}
/** 觀戰列：點選隊友切換第一人稱 */
function bench(g: Game, id: number, at: number) {
  const l = g.ps.filter((q) => q.team === g.ps[id].team && q.id !== id); if (at < 0 || !l.length) return "";
  return `<button data-w="-" aria-label="上一位隊友">‹</button>${l.map((q, i) => `<button data-w="${q.id}" class="mate ${q.id === at ? "on" : ""}" style="--c:${agents[q.a].color}" ${q.dead ? "disabled" : ""}><i>${icon("A" + q.a)}</i><span>${touch ? "" : `<kbd>${i + 1}</kbd>`}${agents[q.a].name}</span><u><i style="width:${q.dead ? 0 : Math.round((20 * q.hp) / q.max) * 5}%"></i></u></button>`).join("")}<button data-w="+" aria-label="下一位隊友">›</button>`;
}
/** watch：正在觀戰的隊友，沒有觀戰時為 -1。血量、技能列顯示被觀戰者，其餘仍以自己為準 */
export function hud(g: Game, id: number, c: Control, watch = -1) {
  shop_ = { g, id, c };
  const p = g.ps[id], v = watch >= 0 ? g.ps[watch] : p, a = agents[v.a];
  if (owner !== g) { owner = g; hero = -1; seq = g.seq; noteUntil = feedUntil = rank = 0; feed = []; points = ""; draft = "x"; fell = -1; prev.clear(); }
  if (hero !== v.a) {
    hero = v.a;
    el("guide").innerHTML = keys.map((k) => `<div class="ability" id="key${k}"><b>${label[k]}</b>${icon(k.length === 1 && "QER".includes(k) ? v.a + k : k)}<em></em></div>`).join("");
    for (const k of ["A", "B", "D", "J", "F", "Q", "E", "R"]) { const b = document.querySelector<HTMLElement>(`[data-k=${k}]`)!; b.innerHTML = icon(k === "A" ? "A" + v.a : "QER".includes(k) ? v.a + k : k) + "<em></em>"; b.dataset.v = "-"; }
    document.documentElement.style.setProperty("--tone", a.color);
  }
  const core = g.r.core, k0 = g.core, atk = p.team === g.attack, now = performance.now(), prep = g.phase === "prep", live = g.phase === "play", l = g.reach(p), pick = live && !!l && dist(l, p) < g.r.pickup, sec = Math.max(0, Math.ceil(g.time)), planted = core && k0.st === "live", pips = (t: number) => `<i class="pips">${g.ps.filter((q) => q.team === t).map((q) => `<b class="${q.dead ? "out" : ""}" style="--c:${agents[q.a].color}">${icon("A" + q.a)}</b>`).join("")}</i>`;
  put("score", `${core ? pips(p.team) : ""}<strong>${g.scores[p.team]}</strong><div>${planted ? `<time class="urgent live">${icon("core")}<b>${fuseText(k0.t)}</b></time><u class="fuse"><i style="width:${Math.ceil((100 * k0.t) / g.r.fuse)}%"></i></u>` : `<time class="${live && sec <= 10 ? "urgent" : ""}">${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}</time>`}<span class="${atk ? "atk" : "def"}">${core ? (atk ? "進攻" : "防守") + `　第 ${g.leg + 1} 回合` : (atk ? "奪寶" : "防守") + `　${g.leg + 1}/${g.r.rounds * 2}`}</span></div><strong class="foe">${g.scores[1 - p.team]}</strong>${core ? pips(1 - p.team) : ""}`);
  if (points !== g.scores.join()) { if (points) ping("score"); points = g.scores.join(); }
  for (const e of g.events) {
    if (e.seq <= seq) continue; seq = e.seq; const q = g.ps[e.id], who = agents[q.a].name, foe = q.team !== p.team;
    if (e.kind === "kill") { if (now > feedUntil) feed = []; feed.unshift(`<div><span class="${foe ? "foe" : ""}">${who}</span><i>${skill(q, e.source)}</i><span class="${foe ? "" : "foe"}">${agents[g.ps[e.target].a].name}</span></div>`); feed = feed.slice(0, 3); feedUntil = now + 4200; }
    let m = "", r = 1;
    if (e.kind === "plant") { m = `核心已安裝於 ${"AB"[k0.site]} 區`; r = 4; } else if (e.kind === "drop" && !foe) { m = "核心掉落"; r = 3; } else if (e.kind === "over" && core) { m = (k0.won === p.team ? "拿下回合　" : "失去回合　") + k0.why; r = 5; }
    if (e.kind === "bank") { m = foe ? `敵方交付 +${e.n}` : `${e.id === id ? "" : who + " "}交付 +${e.n}`; r = 3; }
    else if (e.kind === "rare" || e.kind === "loot") { m = q.team !== g.attack ? "" : foe ? `${who} 攜寶逃離` : ""; r = 2; }
    else if (e.kind === "rotate" && live) { m = "撤離點轉移"; r = 1; }
    if (m && (r >= rank || now > noteUntil)) { rank = r; noteUntil = now + (e.kind === "over" && core ? 3600 : 1700); put("notice", `<span class="${(e.kind === "over" && core ? k0.won !== p.team : e.kind === "plant" ? !atk : foe) ? "foe" : ""}">${m}</span>`); }
  }
  el("notice").hidden = now > noteUntil || !!v.dead; put("feed", now < feedUntil ? feed.join("") : "");
  const t = objective(g, p), locked = p.t.mute ? "沉默" : p.t.air ? "擊飛" : p.t.jam ? "引力干擾" : "";
  const hint = core && live && !p.dead ? (k0.st === "live" && !atk && dist(p, k0) < 2 ? (p.bar ? `拆除中　還需 ${Math.max(0, g.r.defuse - p.bar).toFixed(1)} 秒` : k0.t < g.r.defuse - k0.half ? "來不及拆除，快離開" : touch ? "長按拆除" : "長按 F 拆除") : k0.st === "carry" && k0.by === id ? (siteOf(p) >= 0 ? (p.bar ? `安裝中　還需 ${Math.max(0, g.r.plant - p.bar).toFixed(1)} 秒` : touch ? "長按安裝核心" : "長按 F 安裝核心") : "你攜帶核心，前往 A 區或 B 區") : k0.st === "drop" && atk ? "拾回掉落的核心" : "") : "";
  const s = core ? (prep ? (atk ? "進攻方　採買後等待閘門開啟" : "防守方　採買並搶先佔位") : p.dead ? "本回合陣亡" : p.t.scout ? `操控靈鷹　剩 ${Math.ceil(g.fx.find((f) => f.owner === id && f.kind === "hawk")?.life ?? 0)} 秒　${touch ? "點攻擊鍵引爆" : "左鍵引爆"}` : g.fx.some((f) => f.owner === id && f.kind === "siege") ? `巨弩連射　還可失手 ${SIEGE.miss - g.fx.find((f) => f.owner === id && f.kind === "siege")!.stage} 發` : p.t.bind ? "連斬中" : p.t.spin ? "煉獄旋轉" : p.t.mute ? "沉默" : p.t.root ? "定身" : p.t.seal ? "技能封印" : p.t.gag ? "E 與大招被封印" : p.t.channel ? "引導中" : p.t.brace ? "架勢固守" : p.t.stance ? "逆流架勢" : p.t.nododge ? "禁步：無法閃避" : p.t.poison ? "中毒：治療與護盾減半" : p.t.seen ? "你的位置已暴露" : p.t.air && !p.t.rush ? "擊飛" : live && c.aim && !touch ? "放開施放　右鍵取消" : hint) : prep ? (atk ? "奪取寶物，送進金色撤離點" : "擋下攜寶者，直到時間結束") : !live ? "攻守互換" : p.dead ? (p.dead < 0 ? "本局陣亡" : "重返戰場 " + Math.ceil(p.dead)) : locked ? locked : p.bar && !g.inExit(p) ? "回到金圈內" : c.aim && !touch ? "放開施放　右鍵取消" : pick && !g.r.quick ? (atk ? "拾取寶物" : "回收掉落") + (touch ? "" : "　F") : g.tick % 600 < 0 ? t.name : "";
  put("status", s); el("status").hidden = !s || !el("notice").hidden;
  put("recap", card(g, p)); const row = p.dead ? bench(g, id, watch) : ""; put("spect", row); el("spect").hidden = !row; document.body.classList.toggle("spec", !!row);
  put("health", `<div class="who">${a.name}<span>${v.t.scout ? "本體無敵" : v.t.safe ? "出生保護" : v.t.tag ? "普攻強化" : v.t.ward ? "減傷 50%" : v.t.haste ? "攻速加倍" : v.t.counter ? "反擊就緒" : v.t.charge ? "過載" : v.t.bare ? "空手" : meter(v) ? meter(v) : v.t.vow ? "玉碎護身" : v.t.jade ? "玉片" : v.t.bond ? "分魂連結" : v.t.rally ? "免疫控場" : v.doom ? "死期 " + v.doom : v.bleed ? "流血 " + v.bleed : ""}</span></div><div class="hp"><strong>${Math.ceil(v.hp)}</strong><div><i style="width:${(100 * v.hp) / v.max}%"></i><u style="width:${Math.min(100, (100 * v.shield) / v.max)}%"></u></div></div><div class="bag">${core && k0.st === "carry" && k0.by === v.id ? `<b>${icon("core")}</b>` : ""}${core && v.weapon ? `<s title="${gear[v.weapon - 1].name}">${icon("forge" + v.weapon)}</s>` : ""}${core && v.armor ? `<em class="plate">${icon("armor1")}${Math.ceil(v.armor)}</em>` : ""}${v.bag ? `<b>${icon("F")}${v.bag}</b>` : ""}<span>${v.gold} G</span>${v.mods.map((m) => `<s title="${shop[m].name}">${icon(shop[m].icon)}</s>`).join("")}</div>`);
  el("health").classList.toggle("low", v.hp < v.max * 0.3);
  // 核心死鬥採買
  if (core) {
    const open = shopping(g, p) && (prep || gear.some((_, i) => !owned(p, i) && p.gold >= price(p, i))), d = open ? [p.gold, p.weapon, p.armor, p.load, prep].join() : ""; el("draft").hidden = !open; el("draft").classList.toggle("late", open && !prep); el("draft").classList.toggle("shop", true);
    if (d !== draft) { draft = d; if (open) { el("draft").innerHTML = `<h3>${prep ? "採買" : "補買"}<small>${p.gold} G</small><button data-pick="all">一鍵採買${touch ? "" : "　6"}</button></h3><div>${gear.map((w, i) => { const has = owned(p, i), n = i === 4 ? a.skills.Q.name : w.name, t = i === 4 ? `Q 充能　${p.load}／${LOAD}` : w.text; return `<button data-pick="${i}" class="${has ? "done" : ""}" ${has || p.gold < price(p, i) ? "disabled" : ""}>${touch ? "" : `<kbd>${i + 1}</kbd>`}${icon(i === 4 ? p.a + "Q" : w.icon)}<b>${n}</b><span>${t}</span><em>${has ? "已持有" : price(p, i) + " G"}</em></button>`; }).join("")}</div>`; } }
  } else el("draft").classList.toggle("shop", false);
  // 三選一改裝：備戰期間非模態浮層，可一邊看場地
  const d = core ? draft : prep ? p.offer.join() + p.free + p.gold + p.mods.length : "";
  if (d !== draft) {
    draft = d; el("draft").hidden = !prep;
    if (prep) { el("draft").innerHTML = `<h3>戰術改裝<small>${p.free ? "免費挑選一件" : p.gold >= g.r.extra ? `再加一件 ${g.r.extra} G` : "整備完成"}</small></h3><div>${p.offer.map((m, i) => m < 0 ? '<button disabled class="done">已裝備</button>' : `<button data-pick="${i}" ${p.free || (p.gold >= g.r.extra && p.mods.length < g.r.maxMods) ? "" : "disabled"}>${touch ? "" : `<kbd>${i + 1}</kbd>`}${icon(shop[m].icon)}<b>${shop[m].name}</b><span>${shop[m].text}</span></button>`).join("")}</div>`; }
  }
  document.body.classList.toggle("prep", prep); document.body.classList.toggle("core", core);
  el("go").hidden = !prep || !el("go").dataset.solo;
  for (const k of keys) {
    const need = orbs(v.a, g.r.win), orb = need - v.orb, short = core && ((k === "R" && orb > 0) || (k === "Q" && !v.load));
    const b = touch ? document.querySelector<HTMLElement>(`[data-k=${k}]`)! : el("key" + k), left = v.cd[k], max = k === "B" ? g.r.blockCD : k === "D" ? g.r.dodgeCD : a.skills[k].cd, more = v.t.again > 0 && v.again === k, txt = more ? "再按" : short ? (k === "R" ? `${v.orb}/${need}` : "0") : left ? (left < 1 ? left.toFixed(1) : String(Math.ceil(left))) : core && k === "Q" ? "×" + v.load : "";
    if (b.dataset.v !== txt) { if (!txt && b.dataset.v && b.dataset.v !== "-") { b.animate([{ boxShadow: `0 0 0 3px ${a.color}` }, { boxShadow: "0 0 0 14px transparent" }], { duration: 420 }); if ("QER".includes(k) && live) play("ready", k === "R" ? 1 : 0.6); } b.dataset.v = txt; b.classList.toggle("cool", (!!left || short) && !more); b.classList.toggle("again", more); b.classList.toggle("tally", core && (k === "Q" || k === "R") && !left); b.querySelector("em")!.textContent = txt; }
    b.style.setProperty("--cd", String(core && k === "R" ? Math.min(1, v.orb / need) : 1 - Math.min(1, left / (core && k === "Q" ? Qcd[v.a] : max)))); b.classList.toggle("armed", c.aim === k); b.classList.toggle("lock", !!v.t.mute || (!!v.t.seal && k !== "B") || (!!v.t.gag && (k === "E" || k === "R")) || (!!v.t.nododge && k === "D")); void spent; void charge;
  }
  el("cancel").hidden = !(touch && c.aim); el("help").hidden = touch || prep || !!document.pointerLockElement || !!p.dead || !c.active;
  document.querySelector<HTMLElement>("[data-k=F]")!.hidden = core ? !hint || (k0.st === "carry" && siteOf(p) < 0) || k0.st === "drop" : !pick || g.r.quick || !!p.dead; void eye;
}
export function board(g: Game, id: number) { return teamTable(g, id, false); }
