import { gait } from "../config/agents";
import { nodes } from "../ai/path";
import { chest, dist, eye, angle, type Input, type P } from "../core/model";
import type { Game } from "../core/game";
import { clear } from "../core/world";
/** 新手導引：在核心死鬥的場地裡，一步一步照著做。每一步都由實際操作判定完成，不靠倒數。
 *  對手只是標靶：不會倒下、只在練格擋時出手；玩家也不會陣亡，回合時間停住。 */
export type Step = { id: string; title: string; /** 對應的按鍵，用來在畫面上標示 */ key: string; need: number; text: (touch: boolean, melee: boolean) => string };
export const steps: Step[] = [
  { id: "look", title: "轉動視角", key: "", need: 1.6, text: (t) => (t ? "在畫面右半邊拖曳，左右看看" : "移動滑鼠，左右看看") },
  { id: "move", title: "移動", key: "", need: 7, text: (t) => (t ? "在畫面左半邊按住拖曳，推到底會衝刺" : "用 W A S D 走動") },
  { id: "buy", title: "採買裝備", key: "", need: 1, text: (t) => `每回合開始前花金幣買裝備。${t ? "點「一鍵採買」，或自己挑一件" : "按 6 一鍵採買，或按 1 到 5 挑一件"}` },
  { id: "jump", title: "跳躍", key: "J", need: 1, text: (t) => (t ? "按發亮的跳躍鍵" : "按空白鍵") },
  { id: "dodge", title: "閃避", key: "D", need: 1, text: (t) => `${t ? "按發亮的閃避鍵" : "按 Shift"}，朝移動方向快速閃開。紅圈攻擊只能用閃避躲` },
  { id: "hit", title: "普攻", key: "A", need: 3, text: (t, m) => `${m ? "走到標靶面前" : "準星對準標靶"}，${t ? "按住攻擊鍵" : "按住左鍵"}，命中三次` },
  { id: "block", title: "格擋金光", key: "B", need: 1, text: (t) => `對手武器閃金光時，${t ? "按格擋鍵" : "按右鍵"}。擋下後下一擊會加重` },
  { id: "skill", title: "施放技能", key: "Q", need: 1, text: (t) => (t ? "按住發亮的技能鍵拖曳看落點，放開就施放" : "按住 Q 看落點，放開就施放。E 也一樣") },
  { id: "ult", title: "大招", key: "R", need: 1, text: (t) => `擊倒與裝拆核心會累積戰績，集滿就能放大招。${t ? "按住發亮的鍵" : "按住 R "}再放開` },
  { id: "plant", title: "安裝核心", key: "F", need: 1, text: (t) => `跟著 A 或 B 標記走進核心區，${t ? "長按安裝鍵" : "長按 F "}直到裝好` },
];
export class Lesson {
  i = 0; done = 0; over = false; private yaw: number; private x: number; private z: number; private base = 0; private wait = 0;
  constructor(public g: Game) { const p = this.me; p.gold = 3000; this.yaw = p.yaw; this.x = p.x; this.z = p.z; this.foe.bot = false; }
  get me() { return this.g.ps[0]; } get foe() { return this.g.ps[1]; } get step() { return steps[Math.min(this.i, steps.length - 1)]; }
  get melee() { return !gait[this.me.a].speed; }
  /** 把標靶放到玩家前方看得見、走得到的位置 */
  private place(want: number) {
    const p = this.me, q = this.foe; let best = Infinity, to: { x: number; y: number; z: number } | undefined;
    for (const n of nodes) { const d = dist(p, n); if (d < 1.8 || d > 14 || Math.abs(n.y - p.y) > 0.5 || !clear(eye(p), { ...n, y: n.y + 1.1 }, this.g.fx)) continue; const turn = Math.abs(Math.atan2(Math.sin(angle(p, n) - p.yaw), Math.cos(angle(p, n) - p.yaw))), s = Math.abs(d - want) + turn * 2; if (s < best) { best = s; to = n; } }
    if (to) { q.x = to.x; q.y = to.y; q.z = to.z; q.vx = q.vy = q.vz = 0; q.yaw = angle(q, p); }
  }
  /** 每一刻之前：停住時間、補滿雙方，並決定標靶的動作 */
  before(): Record<number, Input> {
    const g = this.g, p = this.me, q = this.foe, id = this.step.id; g.time = g.phase === "prep" && this.i > 2 ? 0 : Math.max(g.time, 20); // 採買教完就結束備戰，閘門打開
    p.hp = Math.max(p.hp, p.max * 0.6); q.hp = q.max;
    if (id === "skill") { p.load = Math.max(p.load, 2); p.cd.Q = Math.min(p.cd.Q, 0.3); } if (id === "ult") { p.orb = 9; p.cd.R = Math.min(p.cd.R, 0.3); }
    if (g.phase !== "play") return {};
    const near = ["hit", "block", "skill", "ult"].includes(id), d = dist(p, q);
    if (near && (this.wait -= 1 / g.r.hz) <= 0 && (d > 15 || !clear(eye(p), chest(q), g.fx))) { this.place(id === "block" ? 2.4 : this.melee ? 5 : 8); this.wait = 1.5; }
    if (id !== "block") return { 1: { x: 0, z: 0, yaw: near ? angle(q, p) : q.yaw, pitch: 0 } };
    const a = angle(q, p), go = d > gait[q.a].range * 0.75 ? 0.7 : 0; this.base += 1 / g.r.hz; const act = !go && this.base > 1.9 && !q.cd.A; if (act) this.base = 0;
    return { 1: { x: Math.sin(a) * go, z: -Math.cos(a) * go, yaw: a, pitch: 0, act: act ? "A" : undefined } };
  }
  /** 每一刻之後：檢查這一步完成沒有。回傳 true 表示剛完成一步 */
  after(i: Input) {
    if (this.over) return false; const p = this.me, s = p.st, id = this.step.id;
    if (id === "look") { this.done += Math.abs(Math.atan2(Math.sin(i.yaw - this.yaw), Math.cos(i.yaw - this.yaw))); this.yaw = i.yaw; }
    else if (id === "move") { this.done += Math.min(0.5, Math.hypot(p.x - this.x, p.z - this.z)); this.x = p.x; this.z = p.z; }
    else if (id === "buy") this.done = p.weapon + p.armor + p.load > this.base ? 1 : 0;
    else if (id === "jump") this.done = i.jump || p.vy > 2 ? 1 : 0; else if (id === "dodge") this.done = p.t.dodge > 0 ? 1 : 0;
    else if (id === "hit") this.done = s.hit - this.base; else if (id === "block") this.done = s.parry - this.mark;
    else if (id === "skill") this.done = s.cast[0] + s.cast[1] - this.base; else if (id === "ult") this.done = s.cast[2] - this.base; else if (id === "plant") this.done = this.g.core.st === "live" ? 1 : 0;
    if (this.done < this.step.need) return false; this.next(); return true;
  }
  private mark = 0;
  next() {
    const g = this.g, p = this.me; this.done = 0; this.i++; if (this.i >= steps.length) { this.over = true; return; }
    // 彙靈的大招要有陣亡隊友才能用，單人導引裡放不出來
    if (this.step.id === "ult" && p.a === 26) this.i++;
    const id = this.step.id, s = p.st; this.x = p.x; this.z = p.z; this.base = id === "buy" ? p.weapon + p.armor + p.load : id === "hit" ? s.hit : id === "skill" ? s.cast[0] + s.cast[1] : id === "ult" ? s.cast[2] : 0; this.mark = s.parry; this.wait = 0;
    if (id === "hit" || id === "block") this.place(id === "block" ? 2.4 : this.melee ? 5 : 8);
    if (id === "plant") { const c = g.core; if (c.st === "drop") { c.st = "carry"; c.by = p.id; } const far = nodes.reduce((a, b) => (dist(p, b) > dist(p, a) ? b : a)); Object.assign(this.foe as P, { x: far.x, y: far.y, z: far.z }); }
  }
}
