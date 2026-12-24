/** AI 戰術訓練：以自我對戰演化戰術參數（交叉熵法）。瞄準與反應不參與演化，只學走位、架點、集火、掩體與進攻時機。
 *  用法：train.ts evolve 代數 每代候選 每候選場數 種子 ｜ train.ts versus 場數 種子 [難度A 難度B] */
import { fork } from "node:child_process"; import { cpus } from "node:os"; import { Game } from "../src/core/game"; import { rules } from "../src/config/rules"; import { coreRules, coreSetup, formats } from "../src/config/core"; import { levels, plain, Policy, trained } from "../src/config/ai"; import { trial } from "../src/ai/brain"; import { agents } from "../src/config/agents"; import type { Input, P } from "../src/core/model";
type Kind = "core3" | "core5" | "loot3";
const pick = (seed: number, n: number) => { let s = seed * 7919 + 17; const pool = agents.map((a) => a.id), r = () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296; return Array.from({ length: n }, () => pool.splice(Math.floor(r() * pool.length), 1)[0]); };
/** 額外的訓練對手（例如舊版 AI），由外部腳本注入 */
export const rival: { decide?: (g: Game, p: P) => Input | undefined } = {};
/** 鏡像陣容打一場；回傳甲隊得分率（0～1）與擊殺 */
export function match(kind: Kind, seed: number, pol: [Policy | undefined, Policy | undefined], ai = 2, use?: typeof trial.use) {
  trial.pol = pol; trial.use = use; const n = kind === "core5" ? 5 : 3, h = pick(seed, n).flatMap((a) => [a, a]), core = kind !== "loot3";
  const g = new Game({ ...rules, ...(core ? { ...coreRules, ...formats.core4, swap: 2, win: 3, ...coreSetup(n), prep: 9 } : { rounds: 1, duration: 80, prep: 0.1, break: 0.1 }), size: n, bots: 0, ai, seed: seed * 31 + 7 }, h, 0); let k = 0; while (g.phase !== "end" && k++ < 60 * 60 * 20) g.step();
  const s = core ? [g.legs.filter((l) => l.s[0]).length, g.legs.filter((l) => l.s[1]).length] : g.scores, f = [0, 1].map((t) => g.ps.reduce((a, p) => a + (p.team === t ? p.kills : 0), 0));
  trial.pol = trial.use = undefined; return { s: s[0] + s[1] ? s[0] / (s[0] + s[1]) : 0.5, k: f[0] + f[1] ? f[0] / (f[0] + f[1]) : 0.5, f, raw: s, legs: g.legs };
}
const range: Record<keyof Policy, [number, number]> = { stop: [0.04, 0.4], flip: [0.05, 0.7], hurt: [0.15, 0.85], hide: [0.4, 2.6], wait: [1.5, 9], low: [0, 16], mate: [0, 12], reach: [0.4, 1], high: [0, 1], push: [0.25, 1], chase: [4, 30], peek: [0, 0.9], slip: [0, 1], crowd: [1, 3], pre: [0, 1.2], lead: [0, 1.2], head: [0, 1], watch: [0, 45] }, keys = Object.keys(range) as (keyof Policy)[];
const clamp = (k: keyof Policy, v: number) => Math.max(range[k][0], Math.min(range[k][1], v));
type Task = { p: Policy; foe: Policy; old: boolean; j: number; seed: number; kind: Kind };
/** 單場評估：奇偶場交換陣營；得分占六成、擊殺占四成 */
const judge = (t: Task) => { const o = t.j % 2, old = rival.decide, use = old && t.old ? (g: Game, q: P) => (q.team === (o ? 0 : 1) ? old(g, q) : undefined) : undefined, m = match(t.kind, t.seed, o ? [t.foe, t.p] : [t.p, t.foe], 2, use), v = m.s * 0.6 + m.k * 0.4; return o ? 1 - v : v; };
if (process.argv[2] === "worker") process.on("message", (t: Task & { id: number }) => process.send!({ id: t.id, v: judge(t) }));
if (process.argv[2] === "evolve") {
  const [gens, pop, per, seed] = process.argv.slice(3).map(Number), kids = Array.from({ length: cpus().length }, () => fork(process.argv[1], ["worker"])); let s = seed; const r = () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296, gauss = () => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(6.2832 * r());
  const all = (tasks: Task[]) => new Promise<number[]>((done) => { const out: number[] = []; let at = 0, left = tasks.length; for (const k of kids) { k.removeAllListeners("message"); const next = () => { if (at < tasks.length) { const id = at++; k.send({ ...tasks[id], id }); } }; k.on("message", (m: { id: number; v: number }) => { out[m.id] = m.v; if (!--left) done(out); else next(); }); next(); } });
  let mu = { ...trained }, champ = { ...trained }; const sd = Object.fromEntries(keys.map((k) => [k, (range[k][1] - range[k][0]) * 0.22])) as Policy, kinds: Kind[] = ["core3", "core3", "loot3", "core5"];
  for (let g = 0; g < gens; g++) {
    // 對手池：前一代最佳（或注入的舊版 AI）與原始戰術，避免只學會剋制單一對手
    const list = Array.from({ length: pop }, (_, i) => (i ? (Object.fromEntries(keys.map((k) => [k, clamp(k, mu[k] + gauss() * sd[k])])) as Policy) : { ...mu }));
    const res = await all(list.flatMap((p) => Array.from({ length: per }, (_, j) => { const b = j >> 1; return { p, foe: b % 3 === 1 ? plain : champ, old: b % 3 === 0, j, seed: seed + g * 1000 + b, kind: kinds[(b + g) % 4] }; }))), out = list.map((_, i) => res.slice(i * per, (i + 1) * per).reduce((a, b) => a + b) / per);
    const top = out.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]).slice(0, Math.max(3, Math.round(pop * 0.25))).map(([, i]) => list[i]);
    for (const k of keys) { const m = top.reduce((a, p) => a + p[k], 0) / top.length, d = Math.sqrt(top.reduce((a, p) => a + (p[k] - m) ** 2, 0) / top.length); mu[k] = mu[k] * 0.35 + m * 0.65; sd[k] = Math.max((range[k][1] - range[k][0]) * 0.05, sd[k] * 0.45 + d * 0.55); }
    if (g % 3 === 2) champ = { ...mu };
    console.log(g, "最佳", Math.max(...out).toFixed(3), "中心", out[0].toFixed(3), "平均", (out.reduce((a, b) => a + b) / pop).toFixed(3), JSON.stringify(Object.fromEntries(keys.map((k) => [k, +mu[k].toFixed(2)]))));
  }
  kids.forEach((k) => k.kill());
}
if (process.argv[2] === "versus") {
  const [n, seed, a = 2] = process.argv.slice(3).map(Number); for (const kind of ["core3", "core5", "loot3"] as Kind[]) { let w = 0, sc = 0, f = [0, 0]; for (let i = 0; i < n; i++) { const flip = i % 2, m = match(kind, seed + (i >> 1), flip ? [plain, trained] : [trained, plain], a), v = flip ? 1 - m.s : m.s; sc += v; w += v > 0.5 ? 1 : v === 0.5 ? 0.5 : 0; f[0] += m.f[flip]; f[1] += m.f[1 - flip]; } console.log(kind, `訓練後對原戰術：勝率 ${((100 * w) / n).toFixed(0)}%　得分率 ${((100 * sc) / n).toFixed(0)}%　擊殺 ${f.join(":")}`); }
}
void levels;
