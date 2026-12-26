import { Lesson, steps } from "../career/lesson";
import { touch } from "../input/control";
import { icon } from "./icons";
const el = (id: string) => document.getElementById(id)!; let shown = "";
/** 導引卡：第幾步、要做什麼、進度；同時在對應按鍵上打光 */
export function drawLesson(l: Lesson | undefined, skip: () => void) {
  const box = el("lesson"), on = !!l && !l.over; document.body.classList.toggle("lesson", !!l); document.body.dataset.step = on ? l!.step.id : "";
  if (!on) { if (shown) { shown = ""; box.hidden = true; box.innerHTML = ""; document.querySelectorAll(".teach").forEach((x) => x.classList.remove("teach")); } return; }
  const s = l!.step;
  if (shown !== s.id) {
    shown = s.id; box.hidden = false; box.innerHTML = `<header><b>${s.title}</b><span>${l!.i + 1}／${steps.length}</span></header><p>${s.text(touch, l!.melee)}</p><u><i></i></u><button id="hop">跳過這步${touch ? "" : "　N"}</button>`; el("hop").onclick = skip; box.animate([{ transform: "translate(-50%, -14px)", opacity: 0 }, { transform: "translate(-50%, 0)", opacity: 1 }], { duration: 260, easing: "cubic-bezier(.2,.9,.3,1)" });
    document.querySelectorAll(".teach").forEach((x) => x.classList.remove("teach"));
  }
  if (s.key) (touch ? document.querySelector(`[data-k=${s.key}]`) : document.getElementById("key" + s.key))?.classList.add("teach");
  (box.querySelector("u i") as HTMLElement).style.width = Math.min(100, (100 * l!.done) / s.need) + "%";
}
export const lessonDone = `<p>核心裝好後，守到引爆就贏下回合；防守方則要拆除核心，或把進攻方全部擊倒。</p><ul class="learn"><li>${icon("A0")}<b>核心死鬥</b>陣亡後要等下一回合，先拿 4 勝</li><li>${icon("star")}<b>奪寶</b>搶寶物送到撤離點，陣亡可復活</li></ul><button id="first" class="primary">來一場新手練習</button>`;
