import { blankProfile, bind, Copy, leave, mirror, who, Who, why } from "../net/account";
import { Profile, fresh, level, swapIn } from "../career/profile";
import { esc } from "../career/profile";
/** 帳號區與同步時機。畫面層只透過這裡碰雲端存檔 */
export type Hooks = {
  profile: Profile; /** 現在能不能換掉手上的進度（在大廳、沒進房、沒有別的視窗） */ free: () => boolean;
  /** 進度被換掉後重畫 */ changed: () => void; /** 開一個不能略過的視窗，回傳玩家按下的按鈕編號 */ ask: (title: string, body: string, ids: string[]) => Promise<string>;
};
let h: Hooks, busy: Promise<string> | undefined, note = "", me: Who | undefined;
export const setup = (x: Hooks) => { h = x; };
/** 這台裝置綁過 Google 才在開機時連線，其他人不多花流量 */
export const bound = () => { try { return localStorage.yhGoogle === "1"; } catch { return false; } };
const when = (t: number) => (t ? new Date(t).toLocaleString("zh-TW", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "沒有紀錄");
const brief = (name: string, p: Profile) => `<div class="save"><b>${name}</b><span>${esc(p.name || "未命名")}　Lv ${level(p.xp).n}</span><span>死鬥 ${p.rank.core.rating}　奪寶 ${p.rank.loot.rating}</span><span>共 ${p.all.g} 場</span><small>最後對戰 ${when(p.ts)}</small></div>`;
const choose = async (c: Copy): Promise<"cloud" | "here"> => (await h.ask("要用哪一份進度？", `<p>這台裝置和雲端各有一份進度，無法合併。沒選的那份會被取代。</p><div class="saves">${brief("雲端", c.profile)}${brief("這台裝置", h.profile)}</div><button id="cloud" class="primary">用雲端的進度</button><button id="here">用這台的進度</button>`, ["cloud", "here"])) as "cloud" | "here";
/** 對照並同步。同時只跑一次 */
export function sync(): Promise<string> {
  return (busy ??= mirror(h.profile, { free: h.free, adopt: (c) => { swapIn(h.profile, c.profile); h.changed(); }, choose }).then((t) => (note = t), (e) => (note = why(e))).finally(() => { busy = undefined; draw(); }));
}
/** 從點擊事件直接呼叫。成功後立刻同步 */
async function login(): Promise<{ ok: boolean; text: string }> {
  try { const r = await bind(); localStorage.yhGoogle = "1"; me = await who(); if (!r.switched && blankProfile(h.profile) && !h.profile.name) return { ok: true, text: "已綁定，請取一個暱稱。" }; const t = await sync(); return { ok: true, text: t }; } catch (e) { return { ok: false, text: why(e) }; }
}
async function logout() {
  const t = await sync(); if (t !== "已同步" && t !== "已載入雲端進度") { note = `還不能登出：${t}`; draw(); return; }
  if ((await h.ask("登出這台裝置？", "<p>進度已存在你的 Google 帳號，之後登入就會回來。這台會變回全新狀態。</p><button id=\"yes\" class=\"primary\">登出</button><button id=\"no\">取消</button>", ["yes", "no"])) !== "yes") { h.changed(); return; }
  try { await leave(); } catch (e) { note = why(e); h.changed(); return; } localStorage.removeItem("yhGoogle"); swapIn(h.profile, fresh()); location.reload();
}
/** 首頁的綁定按鈕：沒綁定的裝置都看得到，有沒有紀錄都能按。先備妥登入元件，按下時才開得了視窗 */
export async function front(b: HTMLButtonElement, say: HTMLElement) {
  const base = "換手機、電腦都能接著玩。新帳號會帶走這台的紀錄，已有進度的帳號會蓋過這台"; b.hidden = bound(); if (b.hidden) return; b.disabled = true; say.textContent = base;
  try { me = await who(); } catch (e) { b.disabled = false; say.textContent = why(e) + "按此重試"; b.onclick = () => void front(b, say); return; }
  if (me.google) { localStorage.yhGoogle = "1"; b.hidden = true; void sync(); return; } b.disabled = false;
  b.onclick = async () => { b.disabled = true; say.textContent = "等待登入"; const r = await login(); b.disabled = false; if (!r.ok) { say.textContent = r.text; return; } b.hidden = true; const got = r.text === "已載入雲端進度"; h.changed(); await h.ask("已綁定 Google", `<p>${got ? "已載入帳號裡的進度，這台原本的進度已被取代。" : r.text === "已同步" ? "這台的紀錄已存進帳號。" : esc(r.text)}</p><p>其他裝置用同一個 Google 登入就能接著玩。</p><button id="fine" class="primary">知道了</button>`, ["fine"]); };
}
/** 生涯頁的帳號列 */
export async function mount() { draw(); try { me = await who(); if (me.google) localStorage.yhGoogle = "1"; } catch (e) { note = why(e); me = undefined; draw(true); return; } draw(); if (me.google) void sync(); }
function draw(failed = false) {
  const box = document.getElementById("acct"); if (!box) return;
  if (!me) { box.innerHTML = `<span>${failed ? esc(note) : "帳號讀取中"}</span>${failed ? '<button id="again2">重試</button>' : ""}`; const b = document.getElementById("again2"); if (b) b.onclick = () => void mount(); return; }
  if (!me.google) { box.innerHTML = `<div><b>進度只存在這台裝置</b><span role="status">${esc(note || "新帳號會帶走這台的紀錄，已有進度的帳號會蓋過這台。")}</span></div><button id="glink" class="primary">綁定 Google 帳號</button>`; const b = document.getElementById("glink") as HTMLButtonElement; b.onclick = async () => { b.disabled = true; b.textContent = "等待登入"; const p = login(), r = await p; note = r.text; draw(); }; return; }
  box.innerHTML = `<div><b>已綁定 Google</b><span>${esc(me.email)}</span><span role="status">${esc(busy ? "同步中" : note)}</span></div><button id="gsync">立即同步</button><button id="gout">登出</button>`;
  document.getElementById("gsync")!.onclick = () => { void sync(); draw(); }; document.getElementById("gout")!.onclick = () => void logout();
}
/** 首次進入：已有帳號的人直接登入，不必先取名 */
export async function door(b: HTMLButtonElement, warn: HTMLElement, done: () => void) {
  b.disabled = true; try { me = await who(); } catch (e) { warn.textContent = why(e); return; } b.disabled = false;
  b.onclick = async () => { b.disabled = true; warn.textContent = "等待登入"; const r = await login(); if (!warn.isConnected) return; b.disabled = r.ok; warn.textContent = r.text; if (r.ok && h.profile.name) done(); };
}
