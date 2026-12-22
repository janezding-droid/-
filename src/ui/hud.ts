import { Game } from "../core/game";
import { agents } from "../config/agents";
import { dist } from "../core/model";
import { Control, touch } from "../input/control";
import { objective, recap, skill } from "./signals";
import { play } from "../audio/sfx";
import { mods } from "../config/shop";
export const el = (s: string) => document.getElementById(s)!;
const prev = new Map<string, string>();
function put(id: string, s: string) {
  if (prev.get(id) !== s) {
    prev.set(id, s);
    el(id).innerHTML = s;
  }
}
const keys = ["Q", "E", "R", "B", "D"] as const;
const glyph = ["✣", "◎", "◆", "⬡", "»"];
let seq = 0,
  alertUntil = 0,
  feedUntil = 0,
  score = "",
  owner: Game | undefined,
  feed: string[] = [],
  priority = 0;
function ping(id: string) {
  el(id).animate(
    [
      { transform: "scale(.87)", opacity: 0.55 },
      { transform: "scale(1.08)" },
      { transform: "scale(1)", opacity: 1 },
    ],
    { duration: 300 },
  );
}
export function hud(g: Game, id: number, c: Control) {
  if (owner !== g) {
    owner = g;
    seq = alertUntil = feedUntil = priority = 0;
    feed = [];
    prev.clear();
    score = "";
    el("guide").innerHTML = keys
      .map((k) => '<div id="key' + k + '"></div>')
      .join("");
  }
  const p = g.ps[id],
    a = agents[p.a],
    atk = p.team === g.attack,
    cd = p.cd,
    now = performance.now(),
    target = objective(g, p),
    d = Math.round(dist(p, target.v)),
    prep = g.phase === "prep",
    live = g.phase === "play";
  const pick = g.loot.some((l) => (atk || l.drop) && dist(l, p) < g.r.pickup);
  const seconds = Math.max(0, Math.ceil(g.time)),
    clock =
      Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
  const points = g.scores.join(",");
  put(
    "score",
    '<div id="tally"><strong>' +
      g.scores[p.team] +
      "</strong><span>" +
      (atk ? "奪寶" : "防守") +
      " " +
      (g.leg + 1) +
      "/" +
      g.r.rounds * 2 +
      '</span><time class="' +
      (live && seconds <= 10 ? "urgent" : "") +
      '">' +
      clock +
      "</time><b>" +
      g.scores[1 - p.team] +
      "</b></div>",
  );
  if (points !== score) {
    ping("tally");
    score = points;
  }
  for (const e of g.events) {
    if (e.seq <= seq) continue;
    seq = e.seq;
    const q = g.ps[e.id],
      who = agents[q.a].name,
      enemy = q.team !== p.team;
    if (e.kind === "kill") {
      if (now > feedUntil) feed = [];
      feed.unshift(
        '<span class="' +
          (enemy ? "enemy" : "") +
          '">' +
          who +
          "</span>　" +
          skill(q, e.source) +
          '　›　<span class="' +
          (!enemy ? "enemy" : "") +
          '">' +
          agents[g.ps[e.target].a].name +
          "</span>",
      );
      feed = feed.slice(0, 2);
      feedUntil = now + 3500;
    }
    let msg = "",
      rank = 1;
    if (e.kind === "bank") {
      msg = who + " 交付成功　+" + e.n;
      rank = 4;
    }
    if (["loot", "rare"].includes(e.kind)) {
      msg =
        q.team !== g.attack
          ? who + " 回收寶物"
          : enemy
            ? "⚠ " + who + " 攜寶　攔截！"
            : e.id === id
              ? "◆ +" + e.n + "　前往交付圈"
              : who + " 拾寶　護送隊友";
      rank = 2;
    }
    if (e.kind === "ult" && enemy) {
      msg = "⚠ " + who + "　" + agents[q.a].skills.R.name;
      rank = 3;
    }
    if (e.kind === "kill" && e.id === id) {
      msg = "擊倒 " + agents[g.ps[e.target].a].name + "　+" + g.r.bounty + " G";
      rank = 3;
    }
    if (msg && (rank >= priority || now > alertUntil)) {
      priority = rank;
      alertUntil = now + (rank === 3 ? 1250 : 1900);
      put(
        "notice",
        '<div id="news" class="' +
          (enemy ? "enemy" : "") +
          '">' +
          msg +
          "</div>",
      );
      ping("news");
    }
  }
  el("notice").hidden = now > alertUntil || !!p.dead;
  put(
    "feed",
    now < feedUntil ? feed.map((x) => "<div>" + x + "</div>").join("") : "",
  );
  const locked = p.t.mute || p.t.air || p.t.jam;
  put(
    "status",
    prep
      ? "備戰 · " +
          (atk
            ? (g.r.quick
                ? "靠近金色寶物自動拾取"
                : "靠近寶物按 " + (touch ? "拾取" : "F")) + " → 進青圈交付"
            : "攔截攜寶者，回收掉落物")
      : !live
        ? "本局結束 · 攻守互換"
        : p.dead
          ? p.dead < 0
            ? "本局陣亡 · 觀戰中"
            : "重返戰場　" + Math.ceil(p.dead) + "s"
          : c.aim
            ? c.aim + "　下滑取消"
            : p.t.counter
              ? "彈反成功 · 立即反擊"
              : locked
                ? "受控中" + (p.bar ? " · 交付暫停" : "")
                : p.bar
                  ? "交付 " +
                    Math.floor((100 * p.bar) / g.r.extract) +
                    "%　" +
                    (dist(p, target.v) > g.r.radius ? "返回圈內" : "守住位置")
                  : pick && !g.r.quick
                    ? (atk ? "拾取寶物" : "回收掉落") + (touch ? "" : " [F]")
                    : (p.bag
                        ? "進青圈停留 3 秒"
                        : atk
                          ? "跟隨金色路標"
                          : "鎖定 " + target.name) +
                      "　·　換點 " +
                      Math.ceil(g.rotate) +
                      "s",
  );
  el("status").hidden = !el("notice").hidden && live && !p.bar && !locked;
  put("recap", p.dead ? recap(g, p) : "");
  put(
    "health",
    "<header>" +
      a.name +
      " <span>" +
      Math.ceil(p.hp) +
      " / " +
      p.max +
      (p.shield ? " +" + Math.ceil(p.shield) : "") +
      '</span></header><div><i style="width:' +
      (100 * p.hp) / p.max +
      '%"></i></div><footer>◆ ' +
      p.bag +
      "　" +
      p.gold +
      " G <span>" +
      (p.t.safe
        ? "出生保護"
        : p.t.dodge
          ? "閃避"
          : p.t.block
            ? "格擋"
            : p.bleed
              ? "流血 ×" + p.bleed
              : atk
                ? g.r.quick && g.time > g.r.suddenDeath
                  ? "可復活"
                  : "單命"
                : "守方") +
      "</span></footer>",
  );
  el("health").classList.toggle("low", p.hp < p.max * 0.3);
  el("store").hidden = !atk || !prep;
  el("go").hidden = !prep || !el("go").dataset.solo;
  const m = mods(p, g.attack);
  keys.forEach((k, j) => {
    const b = touch
      ? document.querySelector<HTMLElement>("[data-k=" + k + "]")!
      : el("key" + k);
    const s = k === "B" || k === "D" ? null : a.skills[k],
      left = cd[k],
      max = s
        ? s.cd * (k === "R" ? 1 : m.cd)
        : k === "B"
          ? g.r.blockCD
          : g.r.dodgeCD * m.dodge;
    if (!b.querySelector("b"))
      b.innerHTML = "<b></b><i></i><em></em><small></small>";
    const value = left ? left.toFixed(1) : "",
      name = s ? s.name : k === "B" ? "格擋" : "閃避";
    if (b.dataset.value === value + name) return;
    if (!left && b.classList.contains("cool")) {
      b.animate([{ boxShadow: "0 0 24px #ffc842" }, { boxShadow: "none" }], {
        duration: 450,
      });
      if (s && live) play("ready");
    }
    b.dataset.value = value + name;
    b.classList.toggle("cool", !!left);
    b.classList.add("ability");
    b.style.setProperty("--cd", Math.min(360, (left / max) * 360) + "deg");
    b.querySelector("b")!.textContent = touch
      ? s
        ? k
        : ""
      : k === "B"
        ? "右鍵"
        : k === "D"
          ? "空格"
          : k;
    b.querySelector("i")!.textContent = touch && !s ? name[0] : glyph[j];
    b.querySelector("em")!.textContent = value || (!touch && s ? "就緒" : "");
    b.querySelector("small")!.textContent = name;
  });
  el("help").hidden = touch || !!document.pointerLockElement || !!p.dead;
  document.querySelector<HTMLElement>("[data-k=F]")!.hidden = !pick || !!p.dead;
}
export function board(g: Game, id: number) {
  return (
    "<table><tr><th>隊伍</th><th>特務</th><th>擊殺</th><th>交付</th><th>生命</th></tr>" +
    g.ps
      .map(
        (q) =>
          '<tr class="' +
          (q.id === id ? "me" : "") +
          '"><td>' +
          (q.team === g.ps[id].team ? "我方" : "敵方") +
          "</td><td>" +
          agents[q.a].name +
          " #" +
          (q.id + 1) +
          (q.bot ? " AI" : "") +
          "</td><td>" +
          q.kills +
          "</td><td>" +
          q.score +
          "</td><td>" +
          Math.ceil(q.hp) +
          "</td></tr>",
      )
      .join("") +
    "</table>"
  );
}
