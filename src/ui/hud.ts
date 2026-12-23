import type { Game } from "../core/game";
import { agents } from "../config/agents";
import { shop } from "../config/shop";
import { dist, eye } from "../core/model";
import { Control, touch } from "../input/control";
import { objective, recap, skill } from "./signals";
import { icon } from "./icons";
import { play } from "../audio/sfx";
export const el = (s: string) => document.getElementById(s)!;
const prev = new Map<string, string>();
function put(id: string, s: string) { if (prev.get(id) !== s) { prev.set(id, s); el(id).innerHTML = s; } }
const keys = ["Q", "E", "R", "B", "D"] as const, label = { Q: "Q", E: "E", R: "R", B: "右鍵", D: "Shift" };
let seq = 0, noteUntil = 0, feedUntil = 0, points = "", owner: Game | undefined, feed: string[] = [], rank = 0, hero = -1, draft = "";
const ping = (id: string) => el(id).animate([{ transform: "translateX(-50%) scale(1.12)" }, { transform: "translateX(-50%) scale(1)" }], { duration: 220 });
export function hud(g: Game, id: number, c: Control) {
  const p = g.ps[id], a = agents[p.a];
  if (owner !== g || hero !== p.a) {
    owner = g; hero = p.a; seq = g.seq; noteUntil = feedUntil = rank = 0; feed = []; points = ""; draft = "x"; prev.clear();
    el("guide").innerHTML = keys.map((k) => `<div class="ability" id="key${k}"><b>${label[k]}</b>${icon(k.length === 1 && "QER".includes(k) ? p.a + k : k)}<em></em></div>`).join("");
    for (const k of ["A", "B", "D", "J", "F", "Q", "E", "R"]) { const b = document.querySelector<HTMLElement>(`[data-k=${k}]`)!; b.innerHTML = icon(k === "A" ? "A" + p.a : "QER".includes(k) ? p.a + k : k) + "<em></em>"; }
    document.documentElement.style.setProperty("--tone", a.color);
  }
  const atk = p.team === g.attack, now = performance.now(), prep = g.phase === "prep", live = g.phase === "play", l = g.reach(p), pick = live && !!l && dist(l, p) < g.r.pickup, sec = Math.max(0, Math.ceil(g.time));
  put("score", `<strong>${g.scores[p.team]}</strong><div><time class="${live && sec <= 10 ? "urgent" : ""}">${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}</time><span class="${atk ? "atk" : "def"}">${atk ? "奪寶" : "防守"}　${g.leg + 1}/${g.r.rounds * 2}</span></div><strong class="foe">${g.scores[1 - p.team]}</strong>`);
  if (points !== g.scores.join()) { if (points) ping("score"); points = g.scores.join(); }
  for (const e of g.events) {
    if (e.seq <= seq) continue; seq = e.seq; const q = g.ps[e.id], who = agents[q.a].name, foe = q.team !== p.team;
    if (e.kind === "kill") { if (now > feedUntil) feed = []; feed.unshift(`<div><span class="${foe ? "foe" : ""}">${who}</span><i>${skill(q, e.source)}</i><span class="${foe ? "" : "foe"}">${agents[g.ps[e.target].a].name}</span></div>`); feed = feed.slice(0, 3); feedUntil = now + 4200; }
    let m = "", r = 1;
    if (e.kind === "bank") { m = foe ? `敵方交付 +${e.n}` : `${e.id === id ? "" : who + " "}交付 +${e.n}`; r = 3; }
    else if (e.kind === "rare" || e.kind === "loot") { m = q.team !== g.attack ? "" : foe ? `${who} 攜寶逃離` : ""; r = 2; }
    else if (e.kind === "rotate" && live) { m = "撤離點轉移"; r = 1; }
    if (m && (r >= rank || now > noteUntil)) { rank = r; noteUntil = now + 1700; put("notice", `<span class="${foe ? "foe" : ""}">${m}</span>`); }
  }
  el("notice").hidden = now > noteUntil || !!p.dead; put("feed", now < feedUntil ? feed.join("") : "");
  const t = objective(g, p), locked = p.t.mute ? "沉默" : p.t.air ? "擊飛" : p.t.jam ? "引力干擾" : "";
  const s = prep ? (atk ? "奪取寶物，送進金色撤離點" : "擋下攜寶者，直到時間結束") : !live ? "攻守互換" : p.dead ? (p.dead < 0 ? "本局陣亡　觀戰中" : "重返戰場 " + Math.ceil(p.dead)) : locked ? locked : p.bar && !g.inExit(p) ? "回到金圈內" : c.aim && !touch ? "放開施放　右鍵取消" : pick && !g.r.quick ? (atk ? "拾取寶物" : "回收掉落") + (touch ? "" : "　F") : g.tick % 600 < 0 ? t.name : "";
  put("status", s); el("status").hidden = !s || !el("notice").hidden;
  put("recap", p.dead ? recap(g, p) : "");
  put("health", `<div class="who">${a.name}<span>${p.t.safe ? "出生保護" : p.t.counter ? "反擊就緒" : p.t.charge ? "過載" : p.bleed ? "流血 " + p.bleed : ""}</span></div><div class="hp"><strong>${Math.ceil(p.hp)}</strong><div><i style="width:${(100 * p.hp) / p.max}%"></i><u style="width:${Math.min(100, (100 * p.shield) / p.max)}%"></u></div></div><div class="bag">${p.bag ? `<b>${icon("F")}${p.bag}</b>` : ""}<span>${p.gold} G</span>${p.mods.map((m) => `<s title="${shop[m].name}">${icon(shop[m].icon)}</s>`).join("")}</div>`);
  el("health").classList.toggle("low", p.hp < p.max * 0.3);
  // 三選一改裝：備戰期間非模態浮層，可一邊看場地
  const d = prep ? p.offer.join() + p.free + p.gold + p.mods.length : "";
  if (d !== draft) {
    draft = d; el("draft").hidden = !prep;
    if (prep) { el("draft").innerHTML = `<h3>戰術改裝<small>${p.free ? "免費挑選一件" : p.gold >= g.r.extra ? `再加一件 ${g.r.extra} G` : "整備完成"}</small></h3><div>${p.offer.map((m, i) => m < 0 ? '<button disabled class="done">已裝備</button>' : `<button data-pick="${i}" ${p.free || (p.gold >= g.r.extra && p.mods.length < g.r.maxMods) ? "" : "disabled"}>${touch ? "" : `<kbd>${i + 1}</kbd>`}${icon(shop[m].icon)}<b>${shop[m].name}</b><span>${shop[m].text}</span></button>`).join("")}</div>`; el("draft").querySelectorAll<HTMLElement>("[data-pick]").forEach((b) => (b.onclick = () => { c.buy = +b.dataset.pick!; play("pick"); })); }
  }
  document.body.classList.toggle("prep", prep);
  el("go").hidden = !prep || !el("go").dataset.solo;
  for (const k of keys) {
    const b = touch ? document.querySelector<HTMLElement>(`[data-k=${k}]`)! : el("key" + k), left = p.cd[k], max = k === "B" ? g.r.blockCD : k === "D" ? g.r.dodgeCD : a.skills[k].cd, v = left ? (left < 1 ? left.toFixed(1) : String(Math.ceil(left))) : "";
    if (b.dataset.v !== v) { if (!v && b.dataset.v) { b.animate([{ boxShadow: `0 0 0 3px ${a.color}` }, { boxShadow: "0 0 0 14px transparent" }], { duration: 420 }); if ("QER".includes(k) && live) play("ready", k === "R" ? 1 : 0.6); } b.dataset.v = v; b.classList.toggle("cool", !!left); b.querySelector("em")!.textContent = v; }
    b.style.setProperty("--cd", String(1 - Math.min(1, left / max))); b.classList.toggle("armed", c.aim === k); b.classList.toggle("lock", !!p.t.mute);
  }
  el("cancel").hidden = !(touch && c.aim); el("help").hidden = touch || !!document.pointerLockElement || !!p.dead || !c.active;
  document.querySelector<HTMLElement>("[data-k=F]")!.hidden = !pick || g.r.quick || !!p.dead; void eye;
}
export function board(g: Game, id: number) {
  const row = (t: number) => g.ps.filter((q) => q.team === t).map((q) => `<tr class="${q.id === id ? "me" : ""}"><td><i style="background:${agents[q.a].color}"></i>${agents[q.a].name}${q.bot ? " <small>AI</small>" : ""}</td><td>${q.kills}</td><td>${q.score}</td><td class="mods">${q.mods.map((m) => icon(shop[m].icon)).join("")}</td></tr>`).join("");
  const me = g.ps[id].team; return `<table><tr><th>我方　${g.scores[me]}</th><th>擊倒</th><th>交付</th><th>改裝</th></tr>${row(me)}<tr><th class="foe">敵方　${g.scores[1 - me]}</th><th></th><th></th><th></th></tr>${row(1 - me)}</table>`;
}
