import { agents } from "../config/agents";
import type { Rules } from "../config/rules";
import { Reel, Shot, mime, record } from "../replay/reel";
import type { Clip } from "../replay/tape";
import type { View } from "../render/view";
import { play, unlock } from "../audio/sfx";
import { touch } from "../input/control";
import { el } from "./hud";
/** 賽後高光：選片段、換視角、下載影片。畫面直接使用遊戲畫布，介面只占底部一列。 */
type Cut = { url: string; file: File; text: string };
export class Highlights {
  reel?: Reel; k = 0; who = 0; shot: Shot = "fp"; busy?: AbortController; cuts: Cut[] = []; tall = false; hidden = 0;
  constructor(private view: View, private clips: Clip[], private r: Rules, private back: () => void) {
    document.body.classList.add("reeling"); el("reel").hidden = false; view.reel = view.clean = true;
    el("reel").innerHTML = `<div class="clips" role="tablist">${clips.map((c, i) => `<button role="tab" data-i="${i}" style="--c:${agents[c.frames[0].ps[c.star].a].color}"><b>${c.title.split("　")[1]}</b><span>${c.tags.join("、")}</span><small>第 ${c.leg + 1} 回合　${Math.round(c.frames.length / c.rate)} 秒</small></button>`).join("")}</div>
<div class="ctl"><select id="rv" aria-label="視角"></select><select id="rs" aria-label="影片比例"><option value="0">橫向 16:9</option><option value="1">直向 9:16</option></select><button id="rp">暫停</button><button id="rd" class="primary">下載這個視角</button><button id="ra">下載三種視角</button><button id="rx">返回結算</button></div>
<div id="rn" role="status"></div><div id="rl"></div>`;
    el("reel").querySelectorAll<HTMLElement>("[data-i]").forEach((b) => (b.onclick = () => this.pick(+b.dataset.i!)));
    el("rv").onchange = (e) => { const [s, w] = (e.target as HTMLSelectElement).value.split(":"); void this.load(s as Shot, +w); }; el("rs").onchange = (e) => (this.tall = (e.target as HTMLSelectElement).value === "1");
    el("rp").onclick = () => { const q = this.reel; if (!q) return; if (q.over) q.rewind(); else q.paused = !q.paused; el("rp").textContent = q.paused ? "播放" : "暫停"; };
    el("rd").onclick = () => void this.save([[this.shot, this.who]]); el("ra").onclick = () => { const s = this.clips[this.k].star; void this.save([["fp", s], ["tp", s], ["orbit", s]]); };
    el("rx").onclick = () => (this.busy ? this.busy.abort() : this.close()); if (!mime()) { for (const k of ["rd", "ra"]) (el(k) as HTMLButtonElement).disabled = true; this.note("這個瀏覽器可以重播，但不支援輸出影片。"); }
    this.pick(0);
  }
  private note(t: string) { el("rn").textContent = t; }
  private hero(id: number) { return this.clips[this.k].frames[0].ps[id].a; }
  private label(s: Shot, w: number) { return s === "tp" ? "跟隨鏡頭" : s === "orbit" ? "環繞鏡頭" : agents[this.hero(w)].name + "第一人稱"; }
  pick(i: number) {
    if (this.busy) return; this.k = i; const c = this.clips[i], ps = c.frames[0].ps, name = (w: number) => agents[ps[w].a].name, opt = (v: string, t: string) => `<option value="${v}">${t}</option>`, rest = ps.filter((p) => p.id !== c.star && !c.victims.includes(p.id) && !p.dead);
    el("reel").querySelectorAll("[data-i]").forEach((b, j) => b.setAttribute("aria-selected", String(i === j)));
    el("rv").innerHTML = opt("fp:" + c.star, `${name(c.star)}　主角第一人稱`) + opt("tp:" + c.star, "跟隨鏡頭") + opt("orbit:" + c.star, "環繞鏡頭") + c.victims.map((v) => opt("fp:" + v, `${name(v)}　被擊倒的視角`)).join("") + rest.map((p) => opt("fp:" + p.id, `${name(p.id)}　${p.team === ps[c.star].team ? "隊友" : "對手"}視角`)).join("");
    void this.load("fp", c.star);
  }
  /** 換視角；第一人稱需要該特務的雙手模型，沒有就先下載 */
  async load(shot: Shot, who: number) {
    this.shot = shot; this.who = who; const a = this.hero(who), job = this.view.manager.depot; if (shot === "fp") { if (job.jobs.get(`agents/${a}_fp`)?.state !== "done") this.note(`載入${agents[a].name}的武器`); try { await job.get(`agents/${a}_fp`, 0); this.view.pre(a); await new Promise((r) => setTimeout(r, 60)); this.note(""); } catch { this.note("武器模型下載失敗，請檢查網路後再選一次。"); } }
    if (this.shot !== shot || this.who !== who) return; this.reel = new Reel(this.view, this.clips[this.k], this.r, who, shot); el("rp").textContent = "暫停"; this.hidden = 0;
  }
  private async save(list: [Shot, number][]) {
    if (this.busy) return; unlock(); const stop = (this.busy = new AbortController()), was: [Shot, number] = [this.shot, this.who], c = this.clips[this.k], tall = this.tall; this.lock(true);
    try {
      for (const [n, [s, w]] of list.entries()) {
        await this.load(s, w); const text = this.label(s, w); if (!this.reel) continue;
        const b = await record(this.reel, tall ? [720, 1280] : [1280, 720], (u) => this.note(`錄製${text}　${list.length > 1 ? `第 ${n + 1}／${list.length} 支　` : ""}${Math.round(u * 100)}%　請停留在這個畫面`), stop.signal);
        const file = new File([b], `特戰英灝 第${c.leg + 1}回合 ${c.title.split("　")[1]} ${text}${tall ? " 直向" : ""}.${b.type.includes("mp4") ? "mp4" : "webm"}`, { type: b.type }), cut = { url: URL.createObjectURL(b), file, text: `${text}${tall ? "　直向" : ""}　${(b.size / 1e6).toFixed(1)} MB` };
        this.cuts.push(cut); this.list(); this.download(cut);
      }
      this.note(list.length > 1 ? "三種視角都錄好了。若瀏覽器只存了一支，請按下方按鈕個別儲存。" : "影片已儲存。沒有自動下載時，請按下方按鈕。"); play("bank", 0.7);
    } catch (e) { this.note(e instanceof Error ? e.message : String(e)); }
    this.busy = undefined; this.lock(false); await this.load(...was); (el("rv") as HTMLSelectElement).value = was.join(":");
  }
  private lock(on: boolean) { el("reel").classList.toggle("busy", on); el("reel").querySelectorAll<HTMLButtonElement>("button, select").forEach((b) => (b.disabled = on && b.id !== "rx")); el("rx").textContent = on ? "取消錄製" : "返回結算"; if (!on && !mime()) for (const k of ["rd", "ra"]) (el(k) as HTMLButtonElement).disabled = true; }
  private download(c: Cut) { const a = document.createElement("a"); a.href = c.url; a.download = c.file.name; a.click(); }
  private list() {
    const share = touch && !!navigator.canShare?.({ files: [this.cuts[0].file] }); el("rl").innerHTML = this.cuts.map((c, i) => `<button data-s="${i}">${share ? "分享或儲存" : "儲存"}　${c.text}</button>`).join("");
    el("rl").querySelectorAll<HTMLElement>("[data-s]").forEach((b) => (b.onclick = () => { const c = this.cuts[+b.dataset.s!]; if (share) navigator.share({ files: [c.file] }).catch((e) => { if (e.name !== "AbortError") this.download(c); }); else this.download(c); }));
  }
  /** 由主迴圈每格呼叫；播完停一下再重頭播放 */
  frame(dt: number) { const q = this.reel; if (!q) return; if (q.frame(dt) && !this.busy && (this.hidden += dt) > 0.8) { this.hidden = 0; q.rewind(); } }
  close() { for (const c of this.cuts) URL.revokeObjectURL(c.url); this.reel = undefined; this.view.reel = this.view.clean = false; this.view.shot = "fp"; this.view.fixed = undefined; this.view.resize(); el("reel").hidden = true; el("reel").innerHTML = ""; document.body.classList.remove("reeling"); this.back(); }
}
