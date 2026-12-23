import "./ui/style.css";
import { agents } from "./config/agents";
import { rules, sprint, Rules } from "./config/rules";
import { Game } from "./core/game";
import { dist3, angle, wrap } from "./core/model";
import { surface } from "./core/world";
import { View, quality } from "./render/view";
import { Control, touch } from "./input/control";
import { el, hud, board } from "./ui/hud";
import { icon } from "./ui/icons";
import { unlock, play, voice, ambience, mute } from "./audio/sfx";
import type { Room } from "./net/room";
if (touch) document.body.classList.add("touch");
const safe = document.createElement("div"); safe.style.cssText = "position:fixed;visibility:hidden;padding-left:env(safe-area-inset-left,0px)"; document.body.append(safe);
const inset = () => document.documentElement.style.setProperty("--safe-l", getComputedStyle(safe).paddingLeft); inset(); addEventListener("resize", inset);
const world = el("world") as HTMLCanvasElement, panel = el("panel") as HTMLDialogElement, r: Rules = { ...rules };
let hero = Number(localStorage.yhHero ?? 0) % 6 || 0, g = new Game({ ...rules, bots: 0, size: 1 }, [hero]), id = 0, lobby = true, modal = "", room: Room | undefined, ended = false, phase = "", acc = 0, last = performance.now(), showFPS = false, frames = 0, since = last, stepped = 0;
const view = new View(world, el("overlay") as HTMLCanvasElement), ctl = new Control(world, toggle), gaitSum = new Map<number, number>();
const jobs = ["maps/urban_arena", "props/props", ...[0, 1, 2, 3, 4, 5].flatMap((i) => ["agents/" + i, `agents/${i}_fp`])];
for (const k of ["solo", "net", "preview"]) (el(k) as HTMLButtonElement).disabled = true;
let loaded = 0;
Promise.allSettled(jobs.map((k) => view.manager.get(k).finally(() => { document.querySelector("progress")!.value = ++loaded; }))).then(async () => {
  el("loading").textContent = "編譯特效"; await view.warm();
  for (const k of ["solo", "net", "preview"]) (el(k) as HTMLButtonElement).disabled = false;
  el("boot").style.opacity = "0"; setTimeout(() => (el("boot").hidden = true), 420);
  if (view.manager.missing.length) el("hint").textContent = "缺少資產：" + view.manager.missing.join("、") + "，以洋紅線框標示。";
});
addEventListener("pointerdown", () => { try { unlock(); } catch {} });
document.addEventListener("click", (e) => { if ((e.target as Element)?.closest?.("button")) play("ui", 0.6); });
const notes = [
  "三段連斬疊加流血，鎖定殘血目標一口氣收割。", "全場最厚的盾。第三擊與山崩無法格擋，專門破陣。", "遠距重弩一箭定生死，爆頭加成最高。適合佔高台架點。",
  "擲出帶弧度的熔岩巨礫，用岩牆改變地形。", "鐘波逼退敵人，鎖鏈與黑洞控制撤離點。", "高速光輪持續輸出，王旗與聖域守住隊友。",
];
const kit = [
  ["十字鞭斬，引爆流血並回血", "牆面彈射的旋環，越彈越痛", "兩道巨型月牙劍氣"], ["環身劍陣，反射所有飛行物", "推倒一路敵人與岩牆", "前後墜落巨劍，擊飛敵人"], ["架設自動弩塔", "投擲延時爆桶", "三連貫穿巨矢"],
  ["隆起岩牆阻擋去路與視線", "沿地形滾動的火球，留下火徑", "萬釘反覆穿刺地面"], ["鎖鏈天網拉住區域內敵人", "三響鐘波，末響沉默", "持續吸引後內爆"], ["隨身王旗，治療並強化隊友", "聖域緩速並推開入侵者", "吸收傷害後一次返還"],
];
function choose(i: number) {
  hero = i; localStorage.yhHero = i; view.preview = 0; g = new Game({ ...r, bots: 0, size: 1 }, [i]); const a = agents[i]; view.pre(i);
  el("heroes").innerHTML = agents.slice(0, 6).map((h) => `<button style="--c:${h.color}" class="${i === h.id ? "active" : ""}" aria-pressed="${i === h.id}">${icon("A" + h.id)}${h.name}<small>${h.role}</small></button>`).join("");
  [...el("heroes").children].forEach((b, j) => ((b as HTMLElement).onclick = () => choose(j)));
  document.documentElement.style.setProperty("--tone", a.color); el("title").innerHTML = `${a.name}<span>${a.weapon}　${a.hp} 生命</span>`; el("info").textContent = notes[i];
  el("kit").innerHTML = (["Q", "E", "R"] as const).map((k, j) => `<li>${icon(i + k)}<b>${k}</b><div>${a.skills[k].name}<span>${kit[i][j]}</span></div></li>`).join("");
}
choose(hero);
el("preview").onclick = () => { unlock(); if (lobby) { view.preview = 2.4; play("ult_" + hero); setTimeout(() => lobby && play(`cast_${hero}R`), agents[hero].skills.R.wind * 1000); } };
const size = el("size") as HTMLSelectElement, mode = el("mode") as HTMLSelectElement, fit = () => { r.size = +size.value; r.bots = r.size * 2 - 1; };
size.onchange = fit;
mode.onchange = () => { const q = mode.value !== "classic"; Object.assign(r, { ...rules }, q ? { ...sprint, rookie: mode.value === "easy" } : {}); size.value = q ? "2" : "3"; fit(); el("hint").textContent = q ? `6 局，每局 ${r.duration} 秒。走近寶物自動拾取，最後 ${r.suddenDeath} 秒攻方不再復活。` : `10 局，每局 ${r.duration} 秒。攻方每局只有一條命，按 F 拾取寶物。`; };
mode.dispatchEvent(new Event("change"));
function lock() { if (!touch && !document.pointerLockElement) try { (world.requestPointerLock() as unknown as Promise<void>)?.catch?.(() => {}); } catch {} }
function close() { panel.close(); const was = modal; modal = ""; ctl.active = !lobby && !ended; ctl.reset(); if (ctl.active && was !== "Tab") lock(); }
panel.oncancel = (e) => { e.preventDefault(); if (!ended && modal !== "waiting") close(); };
function show(k: string, title: string, body: string, can = true) {
  modal = k; ctl.reset(); ctl.active = false; document.exitPointerLock?.();
  panel.innerHTML = `<h2>${title}</h2>${body}${can ? '<button id="close">返回</button>' : ""}`; if (can) el("close").onclick = close; if (!panel.open) panel.showModal();
}
const home = '<button onclick="location.reload()">回到大廳</button>';
function settings(k: string, title: string, extra = "") {
  const q = ["流暢", "均衡", "精緻"];
  show(k, title, `<label>畫質<select id="sq">${q.map((n, i) => `<option value="${i}" ${quality() === i ? "selected" : ""}>${n}</option>`).join("")}</select></label><label>視角靈敏度<input id="ss" type="range" min="0.3" max="2.5" step="0.05" value="${ctl.sens}"></label><label>鏡頭晃動<input id="sm" type="range" min="0" max="1.2" step="0.1" value="${view.kin.amount}"></label>${touch ? `<label>輔助瞄準<select id="sa"><option value="1">開啟</option><option value="0" ${ctl.assist ? "" : "selected"}>關閉</option></select></label>` : ""}
<dl>${touch ? "<dt>左側</dt><dd>拖曳移動，推到底收武衝刺</dd><dt>右側</dt><dd>拖曳轉向；按住技能可拖曳瞄準，移到取消圈放棄</dd>" : "<dt>WASD　滑鼠</dt><dd>移動與瞄準，反向鍵急停</dd><dt>左鍵　右鍵</dt><dd>普攻　格擋金光攻擊</dd><dt>空白　Shift</dt><dd>跳躍　閃避</dd><dt>Q　E　R</dt><dd>按住預覽落點，放開施放，右鍵取消</dd><dt>F　Tab</dt><dd>拾取　戰況</dd>"}</dl><button id="fps">${showFPS ? "隱藏" : "顯示"}幀率</button><button id="snd">音效開關</button>${extra}`);
  (el("sq") as HTMLSelectElement).onchange = (e) => { localStorage.yhQuality = (e.target as HTMLSelectElement).value; view.resize(); };
  el("ss").oninput = (e) => (localStorage.yhSens = ctl.sens = +(e.target as HTMLInputElement).value); el("sm").oninput = (e) => (localStorage.yhMotion = view.kin.amount = +(e.target as HTMLInputElement).value);
  if (touch) el("sa").onchange = (e) => { ctl.assist = (e.target as HTMLSelectElement).value === "1"; localStorage.yhAssist = ctl.assist ? "1" : "0"; };
  el("fps").onclick = () => { showFPS = !showFPS; el("perf").textContent = ""; el("fps").textContent = (showFPS ? "隱藏" : "顯示") + "幀率"; }; el("snd").onclick = () => (el("snd").textContent = mute() ? "開啟音效" : "關閉音效");
}
function debug() {
  const f: [keyof Rules, string, number, number][] = [["rounds", "大回合（各兩局）", 1, 30], ["duration", "每局秒數", 5, 900], ["prep", "備戰秒數", 1, 90], ["bots", "單機 AI 數量", 0, r.size * 2 - 1], ["gold", "起始金幣", 0, 99999], ["respawn", "復活秒數", 1, 60], ["seed", "亂數種子", 0, 999999]];
  show("F3", "調試", f.map(([k, n, a, b]) => `<label>${n}<input type="number" id="f${k}" min="${a}" max="${b}" value="${(lobby ? r : g.r)[k]}" ${lobby ? "" : "disabled"}></label>`).join("") + (lobby ? '<button class="primary" id="apply">套用</button>' : ""));
  if (lobby) el("apply").onclick = () => { for (const [k, , a, b] of f) { const v = Number((el("f" + k) as HTMLInputElement).value); Object.assign(r, { [k]: Math.round(Math.min(b, Math.max(a, Number.isFinite(v) ? v : a))) }); } close(); };
}
function toggle(k: string, on = true) {
  if (ended || modal === "waiting") return;
  if (k === "Tab") { if (lobby) return; if (on && !modal) { modal = "Tab"; panel.innerHTML = board(g, id); panel.show(); } else if (modal === "Tab" && (!on || touch)) close(); return; }
  if (modal === k || (modal && k === "Escape")) return close();
  if (k === "F3") debug(); else if (k === "Escape" && !lobby) settings(k, room ? "選單" : "暫停", home);
}
el("options").onclick = () => settings("options", "設定", '<button id="dev">調試</button>'); panel.addEventListener("click", (e) => { if ((e.target as HTMLElement).id === "dev") debug(); else if (modal === "Tab") close(); });
el("board").onclick = () => toggle("Tab", modal !== "Tab"); el("menu").onclick = () => toggle("Escape");
document.addEventListener("pointerlockchange", () => { if (!document.pointerLockElement && ctl.active && !modal && !ended && !touch) toggle("Escape"); });
addEventListener("keydown", (e) => { const n = ["Digit1", "Digit2", "Digit3"].indexOf(e.code); if (n >= 0 && !lobby && g.phase === "prep" && g.ps[id].offer[n] >= 0) { ctl.buy = n; play("pick"); } });
el("go").onclick = () => { if (!room && g.phase === "prep") g.time = 0; };
function begin(game: Game, net?: Room) {
  view.preview = 0; g = game; room = net; phase = ""; ended = false; acc = 0; view.fb.reset(); view.fb.seq = g.seq; view.prev.clear(); el("go").dataset.solo = net ? "" : "yes"; id = net?.id ?? 0; lobby = false; document.body.classList.add("playing");
  el("lobby").hidden = true; el("hud").hidden = false; modal = ""; if (panel.open) panel.close(); ctl.active = true; ctl.reset(); aimHome(); lock();
}
function aimHome() { const p = g.ps[id]; ctl.yaw = p.team ? Math.PI : 0; ctl.pitch = 0; view.kin.reset(p); }
el("solo").onclick = () => { unlock(); if (touch) document.documentElement.requestFullscreen?.().then(() => (screen.orientation as unknown as { lock?: (s: string) => Promise<void> }).lock?.("landscape")).catch(() => {}); begin(new Game({ ...r }, [hero])); };
el("net").onclick = () => {
  show("net", "多人房", '<p>留空建立新房，或輸入七碼房號加入。</p><input placeholder="房號" aria-label="房號" maxlength="7" id="code"><button id="connect" class="primary">連線</button>');
  el("connect").onclick = async () => {
    unlock();
    try {
      const config = await fetch("./firebase.json", { cache: "no-store" }).then((r) => r.json()); if (!config.databaseURL || !config.apiKey || !config.projectId) throw Error("多人房設定載入失敗");
      const code = (el("code") as HTMLInputElement).value.trim().toUpperCase(); show("waiting", "連線中", home, false); const { connect } = await import("./net/room");
      await connect(config, code, hero, { ...r, rookie: false }, (msg, host, start) => { show("waiting", msg, host ? '<p>空位由 AI 補上。</p><button id="launch" class="primary">開始對戰</button>' + home : "<p>等待房主開始。</p>" + home, false); if (host) el("launch").onclick = start; }, (n) => begin(n.game, n));
    } catch (e) {
      show("error", "連線失敗", '<p id="err"></p>' + home); const s = String(e);
      el("err").textContent = /admin-restricted-operation|ADMIN_ONLY_OPERATION|operation-not-allowed|configuration-not-found/.test(s) ? "Firebase 尚未開放匿名登入。" : /permission.denied/i.test(s) ? "資料庫未授權此房間，請檢查 rooms 規則。" : s.replace(/^Error: /, "");
    }
  };
};
/** 腳步聲：每名角色依實際位移與腳下材質發聲 */
function steps(dt: number) {
  const me = g.ps[id], k = view.kin;
  if (view.fpv && k.landed) voice("land", 0.4 + k.landed * 0.9); if (view.fpv && k.step !== stepped) { stepped = k.step; if (me.ground && !me.dead) voice("step_" + surface(me.x, me.z, me.y), 0.55); }
  for (const q of g.ps) { if (q === me || q.dead || !q.ground) continue; const v = Math.hypot(q.vx, q.vz); if (v < 3) continue; const s = (gaitSum.get(q.id) ?? 0) + (v * dt) / 1.67; gaitSum.set(q.id, s % 1); if (s >= 1) { const d = dist3(me, q); if (d < 26) voice("step_" + surface(q.x, q.z, q.y), (1 - d / 26) ** 1.6 * (q.team === me.team ? 0.4 : 1), Math.sin(wrap(angle(me, q) - view.yaw)), d); } }
}
function finish() {
  ended = true; const t = g.ps[id].team, d = g.scores[t] - g.scores[1 - t], top = (f: (p: Game["ps"][number]) => number) => { const p = [...g.ps].sort((a, b) => f(b) - f(a))[0]; return f(p) ? agents[p.a].name : "無"; };
  show("end", d === 0 ? "平手" : d > 0 ? "勝利" : "落敗", `${board(g, id)}<p>最有價值 ${top((p) => p.score + 50 * p.kills)}　　交付最多 ${top((p) => p.score)}　　擊倒最多 ${top((p) => p.kills)}</p>${room ? "" : '<button class="primary" id="again">再來一場</button>'}${home}`, false);
  if (!room) el("again").onclick = () => begin(new Game({ ...r, seed: ++r.seed }, [hero]));
}
function frame(now: number) {
  requestAnimationFrame(frame); const dt = Math.min(0.1, (now - last) / 1000); last = now; frames++;
  if (now - since > 700) { if (showFPS) el("perf").textContent = Math.round((1000 * frames) / (now - since)) + " FPS"; frames = 0; since = now; }
  const local = g.ps[id], play_ = !lobby && !ended, held = !room && ((modal && modal !== "Tab") || (touch && innerHeight > innerWidth));
  ambience(lobby, play_ && g.phase === "play" ? Math.min(1, (g.time < 25 ? 0.6 : 0.15) + (local.bag ? 0.4 : 0) + (local.t.combat ? 0.25 : 0)) : 0);
  if (play_ && !held) {
    // 單機擊倒與完美彈反的短暫慢動作；連線不改變模擬時間
    acc += dt * (!room && view.fb.slow > 0 ? 0.32 : 1); const h = 1 / g.r.hz; let n = 0;
    while (acc >= h && g.phase !== "end" && n++ < 8) { view.snap(g); const i = ctl.read(g, id); if (room) room.step(i); else g.step({ 0: i }); acc -= h; }
    if (n >= 8) acc = 0; if (modal === "Tab" && g.tick % 15 === 0) panel.innerHTML = board(g, id);
    if (phase !== g.phase) { phase = g.phase; if (phase === "prep") { aimHome(); ctl.reset(); view.fb.shocks = []; } if (phase === "end") finish(); }
    if (g.phase === "play") steps(dt);
  }
  if (!lobby) hud(g, id, ctl);
  view.draw(g, id, ctl, held && !lobby ? 0.0001 : dt, lobby, Math.min(1, acc * g.r.hz));
}
requestAnimationFrame(frame);
/** 僅供自動化測試讀取狀態 */
Object.assign(window, { __yh: { get g() { return g; }, get id() { return id; }, ctl, view } });
