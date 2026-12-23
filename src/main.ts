import "./ui/style.css";
import { agents } from "./config/agents";
import { rules, sprint, Rules } from "./config/rules";
import { coreRules, formats } from "./config/core";
import { levels } from "./config/ai";
import { clean, esc, load, save, settle } from "./career/profile";
import { stages, stageRules, starsOf } from "./career/stages";
import { bindTabs, clock, report } from "./ui/report";
import { bindCareer, careerHtml } from "./ui/career";
import { Game } from "./core/game";
import { hit } from "./core/hit";
import { dist3, angle, wrap } from "./core/model";
import { surface } from "./core/world";
import { coreSetup } from "./config/core";
import { mapName, MapName, useMap } from "./config/maps";
import { files } from "./render/assets";
import { hideLoading, Item, loading } from "./ui/loading";
import { View, quality } from "./render/view";
import { Control, touch } from "./input/control";
import { el, hud, board } from "./ui/hud";
import { icon } from "./ui/icons";
import { unlock, play, voice, ambience, mute, tap, bounce } from "./audio/sfx";
import type { Room } from "./net/room";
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
const wants = (map: MapName, list: number[], own: number): Item[] => [{ path: "maps/" + files[map], label: mapName[map], must: true }, ...[...new Set(list)].map((a) => ({ path: "agents/" + a, label: agents[a].name, must: a === own })), { path: `agents/${own}_fp`, label: agents[own].name + "的武器", must: true }, { path: "props/props", label: "特效模型", must: true }];
/** 大廳閒置時在背景預載：先抓選定賽制的場地，再逐一抓特務。急件進來時會自動讓出頻寬 */
let preload = 0;
async function idle() {
  const me = ++preload; if ((navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData) return;
  const go = (p: Promise<unknown>) => p.catch(() => {}); await go(view.stock(r.map, 6)); for (const a of agents) { if (me !== preload || !lobby) return; await go(view.manager.get("agents/" + a.id, 7)); }
  if (me === preload && lobby) await go(view.stock(r.map === "citadel" ? "forge" : r.map === "forge" ? "citadel" : "forge", 8));
}
/** 大廳背景使用選定賽制的場地，下載一次兩邊都用得到 */
const scene = () => { if (lobby) { useMap(r.map); void view.field(r.map, 4).catch(() => {}); } };
async function boot() {
  for (const k of ["solo", "net", "preview"]) (el(k) as HTMLButtonElement).disabled = true;
  const list = wants(r.map, [hero], hero); await loading(view.manager.depot, "準備大廳", list, async (tell) => { tell("建立場地", 0.1); await view.field(r.map, 0); await view.manager.loadProps(); await view.stagePrep([{ id: 0, a: hero }], hero, tell); });
  for (const k of ["solo", "net", "preview"]) (el(k) as HTMLButtonElement).disabled = false; hideLoading(); void idle(); if (!profile.name) naming();
}
/** 第一次進入必須取名；多人房名牌與排名都會用到 */
function naming() {
  show("naming", "輸入暱稱", `<p>多人房與排名會顯示這個名字，之後可在生涯頁修改。</p><form id="who"><label>暱稱<input id="alias" maxlength="12" autocomplete="nickname" enterkeyhint="done" placeholder="1 至 12 個字"></label><p id="warn" role="alert"></p><button class="primary">確定</button></form>`, false);
  const box = el("alias") as HTMLInputElement; if (!touch) box.focus();
  el("who").onsubmit = (e) => { e.preventDefault(); const n = clean(box.value); if (!n) { el("warn").textContent = "請輸入暱稱。"; box.focus(); return; } profile.name = n; save(profile); close(); };
}
/** 顯示卡被系統收回（手機切換程式或記憶體不足）時說明狀況，恢復後重新整理場景 */
world.addEventListener("webglcontextlost", (e) => { e.preventDefault(); lost = true; el("boot").hidden = false; el("boot").style.opacity = "1"; el("goal").textContent = "顯示卡暫停"; el("steps").innerHTML = ""; el("loading").textContent = "系統收回了顯示記憶體。若五秒內沒有恢復，請重新載入，並在設定改用「流暢」畫質。"; const b = el("retry") as HTMLButtonElement; b.hidden = false; b.textContent = "重新載入"; b.onclick = () => location.reload(); });
world.addEventListener("webglcontextrestored", () => { lost = false; (el("retry") as HTMLButtonElement).textContent = "重新嘗試"; view.renderer.shadowMap.needsUpdate = true; hideLoading(); });
addEventListener("pointerdown", () => { try { unlock(); } catch {} });
document.addEventListener("click", (e) => { if ((e.target as Element)?.closest?.("button")) play("ui", 0.6); });
const notes = [
  "三段連斬疊加流血，鎖定殘血目標一口氣收割。", "全場最厚的盾。第三擊與山崩無法格擋，專門破陣。", "遠距重弩一箭定生死，爆頭加成最高。適合佔高台架點。",
  "擲出帶弧度的熔岩巨礫，用岩牆改變地形。", "鐘波逼退敵人，鎖鏈與黑洞控制撤離點。", "高速光輪持續輸出，王旗與聖域守住隊友。",
  "血越少打越痛的重錘手。躍進人堆，把腳下變成火海。", "放鷹找人，用羽幕切斷視線，閃避後還能再加速。", "長戟距離最長的近戰。以浪推人，突進命中可回血。", "閃光替隊友開路，護盾撐住第一波交火，自己不會被致盲。", "布下看不見的符陣，瞬移換位，把整個區域的技能封住。", "落單時更強。衝鋒撞開缺口，狼群會繞過轉角追人。", "擲槍精準而沉重。藤網封路，隱身轉點，樹根能穿牆。",
];
const kit = [
  ["十字鞭斬，引爆流血並回血", "牆面彈射的旋環，越彈越痛", "兩道巨型月牙劍氣"], ["環身劍陣，反射所有飛行物", "推倒一路敵人與岩牆", "前後墜落巨劍，擊飛敵人"], ["架設自動弩塔", "投擲延時爆桶", "三連貫穿巨矢"],
  ["隆起岩牆阻擋去路與視線", "沿地形滾動的火球，留下火徑", "萬釘反覆穿刺地面"], ["鎖鏈天網拉住區域內敵人", "三響鐘波，末響沉默", "持續吸引後內爆"], ["隨身王旗，治療並強化隊友", "聖域緩速並推開入侵者", "吸收傷害後一次返還"],
  ["火環向外擴散，原地留下火海", "躍起後重砸落點，震退四周", "火柱沿十字方向連續噴發"], ["靈鷹直飛，標記途中的敵人", "羽幕遮蔽視線九秒半", "雁群俯衝指定區域，減速並標記"], ["貼地浪刃推開敵人", "持戟突進，命中可回血", "巨浪向前推進，擊飛沿途敵人"],
  ["光球炸開，看見的人會被致盲", "為身邊隊友加上 60 點護盾", "日柱緩慢追蹤最近的敵人"], ["隱形符陣，踩中會定身並現形", "瞬移到準星落點", "結界內的敵人無法使用技能"], ["隨狼影衝鋒，撞飛第一名敵人", "強化隊友，減速附近敵人", "三匹靈狼自動追獵，會繞過轉角"],
  ["藤網緩速並持續刺傷", "隱身六秒，攻擊或受傷會現形", "樹根沿直線竄出，可穿牆"],
];
function choose(i: number) {
  hero = i; localStorage.yhHero = i; view.preview = 0; g = new Game({ ...r, bots: 0, size: 1 }, [i]); const a = agents[i]; if (started) { void view.manager.get("agents/" + i, 3).catch(() => {}); void view.manager.get(`agents/${i}_fp`, 4).then(() => view.pre(i)).catch(() => {}); }
  el("heroes").innerHTML = agents.map((h) => `<button style="--c:${h.color}" class="${i === h.id ? "active" : ""}" aria-pressed="${i === h.id}">${icon("A" + h.id)}${h.name}<small>${h.role}</small></button>`).join("");
  [...el("heroes").children].forEach((b, j) => ((b as HTMLElement).onclick = () => choose(j)));
  document.documentElement.style.setProperty("--tone", a.color); el("title").innerHTML = `${a.name}<span>${a.weapon}　${a.hp} 生命</span>`; el("info").textContent = notes[i];
  el("kit").innerHTML = (["Q", "E", "R"] as const).map((k, j) => `<li>${icon(i + k)}<b>${k}</b><div>${a.skills[k].name}<span>${kit[i][j]}</span></div></li>`).join("");
}
let started = false;
el("preview").onclick = () => { unlock(); if (lobby) { view.preview = 2.4; play("ult_" + hero); setTimeout(() => lobby && play(`cast_${hero}R`), agents[hero].skills.R.wind * 1000); } };
const size = el("size") as HTMLSelectElement, mode = el("mode") as HTMLSelectElement, ai = el("ai") as HTMLSelectElement, profile = load();
const director = new Director(); let endAt = 0, bannerOf: unknown;
let stage = -1, tape = new Tape(0), show_: Highlights | undefined;
type Custom = Pick<Rules, "rounds" | "duration" | "prep" | "respawn" | "gold" | "quick">;
const own: Custom = { rounds: 3, duration: 120, prep: 8, respawn: 4, gold: 200, quick: true, ...(() => { try { return JSON.parse(localStorage.yhCustom ?? "{}"); } catch { return {}; } })() };
/** 依賽制重建規則。快速賽與經典賽為標準賽制，計入積分與英雄勝率；自訂不計。 */
function apply() {
  const m = mode.value, n = +size.value; const core = m === "core4" || m === "core6"; Object.assign(r, rules, core ? { ...coreRules, ...formats[m], ...coreSetup(n) } : m === "quick" ? sprint : m === "custom" ? own : {}, { std: m !== "custom", size: n, bots: n * 2 - 1, ai: +ai.value });
  localStorage.yhMode = JSON.stringify([m, n, r.ai]); if (started) { scene(); void idle(); }
  (el("custom") as HTMLButtonElement).hidden = core;
  if (core) { el("hint").textContent = `${mapName[r.map]}${n > 3 ? "（大型）" : ""}，每 ${r.swap} 回合換邊，先拿 ${r.win} 勝。${levels[r.ai].note}。`; return; }
  el("hint").textContent = `${r.rounds * 2} 局，每局 ${r.duration} 秒，最長約 ${Math.ceil((r.rounds * 2 * (r.duration + r.prep + r.break)) / 60)} 分鐘。${levels[r.ai].note}。${r.std ? "" : "自訂賽制不計積分。"}`;
}
mode.onchange = () => { if (mode.value === "classic" && +size.value < 3) size.value = "3"; apply(); }; size.onchange = ai.onchange = apply;
try { const [m, n, a] = JSON.parse(localStorage.yhMode ?? "[]"); if (m && [...mode.options].some((o) => o.value === m)) { mode.value = m; size.value = String(n); ai.value = String(a); } } catch {}
apply(); choose(hero); started = true; void boot();
function customize() {
  const f: [keyof Custom, string, number, number, number, (v: number) => string][] = [["duration", "每局時間", 30, 600, 10, (v) => (v < 60 ? v + " 秒" : clock(v))], ["rounds", "回合數", 1, 15, 1, (v) => `${v} 回合（${v * 2} 局）`], ["prep", "備戰時間", 3, 60, 1, (v) => v + " 秒"], ["respawn", "復活時間", 1, 30, 1, (v) => v + " 秒"], ["gold", "起始金幣", 0, 2000, 50, (v) => v + " G"]], v: Custom = { ...own };
  show("custom", "時間與回合", f.map(([k, n, a, b, s, t]) => `<label>${n}<output id="o${k}">${t(+v[k])}</output><input type="range" id="c${k}" min="${a}" max="${b}" step="${s}" value="${+v[k]}"></label>`).join("") + `<label>攻方陣亡<select id="cquick"><option value="1">可復活</option><option value="0" ${v.quick ? "" : "selected"}>每局一條命</option></select></label><p id="len"></p><button class="primary" id="use">套用自訂</button>`);
  const len = () => (el("len").textContent = `一回合是雙方各攻守一次。全場最長約 ${Math.ceil((v.rounds * 2 * (v.duration + v.prep + 4)) / 60)} 分鐘。`); len();
  for (const [k, , , , , t] of f) el("c" + k).oninput = (e) => { Object.assign(v, { [k]: +(e.target as HTMLInputElement).value }); el("o" + k).textContent = t(+v[k]); len(); };
  el("cquick").onchange = (e) => (v.quick = (e.target as HTMLSelectElement).value === "1"); el("use").onclick = () => { Object.assign(own, v); localStorage.yhCustom = JSON.stringify(own); mode.value = "custom"; apply(); close(); };
}
el("custom").onclick = customize;
function career(on = 0) { show("career", "生涯", careerHtml(profile, on)); panel.classList.add("large"); bindCareer(panel, profile, runStage, on); }
el("career").onclick = () => career();
/** 關卡：指定隊友與敵人，未指定者由 AI 補位 */
function runStage(i: number) { unlock(); const s = stages[i], h = Array.from({ length: s.size * 2 }, (_, j) => (j === 0 ? hero : (j % 2 ? s.foes?.[(j - 1) / 2] : s.allies?.[j / 2 - 1]) ?? -1)); begin(new Game({ ...stageRules(s), seed: Math.floor(Math.random() * 1e6) }, h, 1), undefined, i); }
function lock() { if (!touch && !document.pointerLockElement) try { (world.requestPointerLock() as unknown as Promise<void>)?.catch?.(() => {}); } catch {} }
function close() { panel.close(); const was = modal; modal = ""; ctl.active = !lobby && !ended; ctl.reset(); if (ctl.active && was !== "Tab") lock(); }
panel.oncancel = (e) => { e.preventDefault(); if (!ended && modal !== "waiting" && modal !== "naming") close(); };
function show(k: string, title: string, body: string, can = true) {
  modal = k; ctl.reset(); ctl.active = false; document.exitPointerLock?.(); panel.classList.remove("large"); panel.scrollTop = 0;
  panel.innerHTML = `<h2>${title}</h2>${body}${can ? '<button id="close">返回</button>' : ""}`; if (can) el("close").onclick = close; if (!panel.open) panel.showModal();
}
const home = '<button onclick="location.reload()">回到大廳</button>';
function settings(k: string, title: string, extra = "") {
  const q = ["流暢", "均衡", "精緻"];
  show(k, title, `<label>畫質<select id="sq">${q.map((n, i) => `<option value="${i}" ${quality() === i ? "selected" : ""}>${n}</option>`).join("")}</select></label><label>視角靈敏度<input id="ss" type="range" min="0.3" max="2.5" step="0.05" value="${ctl.sens}"></label><label>鏡頭晃動<input id="sm" type="range" min="0" max="1.2" step="0.1" value="${view.kin.amount}"></label><label>輔助瞄準<select id="sa">${["關閉", "標準", "強力"].map((n, i) => `<option value="${i}" ${ctl.assist === i ? "selected" : ""}>${n}</option>`).join("")}</select></label>
<dl>${touch ? "<dt>左側</dt><dd>拖曳移動，推到底收武衝刺</dd><dt>右側</dt><dd>拖曳轉向；按住技能可拖曳瞄準，移到取消圈放棄</dd>" : "<dt>WASD　滑鼠</dt><dd>移動與瞄準，反向鍵急停</dd><dt>左鍵　右鍵</dt><dd>普攻　格擋金光攻擊</dd><dt>空白　Shift</dt><dd>跳躍　閃避</dd><dt>Q　E　R</dt><dd>按住預覽落點，放開施放，右鍵取消</dd><dt>F　Tab</dt><dd>拾取，核心死鬥中長按安裝或拆除　戰況</dd><dt>1 至 5</dt><dd>採買階段購買裝備</dd>"}</dl><button id="fps">${showFPS ? "隱藏" : "顯示"}幀率</button><button id="snd">音效開關</button>${extra}`);
  (el("sq") as HTMLSelectElement).onchange = (e) => { localStorage.yhQuality = (e.target as HTMLSelectElement).value; view.resize(); };
  el("ss").oninput = (e) => (localStorage.yhSens = ctl.sens = +(e.target as HTMLInputElement).value); el("sm").oninput = (e) => (localStorage.yhMotion = view.kin.amount = +(e.target as HTMLInputElement).value);
  el("sa").onchange = (e) => { ctl.assist = +(e.target as HTMLSelectElement).value; localStorage.yhAim = ctl.assist; };
  el("fps").onclick = () => { showFPS = !showFPS; el("perf").textContent = ""; el("fps").textContent = (showFPS ? "隱藏" : "顯示") + "幀率"; }; el("snd").onclick = () => (el("snd").textContent = mute() ? "開啟音效" : "關閉音效");
}
function toggle(k: string, on = true) {
  if (ended || modal === "waiting" || modal === "naming") return;
  if (k === "Tab") { if (lobby) return; if (on && !modal) { modal = "Tab"; panel.classList.add("large"); panel.innerHTML = board(g, id); panel.show(); } else if (modal === "Tab" && (!on || touch)) close(); return; }
  if (modal === k || (modal && k === "Escape")) return close();
  if (k === "F3") { if (lobby) customize(); } else if (k === "Escape" && !lobby) settings(k, room ? "選單" : "暫停", home);
}
el("options").onclick = () => settings("options", "設定"); panel.addEventListener("click", () => { if (modal === "Tab") close(); });
el("board").onclick = () => toggle("Tab", modal !== "Tab"); el("menu").onclick = () => toggle("Escape");
document.addEventListener("pointerlockchange", () => { if (!document.pointerLockElement && ctl.active && !modal && !ended && !touch) toggle("Escape"); });
addEventListener("keydown", (e) => { const n = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5"].indexOf(e.code); if (n >= 0 && !lobby && g.r.core && g.phase === "prep") { ctl.buy = n; play("buy"); return; } if (n >= 0 && !lobby && g.phase === "prep" && g.ps[id].offer[n] >= 0) { ctl.buy = n; play("pick"); } });
el("go").onclick = () => { if (!room && g.phase === "prep") g.time = Math.min(g.time, g.r.core ? 1 : 0); };
async function begin(game: Game, net?: Room, at = -1) {
  const own = game.ps[net?.id ?? 0].a; holding = true; preload++; if (panel.open) panel.close(); useMap(game.r.map);
  stage = at; endAt = 0; director.reset(); direct(0); tape = new Tape(net?.id ?? 0, touch ? 3 : 2, touch ? 4 : 6);
  view.preview = 0; g = game; room = net; phase = ""; ended = false; acc = 0; view.fb.reset(); view.fb.seq = g.seq; view.prev.clear(); el("go").dataset.solo = net ? "" : "yes"; id = net?.id ?? 0; lobby = false; document.body.classList.add("playing");
  el("lobby").hidden = true; el("hud").hidden = false; modal = ""; if (panel.open) panel.close(); ctl.active = false; ctl.reset(); aimHome(); document.exitPointerLock?.();
  // 全部就緒才開始計時；多人房的房主也會等自己載完再推進
  await loading(view.manager.depot, `${mapName[game.r.map]}　${game.r.size} 對 ${game.r.size}`, wants(game.r.map, game.ps.map((p) => p.a), own), async (tell) => { tell("建立場地", 0.05); await view.field(game.r.map, 0); await view.manager.loadProps(0); await view.stagePrep(game.ps, own, tell); });
  // 先在載入畫面後方畫一次完整畫面，掀開時場地與角色已全部就位
  try { view.draw(g, id, ctl, 0.0001, false, 0); } catch (e) { console.warn(e); }
  acc = 0; last = performance.now(); holding = false; hideLoading(); ctl.active = true; ctl.reset(); lock();
}
function aimHome() { const p = g.ps[id]; ctl.yaw = g.r.core ? p.yaw : p.team ? Math.PI : 0; ctl.pitch = 0; view.kin.reset(p); }
el("solo").onclick = () => { unlock(); if (touch) document.documentElement.requestFullscreen?.().then(() => (screen.orientation as unknown as { lock?: (s: string) => Promise<void> }).lock?.("landscape")).catch(() => {}); begin(new Game({ ...r, seed: Math.floor(Math.random() * 1e6) }, [hero])); };
el("net").onclick = () => {
  show("net", "多人房", '<p>留空建立新房，或輸入七碼房號加入。</p><input placeholder="房號" aria-label="房號" maxlength="7" id="code"><button id="connect" class="primary">連線</button>');
  el("connect").onclick = async () => {
    unlock();
    try {
      const config = await fetch("./firebase.json", { cache: "no-store" }).then((r) => r.json()); if (!config.databaseURL || !config.apiKey || !config.projectId) throw Error("多人房設定載入失敗");
      const code = (el("code") as HTMLInputElement).value.trim().toUpperCase(); show("waiting", "連線中", home, false); const { connect } = await import("./net/room");
      await connect(config, code, hero, { ...r }, (msg, host, start) => { show("waiting", msg, host ? '<p>空位由 AI 補上。</p><button id="launch" class="primary">開始對戰</button>' + home : "<p>等待房主開始。</p>" + home, false); if (host) el("launch").onclick = start; }, (n) => begin(n.game, n), { name: profile.name, rating: profile.rating });
    } catch (e) {
      show("error", "連線失敗", '<p id="err"></p>' + home); const s = String(e);
      el("err").textContent = /admin-restricted-operation|ADMIN_ONLY_OPERATION|operation-not-allowed|configuration-not-found/.test(s) ? "Firebase 尚未開放匿名登入。" : /permission.denied/i.test(s) ? "資料庫未授權此房間，請檢查 rooms 規則。" : s.replace(/^Error: /, "");
    }
  };
};
/** 腳步聲：每名角色依實際位移與腳下材質發聲 */
function steps(dt: number) {
  const me = g.ps[id], k = view.kin;
  if (view.fpv && k.landed) voice("land", 0.4 + k.landed * 0.9); if (view.fpv && k.step !== stepped) { stepped = k.step; if (me.ground && !me.dead) voice("step_" + surface(me.x, me.z, me.y), Math.min(1, 0.45 + Math.hypot(me.vx, me.vz) * 0.055)); }
  for (const q of g.ps) { if (q === me || q.dead || !q.ground) continue; const v = Math.hypot(q.vx, q.vz); if (v < 3) continue; const s = (gaitSum.get(q.id) ?? 0) + (v * dt) / 1.67; gaitSum.set(q.id, s % 1); if (s >= 1) { const d = dist3(me, q); if (d < 30) voice("step_" + surface(q.x, q.z, q.y), (1 - d / 30) ** 1.4 * (q.team === me.team ? 0.4 : 1.25) * (q.a === 7 ? 0.45 : 1), Math.sin(wrap(angle(me, q) - view.yaw)), d); } }
}
/** 回合收尾：最後一殺慢動作特寫，接著是一打多、五殺、全員存活的橫幅 */
function direct(dt: number) {
  if (dt) director.watch(g); const c = dt && g.phase !== "play" && g.phase !== "prep" ? director.run(dt) : undefined, b = dt && g.phase !== "prep" && director.up && !(director.shots.length === 0 && director.at > 5) ? director.banner : undefined;
  view.cine = c; document.body.classList.toggle("cine", !!c); const box = el("banner"); if (bannerOf === b) return; bannerOf = b; box.hidden = !b; if (!b) { box.innerHTML = ""; return; }
  const p = g.ps[b.star], a = agents[p.a], ours = b.team === g.ps[id].team; box.className = ours ? "" : "foe"; box.style.setProperty("--c", a.color); box.innerHTML = `<i>${icon("A" + p.a)}</i><div><small>${ours ? "我方" : "敵方"}　${a.name}${p.name ? "　" + esc(p.name) : p.id === id ? "　你" : ""}</small><b>${b.title}</b><span>${b.sub}</span></div>`;
  play(b.kind === "ace" ? "kill_5" : b.kind === "clutch" ? "kill_4" : b.kind === "wipe" ? "kill_3" : "bank", 1); view.actors.get(p.id * 20 + p.a)?.play("Ult_Cast");
}
async function sync(host: boolean) {
  const note = (t: string) => { const n = document.getElementById("sync"); if (n) n.textContent = t; }; if (!g.r.std && !profile.name) return;
  try { const c = await import("./net/cloud"), l = await c.online(), jobs: Promise<unknown>[] = []; if (g.r.std && host) jobs.push(c.countHeroes(g, l)); if (profile.name) jobs.push(c.publish(profile, l)); await Promise.all(jobs); note(profile.name ? "已同步排名" : "填寫暱稱可加入排名"); } catch (e) { const { explain } = await import("./net/cloud"); note("未同步：" + explain(e)); }
}
function finish() {
  ended = true; tape.flush(); const t = g.ps[id].team, d = g.scores[t] - g.scores[1 - t], s = stages[stage];
  const o = settle(profile, g, id, { mode: s ? "關卡" : g.r.core ? `核心死鬥 ${g.r.win} 勝` : g.r.std ? (g.r.quick ? "快速賽" : "經典賽") : "自訂", ranked: g.r.std, online: !!room, rivals: room?.rivals ?? [] }); let next = false;
  if (s) { const n = starsOf(s, g, id).stars; profile.stages[stage] = Math.max(profile.stages[stage] ?? 0, n); next = n > 0 && !!stages[stage + 1]; }
  save(profile);
  show("end", `${s ? s.name + "　" : ""}${d === 0 ? "平手" : d > 0 ? "勝利" : "落敗"}`, `${report(g, id, o, profile, s)}<div class="foot">${room ? "" : `<button class="primary" id="again">${s && !next ? "再試一次" : s ? "下一關" : "再來一場"}</button>`}${tape.clips.length ? `<button id="watch">高光重播與下載（${tape.clips.length}）</button>` : ""}${home}</div>`, false); panel.classList.add("large"); bindTabs(panel);
  if (tape.clips.length) el("watch").onclick = () => { unlock(); panel.close(); el("hud").hidden = true; show_ = new Highlights(view, tape.clips, g.r, () => { show_ = undefined; el("hud").hidden = false; panel.showModal(); }); };
  if (!room) el("again").onclick = () => (s ? runStage(next ? stage + 1 : stage) : begin(new Game({ ...r, seed: Math.floor(Math.random() * 1e6) }, [hero])));
  void sync(!room || room.host);
}
function frame(now: number) {
  requestAnimationFrame(frame); const raw = (now - last) / 1000, dt = Math.min(0.1, raw); last = now; frames++;
  if (now - since > 700) { if (showFPS) el("perf").textContent = Math.round((1000 * frames) / (now - since)) + " FPS"; frames = 0; since = now; }
  if (show_) { ambience(false, 0); if (!lost) show_.frame(Math.min(0.5, raw)); return; }
  const local = g.ps[id], play_ = !lobby && !ended, held = !room && ((modal && modal !== "Tab") || (touch && innerHeight > innerWidth));
  ambience(lobby, play_ && g.phase === "play" ? Math.min(1, (g.time < 25 ? 0.6 : 0.15) + (local.bag || g.core.st === "live" ? 0.4 : 0) + (local.t.combat ? 0.25 : 0)) : 0);
  if (play_ && !held && !holding && !lost) {
    // 單機擊倒與完美彈反的短暫慢動作；連線不改變模擬時間
    acc += dt * (!room && view.fb.slow > 0 ? 0.32 : 1); const h = 1 / g.r.hz; let n = 0;
    while (acc >= h && g.phase !== "end" && n++ < 8) { view.snap(g); const i = ctl.read(g, id); if (room) room.step(i); else g.step({ 0: i }); tape.push(g); acc -= h; }
    if (n >= 8) acc = 0; if (modal === "Tab" && g.tick % 15 === 0) panel.innerHTML = board(g, id);
    const real = Math.min(0.5, raw); direct(real);
    if (phase !== g.phase) { phase = g.phase; if (phase === "prep") { aimHome(); ctl.reset(); view.fb.shocks = []; } if (phase === "end") endAt = director.tail + real; }
    if (endAt && !director.shots.length && (endAt -= real) <= 0) { endAt = 0; direct(0); finish(); }
    if (g.phase === "play" || (g.r.core && g.phase === "prep")) steps(dt);
  }
  if (!lobby) hud(g, id, ctl); else if (frames % 8 === 0) { const j = view.manager.depot.jobs.get("agents/" + hero), n = el("fetching"); n.textContent = !j || j.state === "done" ? "" : j.state === "fail" || j.state === "retry" ? `${agents[hero].name}：${j.why}，自動重試中` : `載入${agents[hero].name}模型 ${Math.round((100 * j.got) / j.size)}%`; }
  if (lost || (holding && !lobby)) return;
  view.draw(g, id, ctl, held && !lobby ? 0.0001 : dt, lobby, Math.min(1, acc * g.r.hz));
}
requestAnimationFrame(frame);
/** 僅供自動化測試讀取狀態 */
Object.assign(window, { __yh: { get g() { return g; }, get id() { return id; }, set id(v: number) { id = v; }, ctl, view, begin, get tape() { return tape; }, director, hit, get show() { return show_; }, Game, rules, coreRules, formats, tap, bounce } });
