import { K } from "../config/street";
import { heal, launch, push } from "./hit";
import { aimPoint } from "./skills";
import { shift } from "./move";
import { blocked, ray } from "./world";
import { burst, sweep } from "./street1";
import { agents, Qcd } from "../config/agents";
import { Effect, Game, Kit, P, V, add, along, angle, chest, clear, cone, cut, dir, dist, dist3, floorAt, foes, hit, level, lift, mates, offset, pick, raze, reached, reveal, strip, swept, target, venom } from "./streetkit";
/** 第二批：峻欽、茈菘、崇役、虹胤、鷹橡 */
const own = (g: Game, p: P, k: string) => g.fx.filter((f) => f.owner === p.id && f.kind === k && f.life > 0);
const limit = (l: Effect[], n: number) => { if (l.length >= n) l[0].life = 0; };
/** 岩台能升多高：上方要留得下一個人，也不能蓋住核心或寶物。站不下時回傳 0 */
export function rise(g: Game, v: V) {
  if ((g.core.st === "live" && dist(g.core, v) < 4) || g.loot.some((l) => dist(l, v) < 3.2 && Math.abs(l.y - v.y) < 3)) return 0;
  for (let h = K.mesa; h >= 1.4; h -= 0.2) if (![[0, 0], [1.3, 0], [-1.3, 0], [0, 1.3], [0, -1.3]].some(([x, z]) => !blocked(v.x + x, v.y + 0.2, v.z + z, g.fx, 0.2) && blocked(v.x + x, v.y + h, v.z + z, g.fx, 0.3, 1.9))) return blocked(v.x, v.y + 0.2, v.z, g.fx, 0.2) ? 0 : h;
  return 0;
}
/** 網的位置：兩側有牆就拉滿到牆，否則以木樁撐起 */
export function span(g: Game, p: P, v: V) {
  const yaw = angle(p, v), a = dir(yaw + Math.PI / 2), o = { x: v.x, y: v.y + 0.9, z: v.z }, l = ray(o, { x: -a.x, y: 0, z: -a.z }, 5, g.fx), r = ray(o, a, 5, g.fx);
  if (l.hit && r.hit && l.t + r.t <= 5 && l.t + r.t > 1.2) { const m = (r.t - l.t) / 2; return { x: v.x + a.x * m, y: v.y, z: v.z + a.z * m, r: (l.t + r.t) / 2, yaw }; }
  const L = Math.min(l.t, 1.8), R = Math.min(r.t, 1.8), m = (R - L) / 2; return { x: v.x + a.x * m, y: v.y, z: v.z + a.z * m, r: Math.max(0.6, (L + R) / 2), yaw };
}
/** 烽火連線：距離夠近且中間沒有隔牆 */
export function links(g: Game, p: P): [Effect, Effect][] {
  const l = own(g, p, "beacon"), out: [Effect, Effect][] = [];
  for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) if (dist3(l[i], l[j]) < K.link && clear({ ...l[i], y: l[i].y + 1.1 }, { ...l[j], y: l[j].y + 1.1 }, g.fx)) out.push([l[i], l[j]]);
  return out;
}
export const beaconAt = (g: Game, p: P) => pick(p, own(g, p, "beacon"), 60, 0.7, (f) => ({ x: f.x, y: f.y + 1, z: f.z }));
const snap = (g: Game, p: P, q: P) => { reveal(g, p, q, 3); p.t.hunt = 8; g.emit("snare", p, q); };
export const GAP = 0.55;
export const kits: Record<number, Kit> = {
  // 峻欽
  14: {
    Q: ({ g, p, n, b, y, field }) => {
      field("bash", p, 4, 0.28, 0); raze(g, p, p as unknown as Effect, n, (e) => dist(p, e) < 4 && Math.cos(angle(p, e) - y) > 0.4);
      for (const q of cone(g, p, y, 4, 0.45)) { const busy = g.fx.filter((f) => f.owner === q.id && f.life > 0 && ((f.kind.startsWith("cast") && f.kind !== "castA") || f.kind === "rite")); if (!hit(g, p, q, n, b, "bash")) continue; push(g, q, p, 1.5); if (busy.length || q.t.channel) { for (const f of busy) f.life = 0; q.t.channel = 0; q.t.mute = Math.max(q.t.mute, 0.8); g.emit("snare", p, q); } }
    },
    E: ({ p, y, field }) => { const f = field("bulwark", offset(p, y, 1), 2, K.hold); f.hp = K.aegis; p.t.carry = K.hold; p.again = "E"; p.t.again = K.hold; },
    can: (g, p, k) => k !== "R" || rise(g, aimPoint(p, "14R", g.fx)) > 0,
    R: ({ g, p, f, n, field }) => {
      const h = rise(g, f) || 1.4, m = field("mesa", f, 2.6, K.mesaLife); m.vy = h; const top = m.y + h;
      for (const q of g.ps) { if (q.dead || dist(q, m) > 3.2 || q.y < m.y - 1.2 || q.y > top + 0.5) continue; if (dist(q, m) < 2.9) { q.y = Math.max(q.y, top); q.vy = 0; } if (q.team !== p.team && hit(g, p, q, n, false, "mesa")) launch(g, m, q, 0.9); }
      if (g.core.st === "drop" && dist(g.core, m) < 2.9) g.core.y = top; raze(g, p, m, n, (e) => swept(e, m, 2.8)); g.emit("slam", p, p, 0, "mesa", m);
    },
    // 舉盾時按 Q：把整面盾牆推出去。擋下的傷害越多，撞得越痛
    mid: (g, p, k) => { if (k !== "Q" || !p.t.carry || p.cd.Q || (g.r.core && p.load <= 0)) return false; const f = own(g, p, "bulwark")[0]; if (!f || f.time < 0.3) return false; if (g.r.core) { p.load--; p.cd.Q = Qcd[14]; } else p.cd.Q = agents[14].skills.Q.cd; p.st.cast[0]++; f.life = 0; p.t.carry = p.t.again = 0; p.t.lock = 0.35; p.anim = "Skill_Q"; const e = add(g, p, "wallfly", offset(p, p.yaw, 1), 2, 10 / 17, agents[14].skills.Q.damage + Math.min(K.brunt, (K.aegis - f.hp) * 0.3), true, 17); e.hp = f.hp; g.emit("warn", p, p, 0, "Q"); g.emit("release", p, p, 14, "Q"); return true; },
    again: (g, p) => { if (p.t.carry > K.hold - 0.3) return; for (const f of own(g, p, "bulwark")) f.life = 0; p.t.carry = p.t.again = 0; cut(p, K.refund); },
    tick: (g, p, dt) => { p.gauge = p.ground && Math.hypot(p.vx, p.vz) < 0.5 && !p.t.rush ? Math.min(1, p.gauge + dt) : 0; if (p.t.carry && !own(g, p, "bulwark").length) p.t.carry = p.t.again = 0; },
    steps: {
      wallfly: (g, p, f, dt) => { const d = dir(f.yaw); sweep(g, p, f, dt, 0.9, f.damage, (q) => push(g, q, { x: q.x - d.x, y: q.y, z: q.z - d.z }, 3)); },
      bash: (_g, p, f) => { f.x = p.x; f.y = p.y; f.z = p.z; },
      bulwark: (_g, p, f) => { if (p.dead || p.t.air || p.t.mute) { f.life = 0; return; } const v = offset(p, p.yaw, 1); f.x = v.x; f.y = p.y; f.z = v.z; f.yaw = p.yaw; },
      mesa: (g, _p, f) => { if (f.life <= 0 && g.core.st === "drop" && dist(g.core, f) < 2.9) g.core.y = floorAt(g.core.x, g.core.z, f.y + 0.3, []); },
    },
  },
  // 茈菘
  16: {
    Q: ({ bolt }) => { bolt("seedshot", 0.2, 32, 26); },
    E: ({ g, p, f }) => { const l = Math.max(2, dist(p, f)), e = add(g, p, "vine", { x: (p.x + f.x) / 2, y: (p.y + f.y) / 2, z: (p.z + f.z) / 2 }, 0.7, 6, 0, false, 0, angle(p, f), 0, lift(p, f)); e.vy = l / 2; },
    R: ({ f, field, n }) => { field("cage", f, 6, 4.55, n); },
    after: (_g, p, q, basic) => { if (!basic) return; if (p.mem !== q.id) { p.mem = q.id; p.gauge = 0; } if (++p.gauge >= 3) { p.gauge = 0; venom(p, q, 5); } },
    ends: { seedshot: (g, p, f) => { if (f.hits.length) return spray(g, p, f, f.hits); limit(own(g, p, "seed"), 2); const y = floorAt(f.x, f.z, f.y, g.fx, 0.1), e = add(g, p, "seed", { x: f.x, y: f.y - y < 0.6 ? y : f.y - 0.15, z: f.z }, 0.35, 25, f.damage); e.hp = 30; } },
    steps: {
      seed: (g, p, f) => {
        if (f.stage) { if (f.period <= 0) { f.life = 0; spray(g, p, f, []); } return; }
        const o = { x: f.x, y: f.y + 0.4, z: f.z }; if (f.time > 0.4 && foes(g, p).some((q) => !q.t.cloak && dist3(chest(q), o) < 7 && clear(o, chest(q), g.fx))) { f.stage = 1; f.period = 0.6; g.emit("chirp", p, p, 0, "seed", f); }
      },
      seedburst: (g, p, f) => burst(g, p, f),
      miasma: (g, p, f) => { for (const q of foes(g, p)) if (dist(f, q) < f.r && level(f, q, 3)) venom(p, q, 3); },
      vine: (g, p, f) => {
        const near_ = (q: P) => { const a = along(q, f, f.vy); return a.d < f.r && Math.abs(q.y - (f.y + a.u * Math.tan(f.pitch))) < 1.7; };
        for (const q of mates(g, p)) if (q !== p && !f.hits.includes(q.id) && near_(q)) { f.hits.push(q.id); heal(g, q, 25, p); g.emit("mend", p, q); }
        for (const q of foes(g, p)) if (near_(q)) { if (!f.hits.includes(3000 + q.id)) { f.hits.push(3000 + q.id); if (q.t.poison) { q.t.root = Math.max(q.t.root, 0.7); g.emit("snare", p, q); } } venom(p, q, 3); if (!q.t.slow) q.t.slow = 1.5; }
      },
      cage: (g, p, f) => {
        const pulse = f.period <= 0 && f.stage < 9; if (pulse) { f.period += 0.5; f.stage++; }
        for (const q of foes(g, p)) {
          if (!level(f, q, 3)) continue; const l = dist(f, q), inside = l < f.r, was = f.hits.includes(q.id);
          if (f.time < 0.05) { if (inside) f.hits.push(q.id); }
          else if (inside !== was) { f.hits = was ? f.hits.filter((i) => i !== q.id) : [...f.hits, q.id]; if (!q.t.rush && !q.t.air && l < f.r + 1.5 && !f.hits.includes(1000 + q.id) && hit(g, p, q, K.thorn, false, "cagewall")) { f.hits.push(1000 + q.id); q.t.root = Math.max(q.t.root, 1); g.emit("snare", p, q); } }
          if (inside) { venom(p, q, 1.5); if (pulse) hit(g, p, q, f.damage / 9, false, "cage"); }
        }
      },
    },
  },
  // 崇役
  24: {
    can: (g, p, k) => k !== "Q" || !!target(g, p, 20),
    Q: ({ g, p }) => { const q = target(g, p, 21, 0.6); if (!q) return; q.t.decree = 4; q.by.decree = p.id; q.heed = 0; g.emit("mark", p, q, 0, "decree"); },
    E: ({ g, p, y, ground, field }) => { const v = ground(offset(offset(p, y, 1.2), y - Math.PI / 2, 0.95)); field("banner", blocked(v.x, v.y, v.z, g.fx, 0.3) || !clear({ ...p, y: p.y + 0.9 }, { ...v, y: v.y + 0.9 }, g.fx) ? { x: p.x, y: p.y, z: p.z } : v, 5, K.banner).hp = 120; },
    R: ({ p, field, n }) => { field("dominion", p, 7, K.reign, n); },
    steps: {
      banner: (g, p, f) => { for (const q of foes(g, p)) if (dist(f, q) < f.r && level(f, q, 3)) q.t.nododge = Math.max(q.t.nododge, 0.15); },
      dominion: (g, p, f) => { if (!f.stage) { burst(g, p, f); g.emit("slam", p, p, 0, "dominion", f); } },
    },
  },
  // 虹胤
  27: {
    Q: ({ g, p, f, field }) => { limit(own(g, p, "beacon"), K.beacons); field("beacon", f, 0.5, 40).hp = 60; },
    can: (g, p, k) => k !== "E" || !!beaconAt(g, p),
    E: ({ g, p, n, y }) => { const b = beaconAt(g, p) ?? own(g, p, "beacon")[0]; if (!b) return; b.life = 0; const v = offset(b, y, 0.2); add(g, p, "flamewave", { ...v, y: b.y }, 1.5, 0.45, n, false, 0, y); g.emit("boom", p, p, 0, "beacon", b); },
    R: ({ g, p, n }) => { const waves: number[][] = [[], []], at: V[] = [{ x: p.x, y: p.y, z: p.z }]; for (const b of own(g, p, "beacon")) { b.life = 0; at.push({ x: b.x, y: b.y, z: b.z }); } for (const v of at) (add(g, p, "blaze", v, 5.5, 1, n) as Effect & { waves: number[][] }).waves = waves; },
    tick: (g, p) => { if (g.tick % 3) return; for (const [a, b] of links(g, p)) for (const q of foes(g, p)) { const l = dist(a, b), w = along(q, { x: (a.x + b.x) / 2, z: (a.z + b.z) / 2, yaw: angle(a, b) }, l / 2), y = a.y + ((b.y - a.y) * (w.u + l / 2)) / (l || 1); if (w.d < 0.7 && q.y > y - 1.2 && q.y < y + 1.9) { if (!q.t.burn) reveal(g, p, q, 2); q.t.burn = 2; q.t.seen = Math.max(q.t.seen, 2); q.by.burn = p.id; } } },
    steps: {
      beacon: () => {},
      flamewave: (g, p, f) => { const l = Math.min(9, f.time * 34); if (!f.stage) { f.stage = 1; raze(g, p, f, f.damage, (e) => strip(f, f.yaw, e, 9, f.r + 0.3)); } for (const q of foes(g, p)) if (!f.hits.includes(q.id) && level(f, q) && strip(f, f.yaw, q, l, f.r + 0.3) && clear({ x: f.x, y: f.y + 1, z: f.z }, chest(q), g.fx)) { f.hits.push(q.id); hit(g, p, q, f.damage, false, "flamewave"); } },
      blaze: (g, p, f) => {
        const w = f.stage; if (w > 1 || f.time < (w ? 0.62 : 0.05)) return; f.stage++; raze(g, p, f, f.damage, (e) => swept(e, f, f.r)); const seen = ((f as Effect & { waves?: number[][] }).waves ??= [[], []])[w];
        for (const q of foes(g, p)) if (!seen.includes(q.id) && dist(f, q) < f.r && level(f, q) && (dist(f, q) < 1 || clear({ x: f.x, y: f.y + 1, z: f.z }, chest(q), g.fx))) { seen.push(q.id); hit(g, p, q, f.damage, false, "blaze"); } g.emit("boom", p, p, 0, "blaze", f);
      },
    },
  },
  // 鷹橡
  29: {
    Q: ({ g, p, f, n }) => { const v = span(g, p, f); add(g, p, "snarenet", v, v.r, K.net, n, false, 0, v.yaw).hp = 80; },
    E: ({ g, p, f, field, n }) => { limit(own(g, p, "jaw"), 1); field("jaw", f, 0.8, 60, n); },
    R: ({ f, field, n }) => { field("hunt", f, 8, K.ring + 0.3, n); },
    plus: (_g, p, _q, basic) => { if (!basic || !p.t.hunt) return 0; p.t.hunt = 0; return 25; },
    after: (g, p, q, basic) => { const f = basic && !p.t.icd && g.fx.find((f) => f.kind === "basic" && f.owner === p.id && f.stage === 7 && dist3(f, chest(q)) < 2.2); if (!f) return; p.t.icd = 2.5; q.t.slow = Math.max(q.t.slow, 1.5); q.t.root = Math.max(q.t.root, 0.4); g.emit("snare", p, q); },
    steps: {
      snarenet: (g, p, f) => { if (f.time < 0.35) return; const q = foes(g, p).find((q) => !q.t.dodge && !q.t.safe && reached(f, { x: q.x, y: q.y + 0.9, z: q.z }, 0.3)); if (!q) return; f.life = 0; hit(g, p, q, f.damage, false, "netted"); q.vx = q.vz = 0; q.t.rush = 0; q.t.root = Math.max(q.t.root, 0.8); snap(g, p, q); },
      jaw: (g, p, f) => { if (f.time < 0.6) return; const q = foes(g, p).find((q) => q.ground && !q.t.dodge && !q.t.safe && dist(f, q) < f.r && Math.abs(q.y - f.y) < 0.6); if (!q) return; f.life = 0; hit(g, p, q, f.damage, false, "jaw"); q.vx = q.vz = 0; q.t.rush = 0; q.t.root = Math.max(q.t.root, 1); snap(g, p, q); },
      hunt: (g, p, f) => {
        const u = Math.min(1, f.time / K.ring); f.r = 8 - 5 * u;
        for (const q of foes(g, p)) { const l = dist(f, q); if (!level(f, q, 3) || l > f.r + 0.9 || l < f.r - 0.45) continue; const open = Math.cos(angle(f, q) - f.yaw) > Math.cos(GAP); if (open || q.t.rush || q.t.dodge) continue; if (l <= f.r + 0.4) { const d = dir(angle(q, f)), m = Math.min(0.2, l - (f.r - 0.45)); shift(q, d.x * m, d.z * m, g.fx); } }
        if (u < 1 || f.stage) return; f.stage = 1; for (const q of foes(g, p)) if (dist(f, q) < f.r + 0.2 && level(f, q, 3) && hit(g, p, q, f.damage, false, "hunt")) { q.t.root = Math.max(q.t.root, 0.8); g.emit("snare", p, q); }
      },
    },
  },
};
function spray(g: Game, p: P, f: V & { damage: number }, had: number[]) {
  const y = floorAt(f.x, f.z, f.y + 0.2, g.fx, 0.3), v = { x: f.x, y, z: f.z }; add(g, p, "miasma", v, 3.5, K.fog); if (had.length) return;
  const e = add(g, p, "seedburst", { ...v, y: Math.max(y, f.y - 0.5) }, 3.5, 0.2, f.damage); void e;
}
