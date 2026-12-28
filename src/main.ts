import "./ui/style.css";
import { agents } from "./config/agents";
import { rules, sprint, Rules } from "./config/rules";
import { coreRules, formats } from "./config/core";
import { levels } from "./config/ai";
import { clean, esc, level, load, save, settle } from "./career/profile";
import { stages, stageRules, starsOf } from "./career/stages";
import { bindTabs, clock, report } from "./ui/report";
import { bindCareer, bindRank, careerHtml, rankHtml } from "./ui/career";
import { foeElo, Kind, kindName, RANK_SIZE, seatElo } from "./career/ranked";
import { BUILD, latest } from "./net/version";
import { Lesson } from "./career/lesson";
import { drawLesson, lessonDone } from "./ui/lesson";
import { Range, tidy as tidyRange } from "./career/range";
import { drawRange, mark as record, rangeHtml } from "./ui/range";
import * as audit from "./career/audit";
import { concede, deserted, drop, keep, kept, mark, unmark } from "./career/pause";
import { chip, isCore, isRank, rankedHtml, heldHtml, joinHtml, modeOf, rail, recent, remember, roomHtml, seg, setRole, setupText, sheet, soloHtml } from "./ui/lobby";
import { Game } from "./core/game";
import { quickBuy, shopping } from "./core/core";
import { hit } from "./core/hit";
import { dist3, angle, wrap } from "./core/model";
import { crowd } from "./core/mirage";
import { surface } from "./core/world";
import { coreSetup } from "./config/core";
import { mapName, MapName, useMap } from "./config/maps";
import { files } from "./render/assets";
import { hideLoading, Item, loading } from "./ui/loading";
import { View, quality } from "./render/view";
import { Save, saveMode } from "./render/thrift";
import { Control, touch } from "./input/control";
import { el, hud, board } from "./ui/hud";
import { icon } from "./ui/icons";
import { unlock, play, voice, ambience, mute, tap, bounce } from "./audio/sfx";
import type { Party, Room, Setup, State } from "./net/room";
import { Highlights } from "./ui/highlights";
import { Tape } from "./replay/tape";
import { Director } from "./replay/director";
if (touch) document.body.classList.add("touch");
const safe = document.createElement("div"); safe.style.cssText = "position:fixed;visibility:hidden;padding-left:env(safe-area-inset-left,0px)"; document.body.append(safe);
const inset = () => document.documentElement.style.setProperty("--safe-l", getComputedStyle(safe).paddingLeft); inset(); addEventListener("resize", inset);
const world = el("world") as HTMLCanvasElement, panel = el("panel") as HTMLDialogElement, r: Rules = { ...rules };
let lost = false, holding = false;
let hero = Number(localStorage.yhHero ?? 0) % agents.length || 0, g = new Game({ ...rules, bots: 0, size: 1 }, [hero]), id = 0, lobby = true, modal = "", room: Room | undefined, ended = false, phase = "", acc = 0, last = performance.now(), showFPS = false, frames = 0, since = last, stepped = 0;
if (!document.createElement("canvas").getContext("webgl2")) { el("loading").textContent = "這個瀏覽器無法顯示 3D。請開啟硬體加速，或改用新版 Chrome、Safari、Edge。"; throw new Error("WebGL2 unavailable"); }
const view = new View(world, el("overlay") as HTMLCanvasElement), ctl = new Control(world, toggle), gaitSum = new Map<number, number>();
/** 本場需要的素材：場地、全部特務，以及自己的第一人稱雙手 */
const wants = (map: MapName, list: number[], own: number): Item[] => [{ path: "maps/" + files[map], label: mapName[map], must: true }, ...[...new Set(list)].map((a) => ({ path: "agents/" + a, label: agents[a].name, must: a === own })), { path: `agents/${own}_fp`, label: agents[own].name + "的武器", must: true }, { path: "props/props", label: "特效模型", must: true }, ...(street(list) ? [{ path: "props/props_street", label: "街區特效模型", must: true }] : [])];
/** 有街區特務上場時才下載他們的道具 */
const street = (l: number[]) => l.some((a) => a > 12);
/** 大廳閒置時在背景預載：先抓選定賽制的場地，再抓目前與最近選過的幾位特務，不把三十位全部抓完。急件進來時會自動讓出頻寬 */
let preload = 0;
async function idle() {
  const me = ++preload; if ((navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData) return;
  const go = (p: Promise<unknown>) => p.catch(() => {}); await go(view.stock(r.map, 6)); for (const a of new Set([hero, ...recent()])) { if (me !== preload || !lobby) return; await go(view.manager.get("agents/" + a, 7)); }
  if (me === preload && lobby) await go(view.stock(r.map === "citadel" ? "forge" : r.map === "forge" ? "citadel" : "forge", 8));
}
/** 大廳背景使用選定賽制的場地，下載一次兩邊都用得到 */
const scene = () => { if (lobby) { useMap(r.map); void view.field(r.map, 4).catch(() => {}); } };
async function boot() {
  for (const k of ["ranked", "solo", "range", "create", "join", "preview"]) (el(k) as HTMLButtonElement).disabled = true;
  const list = wants(r.map, [hero], hero); await loading(view.manager.depot, "準備大廳", list, async (tell) => { tell("建立場地", 0.1); await view.field(r.map, 0); await view.manager.loadProps(2, street([hero])); await view.stagePrep([{ id: 0, a: hero }], hero, tell); });
  for (const k of ["ranked", "solo", "range", "create", "join", "preview"]) (el(k) as HTMLButtonElement).disabled = false; hideLoading(); void idle(); if (!profile.name) naming(); judge(); offerLesson(); void post(); void inspectVersion(); cloudSave(); tieFront();
}
/** 第一次進入必須取名；多人房名牌與排名都會用到 */
function naming() {
  show("naming", "輸入暱稱", `<p>多人房與排名會顯示這個名字，之後可在生涯頁修改。每場對戰數據會隨暱稱上傳，用於排名、平衡與抓錯。</p><form id="who"><label>暱稱<input id="alias" maxlength="12" autocomplete="nickname" enterkeyhint="done" placeholder="1 至 12 個字"></label><p id="warn" role="alert"></p><button class="primary">確定</button><button type="button" id="gdoor">已有進度，用 Google 登入</button></form>`, false);
  const box = el("alias") as HTMLInputElement; if (!touch) box.focus();
  el("who").onsubmit = (e) => { e.preventDefault(); const n = clean(box.value); if (!n) { el("warn").textContent = "請輸入暱稱。"; box.focus(); return; } profile.name = n; save(profile); card(); close(); offerLesson(); cloudSave(); };
  void account().then((a) => { const b = document.getElementById("gdoor") as HTMLButtonElement | null; if (b) void a.door(b, el("warn"), () => { if (modal === "naming") close(); card(); el("tie").hidden = tied(); offerLesson(); }); }).catch(() => {});
}
/** 顯示卡被系統收回（手機切換程式或記憶體不足）時說明狀況，恢復後重新整理場景 */
world.addEventListener("webglcontextlost", (e) => { e.preventDefault(); lost = true; el("boot").hidden = false; el("boot").style.opacity = "1"; el("goal").textContent = "顯示卡暫停"; el("steps").innerHTML = ""; el("loading").textContent = "系統收回了顯示記憶體。若五秒內沒有恢復，請重新載入，並在設定改用「流暢」畫質。"; const b = el("retry") as HTMLButtonElement; b.hidden = false; b.textContent = "重新載入"; b.onclick = () => location.reload(); });
world.addEventListener("webglcontextrestored", () => { lost = false; (el("retry") as HTMLButtonElement).textContent = "重新嘗試"; view.renderer.shadowMap.needsUpdate = true; hideLoading(); });
addEventListener("pointerdown", () => { try { unlock(); } catch {} });
document.addEventListener("click", (e) => { if ((e.target as Element)?.closest?.("button")) play("ui", 0.6); });
function choose(i: number) {
  hero = i; localStorage.yhHero = i; if (started) remember(i); view.preview = 0; g = new Game({ ...r, bots: 0, size: 1 }, [i]); const a = agents[i]; if (started) { void view.manager.get("agents/" + i, 3).catch(() => {}); void view.manager.get(`agents/${i}_fp`, 4).then(() => view.pre(i)).catch(() => {}); }
  document.documentElement.style.setProperty("--tone", a.color); el("title").innerHTML = `<i>${icon("A" + i)}</i><div><b>${a.name}</b><span>${a.role}　${a.passive}</span></div>`;
}
let started = false;
el("preview").onclick = () => { unlock(); if (lobby) { view.preview = 2.4; play("ult_" + hero); setTimeout(() => lobby && play(`cast_${hero}R`), agents[hero].skills.R.wind * 1000); } };
const profile = load();
const director = new Director(); let endAt = 0, bannerOf: unknown;
let stage = -1, tape = new Tape(0), show_: Highlights | undefined;
type Custom = Pick<Rules, "rounds" | "duration" | "prep" | "respawn" | "gold" | "quick">;
const own: Custom = { rounds: 3, duration: 120, prep: 8, respawn: 4, gold: 200, quick: true, ...(() => { try { return JSON.parse(localStorage.yhCustom ?? "{}"); } catch { return {}; } })() };
/** 依賽制產生規則。只有排位賽（std）計入積分與勝率，其餘都是練習。 */
/** 舊版三種難度對應到現在的階級 */
const OLD = [1, 3, 4];
const setup: Setup = { mode: "core4", size: 5, ai: 2 };
const tidy = (s: Setup): Setup => ({ mode: modeOf(s.mode).id, size: isRank(s.mode) ? RANK_SIZE : Math.max(s.mode === "classic" ? 3 : 1, Math.min(5, Math.round(+s.size) || 5)), ai: Math.max(0, Math.min(levels.length - 1, Math.round(+s.ai) || 0)) });
const rulesOf = (s: Setup): Rules => ({ ...rules, ...(isCore(s.mode) ? { ...coreRules, ...formats[s.mode === "core6" ? "core6" : "core4"], ...coreSetup(s.size) } : s.mode === "quick" || s.mode === "rankloot" ? sprint : s.mode === "custom" ? own : {}), std: isRank(s.mode), size: s.size, bots: s.size * 2 - 1, ai: s.ai });
const noteOf = (s: Setup) => { const x = rulesOf(s); return x.core ? `${mapName[x.map]}${s.size > 3 ? "（大型）" : ""}。安裝 ${x.plant} 秒，拆除 ${x.defuse} 秒，引爆倒數 ${x.fuse} 秒，大招 ${x.win > 4 ? "3 或 4" : "2 或 3"} 點。${levels[s.ai].note}。` : `${x.rounds * 2} 局，每局 ${x.duration} 秒，最長約 ${Math.ceil((x.rounds * 2 * (x.duration + x.prep + x.break)) / 60)} 分鐘。${levels[s.ai].note}。`; };
function apply(next: Partial<Setup> = {}) {
  Object.assign(setup, tidy({ ...setup, ...next })); Object.assign(r, rulesOf(setup)); localStorage.yhMode = JSON.stringify([setup.mode, setup.size, setup.ai, levels.length]); el("soloNote").textContent = setupText(setup); if (started) { scene(); void idle(); }
}
try { const [mode, size, ai, of] = JSON.parse(localStorage.yhMode ?? "[]"); if (mode) Object.assign(setup, tidy({ mode, size, ai: of >= 8 ? ai : OLD[ai] ?? 2 })); if (isRank(setup.mode)) setup.mode = "core4"; } catch {}
for (const [k, i] of [["ranked", "rank"], ["solo", "solo"], ["range", "range"], ["create", "create"], ["join", "join"], ["agents", "agents"], ["career", "career"], ["rank", "rank"], ["options", "gear"]]) el(k).insertAdjacentHTML("afterbegin", icon(i)); el("options").insertAdjacentHTML("beforeend", "<span>設定</span>");
const card = () => { el("me").innerHTML = chip(profile, level(profile.xp).n); const k = kept(); el("ranked").classList.toggle("held", !!k); el("rankNote").textContent = k ? `未完成　${standing(k.game)}，點此繼續` : "5 對 5　依積分混搭隊友與對手"; };
/** 未完成對戰的一行摘要 */
const standing = (x: Game) => `${x.r.core ? "核心死鬥" : "奪寶"}　${x.scores[x.ps[0].team]}：${x.scores[1 - x.ps[0].team]}`;
apply(); choose(hero); card(); started = true; void boot();
function customize() {
  const f: [keyof Custom, string, number, number, number, (v: number) => string][] = [["duration", "每局時間", 30, 600, 10, (v) => (v < 60 ? v + " 秒" : clock(v))], ["rounds", "回合數", 1, 15, 1, (v) => `${v} 回合（${v * 2} 局）`], ["prep", "備戰時間", 3, 60, 1, (v) => v + " 秒"], ["respawn", "復活時間", 1, 30, 1, (v) => v + " 秒"], ["gold", "起始金幣", 0, 2000, 50, (v) => v + " G"]], v: Custom = { ...own };
  show("custom", "時間與回合", f.map(([k, n, a, b, s, t]) => `<label>${n}<output id="o${k}">${t(+v[k])}</output><input type="range" id="c${k}" min="${a}" max="${b}" step="${s}" value="${+v[k]}"></label>`).join("") + `<label>攻方陣亡<select id="cquick"><option value="1">可復活</option><option value="0" ${v.quick ? "" : "selected"}>每局一條命</option></select></label><p id="len"></p><button class="primary" id="use">套用自訂</button>`);
  const len = () => (el("len").textContent = `一回合是雙方各攻守一次。全場最長約 ${Math.ceil((v.rounds * 2 * (v.duration + v.prep + 4)) / 60)} 分鐘。`); len();
  for (const [k, , , , , t] of f) el("c" + k).oninput = (e) => { Object.assign(v, { [k]: +(e.target as HTMLInputElement).value }); el("o" + k).textContent = t(+v[k]); len(); };
  el("cquick").onchange = (e) => (v.quick = (e.target as HTMLSelectElement).value === "1"); el("use").onclick = () => { Object.assign(own, v); localStorage.yhCustom = JSON.stringify(own); apply({ mode: "custom" }); if (party?.host) party.setup({ ...setup }); soloPage(); };
}
/** 整頁介面：上方返回列，內容可捲動。重畫時保留捲動位置 */
function page(k: string, title: string, body: string, back: () => void = close) {
  const same = modal === k, was = same ? [...panel.querySelectorAll(".stack, .body")].map((x) => x.scrollTop) : []; modal = k; ctl.reset(); ctl.active = false; document.exitPointerLock?.(); panel.className = "page " + k;
  panel.innerHTML = `<header class="head"><button id="back" aria-label="返回">${icon("back")}<span>${k === "room" ? "離開" : "返回"}</span></button><h2>${title}</h2></header><div class="body">${body}</div>`; el("back").onclick = back; if (!panel.open) panel.showModal();
  [...panel.querySelectorAll(".stack, .body")].forEach((x, i) => (x.scrollTop = was[i] ?? 0)); if (!same) panel.querySelector(".body")!.scrollTop = 0;
}
const on = (key: string, f: (v: string, b: HTMLElement) => void) => panel.querySelectorAll<HTMLElement>(`[data-${key}]`).forEach((b) => (b.onclick = () => f(b.dataset[key]!, b)));
function soloPage() {
  page("solo", "單機練習", soloHtml(setup, hero, noteOf(setup)) + '<footer><button id="relearn">新手導引</button><button id="launch" class="primary">開始對戰</button></footer>'); el("relearn").onclick = () => { unlock(); full(); runLesson(); };
  on("mode", (v) => { apply({ mode: v }); soloPage(); }); on("size", (v) => { apply({ size: +v }); soloPage(); }); on("ai", (v) => { apply({ ai: +v }); soloPage(); }); on("hero", (v) => { choose(+v); soloPage(); }); on("role", (v) => { setRole(v); soloPage(); }); on("more", () => intel(hero, soloPage));
  const t = document.getElementById("tune"); if (t) t.onclick = customize;
  el("launch").onclick = () => { unlock(); full(); begin(new Game({ ...r, seed: Math.floor(Math.random() * 1e6) }, [hero])); };
}
/** 排位賽：賽制固定，依本人積分配出兩隊 */
let kind: Kind = localStorage.yhKind === "loot" ? "loot" : "core";
function rankedPage() {
  const k = kept(); if (k) return heldPage(k.game, k.at, k.tag);
  page("ranked solo", "排位賽", rankedHtml(profile, kind, hero) + `<footer><button id="launch" class="primary">開始${kindName[kind]}排位</button></footer>`);
  on("kind", (v) => { kind = v === "loot" ? "loot" : "core"; localStorage.yhKind = kind; rankedPage(); }); on("hero", (v) => { choose(+v); rankedPage(); }); on("role", (v) => { setRole(v); rankedPage(); }); on("more", () => intel(hero, rankedPage));
  el("launch").onclick = () => { unlock(); full(); runRanked(); };
}
/** 有未完成的排位時，先繼續或放棄，才能開下一場 */
function heldPage(x: Game, at: number, n: number) {
  page("ranked held", "排位賽", heldHtml(x, at) + '<footer><button id="giveup">放棄，計為落敗</button><button id="launch" class="primary">繼續對戰</button></footer>');
  el("launch").onclick = () => { unlock(); full(); choose(x.ps[0].a); tag = n; audit.resumed(n); begin(x, undefined, -1, true); };
  el("giveup").onclick = () => {
    show("giveup", "放棄這場排位？", `<p>${standing(x)}。放棄會以落敗結算並扣除積分，無法復原。</p><button id="sure" class="danger">放棄並計為落敗</button><button id="stay" class="primary">返回</button>`, false); el("stay").onclick = rankedPage;
    el("sure").onclick = () => { const o = settle(profile, concede(x), 0, { mode: `排位 ${x.r.core ? "死鬥" : "奪寶"}（放棄）`, online: false }); save(profile); audit.end(n, x, 0, o, true); drop(); card(); void sync(false); show("gone", "已放棄", `<p>${x.r.core ? "死鬥" : "奪寶"}積分 ${o.rank?.rating}（${o.dr}）</p>`); el("close").onclick = rankedPage; };
  };
}
/** 新手導引：單人場地，標靶不會真的打你。看過、跳過都記在這台裝置，之後可從單機練習或設定重看 */
let lesson: Lesson | undefined;
function runLesson() { localStorage.yhLesson = "1"; const x = new Game({ ...rulesOf({ mode: "core4", size: 1, ai: 0 }), seed: Math.floor(Math.random() * 1e6) }, [hero, 0], 2); lesson = new Lesson(x); void begin(x); }
/** 練習場：大廳與場內共用同一頁設定。只換模式時原地重新佈置，換特務才重新載入 */
let range: Range | undefined, drillSet = tidyRange((() => { try { return JSON.parse(localStorage.yhRange ?? "{}"); } catch { return {}; } })());
function rangePage() {
  const live = !lobby && !!range, s = drillSet, set = (n: Partial<typeof s>) => { drillSet = tidyRange({ ...s, ...n }); localStorage.yhRange = JSON.stringify(drillSet); rangePage(); };
  const go = () => { unlock(); if (live && range!.me.a === hero && range!.g.ps[1].a === drillSet.dummy) { range!.s = drillSet; range!.setup(); close(); aimHome(); view.prev.clear(); return; } if (!live) full(); range = Range.make(hero, drillSet, Math.floor(Math.random() * 1e6)); void begin(range.g); };
  page("range solo", live ? "練習設定" : "練習場", rangeHtml(s, hero) + `<footer>${live ? home : ""}<button id="launch" class="primary">${live ? "套用並繼續" : "開始練習"}</button></footer>`, close);
  on("drill", (v) => set({ mode: v as typeof s.mode })); for (const [k, f] of [["route", "route"], ["far", "far"], ["num", s.mode === "duel" ? "foes" : "n"], ["pace", "pace"], ["ai", "ai"], ["armor", "armor"], ["weapon", "weapon"]] as const) on(k, (v) => set({ [f]: +v }));
  panel.querySelectorAll<HTMLInputElement>("[data-flag]").forEach((b) => (b.onchange = () => set({ [b.dataset.flag!]: b.checked }))); (el("rdummy") as HTMLSelectElement).onchange = (e) => set({ dummy: +(e.target as HTMLSelectElement).value });
  (el("rhero") as HTMLSelectElement).onchange = (e) => { const v = +(e.target as HTMLSelectElement).value; if (live) { hero = v; localStorage.yhHero = v; remember(v); } else choose(v); rangePage(); }; el("launch").onclick = go;
}
el("range").onclick = () => { unlock(); rangePage(); }; el("tune2").onclick = () => { if (range && !ended && !holding) rangePage(); };
const redo = () => { if (range && !ended && !modal && !holding) { range.setup(); aimHome(); view.prev.clear(); play("ui", 0.6); } }; el("again2").onclick = redo; if (!touch) { el("tune2").textContent += "　T"; el("again2").textContent += "　G"; }
addEventListener("keydown", (e) => { if (e.repeat || !range || lobby) return; if (e.code === "KeyG") redo(); else if (e.code === "KeyT") { if (modal === "range solo") close(); else if (!modal) rangePage(); } });
const hop = () => { if (!lesson || ended || modal || holding) return; lesson.next(); play("ui", 0.6); if (lesson.over) taught(); };
addEventListener("keydown", (e) => { if (e.code === "KeyN" && !e.repeat) hop(); });
function offerLesson() { if (localStorage.yhLesson || profile.all.g || modal) return; show("lesson", "第一次來？", '<p>花兩分鐘跟著做一遍，學會移動、攻擊、格擋、技能與安裝核心。</p><button id="teach" class="primary">開始新手導引</button><button id="later">先跳過</button>', false); el("teach").onclick = () => { unlock(); full(); runLesson(); }; el("later").onclick = () => { localStorage.yhLesson = "0"; close(); }; }
function taught() { ended = true; ctl.active = false; ctl.reset(); drawLesson(lesson, () => {}); document.exitPointerLock?.(); play("bank", 1); show("taught", "導引完成", lessonDone + home, false); el("first").onclick = () => { apply({ mode: "core4", size: 5, ai: 0 }); begin(new Game({ ...rulesOf(setup), seed: Math.floor(Math.random() * 1e6) }, [hero])); }; }
/** 強制更新：網站有新版時，大廳立刻重新整理；對戰中等這場打完。過期的頁面不能開排位 */
let newest = 0; const old = () => newest > BUILD;
function renew() {
  let n = 0; try { const s = JSON.parse(sessionStorage.yhRenew ?? "null"); n = s?.b === newest ? s.n : 0; sessionStorage.yhRenew = JSON.stringify({ b: newest, n: n + 1 }); } catch {}
  if (n < 3) { const u = new URL(location.href); u.searchParams.set("v", `${newest}.${n}`); location.replace(u.href); return; }
  show("renew", "有新版本", '<p>新版正在部署，請稍候再重新整理。舊版不能開始排位，成績也不會上榜。</p><button id="reload" class="primary">重新整理</button>', false); el("reload").onclick = () => { try { sessionStorage.removeItem("yhRenew"); } catch {} renew(); };
}
async function inspectVersion() { const v = await latest(); if (v > newest) newest = v; if (old() && lobby && !holding && !party && modal !== "renew") renew(); }
setInterval(() => void inspectVersion(), 60000); document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") void inspectVersion(); });
function runRanked() {
  if (old()) return renew();
  if (!human()) { pulse.fake++; return; } const x = rulesOf({ mode: "rank" + kind, size: RANK_SIZE, ai: 2 }), me = profile.rank[kind].rating; begin(new Game({ ...x, seed: Math.floor(Math.random() * 1e6), elo: seatElo([me, ...Array(RANK_SIZE * 2 - 1).fill(0)]) }, [hero])); }
/** 單機排位進行中：定時、換階段、切到背景與關閉分頁時存進度 */
const store = () => { if (!lobby && !ended && !room && g.r.std) keep(g, tag); };
/** 對戰記錄：目前這場的編號、幀數統計與程式錯誤 */
let tag = 0; const pulse = { n: 0, t: 0, err: [] as string[], hand: 0, fake: 0 };
/** 只接受真人的操作：腳本產生的按鍵與點擊一律擋下並計數；開始排位前必須剛有過真的點擊或按鍵 */
let touched = -1e9; const trace = new audit.Trace();
for (const k of ["click", "keydown", "keyup", "pointerdown", "pointermove", "pointerup", "mousemove", "touchstart"]) addEventListener(k, (e) => {
  if (e.isTrusted) { pulse.hand++; if (k !== "pointermove" && k !== "mousemove") touched = performance.now(); } else if (!import.meta.env.DEV) { pulse.fake++; e.stopImmediatePropagation(); e.preventDefault(); }
}, { capture: true, passive: false });
const human = () => import.meta.env.DEV || performance.now() - touched < 4000;
addEventListener("error", (e) => { if (e.message) pulse.err.push(e.message); }); addEventListener("unhandledrejection", (e) => { const m = String(e.reason?.message ?? e.reason); if (!/permission|network|fetch|timeout|逾時|pointer lock|play\(\)/i.test(m)) pulse.err.push(m); });
/** 上傳尚未送出的紀錄。規則還沒開放或離線時留在本機，下次再送 */
let posting = false;
async function post() { if (posting || !profile.name) return; const l = audit.pending(); if (!l.length) return; posting = true; try { audit.sent(await (await import("./net/cloud")).putLogs(l)); } catch {} posting = false; }
/** 房間排位：開打後持續留下記號，打完才清除。房主離開時其他人作廢，不留記號 */
let voided = false; const sworn = () => !!room && !lobby && !ended && !holding && !voided && g.r.std;
// 關閉分頁時 pagehide 之後還會收到一次 visibilitychange，離開的標記不能被蓋掉
let shut = false; const vow = () => { if (sworn()) mark(g, id, shut, tag); };
setInterval(vow, 5000); addEventListener("pagehide", () => { shut = true; vow(); }); addEventListener("pageshow", () => { shut = false; vow(); }); document.addEventListener("visibilitychange", () => vow());
/** 結算上次中途離開的房間排位 */
function judge(force = false) {
  const a = deserted(Date.now(), force); if (!a) return; if (a === "wait") { setTimeout(() => { if (lobby) judge(); }, 21000); return; }
  const o = settle(profile, a.game, a.id, { mode: `排位 ${a.game.r.core ? "死鬥" : "奪寶"}${a.quit ? "（中途離開）" : ""}`, online: true }); save(profile); audit.end(a.tag, a.game, a.id, o, a.quit); card(); void sync(false); if (modal) return;
  show("left", a.quit ? "上一場排位計為落敗" : "上一場排位已結算", `<p>${a.quit ? "你在房間排位中途離開。" : ""}${a.game.r.core ? "死鬥" : "奪寶"}積分 ${o.rank?.rating}（${o.dr > 0 ? "+" : ""}${o.dr}）</p>`);
}
addEventListener("pagehide", store); document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") store(); });
const full = () => { if (touch) document.documentElement.requestFullscreen?.().then(() => (screen.orientation as unknown as { lock?: (s: string) => Promise<void> }).lock?.("landscape")).catch(() => {}); };
/** 特務資料：大廳可直接換人；對戰中列出場上特務 */
let view_ = 0;
function intel(a = hero, back: () => void = close) {
  const rule = lobby ? setup.mode : g.r.core ? (g.r.win > 4 ? "core6" : "core4") : "quick"; let m = rule;
  const draw = () => { view_ = a; page("intel", "特務資料", `<div class="cols"><div class="stack">${rail(a)}${lobby ? seg("rule", [["core4", "死鬥 4 勝"], ["core6", "死鬥 6 勝"], ["quick", "奪寶"]], isCore(m) ? m : "quick") + `<button id="use" class="primary" ${a === hero ? "disabled" : ""}>${a === hero ? "使用中" : "使用" + agents[a].name}</button>` : ""}</div><div class="stack">${sheet(a, isCore(m), m === "core6" ? 6 : 4)}</div></div>`, back); on("hero", (v) => { a = +v; draw(); }); on("role", (v) => { setRole(v); draw(); }); on("rule", (v) => { m = v; draw(); }); const u = document.getElementById("use"); if (u) u.onclick = () => { choose(a); draw(); }; };
  draw();
}
/** 房間：進房後才選特務、換隊、準備 */
let party: Party | undefined, more = false, state_: State | undefined;
const gate = async () => { const { connect } = await import("./net/room"), config = await fetch("./cloud460.json", { cache: "no-store" }).then((x) => x.json()); if (!config.databaseURL || !config.apiKey || !config.projectId) throw Error("多人房設定載入失敗"); return (code: string) => connect(config, code, { name: profile.name, rating: [profile.rank.core.rating, profile.rank.loot.rating], hero }, { ...setup }, { change: roomPage, begin: (n) => begin(n.game, n), closed: (why) => { party = undefined; if (!lobby && (ended || g.phase === "end")) return; if (!ended) { voided = true; if (!lobby) { unmark(); audit.cancel(tag); if (g.r.std) why += "。這場排位不計"; } } lobby ? show("closed", "房間已關閉", `<p>${why}</p>`) : show("closed", "連線中斷", `<p>${why}</p>${home}`, false); } }); };
/** 連線中按返回或逾時就作廢，晚到的房間會自動離開 */
let ticket = 0;
const enter = async (code: string) => { more = false; const me = ++ticket, go = (async () => { const p = await (await gate())(code); if (me !== ticket) { await p.leave(); return; } party = p; if (state_ && state_.code === p.code) roomPage(state_); })(); go.catch(() => {}); await Promise.race([go, new Promise<never>((_, no) => setTimeout(() => { if (me === ticket && !party) { ticket++; no(Error("連線逾時，請確認網路後再試")); } }, 25000))]); };
const exit = async () => { const p = party; party = undefined; ticket++; close(); try { await p?.leave(); } catch {} };
function roomPage(s: State) {
  if (!lobby) return; const fresh = modal !== "room"; state_ = s; if (!party) return; if (s.me && s.me.hero !== hero) choose(s.me.hero); page("room", s.host ? "你的房間" : "房間", roomHtml(s, more), () => void exit()); if (fresh) play("ready", 0.6);
  on("hero", (v) => party?.wish({ hero: +v })); on("role", (v) => { setRole(v); roomPage(state_!); }); on("team", (v) => party?.wish({ team: +v })); on("kick", (v) => party?.kick(v)); on("more", (v) => { more = +v >= 0; roomPage(state_!); });
  panel.querySelectorAll<HTMLSelectElement>("[data-set]").forEach((x) => (x.onchange = () => { const k = x.dataset.set as "mode"; const n = tidy({ ...s.setup, ...(k === "mode" ? { mode: x.value } : { [k]: +x.value }) }); apply(n); party?.setup(n); }));
  el("copy").onclick = () => { void navigator.clipboard?.writeText(s.code).then(() => (el("copy").lastChild!.textContent = "已複製")).catch(() => {}); }; el("quit").onclick = () => void exit();
  const f = document.getElementById("fire"), q = document.getElementById("ready"); if (f) f.onclick = () => { unlock(); full(); void party?.start(rulesOf(tidy(s.setup))); }; if (q) q.onclick = () => { unlock(); full(); party?.wish({ ready: !s.me?.ready }); };
}
const oops = (e: unknown) => { const s = String(e); return /admin-restricted-operation|ADMIN_ONLY_OPERATION|operation-not-allowed|configuration-not-found/.test(s) ? "Firebase 尚未開放匿名登入。" : /permission.denied/i.test(s) ? "資料庫未授權此房間，請檢查 rooms 規則。" : /network|fetch/i.test(s) ? "目前連不上伺服器。" : s.replace(/^Error: /, ""); };
el("create").onclick = async () => { unlock(); page("busy", "創立房間", '<p class="wait">建立房間中</p>', () => { ticket++; close(); }); try { await enter(""); } catch (e) { if (modal === "busy") page("busy", "創立房間", '<p class="wait" id="err"></p>'); const x = document.getElementById("err"); if (x) x.textContent = oops(e); } };
let typed = "", type = (_k: string) => {};
function joinPage(msg = "", busy = false) {
  page("join", "加入房間", joinHtml(typed, busy ? "連線中" : msg, busy), () => { ticket++; close(); }); type = (k) => { if (busy) return; typed = k === "清除" ? "" : k === "退格" ? typed.slice(0, -1) : (typed + k).slice(0, 4); if (typed.length < 4) return joinPage(); joinPage("", true); const code = typed; enter(code).catch((e) => { typed = ""; if (modal === "join") joinPage(oops(e)); }); }; on("key", (k) => type(k));
}
el("join").onclick = () => { unlock(); typed = ""; joinPage(); };
addEventListener("keydown", (e) => { if (modal !== "join") return; if (/^\d$/.test(e.key)) type(e.key); else if (e.key === "Backspace") type("退格"); });
addEventListener("paste", (e) => { if (modal !== "join") return; const m = e.clipboardData?.getData("text").match(/\d{4}/); if (m) { typed = m[0].slice(0, 3); type(m[0][3]); } });
el("agents").onclick = el("swap").onclick = () => intel(); el("solo").onclick = () => { unlock(); if (isRank(setup.mode)) apply({ mode: "core4" }); soloPage(); }; el("ranked").onclick = () => { unlock(); rankedPage(); };
function career(on = 0) { page("career", "生涯", careerHtml(profile, on), () => { close(); card(); el("tie").hidden = tied(); }); bindCareer(panel, profile, runStage, cloudSave); void account().then((a) => a.mount()); }
/** 帳號與雲端存檔：綁過 Google 的裝置在進大廳、打完、回到分頁時同步 */
let ready_: Promise<typeof import("./ui/account")> | undefined;
const account = () => (ready_ ??= import("./ui/account").then((a) => { a.setup({
  profile, free: () => lobby && !holding && !party && ["", "career", "naming"].includes(modal), changed: () => { card(); el("tie").hidden = tied(); if (modal === "career" || modal === "ask") { close(); career(); } },
  ask: (title, body, ids) => new Promise((ok) => { const was = modal; show("ask", title, body, false); for (const i of ids) el(i).onclick = () => { close(); if (was === "career") career(); else if (was === "naming" && !profile.name && i !== "cloud") naming(); ok(i); }; }),
}); return a; }).catch((e) => { ready_ = undefined; throw e; }));
const tieFront = () => void account().then((a) => a.front(el("tie") as HTMLButtonElement, el("tieNote"))).catch(() => {});
const tied = () => { try { return localStorage.yhGoogle === "1"; } catch { return false; } }, cloudSave = () => { if (tied()) void account().then((a) => a.sync()).catch(() => {}); };
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && started && lobby) cloudSave(); });
el("career").onclick = el("me").onclick = () => career(); el("rank").onclick = () => { page("rank", "排行榜", rankHtml(profile)); bindRank(panel, profile); };
/** 關卡：指定隊友與敵人，未指定者由 AI 補位 */
function runStage(i: number) { unlock(); const s = stages[i], h = Array.from({ length: s.size * 2 }, (_, j) => (j === 0 ? hero : (j % 2 ? s.foes?.[(j - 1) / 2] : s.allies?.[j / 2 - 1]) ?? -1)); begin(new Game({ ...stageRules(s), seed: Math.floor(Math.random() * 1e6) }, h, 1), undefined, i); }
function lock() { if (!touch && !document.pointerLockElement) try { (world.requestPointerLock() as unknown as Promise<void>)?.catch?.(() => {}); } catch {} }
function close() { panel.close(); const was = modal; modal = ""; ctl.active = !lobby && !ended; ctl.reset(); if (ctl.active && was !== "Tab") lock(); }
panel.oncancel = (e) => { e.preventDefault(); if (!ended && !stuck()) close(); };
const stuck = () => ["naming", "room", "closed", "ask"].includes(modal);
function show(k: string, title: string, body: string, can = true) {
  modal = k; ctl.reset(); ctl.active = false; document.exitPointerLock?.(); panel.className = ""; panel.scrollTop = 0;
  panel.innerHTML = `<h2>${title}</h2>${body}${can ? '<button id="close">返回</button>' : ""}`; if (can) el("close").onclick = close; if (!panel.open) panel.showModal();
}
const home = '<button onclick="location.reload()">回到大廳</button>';
function settings(k: string, title: string, extra = "") {
  const q = ["流暢", "均衡", "精緻"];
  show(k, title, `<label>畫質<select id="sq" ${view.thrift.level ? "data-saving" : ""}>${q.map((n, i) => `<option value="${i}" ${quality() === i ? "selected" : ""}>${n}</option>`).join("")}</select></label><label>節能<select id="sv">${[["auto", "自動" + (saveMode() === "auto" && view.thrift.level ? `（目前第 ${view.thrift.level} 級）` : "")], ["max", "最省，極慢裝置"], ["off", "關閉"]].map(([v, n]) => `<option value="${v}" ${saveMode() === v ? "selected" : ""}>${n}</option>`).join("")}</select></label><label>視角靈敏度<input id="ss" type="range" min="0.3" max="2.5" step="0.05" value="${ctl.sens}"></label><label>鏡頭晃動<input id="sm" type="range" min="0" max="1.2" step="0.1" value="${view.kin.amount}"></label><label>輔助瞄準<select id="sa">${["關閉", "標準", "強力"].map((n, i) => `<option value="${i}" ${ctl.assist === i ? "selected" : ""}>${n}</option>`).join("")}</select></label>
<dl>${touch ? "<dt>左側</dt><dd>拖曳移動，推到底收武衝刺</dd><dt>右側</dt><dd>拖曳轉向；按住技能可拖曳瞄準，移到取消圈放棄</dd>" : "<dt>WASD　滑鼠</dt><dd>移動與瞄準，反向鍵急停</dd><dt>左鍵　右鍵</dt><dd>普攻　格擋金光攻擊</dd><dt>空白　Shift</dt><dd>跳躍　閃避</dd><dt>Q　E　R</dt><dd>按住預覽落點，放開施放，右鍵取消</dd><dt>F　Tab</dt><dd>拾取，核心死鬥中長按安裝或拆除　戰況</dd><dt>1 至 5</dt><dd>採買裝備，6 為一鍵採買</dd><dt>H</dt><dd>技能與數值</dd>"}</dl>${lobby ? '<button id="relearn">新手導引</button>' : ""}<button id="fps">${showFPS ? "隱藏" : "顯示"}幀率</button><button id="snd">音效開關</button>${extra}`);
  (el("sq") as HTMLSelectElement).onchange = (e) => { localStorage.yhQuality = (e.target as HTMLSelectElement).value; view.resize(); };
  el("sv").onchange = (e) => { const v = (e.target as HTMLSelectElement).value as Save; localStorage.yhSave = v; view.thrift.set(v); view.settle(); };
  el("ss").oninput = (e) => (localStorage.yhSens = ctl.sens = +(e.target as HTMLInputElement).value); el("sm").oninput = (e) => (localStorage.yhMotion = view.kin.amount = +(e.target as HTMLInputElement).value);
  el("sa").onchange = (e) => { ctl.assist = +(e.target as HTMLSelectElement).value; localStorage.yhAim = ctl.assist; };
  const again = document.getElementById("relearn"); if (again) again.onclick = () => { unlock(); full(); runLesson(); };
  el("fps").onclick = () => { showFPS = !showFPS; el("perf").textContent = ""; el("fps").textContent = (showFPS ? "隱藏" : "顯示") + "幀率"; }; el("snd").onclick = () => (el("snd").textContent = mute() ? "開啟音效" : "關閉音效");
}
function toggle(k: string, on = true) {
  if (ended || stuck()) return;
  if (k === "H") { if (lobby) return; if (modal === "intel") close(); else if (!modal) intel(g.ps[id].a); return; }
  if (k === "Tab") { if (lobby) return; if (on && !modal) { modal = "Tab"; panel.className = "large"; panel.innerHTML = board(g, id); panel.show(); } else if (modal === "Tab" && (!on || touch)) close(); return; }
  if (modal === k || (modal && k === "Escape")) return close();
  if (k === "Escape" && !lobby) { const held = !room && g.r.std; store(); settings(k, room ? "選單" : "暫停", (held ? "<p>進度已存在這台裝置，回到大廳後可從排位賽繼續。</p>" : "") + (sworn() ? `<p>現在離開會計為落敗並扣除積分。${room!.host ? "你是房主，離開後房間會關閉，其他人這場不計。" : ""}</p>${home.replace("回到大廳", "離開，計為落敗").replace("<button", '<button class="danger"')}` : home)); }
}
el("options").onclick = () => settings("options", "設定"); panel.addEventListener("click", () => { if (modal === "Tab") close(); });
el("board").onclick = () => toggle("Tab", modal !== "Tab"); el("menu").onclick = () => toggle("Escape"); el("intel").onclick = () => toggle("H");
document.addEventListener("pointerlockchange", () => { if (!document.pointerLockElement && ctl.active && !modal && !ended && !touch) toggle("Escape"); });
addEventListener("keydown", (e) => { const n = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5"].indexOf(e.code); if (!lobby && g.r.core && shopping(g, g.ps[id])) { if (n >= 0) { ctl.buy = n; play("buy"); return; } if (e.code === "Digit6") { quickBuy.forEach((i) => (ctl.buy = i)); play("buy"); return; } } if (n >= 0 && !lobby && g.phase === "prep" && g.ps[id].offer[n] >= 0) { ctl.buy = n; play("pick"); } });
el("go").onclick = () => { if (!room && g.phase === "prep") g.time = Math.min(g.time, g.r.core ? 1 : 0); };
async function begin(game: Game, net?: Room, at = -1, back = false) {
  const own = game.ps[net?.id ?? 0].a; holding = true; voided = false; judge(true); const from = performance.now(); if (!back) tag = 0; if (lesson?.g !== game) { lesson = undefined; drawLesson(undefined, () => {}); } if (range?.g !== game) { range = undefined; drawRange(undefined); } trace.reset(); pulse.n = pulse.t = pulse.hand = pulse.fake = 0; pulse.err = []; preload++; if (panel.open) panel.close(); useMap(game.r.map);
  stage = at; endAt = 0; watch = -1; down = 0; director.reset(); direct(0); tape = new Tape(net?.id ?? 0, touch ? 3 : 2, touch ? 4 : 6);
  view.preview = 0; g = game; room = net; phase = ""; ended = false; acc = 0; view.fb.reset(); view.fb.seq = g.seq; view.prev.clear(); el("go").dataset.solo = net ? "" : "yes"; id = net?.id ?? 0; lobby = false; document.body.classList.add("playing");
  el("lobby").hidden = true; el("hud").hidden = false; modal = ""; if (panel.open) panel.close(); ctl.active = false; ctl.reset(); aimHome(); document.exitPointerLock?.(); store();
  if (back) { const p = g.ps[id]; if (g.phase !== "end") phase = g.phase; ctl.yaw = p.yaw; ctl.pitch = p.pitch; }
  // 全部就緒才開始計時；多人房的房主也會等自己載完再推進
  await loading(view.manager.depot, game.r.range ? "練習場" : `${mapName[game.r.map]}　${game.r.size} 對 ${game.r.size}${game.r.elo.length ? `　敵隊平均 ${Math.round(foeElo(game.r.elo, game.ps[net?.id ?? 0].team))}` : ""}`, wants(game.r.map, game.ps.map((p) => p.a), own), async (tell) => { tell("建立場地", 0.05); await view.field(game.r.map, 0); await view.manager.loadProps(0, street(game.ps.map((p) => p.a))); await view.stagePrep(game.ps, own, tell); });
  // 先在載入畫面後方畫一次完整畫面，掀開時場地與角色已全部就位
  try { view.draw(g, id, ctl, 0.0001, false, 0); } catch (e) { console.warn(e); }
  await room?.gather((a, b) => { el("boot").hidden = false; el("boot").style.opacity = "1"; el("goal").textContent = "等待其他玩家載入"; el("steps").innerHTML = ""; el("pct").textContent = `${a}／${b}`; el("loading").textContent = "全員就緒後開始採買，最多等 45 秒"; });
  acc = 0; last = performance.now(); holding = false;
  if (!back && !lesson && !range) { tag = audit.begin(g, id, { on: net ? (net.host ? "host" : "guest") : "solo", mode: stages[at] ? "關卡 " + stages[at].name : `${g.r.std ? "排位 " : ""}${g.r.core ? `核心死鬥 ${g.r.win} 勝` : "奪寶"}`, touch, load: (performance.now() - from) / 1000, pr: profile }); store(); }
  vow(); if (g.r.std) void post(); hideLoading(); view.thrift.rest(2.5); ctl.active = true; ctl.reset(); lock();
  if (back && g.phase !== "end") { show("resume", "對戰已還原", `<p>${standing(g)}，第 ${g.leg + 1} 回合。準備好再繼續。</p><button id="go2" class="primary">繼續對戰</button>`, false); el("go2").onclick = () => { unlock(); close(); }; }
}
function aimHome() { const p = g.ps[id]; ctl.yaw = g.r.core ? p.yaw : p.team ? Math.PI : 0; ctl.pitch = 0; view.kin.reset(p); }
/** 腳步聲：每名角色依實際位移與腳下材質發聲 */
function steps(dt: number) {
  const me = g.ps[watch >= 0 ? watch : id], k = view.kin;
  if (view.fpv && k.landed) voice("land", 0.4 + k.landed * 0.9); if (view.fpv && k.step !== stepped) { stepped = k.step; if (me.ground && !me.dead) voice("step_" + surface(me.x, me.z, me.y), Math.min(1, 0.45 + Math.hypot(me.vx, me.vz) * 0.055)); }
  for (const q of crowd(g)) { if (q === me || q.dead || !q.ground) continue; const v = Math.hypot(q.vx, q.vz); if (v < 3) continue; const s = (gaitSum.get(q.id) ?? 0) + (v * dt) / 1.67; gaitSum.set(q.id, s % 1); if (s >= 1) { const d = dist3(me, q); if (d < 30) voice("step_" + surface(q.x, q.z, q.y), (1 - d / 30) ** 1.4 * (q.team === me.team ? 0.4 : 1.25) * (q.a === 7 ? 0.45 : 1), Math.sin(wrap(angle(me, q) - view.yaw)), d); } }
}
/** 回合收尾：最後一殺慢動作特寫，接著是一打多、五殺、全員存活的橫幅 */
function direct(dt: number) {
  if (dt) director.watch(g); const c = dt && g.phase !== "play" && g.phase !== "prep" ? director.run(dt) : undefined, b = dt && g.phase !== "prep" && director.up && !(director.shots.length === 0 && director.at > 5) ? director.banner : undefined;
  view.cine = c; document.body.classList.toggle("cine", !!c); const box = el("banner"); if (bannerOf === b) return; bannerOf = b; box.hidden = !b; if (!b) { box.innerHTML = ""; return; }
  const p = g.ps[b.star], a = agents[p.a], ours = b.team === g.ps[id].team; box.className = ours ? "" : "foe"; box.style.setProperty("--c", a.color); box.innerHTML = `<i>${icon("A" + p.a)}</i><div><small>${ours ? "我方" : "敵方"}　${a.name}${p.name ? "　" + esc(p.name) : p.id === id ? "　你" : ""}</small><b>${b.title}</b><span>${b.sub}</span></div>`;
  play(b.kind === "ace" ? "kill_5" : b.kind === "clutch" ? "kill_4" : b.kind === "wipe" ? "kill_3" : "bank", 1); view.actors.get(p.id * 100 + p.a)?.play("Ult_Cast");
}
async function sync(host: boolean) {
  void post(); cloudSave();
  const note = (t: string) => { const n = document.getElementById("sync"); if (n) n.textContent = t; }; if (!g.r.std && !profile.name) return;
  try { const c = await import("./net/cloud"), l = await c.online(), jobs: Promise<unknown>[] = []; if (g.r.std && host) jobs.push(c.countHeroes(g, l)); if (profile.name) jobs.push(c.publish(profile, l)); await Promise.all(jobs); note(profile.name ? "已同步排名" : "填寫暱稱可加入排名"); } catch (e) { const { explain } = await import("./net/cloud"); note("未同步：" + explain(e)); }
}
function finish() {
  ended = true; tape.flush(); const t = g.ps[id].team, d = g.scores[t] - g.scores[1 - t], s = stages[stage];
  const o = settle(profile, g, id, { mode: s ? "關卡" : g.r.std ? `排位 ${g.r.core ? "死鬥" : "奪寶"}` : g.r.core ? `核心死鬥 ${g.r.win} 勝` : modeOf((room && state_ ? state_.setup : setup).mode).sub, online: !!room }); let next = false;
  if (s) { const n = starsOf(s, g, id).stars; profile.stages[stage] = Math.max(profile.stages[stage] ?? 0, n); next = n > 0 && !!stages[stage + 1]; }
  save(profile); audit.end(tag, g, id, o, false, { fps: pulse.t ? pulse.n / pulse.t : 0, err: pulse.err, input: [pulse.hand, pulse.fake, navigator.webdriver ? 1 : 0], at: trace.top() }); if (room) unmark(); else drop();
  show("end", `${s ? s.name + "　" : ""}${d === 0 ? "平手" : d > 0 ? "勝利" : "落敗"}`, `${report(g, id, o, profile, s)}<div class="foot">${room ? "" : `<button class="primary" id="again">${s && !next ? "再試一次" : s ? "下一關" : "再來一場"}</button>`}${tape.clips.length ? `<button id="watch">高光重播與下載（${tape.clips.length}）</button>` : ""}${home}</div>`, false); panel.classList.add("large"); bindTabs(panel);
  if (tape.clips.length) el("watch").onclick = () => { unlock(); panel.close(); el("hud").hidden = true; show_ = new Highlights(view, tape.clips, g.r, () => { show_ = undefined; el("hud").hidden = false; panel.showModal(); }); };
  if (old()) { const b = document.getElementById("again"); if (b) b.textContent = "更新到新版"; }
  if (!room) el("again").onclick = () => (old() ? renew() : s ? runStage(next ? stage + 1 : stage) : g.r.std ? runRanked() : begin(new Game({ ...r, seed: Math.floor(Math.random() * 1e6) }, [hero])));
  void sync(!room || room.host);
}
/** 視角跟隨：連斬期間鏡頭由招式決定；操控靈鷹結束後，視線回到身體原本的方向 */
/** 觀戰：陣亡後切到隊友的第一人稱。畫面、準星、血量與音效都以被觀戰者為準，操作仍屬於自己 */
let watch = -1, down = 0, fallen = 0, tally = 0; const lens = Object.assign(Object.create(ctl) as Control, { yaw: 0, pitch: 0, aim: "", lock: -1 });
const mates = () => g.ps.filter((q) => q.team === g.ps[id].team && q.id !== id);
function look(to: number) {
  if (to === watch) return; const fb = view.fb; if (watch < 0) tally = fb.count; if (to < 0) fb.count = tally; else fb.count = 0; fallen = 0; watch = to;
  const p = g.ps[to < 0 ? id : to]; view.kin.reset(p); fb.labels = []; fb.incoming = []; fb.hurt = fb.speed = fb.medal.t = 0; fb.ultra.a = -1; view.stabs = []; if (to < 0) return;
  lens.yaw = p.yaw; lens.pitch = p.pitch; view.manager.depot.sure(`agents/${p.a}_fp`).then(() => view.pre(p.a)).catch(() => {});
}
function spectate(dt: number) {
  const me = g.ps[id]; if (lobby || ended || !me.dead) { down = 0; look(-1); return -1; }
  down += dt; if (down < 1.6) return -1; const q = g.ps[watch], up = mates().filter((p) => !p.dead);
  if (!q) { if (up.length) look(up.reduce((a, b) => (dist3(me, a) < dist3(me, b) ? a : b)).id); }
  else if (q.dead && (fallen += dt) > 1.3 && up.length) look(up.reduce((a, b) => (dist3(q, a) < dist3(q, b) ? a : b)).id);
  if (watch < 0) return -1; const p = g.ps[watch], f = p.t.scout ? g.fx.find((e) => e.kind === "hawk" && e.owner === p.id) : undefined, to = f ?? p, k = 1 - Math.exp(-15 * dt); lens.yaw = wrap(lens.yaw + wrap(to.yaw - lens.yaw) * k); lens.pitch += (to.pitch - lens.pitch) * k; return watch;
}
/** 換到上一位或下一位還活著的隊友 */
function cycle(n: number) { const up = mates().filter((p) => !p.dead); if (watch < 0 || !up.length) return; const i = up.findIndex((p) => p.id === watch); look(up[((i < 0 ? 0 : i + n) + up.length) % up.length].id); play("ui", 0.6); }
const pickMate = (to: number) => { if (watch >= 0 && g.ps[to] && !g.ps[to].dead && to !== id) { look(to); play("ui", 0.6); } };
el("spect").addEventListener("pointerdown", (e) => { const b = (e.target as Element).closest<HTMLElement>("[data-w]"); if (!b) return; e.preventDefault(); e.stopPropagation(); const v = b.dataset.w!; if (v === "+" || v === "-") cycle(v === "+" ? 1 : -1); else pickMate(+v); });
world.addEventListener("pointerdown", (e) => { if (watch >= 0 && !modal && e.pointerType !== "touch" && document.pointerLockElement) cycle(e.button === 2 ? -1 : 1); });
addEventListener("keydown", (e) => { if (watch < 0 || modal || e.repeat) return; const n = ["Digit1", "Digit2", "Digit3", "Digit4"].indexOf(e.code); if (n >= 0) { const q = mates()[n]; if (q) pickMate(q.id); } else if (["KeyD", "ArrowRight"].includes(e.code)) cycle(1); else if (["KeyA", "ArrowLeft"].includes(e.code)) cycle(-1); });
let flying = false, painted = 0, shownPhase = "";
function follow() {
  const p = g.ps[id]; if (p.t.bind && !p.dead) { ctl.yaw = p.yaw; ctl.pitch = p.pitch; }
  const up = !!p.t.scout && !p.dead; if (flying && !up) { ctl.yaw = p.yaw; ctl.pitch = p.pitch; ctl.aim = ""; } flying = up;
}
function frame(now: number) {
  requestAnimationFrame(frame); const raw = Math.max(0.001, (now - last) / 1000), dt = Math.min(0.1, raw); last = now; frames++; ctl.lag = Math.min(1200, Math.max(raw * 1000, ctl.lag * 0.8));
  if (!holding && !lost && document.visibilityState === "visible") view.pace(raw);
  if (now - since > 700) { if (showFPS) el("perf").textContent = Math.round((1000 * frames) / (now - since)) + " FPS"; frames = 0; since = now; }
  if (show_) { ambience(false, 0); if (!lost) show_.frame(Math.min(0.5, raw)); return; }
  const local = g.ps[id], play_ = !lobby && !ended, held = !room && ((modal && modal !== "Tab") || (touch && innerHeight > innerWidth));
  ambience(lobby, play_ && g.phase === "play" ? Math.min(1, (g.time < 25 ? 0.6 : 0.15) + (local.bag || g.core.st === "live" ? 0.4 : 0) + (local.t.combat ? 0.25 : 0)) : 0);
  if (play_ && !held && !holding && !lost) {
    // 單機擊倒與完美彈反的短暫慢動作；連線不改變模擬時間
    // 多人房不能因為自己掉幀就拖慢所有人，允許一次補算較多步
    const most = room ? 30 : 8; acc += (room ? Math.min(0.5, raw) : dt) * (!room && view.fb.slow > 0 ? 0.32 : 1); const h = 1 / g.r.hz; let n = 0;
    while (acc >= h && g.phase !== "end" && n++ < most) { view.snap(g); follow(); const i = ctl.read(g, id); if (room) room.step(i); else g.step({ 0: i, ...lesson?.before(), ...range?.before() }); if (range) { const t = range.trial.over; range.after(i); if (range.fair && range.best) record(range.me.a, "combo", range.best); if (range.trial.over && !t) { const top = record(range.me.a, "react", range.trial.score); play(top ? "bank" : "ready", 1); } } if (lesson?.after(i)) { play("ready", 1); if (lesson.over) { taught(); break; } } if (!range) tape.push(g); acc -= h; if (g.tick % 30 === 0 && !range) trace.add(g, id); if (g.tick % 300 === 0) store(); }
    if (n >= most) acc = 0; follow(); if (modal === "Tab" && g.tick % 15 === 0) panel.innerHTML = board(g, id);
    const real = Math.min(0.5, raw); direct(real); if (raw < 2) { pulse.n++; pulse.t += raw; }
    if (phase !== g.phase) { phase = g.phase; store(); if (phase === "prep") { aimHome(); ctl.reset(); view.fb.shocks = []; } if (phase === "end") endAt = director.tail + real; }
    if (endAt && !director.shots.length && (endAt -= real) <= 0) { endAt = 0; direct(0); finish(); }
    if (g.phase === "play" || (g.r.core && g.phase === "prep")) steps(dt);
  }
  if (!lobby) { if (now - painted >= view.cut.hud || phase !== shownPhase) { painted = now; shownPhase = phase; hud(g, id, ctl, watch); if (lesson && !ended) drawLesson(lesson, hop); if (range && !ended) drawRange(range); } } else if (frames % 8 === 0) { const j = view.manager.depot.jobs.get("agents/" + hero), n = el("fetching"); n.textContent = !j || j.state === "done" ? "" : j.state === "fail" || j.state === "retry" ? `${agents[hero].name}：${j.why}，自動重試中` : `載入${agents[hero].name}模型 ${Math.round((100 * j.got) / j.size)}%`; }
  if (lost || (holding && !lobby)) return;
  const step = held && !lobby ? 0.0001 : dt, seen = spectate(step); if (seen < 0) view.draw(g, id, ctl, step, lobby, Math.min(1, acc * g.r.hz));
  else { const ready = view.manager.depot.jobs.get(`agents/${g.ps[seen].a}_fp`)?.state === "done"; view.shot = ready ? "fp" : "tp"; view.draw(g, seen, lens, step, false, Math.min(1, acc * g.r.hz)); view.shot = "fp"; }
}
requestAnimationFrame(frame);
/** 僅供開發時的自動化測試讀取狀態。正式版不能留：會讓腳本讀到所有人的位置並直接操作 */
if (import.meta.env.DEV) Object.assign(window, { __yh: { get g() { return g; }, get id() { return id; }, get watch() { return watch; }, set id(v: number) { id = v; }, ctl, view, begin, get tape() { return tape; }, director, hit, roomPage, get show() { return show_; }, Game, rules, coreRules, formats, tap, bounce } });
