import { agents } from "../config/agents";
import { within, type Depot, type Job } from "../render/depot";
import { el } from "./hud";
/** 載入畫面：逐項顯示下載、解碼與編譯進度；停頓時說明原因並自動重試，失敗時讓玩家選擇。 */
export type Item = { path: string; label: string; must: boolean };
const mb = (n: number) => (n / 1048576).toFixed(1), kb = (n: number) => (n > 943718 ? mb(n) + " MB" : Math.round(n / 1024) + " KB");
export const label = (path: string) => { const m = path.match(/^agents\/(\d+)(_fp)?$/); return m ? `${agents[+m[1]].name}${m[2] ? "的雙手與武器" : ""}` : path === "props/props" ? "技能道具" : path === "props/props_street" ? "街區道具" : path; };
let stamp = 0;
/** 顯示並等待清單全部就緒。回傳 false 表示玩家選擇略過缺少的特務先進場。 */
export async function loading(depot: Depot, title: string, items: Item[], prepare: (tell: (s: string, u: number) => void) => Promise<void>) {
  const me = ++stamp, box = el("boot"), bar = document.querySelector<HTMLProgressElement>("#boot progress")!, steps = el("steps"), note = el("loading"), retry = el("retry") as HTMLButtonElement, skip = el("skip") as HTMLButtonElement;
  box.hidden = false; box.style.opacity = "1"; el("goal").textContent = title; retry.hidden = skip.hidden = true; let skipped = false, t0 = performance.now(), last = depot.bytes, speed = 0;
  const groups = [["場地", items.filter((i) => i.path.startsWith("maps/"))], ["特務", items.filter((i) => i.path.startsWith("agents/"))], ["技能道具", items.filter((i) => i.path.startsWith("props/"))]] as [string, Item[]][];
  const job = (i: Item): Job | undefined => depot.jobs.get(i.path); items.forEach((i) => void depot.get(i.path, 0).catch(() => {})); const total = items.reduce((n, i) => n + (job(i)?.size ?? 1), 0); let stageText = "", stageAt = 0;
  const row = (state: string, name: string, info: string) => `<li class="${state}"><i></i><b>${name}</b><span>${info}</span></li>`;
  const paint = () => {
    if (me !== stamp) return; const js = items.map(job), now = performance.now();
    if (now - t0 > 500) { const v = ((depot.bytes - last) / (now - t0)) * 1000; speed = speed ? speed * 0.6 + v * 0.4 : v; last = depot.bytes; t0 = now; }
    const got = js.reduce((n, j) => n + (j ? (["build", "done"].includes(j.state) ? j.size : j.got) : 0), 0), built = js.filter((j) => j?.state === "done").length, all = built === items.length;
    bar.value = all || stageAt ? 0.85 + 0.15 * stageAt : 0.7 * (got / total) + 0.15 * (built / items.length); el("pct").textContent = Math.floor(bar.value * 100) + "%";
    steps.innerHTML = groups.filter(([, l]) => l.length).map(([name, l]) => {
      const q = l.map(job), ok = q.filter((j) => j?.state === "done").length, bad = q.some((j) => j?.state === "fail"), size = q.reduce((n, j) => n + (j?.size ?? 0), 0), have = q.reduce((n, j) => n + (j ? (["build", "done"].includes(j.state) ? j.size : j.got) : 0), 0);
      const what = l.length === 1 ? l[0].label : `${ok}／${l.length} 名`; return row(bad ? "bad" : ok === l.length ? "ok" : "now", name, ok === l.length ? `${what}　完成` : have >= size ? `${what}　解壓縮並建立模型` : `${what}　${mb(have)}／${mb(size)} MB`);
    }).join("") + row(stageAt >= 1 ? "ok" : all || stageAt ? "now" : "", "進場準備", stageText || "等待素材");
    const fails = js.filter((j) => j?.state === "fail") as Job[], slow = js.find((j) => j?.state === "retry"), net = js.filter((j) => j?.state === "net") as Job[], build = js.find((j) => j?.state === "build");
    if (fails.length) { note.textContent = `下載失敗：${fails.map((j) => items.find((i) => i.path === j.path)!.label).join("、")}（${fails[0].why}）。請檢查網路後重試。`; retry.hidden = false; skip.hidden = items.some((i) => i.must && job(i)?.state !== "done"); }
    else if (stageAt || all) note.textContent = "";
    else if (slow) note.textContent = `${items.find((i) => i.path === slow.path)!.label}：${slow.why}，正在自動重試（第 ${slow.tries} 次，共 4 次）`;
    else if (net.length) { const idle = Math.min(...net.map((j) => now - j.at)); note.textContent = idle > 4000 ? `網路沒有回應 ${Math.round(idle / 1000)} 秒，超過 12 秒會自動重新連線` : `下載中：${net.map((j) => items.find((i) => i.path === j.path)!.label).join("、")}　${speed > 0 ? kb(speed) + "/秒" : ""}`; }
    else note.textContent = build ? `建立模型：${items.find((i) => i.path === build.path)!.label}` : "";
  };
  const timer = setInterval(paint, 120); paint();
  try {
    for (;;) {
      await Promise.allSettled(items.map((i) => depot.get(i.path, 0))); const bad = items.filter((i) => job(i)?.state === "fail"); if (!bad.length) break;
      paint(); const go = await new Promise<boolean>((r) => { retry.onclick = () => r(true); skip.onclick = () => r(false); addEventListener("online", () => r(true), { once: true }); }); retry.hidden = skip.hidden = true;
      if (!go) { skipped = true; break; }
    }
    // 編譯階段最多等一分鐘；驅動程式不回應時照常進場，不讓畫面停在這裡
    await within(prepare((s, u) => { stageText = s; stageAt = Math.max(0.01, u); paint(); }), 60000, "進場準備逾時").catch(console.warn);
  } finally { clearInterval(timer); }
  return !skipped;
}
export function hideLoading() { const b = el("boot"), me = stamp; b.style.opacity = "0"; setTimeout(() => { if (me === stamp) b.hidden = true; }, 350); }
