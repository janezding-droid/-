import { Game } from "../core/game";
import { agents } from "../config/agents";
import { dist, near, P } from "../core/model";
import { exits } from "../config/maps";
export function objective(g: Game, p: P) {
  const ex = exits[g.exit],
    atk = p.team === g.attack,
    carrier = near(
      p,
      g.ps.filter((q) => q.bag > 0 && !q.dead && q.team !== p.team),
    );
  const loot = near(
    p,
    g.loot.filter((l) => atk || l.drop),
  );
  if (p.bag)
    return { v: ex, name: "交付圈 0" + (g.exit + 1), color: "#54f8eb" };
  if (carrier)
    return {
      v: carrier,
      name: "攔截 " + agents[carrier.a].name,
      color: "#ffcd46",
    };
  if (loot && (atk || dist(p, loot) < 7))
    return {
      v: loot,
      name: atk ? "◆ " + loot.value : "回收",
      color: "#ffcd46",
    };
  return {
    v: ex,
    name: (atk ? "交付圈 " : "守住交付圈 ") + "0" + (g.exit + 1),
    color: "#54f8eb",
  };
}
const source: Record<string, string> = {
  whip: "Q",
  ring: "E",
  moon: "R",
  reflect: "Q",
  ram: "E",
  quake: "R",
  bolt: "Q",
  dragon: "R",
  spike: "Q",
  meteor: "E",
  shard: "E",
  spikes: "R",
  net: "Q",
  sound: "E",
  chime: "E",
  void: "R",
  stasis: "R",
};
export function skill(p: P, k: string) {
  const a = agents[p.a],
    s = source[k] as "Q" | "E" | "R";
  return k === "basic"
    ? a.basicAttack.name
    : k === "thorn"
      ? a.passive
      : k === "fire"
        ? "灼燒"
        : k === "blast"
          ? "爆裂"
          : s
            ? a.skills[s].name
            : "衝擊";
}
export function recap(g: Game, p: P) {
  const last = p.history.at(-1);
  if (!last) return "";
  const sum = new Map<string, number>();
  for (const e of p.history) {
    const title =
      agents[g.ps[e.from].a].name + " · " + skill(g.ps[e.from], e.key);
    sum.set(title, (sum.get(title) || 0) + e.n);
  }
  return (
    "<b>擊倒你的特務　" +
    agents[g.ps[last.from].a].name +
    "</b><small>最後 3 秒</small>" +
    [...sum]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([key, n]) => "<div>" + key + " <strong>−" + n + "</strong></div>")
      .join("") +
    "<em>" +
    (last.key === "basic"
      ? "看準出手時機格擋，再反擊。"
      : "看到橘色預警，向側面閃避。") +
    "</em>"
  );
}
