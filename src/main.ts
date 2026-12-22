import "./ui/style.css";
import { agents } from "./config/agents";
import { rules, sprint, Rules } from "./config/rules";
import { shop, prices } from "./config/shop";
import { Game } from "./core/game";
import { View } from "./render/view";
import { Control, touch } from "./input/control";
import { el, hud, board } from "./ui/hud";
import "./ui/arena.css";
import { unlock, play, ambience, mute } from "./audio/sfx";
import type { Room } from "./net/room";
const world = el("world") as HTMLCanvasElement,
  panel = el("panel") as HTMLDialogElement;
let hero = 2,
  g = new Game({ ...rules, bots: 0, size: 1 }, [hero]),
  id = 0,
  lobby = true,
  modal = "",
  room: Room | undefined,
  ended = false,
  phase = "";
const r = { ...rules },
  view = new View(world, el("overlay") as HTMLCanvasElement);
if (touch) document.body.classList.add("touch");
const ctl = new Control(world, toggle);
let count = 0,
  failed = 0;
for (const k of ["solo", "net", "preview"])
  (el(k) as HTMLButtonElement).disabled = true;
Promise.all(
  [
    "maps/urban_arena",
    ...Array.from({ length: 6 }, (_, i) => "agents/" + i),
  ].map(async (key) => {
    try {
      await view.manager.get(key);
    } catch {
      failed++;
    }
    document.querySelector("progress")!.value = ++count;
    el("loading").textContent = "準備競技場　" + count + " / 7";
  }),
).then(() => {
  for (const k of ["solo", "net", "preview"])
    (el(k) as HTMLButtonElement).disabled = false;
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      el("boot").hidden = true;
      if (failed) el("hint").textContent = "部分資產未載入，已啟用簡化模型。";
    }),
  );
});
window.addEventListener(
  "pointerdown",
  () => {
    try {
      unlock();
    } catch {}
  },
  { once: true },
);
document.addEventListener("click", (e) => {
  if ((e.target as Element)?.closest("button")) play("ui", 0.55);
});
el("go").onclick = () => {
  if (!room && g.phase === "prep") g.time = 0;
};

el("preview").onclick = async () => {
  const chosen = hero;
  try {
    await view.manager.get("agents/" + chosen);
    if (lobby && hero === chosen) view.preview = 2.6;
  } catch {
    el("hint").textContent = "角色資產尚未載入，請重整頁面。";
  }
};
function choose(i: number) {
  view.preview = 0;
  hero = i;
  g = new Game({ ...r, bots: 0, size: 1 }, [i]);
  const a = agents[i];
  el("heroes").innerHTML = agents
    .slice(0, 6)
    .map(
      (h) =>
        '<button style="--tone:' +
        h.color +
        '" class="' +
        (i === h.id ? "active" : "") +
        '">' +
        h.name +
        "<b>" +
        h.role +
        "</b></button>",
    )
    .join("");
  Array.from(el("heroes").children).forEach(
    (b, j) => ((b as HTMLElement).onclick = () => choose(j)),
  );
  el("title").textContent =
    a.name + "　/　" + a.basicAttack.name + "　" + a.hp + " HP";
  el("info").innerHTML =
    "<strong>被動</strong>　" +
    a.passive +
    "　 ·　" +
    a.dps +
    " DPS<br>" +
    Object.entries(a.skills)
      .map(([k, s]) => "<strong>" + k + "</strong> " + s.name)
      .join("　") +
    "<br>" +
    [
      "近戰疊流血，Q 引爆回血，E 反彈疊傷。",
      "Q 反射飛彈，E 擊飛並摧毀岩障。",
      "Q 架塔，E 布置爆桶，R 三連貫穿。",
      "Q 岩刺築牆，E 滾石沿路留火。",
      "Q 聚敵，E 第三波沉默，R 吞噬投射物。",
      "Q 隨行治療，E 震退，R 記錄傷害並反爆。",
    ][i];
}
choose(hero);
const size = el("size") as HTMLSelectElement;
size.onchange = () => {
  r.size = +size.value;
  r.bots = r.size * 2 - 1;
};
const mode = el("mode") as HTMLSelectElement;
mode.onchange = () => {
  const quick = mode.value !== "classic";
  Object.assign(
    r,
    quick ? { ...sprint, rookie: mode.value === "easy" } : { ...rules },
  );
  size.value = quick ? "2" : "3";
  r.size = +size.value;
  r.bots = r.size * 2 - 1;
  el("hint").textContent = quick
    ? "6 局 · 靠近 ◆ 自動拾取，青圈內交付 3 秒。末 15 秒攻方停復活。"
    : "10 局 · 攻方單命，按 F 或拾取鍵拿寶。守方死亡後等待遞增。";
};
mode.dispatchEvent(new Event("change"));
function close() {
  panel.close();
  modal = "";
  ctl.active = !lobby && !ended;
  ctl.reset();
}
panel.oncancel = (e) => {
  e.preventDefault();
  if (!ended && modal !== "waiting") close();
};
function show(k: string, title: string, body: string, can = true) {
  modal = k;
  ctl.reset();
  ctl.active = false;
  document.exitPointerLock?.();
  panel.innerHTML =
    "<h2>" +
    title +
    "</h2>" +
    body +
    (can ? '<button id="close">關閉</button>' : "");
  if (can) el("close").onclick = close;
  if (!panel.open) panel.showModal();
}
function awards(g: Game) {
  const champ = (f: (p: Game["ps"][number]) => number) => {
    const p = [...g.ps].sort((a, b) => f(b) - f(a))[0];
    return f(p) ? agents[p.a].name + " #" + (p.id + 1) : "—";
  };
  return (
    "<p>MVP　" +
    champ((p) => p.score + 50 * p.kills) +
    "　·　交付王　" +
    champ((p) => p.score) +
    "　·　擊殺王　" +
    champ((p) => p.kills) +
    "</p>"
  );
}
const home = '<button onclick="location.reload()">返回大廳</button>';
function toggle(k: string, on = true) {
  if (ended || modal === "waiting") return;
  if (k === "Tab" && !on) {
    if (modal === k) close();
    return;
  }
  if (modal === k || (modal && k === "Escape")) {
    close();
    return;
  }
  const p = g.ps[id];
  if (k === "F3") {
    const fields: [keyof Rules, string, number, number][] = [
      ["rounds", "大回合（每回合兩局）", 1, 30],
      ["duration", "每局秒數", 5, 900],
      ["prep", "備戰秒數", 1, 90],
      ["bots", "單機 AI 數量", 0, r.size * 2 - 1],
      ["gold", "起始金幣", 0, 99999],
      ["respawn", "復活秒數", 1, 60],
      ["increment", "死亡遞增秒數", 0, 30],
      ["seed", "亂數種子", 0, 999999],
    ];
    show(
      k,
      "調試面板　/　F3",
      fields
        .map(
          ([key, name, min, max]) =>
            "<label>" +
            name +
            '<input type=number id="f' +
            key +
            '" min="' +
            min +
            '" max="' +
            max +
            '" value="' +
            (lobby ? r : g.r)[key] +
            '" ' +
            (lobby ? "" : "disabled") +
            "></label>",
        )
        .join("") +
        (lobby
          ? '<button class="primary" id="apply">套用設定</button>'
          : "<p>對戰中唯讀，返回大廳可修改。</p>"),
    );
    if (lobby)
      el("apply").onclick = () => {
        for (const [key, , min, max] of fields) {
          const v = Number((el("f" + key) as HTMLInputElement).value);
          Object.assign(r, {
            [key]: Math.round(
              Math.min(max, Math.max(min, Number.isFinite(v) ? v : min)),
            ),
          });
        }
        close();
        el("hint").textContent =
          r.rounds * 2 +
          " 局　每局 " +
          r.duration +
          " 秒　AI × " +
          r.bots +
          "　起始 " +
          r.gold +
          " G";
      };
  } else if (!lobby) {
    if (k === "Tab") show(k, "即時戰況", board(g, id));
    if (k === "Escape") {
      show(
        k,
        "對戰選單",
        "<p>" +
          (room ? "連線對戰持續進行" : "單機暫停") +
          "</p><p>WASD 移動 · 左鍵普攻 · 右鍵格擋 · 空白閃避 · Q E R 技能 · F 拾取 · B 商店 · Tab 戰況</p>" +
          '<button id="quality">切換畫質</button><button id="fpsToggle">幀率</button><button id="mute">音效開關</button>' +
          home,
      );
      el("mute").onclick = mute;
      el("fpsToggle").onclick = () => {
        showFPS = !showFPS;
        el("perf").textContent = "";
        el("fpsToggle").textContent = showFPS ? "隱藏幀率" : "顯示幀率";
      };
      el("quality").onclick = () => {
        const q = (Number(localStorage.yhQuality ?? 1) + 1) % 3;
        localStorage.yhQuality = q;
        window.dispatchEvent(new Event("resize"));
        el("quality").textContent = "畫質 " + ["低", "中", "高"][q];
      };
    }
    if (k === "KeyB" && p.team === g.attack && g.phase === "prep") {
      show(
        k,
        "備戰商店　" + p.gold + " G",
        "<p>攻方限定　最多兩件，換防時暫停效果。</p>" +
          shop
            .map(
              (s, j) =>
                '<button id="buy' +
                j +
                '">' +
                s +
                " T" +
                p.items[j] +
                "　" +
                (prices[p.items[j]] ? prices[p.items[j]] + " G" : "已滿") +
                "</button>" +
                [
                  "傷害 +5% → 10%",
                  "生命 +6% → 12%",
                  "移速 +4% → 8%，閃避冷卻 −8% → 15%",
                  "冷卻 −6% → 12%，滿階彈反回 20 HP",
                ][j] +
                "<br>",
            )
            .join(""),
      );
      shop.forEach(
        (_, j) =>
          (el("buy" + j).onclick = () => {
            ctl.buy = j;
            close();
          }),
      );
    }
  }
}
for (const [s, k] of Object.entries({
  dev: "F3",
  board: "Tab",
  menu: "Escape",
  store: "KeyB",
}))
  el(s).onclick = () => toggle(k);
function begin(game: Game, net?: Room) {
  view.preview = 0;
  g = game;
  room = net;
  phase = "";
  ended = false;
  acc = 0;
  view.feedback.seq = 0;
  el("go").dataset.solo = net ? "" : "yes";
  id = net?.id ?? 0;
  lobby = false;
  el("lobby").hidden = true;
  el("hud").hidden = false;
  close();
  ctl.yaw = g.ps[id].yaw;
}
el("solo").onclick = () => {
  unlock();
  begin(new Game({ ...r }, [hero]));
};
el("net").onclick = async () => {
  show(
    "net",
    "多人房",
    '<p>留空建房，或填入七碼房號加入對戰。先在大廳選好特務。</p><input placeholder="房號" maxlength="7" id="code"><button id="connect">連線</button>',
  );
  el("connect").onclick = async () => {
    unlock();
    try {
      const config = await fetch("./firebase.json", { cache: "no-store" }).then(
        (r) => r.json(),
      );
      if (!config.databaseURL || !config.apiKey || !config.projectId)
        throw Error("多人房設定載入失敗");

      const code = (el("code") as HTMLInputElement).value.trim().toUpperCase();
      show("waiting", "連線中", home, false);
      const { connect } = await import("./net/room");
      await connect(
        config,
        code,
        hero,
        { ...r, rookie: false },
        (msg, host, start) => {
          show(
            "waiting",
            msg,
            host
              ? '<button id="launch">開始對戰 · AI 補位</button>' + home
              : "等待房主開始　" + home,
            false,
          );
          if (host) el("launch").onclick = start;
        },
        (n) => begin(n.game, n),
      );
    } catch (e) {
      show("error", "連線失敗", '<p id="err"></p>' + home);
      el("err").textContent =
        /admin-restricted-operation|ADMIN_ONLY_OPERATION|operation-not-allowed|configuration-not-found/.test(
          String(e),
        )
          ? "Firebase 尚未開放匿名登入"
          : /permission.denied/i.test(String(e))
            ? "資料庫未授權此房間，請檢查 rooms 規則"
            : String(e);
    }
  };
};
let showFPS = false,
  frames = 0,
  windowStart = performance.now();
let last = performance.now(),
  acc = 0;
function frame(now: number) {
  const dt = Math.min(0.2, (now - last) / 1000);
  last = now;
  frames++;
  if (now - windowStart > 700) {
    if (showFPS)
      el("perf").textContent =
        Math.round((1000 * frames) / (now - windowStart)) + " FPS";
    frames = 0;
    windowStart = now;
  }
  const local = g.ps[id];
  ambience(
    dt,
    lobby,
    g.phase === "play" && (!!local.bag || g.time < 10),
    g.phase === "play" && !local.dead && Math.hypot(local.vx, local.vz) > 1,
  );

  if (!lobby && !ended) {
    if (room || (modal !== "Escape" && !(touch && innerHeight > innerWidth)))
      acc += dt;
    while (acc >= 1 / g.r.hz && g.phase !== "end") {
      const i = ctl.read(g, id);
      if (room) room.step(i);
      else g.step({ 0: i });
      acc -= 1 / g.r.hz;
    }
    if (modal === "Tab" && g.tick % 12 === 0) {
      const table = panel.querySelector("table");
      if (table) table.outerHTML = board(g, id);
    }
    if (phase !== g.phase) {
      phase = g.phase;
      if (phase === "prep") {
        ctl.yaw = g.ps[id].yaw;
        ctl.reset();
      }
      if (phase !== "prep" && modal === "KeyB") close();
      if (phase === "end") {
        ended = true;
        const team = g.ps[id].team,
          d = g.scores[team] - g.scores[1 - team];
        show(
          "end",
          (d === 0 ? "平手" : d > 0 ? "勝利" : "落敗") +
            "　" +
            g.scores[team] +
            " : " +
            g.scores[1 - team],
          board(g, id) +
            awards(g) +
            (!room
              ? '<button class="primary" id="again">再來一場</button>'
              : "") +
            home,
          false,
        );
        if (!room)
          el("again").onclick = () =>
            begin(new Game({ ...r, seed: ++r.seed }, [hero]));
      }
    }
    hud(g, id, ctl);
  }
  view.draw(g, id, ctl, dt, lobby);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
