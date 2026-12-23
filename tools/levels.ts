/** 難度校準：以標準水準的隊伍（含模擬玩家）對上各難度，鏡像陣容消除英雄差異。 */
import { Game } from "../src/core/game"; import { rules } from "../src/config/rules"; import { decide } from "../src/ai/brain";
const [n, ai, seed] = process.argv.slice(2).map(Number); let w = 0, kd = [0, 0], sc = [0, 0], acc = [0, 0, 0, 0];
for (let i = 0; i < n; i++) { const a = i % 6, b = (i * 5 + 1) % 6, g = new Game({ ...rules, size: 2, bots: 0, rounds: 1, duration: 80, prep: 0.1, break: 0.1, ai, seed: seed + i * 31 }, [a, a, b, b], 0); g.ps[0].bot = false; while (g.phase !== "end") g.step({ 0: decide(g, g.ps[0]) }); w += g.scores[0] > g.scores[1] ? 1 : g.scores[0] === g.scores[1] ? 0.5 : 0; for (const p of g.ps) { kd[p.team] += p.kills; sc[p.team] += p.score; acc[p.team * 2] += p.st.hit; acc[p.team * 2 + 1] += p.st.shot; } }
console.log("難度", ai, "標準隊勝率", ((100 * w) / n).toFixed(0) + "%", "擊倒", kd.join(":"), "得分", sc.join(":"), "命中", (acc[0] / acc[1]).toFixed(2), (acc[2] / acc[3]).toFixed(2));
