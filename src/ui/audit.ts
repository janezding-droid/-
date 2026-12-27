import { Flag, flagName, GAME, inspect, LIMIT, marathon, overlap, Rec, review } from "../career/audit";
import { esc } from "../career/profile";
import { agents } from "../config/agents";
import { isUnlisted } from "../config/unlisted";
import { icon } from "./icons";
import { clock, facts, kda, num, pct, sign } from "./report";
type Man = { uid: string; name: string; rank: unknown; recs: Rec[]; sum: Flag[]; bad: [Rec, Flag[]][]; score: number; fail?: string };
const weight: Record<Flag["k"], number> = { auto: 12, cheat: 10, quit: 4, skill: 3, tech: 1 };
const chips = (l: Flag[]) => { const n = new Map<Flag["k"], number>(); for (const f of l) n.set(f.k, (n.get(f.k) ?? 0) + 1); return [...n].sort((a, b) => weight[b[0]] - weight[a[0]]).map(([k, c]) => `<em class="f-${k}">${flagName[k]}${c > 1 ? " " + c : ""}</em>`).join(""); };
const when = (t: number) => new Date(t).toLocaleString("zh-TW", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false });
/** 對戰監看：列出近期玩家，依異常程度排序；點開看每一場 */
export async function auditPage(box: HTMLElement, done?: (men: Man[]) => void) {
  box.innerHTML = "<p>讀取中</p>"; const c = await import("../net/cloud"), link = await c.online(), { rows } = await c.ranking(link);
  const men: Man[] = await Promise.all(rows.filter((r) => r.ts).sort((a, b) => b.ts - a.ts).slice(0, 40).map(async (r) => {
    let recs: Rec[] = [], fail = ""; try { recs = await c.readLogs(r.uid, link); } catch (e) { fail = c.explain(e); }
    const sum = review(recs, { core: r.core?.rating, loot: r.loot?.rating }), bad = recs.map((x): [Rec, Flag[]] => [x, inspect(x)]).filter((x) => x[1].length); return { uid: r.uid, name: r.name, rank: { core: r.core, loot: r.loot, ts: r.ts }, recs, sum, bad, fail, score: [...sum, ...bad.flatMap((x) => x[1])].reduce((n, f) => n + weight[f.k], 0) };
  }));
  if (!box.isConnected) return; if (men.length && men.every((m) => m.fail)) { box.innerHTML = `<p>${esc(men[0].fail!)}</p><p class="note">對戰紀錄需要新版資料庫規則。發佈前，每位玩家的紀錄會先留在自己的裝置，發佈後自動補傳。</p>`; return; }
  // 都在固定間隔連打、用同一名特務，又同時進行的帳號，很可能是同一套程式
  const steady = men.filter((m) => marathon(m.recs)), main = (m: Man) => m.recs[0]?.hero;
  for (const m of steady) { const w = steady.filter((x) => x !== m && main(x) === main(m)).map((x) => ({ x, t: overlap(m.recs, x.recs) })).filter((x) => x.t > 10); if (w.length) { m.sum.unshift({ k: "auto", text: `與 ${w.map((o) => `${o.x.name}（${Math.round(o.t)} 分）`).join("、")} 同時進行，都用${agents[main(m)]?.name}` }); m.score += 12; } }
  men.sort((a, b) => b.score - a.score || (b.recs[0]?.t0 ?? 0) - (a.recs[0]?.t0 ?? 0));
  done?.(men);
  const list = () => {
    box.innerHTML = `<div class="pick"><button id="dump">下載全部數據</button><span>${men.filter((m) => m.recs.length).length} 人有紀錄，${men.filter((m) => m.score).length} 人需要查看</span></div><div class="men">${men.map((m, i) => { const d = m.recs.filter((r) => r.st === "done"); return `<button data-man="${i}" ${m.recs.length ? "" : "disabled"}><b>${esc(m.name)}</b><span>${isUnlisted(m.uid) ? "不列入排行榜　" : ""}${m.recs.length ? `${m.recs.length} 場　排位勝率 ${pct(d.filter((r) => r.kind && r.win === 1).length, d.filter((r) => r.kind).length)}　最近 ${when(m.recs[0].t0)}` : "尚無紀錄"}</span><i>${chips([...m.sum, ...m.bad.flatMap((x) => x[1])])}</i></button>`; }).join("")}</div><p class="note">每人保留最近 ${LIMIT} 場。標記只代表需要查看，不等於作弊。</p>`;
    box.querySelectorAll<HTMLElement>("[data-man]").forEach((b) => (b.onclick = () => one(men[+b.dataset.man!]))); (box.querySelector("#dump") as HTMLElement).onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({ game: GAME, at: Date.now(), players: men.map(({ uid, name, recs }) => ({ uid, name, recs })) })], { type: "application/json" })); a.download = `yinghao-logs-${new Date().toISOString().slice(0, 10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
  };
  const one = (m: Man) => {
    box.innerHTML = `<div class="pick"><button id="men">返回名單</button><b>${esc(m.name)}</b></div>${m.sum.length ? `<ul class="flags">${m.sum.map((f) => `<li><em class="f-${f.k}">${flagName[f.k]}</em>${esc(f.text)}</li>`).join("")}</ul>` : ""}<div class="recs">${m.recs.map((r) => {
      const f = inspect(r), t = r.seat % 2, [k, d, as, dmg, taken, heal, shot, hit, head, par, time, move] = r.me.map(Number), min = Math.max(0.5, time / 60);
      return `<details><summary><i style="color:${agents[r.hero]?.color ?? "#fff"}">${icon("A" + Number(r.hero))}</i><b class="${r.st === "live" ? "" : r.win === 1 ? "up" : r.win === 0 ? "dn" : ""}">${r.st === "live" ? "進行中" : r.st === "quit" ? "離開" : r.win === 1 ? "勝" : r.win ? "平" : "敗"}</b><span>${esc(r.mode)}　${num(+r.s[t])}：${num(+r.s[1 - t])}　${k}／${d}／${as}</span><span>${r.kind ? `${Number(r.r0)} ${r.st === "live" ? "" : sign(Number(r.dr))}` : ""}</span><small>${when(r.t0)}</small><u>${chips(f)}</u></summary>${f.length ? `<ul class="flags">${f.map((x) => `<li><em class="f-${x.k}">${flagName[x.k]}</em>${esc(x.text)}</li>`).join("")}</ul>` : ""}${facts([["KDA", kda(k, as, d)], ["每分鐘傷害", num(dmg / min)], ["傷害", num(dmg)], ["承傷", num(taken + (r.me[15] || 0))], ["護甲吸收", r.me.length > 15 ? num(r.me[15]) : "舊版未記"], ["治療", num(heal)], ["命中率", pct(Math.min(hit, shot), shot)], ["爆頭", num(head)], ["彈反", num(par)], ["存活", clock(time)], ["移動", num(move) + " m"], ["敵隊平均", r.foe ? num(+r.foe) : "—"], ["幀率", r.fps ? num(+r.fps) : "—"], ["載入", num(+r.load) + " 秒"], ["裝置", r.touch ? "觸控" : "電腦"], ["連線", { solo: "單機", host: "房主", guest: "訪客" }[r.on] ?? "—"], ["重進", num(+r.back)], ["真人操作", r.input ? num(+r.input[0]) : "—"], ["版本", esc(r.v)]])}${r.at?.length ? `<p>命中最多的位置　${r.at.map((c) => `(${num(+c[0])}, ${num(+c[1])}) 命中 ${num(+c[3])}、承傷 ${num(+c[4])}、${num(+c[2])} 秒`).join("　")}</p>` : ""}<p>傷害來源　${["普攻", "Q", "E", "R", "其他"].map((n, i) => `${n} ${num(+r.src[i] || 0)}`).join("　")}</p><div class="wide"><table class="stat"><tr class="cap"><th>陣容</th><td>積分</td><td>擊倒／陣亡／助攻</td><td>傷害</td></tr>${[t, 1 - t].flatMap((x) => r.ps.map((q, i) => ({ q: q.map(Number), i })).filter((y) => y.i % 2 === x)).map(({ q, i }) => `<tr class="${i === r.seat ? "me" : ""}"><th>${i % 2 === t ? "我" : "敵"}　${agents[q[0]]?.name ?? "—"}${q[6] ? "<small>真人</small>" : ""}</th><td>${q[1] || "—"}</td><td>${q[2]}／${q[3]}／${q[4]}</td><td>${num(q[5])}</td></tr>`).join("")}</table></div>${r.legs.length ? `<p>逐局　${r.legs.map((l) => `${num(+l[t])}：${num(+l[1 - t])}${l[6] ? "（" + esc(l[6]) + "）" : ""}`).join("　")}</p>` : ""}</details>`; }).join("")}</div>`;
    (box.querySelector("#men") as HTMLElement).onclick = list;
  };
  list();
}
