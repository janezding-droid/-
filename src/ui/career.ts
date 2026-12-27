import { agents } from "../config/agents";
import { levels } from "../config/ai";
import { isUnlisted, listed } from "../config/unlisted";
import base from "../config/balance.json";
import { ability, axes, blank, clean, esc, level, overall, Profile, rate, save, Sum, tier, tiers } from "../career/profile";
import { Kind, kindName, kinds } from "../career/ranked";
import { stages } from "../career/stages";
import type { HeroRow, Row, Stand } from "../net/cloud";
import { icon } from "./icons";
import { bindTabs, clock, facts, kda, num, pct, radar, sign, tabs } from "./report";
const el = (s: string) => document.getElementById(s)!, chip = (a: number) => `<i style="background:${agents[a].color}"></i>${agents[a].name}`;
const kit = (s: Sum, ranked: boolean) => { const m = Math.max(1, s.t / 60); return facts([["場次", s.g], ...((ranked ? [["勝率", pct(s.w, s.g)]] : []) as [string, string][]), ["KDA", kda(s.k, s.as, s.d)], ["擊倒", num(s.k)], ["每分鐘傷害", num(s.dmg / m)], ["命中率", pct(s.hit, s.shot)], ["爆頭率", pct(s.head, s.hit)], ["總得分", num(s.sc)], ["場均得分", num(rate(s.sc, s.g))], ["助攻", num(s.as)], ["治療", num(s.heal)], ["彈反", num(s.par)], ["攔下攜寶者", num(s.stop)], ["最高連殺", s.best], ["最有價值", s.mvp], ["上場時間", clock(s.t)]]); };
/** 數據來源：兩種排位各自獨立；「全部對戰」含練習與關卡，不列勝率 */
type Source = Kind | "all";
function mine(p: Profile, k: Source) {
  const src = k === "all" ? p : p.rank[k], ranked = k !== "all", v = ability(src.all), rows = Object.entries(src.heroes).sort((a, b) => b[1].g - a[1].g);
  return `<div class="split"><div>${radar(v)}<p class="note">綜合能力 ${overall(v)}${src.all.g < 5 ? "　再打 " + (5 - src.all.g) + " 場會更準" : ""}</p></div><div>${kit(src.all, ranked)}</div></div>${rows.length ? `<h3>常用英雄</h3><div class="wide"><table class="stat"><tr class="cap"><th>英雄</th><td>場次</td>${ranked ? "<td>勝率</td>" : ""}<td>KDA</td><td>場均傷害</td><td>場均得分</td><td>命中</td><td>能力</td></tr>${rows.map(([a, s]) => `<tr><th>${chip(+a)}</th><td>${s.g}</td>${ranked ? `<td>${pct(s.w, s.g)}</td>` : ""}<td>${kda(s.k, s.as, s.d)}</td><td>${num(s.dmg / s.g)}</td><td>${num(s.sc / s.g)}</td><td>${pct(s.hit, s.shot)}</td><td>${overall(ability(s))}</td></tr>`).join("")}</table></div>` : `<p>${ranked ? "打完第一場排位就會出現數據。" : "打完第一場就會出現英雄數據。"}</p>`}`;
}
const ladder = (p: Profile) => `<div class="ladder">${stages.map((s, i) => { const n = p.stages[i] ?? 0, open = !i || (p.stages[i - 1] ?? 0) > 0; return `<button data-stage="${i}" ${open ? "" : "disabled"}><b>${i + 1}　${s.name}</b><span>${s.brief}</span><small>${s.size} 對 ${s.size}　${levels[s.ai].name} AI　${s.rounds * 2} 局 × ${s.duration} 秒</small><small>${s.goals.map((g) => g.text).join("　")}</small><em>${[0, 1, 2].map((k) => `<s class="${k < n ? "ok" : ""}">${icon("star")}</s>`).join("")}</em></button>`; }).join("")}</div>`;
const history = (p: Profile) => p.log.length ? `<div class="wide"><table class="stat"><tr class="cap"><th>英雄</th><td>結果</td><td>賽制</td><td>比分</td><td>擊倒／陣亡／助攻</td><td>傷害</td><td>命中</td><td>評分</td><td>積分</td><td>時間</td></tr>${p.log.map((l) => `<tr><th>${chip(l.hero)}</th><td class="${l.win === 1 ? "up" : l.win ? "" : "dn"}">${l.win === 1 ? "勝" : l.win ? "平" : "敗"}</td><td>${esc(l.mode)} ${l.size}v${l.size}${l.online ? " 連線" : ""} ${l.foe ? "對手 " + l.foe : l.lv === undefined ? ["新手", "標準", "高手"][l.ai] ?? "" : levels[l.lv].name}</td><td>${l.s.join(" : ")}</td><td>${l.k}／${l.d}／${l.as}</td><td>${num(l.dmg)}</td><td>${l.acc}%</td><td>${l.grade}</td><td>${l.dr ? sign(l.dr) : "—"}</td><td>${new Date(l.at).toLocaleDateString("zh-TW", { month: "numeric", day: "numeric" })}</td></tr>`).join("")}</table></div>` : "<p>還沒有對戰紀錄。</p>";
const sorts: Record<string, [string, (r: Stand) => number, (r: Stand) => string]> = {
  rating: ["積分", (r) => r.rating, (r) => num(r.rating)], win: ["勝率（滿 5 場）", (r) => (r.all.g >= 5 ? r.all.w / r.all.g : -1), (r) => pct(r.all.w, r.all.g)], kda: ["KDA（滿 5 場）", (r) => (r.all.g >= 5 ? (r.all.k + r.all.as) / Math.max(1, r.all.d) : -1), (r) => kda(r.all.k, r.all.as, r.all.d)],
  ov: ["綜合能力", (r) => r.ov, (r) => String(r.ov)], k: ["總擊倒", (r) => r.all.k, (r) => num(r.all.k)], ...Object.fromEntries(axes.map((a, i) => ["a" + i, ["能力：" + a, (r: Stand) => r.ab[i] ?? 0, (r: Stand) => String(r.ab[i] ?? "—")]])),
};
/** 95% 威爾遜區間整段高於或低於五成才判定失衡，避免小樣本誤判 */
export function verdict(w: number, g: number) { if (g < 30) return ["樣本不足", ""]; const z = 1.96, p = w / g, c = (p + (z * z) / (2 * g)) / (1 + (z * z) / g), h = (z * Math.sqrt((p * (1 - p)) / g + (z * z) / (4 * g * g))) / (1 + (z * z) / g); return c - h > 0.52 ? ["偏強", "dn"] : c + h < 0.48 ? ["偏弱", "dn"] : ["平衡", "up"]; }
function heroTable(rows: Record<string, HeroRow>) {
  return `<div class="wide"><table class="stat"><tr class="cap"><th>英雄</th><td>勝率</td><td></td><td>場次</td><td>判定</td><td>場均擊倒</td><td>擊倒／陣亡</td><td>場均傷害</td><td>場均得分</td></tr>${agents.map(({ id: a }) => { const r = rows[a] ?? { g: 0, w: 0, k: 0, d: 0, s: 0, m: 0 }, [t, c] = verdict(r.w, r.g), q = rate(r.w, r.g); return { q: r.g ? q : -1, h: `<tr><th>${chip(a)}</th><td><b>${r.g ? (100 * q).toFixed(1) + "%" : "—"}</b></td><td><span class="mid"><i style="left:${Math.max(0, Math.min(100, q * 100))}%" ${r.g ? "" : "hidden"}></i></span></td><td>${num(r.g)}</td><td class="${c}">${t}</td><td>${r.g ? (r.k / r.g).toFixed(1) : "—"}</td><td>${r.g ? rate(r.k, Math.max(1, r.d)).toFixed(2) : "—"}</td><td>${r.g ? num(r.m / r.g) : "—"}</td><td>${r.g ? num(r.s / r.g) : "—"}</td></tr>` }; }).sort((a, b) => b.q - a.q).map((x) => x.h).join("")}</table></div>`;
}
export function careerHtml(p: Profile, on = 0) {
  const l = level(p.xp), next = (r: number) => tiers.find((t) => t[1] > r);
  return `<div class="who2"><label>暱稱<input id="nick" maxlength="12" placeholder="填寫後加入排名" value="${esc(p.name)}"></label>${kinds.map((k) => { const r = p.rank[k].rating, n = next(r); return `<div><b>${r}</b><span>${k === "core" ? "死鬥" : "奪寶"}　${tier(r)}${n ? `　距${n[0]} ${n[1] - r}` : ""}</span></div>`; }).join("")}<div><b>Lv ${l.n}</b><span>${l.xp}／${l.need}</span></div><div><b>${p.stages.reduce((a, b) => a + (b || 0), 0)}／${stages.length * 3}</b><span>關卡星數</span></div></div><div id="acct" class="acct"></div>` + tabs(["關卡", "我的數據", "對戰紀錄"], [ladder(p), `<div class="pick"><select id="mysrc" aria-label="數據來源"><option value="core">排位　核心死鬥</option><option value="loot">排位　奪寶</option><option value="all">全部對戰</option></select></div><div id="mydata">${mine(p, p.rank.core.all.g || !p.rank.loot.all.g ? "core" : "loot")}</div>`, history(p)], on);
}
/** 網址加上 ?audit 開啟對戰監看頁，之後這台裝置都看得到；?audit=0 關閉 */
const watcher = () => { try { const q = new URLSearchParams(location.search).get("audit"); if (q !== null) localStorage.yhAudit = q === "0" ? "" : "1"; return !!localStorage.yhAudit; } catch { return false; } };
watcher();
/** 排行榜：玩家排名與英雄勝率 */
export const rankHtml = (p: Profile) => `${p.name ? "" : '<p class="note2">設定暱稱並完成一場排位賽後即可上榜。</p>'}` + tabs(["核心死鬥榜", "奪寶榜", "英雄勝率", ...(watcher() ? ["對戰監看"] : [])], ['<div id="ranks0"></div>', '<div id="ranks1"></div>', '<div id="meta"></div>', ...(watcher() ? ['<div id="audit"></div>'] : [])], 0) + '<p class="note">每場對戰數據會隨暱稱上傳，用於排名、平衡與抓錯。</p>';
export function bindCareer(root: HTMLElement, p: Profile, start: (i: number) => void, saved: () => void) {
  const nick = el("nick") as HTMLInputElement; nick.onchange = async () => { p.name = nick.value = clean(nick.value); save(p); saved(); if (p.name) try { await (await import("../net/cloud")).publish(p); } catch {} };
  const src = el("mysrc") as HTMLSelectElement; src.value = p.rank.core.all.g || !p.rank.loot.all.g ? "core" : "loot"; src.onchange = () => (el("mydata").innerHTML = mine(p, src.value as Source));
  root.querySelectorAll<HTMLElement>("[data-stage]").forEach((b) => (b.onclick = () => start(+b.dataset.stage!))); bindTabs(root); void blank;
}
export function bindRank(root: HTMLElement, p: Profile) {
  const cloud = () => import("../net/cloud"), wait = (id: string) => (el(id).innerHTML = "<p>讀取中</p>"), fail = async (id: string, e: unknown) => { const { explain } = await cloud(); if (document.getElementById(id)) { el(id).innerHTML = `<p>${esc(explain(e))}</p><button>重試</button>`; el(id).querySelector("button")!.onclick = () => open(id === "meta" ? 2 : +id.slice(-1)); } };
  const open = async (i: number) => {
    if (i === 3) { try { await (await import("./audit")).auditPage(el("audit")); } catch (e) { const { explain } = await cloud(); if (document.getElementById("audit")) el("audit").innerHTML = `<p>${esc(explain(e))}</p>`; } return; }
    if (i < 2) { const id = "ranks" + i; wait(id); try { const c = await cloud(), { uid, rows } = await c.ranking(); if (document.getElementById(id)) ranks(id, kinds[i], uid, rows); } catch (e) { fail(id, e); } }
    if (i === 2) { const g = await cloud().then((c) => c.heroes()).catch((e) => ({ err: e })), sum = (l: Record<string, HeroRow>[]) => l.reduce<Record<string, HeroRow>>((o, r) => { for (const [a, v] of Object.entries(r)) { const t = (o[a] ??= { g: 0, w: 0, k: 0, d: 0, s: 0, m: 0 }); for (const k of Object.keys(t) as (keyof HeroRow)[]) t[k] += v[k] || 0; } return o; }, {});
      if (!document.getElementById("meta")) return; const own = (k: Kind) => Object.fromEntries(Object.entries(p.rank[k].heroes).map(([a, s]) => [a, { g: s.g, w: s.w, k: s.k, d: s.d, s: s.sc, m: s.dmg }])), bad = "err" in g, all = bad ? {} : (g as Record<string, Record<string, HeroRow>>);
      el("meta").innerHTML = `<div class="pick"><select id="src" aria-label="資料來源"><option value="core">全服玩家　核心死鬥</option><option value="loot">全服玩家　奪寶</option>${kinds.map((k) => `<option value="me${k}">我的英雄　${kindName[k]}</option>`).join("")}<option value="ai">平衡基準（AI ${base.n} 場）</option></select></div><div id="mt"></div><p class="note" id="mn"></p>`; const src = el("src") as HTMLSelectElement;
      src.onchange = () => { const v = src.value; el("mt").innerHTML = heroTable(v.startsWith("me") ? own(v.slice(2) as Kind) : v === "ai" ? (base.heroes as unknown as Record<string, HeroRow>) : v === "core" || v === "loot" ? sum(Object.entries(all).filter(([k]) => k.endsWith(v === "core" ? "c" : "v")).map(([, x]) => x)) : {}); el("mn").textContent = v === "ai" ? "開發時以隨機陣容核心死鬥（要塞 5 對 5、工坊 3 對 3）模擬，用來調整數值。" : bad && !v.startsWith("me") ? "目前讀不到全服資料，可改看我的英雄或平衡基準。" : "滿 30 場才判定強弱。只統計排位賽。"; }; if (bad) src.value = "ai"; src.onchange(new Event("change")); }
  };
  /** 上半部是打過本季排位的玩家，後面列出只有暱稱、尚未排位的玩家 */
  function ranks(id: string, kind: Kind, uid: string, all: Row[]) {
    const rows = listed(all);
    const box = el(id), on = rows.filter((r) => r[kind]).map((r) => ({ ...r, s: r[kind]! })), off = rows.filter((r) => !r[kind]).sort((a, b) => b.ts - a.ts);
    box.innerHTML = `<div class="pick"><select aria-label="排序方式">${Object.entries(sorts).map(([k, v]) => `<option value="${k}">${v[0]}</option>`).join("")}</select><span></span></div><div></div>`;
    const s = box.querySelector("select")!, self = box.querySelector("span")!, table = box.lastElementChild!; s.onchange = () => {
      const [head, f, t] = sorts[s.value], l = [...on].sort((a, b) => f(b.s) - f(a.s) || b.s.rating - a.s.rating), i = l.findIndex((r) => r.uid === uid); self.textContent = i >= 0 ? `你目前第 ${i + 1} 名` : isUnlisted(uid) ? "此帳號不列入排行榜，積分與戰績照常計算" : p.name ? `完成一場${kindName[kind]}排位後上榜` : "填寫暱稱即可加入排名";
      table.innerHTML = rows.length ? `<div class="wide"><table class="stat"><tr class="cap"><th>名次</th>${s.value === "rating" ? "" : `<td>${head}</td>`}<td>積分</td><td>勝率</td><td>場次</td><td>KDA</td><td>綜合</td>${axes.map((a) => `<td>${a}</td>`).join("")}<td>常用</td></tr>${l.map((r, n) => `<tr class="${r.uid === uid ? "me" : ""} ${n < 3 ? "top" + (n + 1) : ""}"><th><b class="pos">${n + 1}</b>${esc(r.name)}<small>${tier(r.s.rating)}</small></th>${s.value === "rating" ? "" : `<td><b>${t(r.s)}</b></td>`}<td><b>${num(r.s.rating)}</b></td><td>${pct(r.s.all.w, r.s.all.g)}</td><td>${r.s.all.g}</td><td>${kda(r.s.all.k, r.s.all.as, r.s.all.d)}</td><td>${r.s.ov}</td>${axes.map((_, k) => `<td>${r.s.ab[k] ?? "—"}</td>`).join("")}<td>${agents[r.s.fav].name}</td></tr>`).join("")}${off.map((r) => `<tr class="off ${r.uid === uid ? "me" : ""}"><th><b class="pos">—</b>${esc(r.name)}<small>尚未排位</small></th>${"<td>—</td>".repeat(12 + (s.value === "rating" ? 0 : 1))}</tr>`).join("")}</table></div>` : "<p>還沒有人上榜，打一場排位成為第一位。</p>";
    }; s.onchange(new Event("change"));
  }
  bindTabs(root, open); void open(0);
}
