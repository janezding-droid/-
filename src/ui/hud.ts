import { Game } from "../core/game";
import { agents } from "../config/agents";
import { dist } from "../core/model";
import { Control, touch } from "../input/control";
export const el = (s: string) => document.getElementById(s)!;
const put = (s: string, msg: string) => {
  const e = el(s);
  if (e.innerHTML !== msg) e.innerHTML = msg;
};
export function hud(g: Game, id: number, c: Control) {
  const p = g.ps[id],
    a = agents[p.a],
    atk = p.team === g.attack,
    cd = p.cd;
  const pick = g.loot.some((l) => (atk || l.drop) && dist(l, p) < g.r.pickup);
  put(
    "score",
    "<strong>" +
      g.scores[p.team] +
      "</strong>　 " +
      (atk ? "奪寶" : "防守") +
      " " +
      (g.leg + 1) +
      " / " +
      g.r.rounds * 2 +
      "　" +
      Math.ceil(g.time) +
      "s　 " +
      g.scores[1 - p.team],
  );
  put(
    "status",
    g.phase === "prep"
      ? "備戰　" +
          (atk ? "前往菱形拾寶，進青圈交付" : "阻止對方交付，回收掉落物")
      : g.phase === "break"
        ? "本局結束　即將攻守互換"
        : p.dead
          ? p.dead < 0
            ? "本局陣亡 · 觀戰中"
            : "復活倒數 " + Math.ceil(p.dead)
          : c.aim
            ? c.aim + "　下滑取消"
            : p.t.counter
              ? "彈反成功！立即反擊"
              : p.t.mute || p.t.air || p.t.jam
                ? "受控　撤離暫停"
                : p.bar
                  ? "撤離進度　" + Math.floor((100 * p.bar) / g.r.extract) + "%"
                  : pick
                    ? (atk ? "拾取寶物" : "回收掉落") + (touch ? "" : " [F]")
                    : "撤離點輪替　" + Math.ceil(g.rotate) + "s",
  );
  put(
    "health",
    a.name +
      "　" +
      Math.ceil(p.hp) +
      " / " +
      p.max +
      (p.shield ? " +" + Math.round(p.shield) : "") +
      "　◆ " +
      p.bag +
      "　" +
      p.gold +
      ' G<i style="width:' +
      Math.round((p.hp / p.max) * 100) +
      '%"></i>',
  );
  el("store").hidden = !atk || g.phase !== "prep";
  const keys = ["Q", "E", "R", "B", "D"] as const;
  if (touch) {
    for (const k of keys) {
      const b = document.querySelector<HTMLElement>("[data-k=" + k + "]")!;
      b.textContent = cd[k]
        ? cd[k].toFixed(1)
        : k === "B"
          ? "擋"
          : k === "D"
            ? "閃"
            : k;
      b.style.opacity = cd[k] ? ".6" : "1";
    }
    document.querySelector<HTMLElement>("[data-k=F]")!.hidden = !pick;
  } else
    put(
      "guide",
      document.pointerLockElement
        ? keys
            .map(
              (k) =>
                (k === "B"
                  ? "右鍵 擋"
                  : k === "D"
                    ? "空格 閃"
                    : k + " " + a.skills[k].name) +
                (cd[k] ? " " + cd[k].toFixed(1) : ""),
            )
            .join("　")
        : "點擊畫面鎖定滑鼠　WASD 移動 · 左攻右擋 · F 拾取 · B 商店",
    );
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
