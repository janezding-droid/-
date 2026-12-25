import { K } from "../config/street";
import { heal, slot } from "./hit";
import { shift } from "./move";
import { blocked, ray } from "./world";
import { held } from "./street";
import { locked } from "./core";
import { burst } from "./street1";
import { Effect, Game, Kit, P, V, add, angle, chest, clear, cut, dir, dist, dist3, eye, floorAt, hit, isBuild, mates, offset, pick, sight, target } from "./streetkit";
/** 第四批：緻璞、辛符、彙靈 */
const own = (g: Game, p: P, k: string) => g.fx.filter((f) => f.owner === p.id && f.kind === k && f.life > 0);
const follow = (p: V, f: Effect) => { f.x = p.x; f.y = p.y; f.z = p.z; };
/** 準星指向的地面，最遠 max 公尺 */
function spot(g: Game, p: P, max: number): V { const o = eye(p), d = dir(p.yaw, p.pitch), h = ray(o, d, max, g.fx), t = Math.max(0, h.t - (h.hit && h.n.y < 0.5 ? 0.5 : 0)), v = { x: o.x + d.x * t, y: o.y + d.y * t, z: o.z + d.z * t }; return { ...v, y: floorAt(v.x, v.z, v.y + 0.1, g.fx, 0.1, 0.05) }; }
/** 準星旁看得見的隊友；沒有就回傳 undefined */
export const friend = (g: Game, p: P, max: number, wide = 0.45) => pick(p, mates(g, p).filter((q) => q !== p && sight(p, q, g.fx)), max, p.bot ? 3.6 : wide, chest); // 機器人一邊看著敵人一邊支援，不要求準星對準
/** 構造物的生命上限：琢玉不會修到超過原本的強度 */
export const full: Record<string, number> = { bulwark: K.aegis, screen: K.screen, snarenet: 80, beacon: 60, knellbell: 100, banner: 120, seed: 30, chirper: 25, campflag: 80, tower: 120, barrel: 35, seal: 30 };
export const work = (g: Game, p: P) => pick(p, g.fx.filter((f) => f.kind in full && isBuild(f) && f.life > 0 && g.ps[f.owner].team === p.team && clear(eye(p), { x: f.x, y: f.y + 0.9, z: f.z }, g.fx)), 20, 0.32, (f) => ({ x: f.x, y: f.y + 0.9, z: f.z }));
const give = (g: Game, p: P, q: P) => { q.t.jade = K.jadeLife; q.by.jade = p.id; q.chip = 0; g.emit("aegis", q); };
/** 改寫能搶下的範圍技能；大招、隱形陷阱與弩塔不算 */
const areas = ["net", "sanctum", "bramble", "smoke", "flag", "inkpool", "miasma", "vine", "snarenet", "banner", "knellbell", "seed", "chirper"];
/** 墨幕範圍內可改寫的敵方技能 */
export const stealable = (g: Game, p: P, f: Effect) => {
  if (f.life <= 0.05 || f.wait > 0 || g.ps[f.owner].team === p.team || dist3(f, p) > K.veil || f.kind === "hawk" || f.kind.startsWith("cast")) return false;
  const n = slot[f.kind], fly = f.speed > 0 && (n === 1 || n === 2 || f.kind === "flare" || f.kind === "seedshot"); if (!fly && !(areas.includes(f.kind) && f.time < 1)) return false;
  return clear(chest(p), { x: f.x, y: f.y + (fly ? 0 : 0.6), z: f.z }, g.fx);
};
/** 站得到的魂火：只有倒地的隊友才能牽回 */
export const grave = (g: Game, p: P, r = 3) => g.fx.filter((f) => f.kind === "soul" && f.life > 0 && g.ps[f.stage].team === p.team && g.ps[f.stage].dead && dist(f, p) < r && Math.abs(f.y - p.y) < 2.5).sort((a, b) => dist(a, p) - dist(b, p))[0];
/** 大招就緒且本回合還沒牽過：自己人的魂火要留著，不會被順手吸掉 */
export const saving = (g: Game, p: P) => g.fx.some((f) => f.owner === p.id && (f.kind === "castR" || f.kind === "rite")) || !(p.once & 2) && !p.cd.R && !locked(g, p, "R") && !p.t.gag;
function raise(g: Game, p: P, q: P, v: V) {
  q.dead = 0; Object.assign(q, { x: v.x, y: v.y, z: v.z, vx: 0, vy: 0, vz: 0, ground: true, hp: g.r.core ? Math.round(q.max * 0.5) : q.max, shield: 0, bleed: 0, doom: 0, chip: 0, gauge: 0, again: "", history: [], assist: {}, bar: 0, ttl: 0, buffer: "" }); for (const k of Object.keys(q.t) as (keyof typeof q.t)[]) q.t[k] = 0; q.t.safe = 1; q.t.lock = 0.4;
  p.once |= 2; p.st.heal += q.hp; g.emit("revive", p, q);
}
export const kits: Record<number, Kit> = {
  // 緻璞
  18: {
    Q: ({ g, p, field }) => { const q = friend(g, p, 20); if (q) { give(g, p, q); add(g, p, "jadefly", q, 0.4, 0.35).stage = q.id; } else field("jadechip", spot(g, p, 20), 0.6, K.jadeLife); },
    E: ({ g, p, y, ground }) => {
      const f = work(g, p); if (f) {
        f.hp = Math.min(full[f.kind], f.hp + 100); const m = g.ps[f.owner], more = f.kind === "bulwark" ? 2 : 6; f.life += more; if (f.kind === "bulwark") { m.t.carry += more; m.t.again += more; }
        add(g, p, "polish", f, 1, 0.7); g.emit("mend", p, p, 0, "polish", f); return;
      }
      const v = ground(offset(p, y, 1.6)), ok = clear({ ...p, y: p.y + 0.9 }, { ...v, y: v.y + 0.9 }, g.fx); add(g, p, "screen", ok ? v : { x: p.x, y: p.y, z: p.z }, 1, 6, 0, false, 0, y).hp = K.screen;
    },
    R: ({ g, p, field }) => { field("vowwave", p, 12, 0.9); for (const m of mates(g, p)) if (dist3(m, p) < 12 && !(m.once & 1)) { m.t.vow = K.vow; m.by.vow = p.id; g.emit("aegis", m); } },
    // 敲碎自己的玉屏：碎玉往準星方向飛散，玉屏越完整越痛
    swing: (g, p) => { const f = own(g, p, "screen").find((f) => dist(f, p) < 3.2 && Math.cos(angle(p, f) - p.yaw) > 0.4); if (!f) return; const k = 0.5 + (0.5 * f.hp) / K.screen; f.life = 0; g.emit("break", p, p, 0, "screen", { x: f.x, y: f.y + 1.1, z: f.z }); for (let j = -2; j <= 2; j++) { const o = { x: p.x, y: p.y + 1.45, z: p.z }; add(g, p, "jadeshard", o, 0.3, 18 / 36, K.shard * k, true, 36, p.yaw + j * 0.1, 0, p.pitch).stage = j + 2; } },
    steps: {
      jadechip: (g, p, f) => { if (f.time < 0.25) return; const q = mates(g, p).find((m) => !m.t.jade && dist(m, f) < 1.3 && Math.abs(m.y - f.y) < 1.6); if (q) { f.life = 0; give(g, p, q); } },
      shatter: (g, p, f) => burst(g, p, f, undefined, false),
    },
  },
  // 辛符
  23: {
    Q: ({ f, field, n }) => { field("inkfall", f, 3, 0.2, n); field("inkpool", f, 3, K.ink, 0); },
    E: ({ p, field }) => { field("rewrite", p, K.veil, K.rewrite); },
    can: (g, p, k) => k !== "R" || !!target(g, p, 25),
    R: ({ g, p, n }) => { const q = target(g, p, 27, 0.7); if (!q) return; add(g, p, "tome", q, 1.2, 0.5, n, false, 0, angle(p, q)).stage = q.id; },
    steps: {
      inkfall: (g, p, f) => burst(g, p, f, undefined),
      rewrite: (g, p, f) => {
        follow(p, f); if (p.dead || p.t.mute || p.t.air) { f.life = 0; return; } if (f.stage) return; const e = g.fx.find((e) => stealable(g, p, e)); if (!e) return;
        const q = g.ps[e.owner]; f.stage = 1; f.life = 0.35; e.hits = []; cut(p, K.reclaim); g.emit("rewrite", p, q, 0, e.kind, { x: e.x, y: e.y, z: e.z });
        // 綾帶與鎖鏈連著施放者，改寫等於剪斷；其餘飛行物掉頭飛回去
        if (e.kind === "silk" || e.kind === "hook") { e.life = 0; return; }
        e.owner = p.id; if (e.speed) { const c = chest(q), l = Math.max(0.1, dist(e, c)); e.yaw = angle(e, c); e.pitch = Math.atan2(c.y - e.y, l); e.life = Math.max(e.life, 26 / e.speed); e.vy = e.kind === "flare" ? 2 : 0; }
        if (e.kind === "flag") follow(p, e);
      },
      // 天書先在目標頭上展開，0.25 秒後蓋下
      tome: (g, p, f) => { const q = g.ps[f.stage]; if (!q || q.dead) { f.life = Math.min(f.life, 0.1); return; } follow(q, f); if (f.hits.length || f.time < 0.25) return; f.hits.push(q.id); if (hit(g, p, q, f.damage, false, "tome")) { q.t.gag = K.gag + (g.fx.some((e) => e.kind === "inkpool" && e.owner === p.id && e.life > 0 && dist(e, q) < e.r) ? 2 : 0); g.emit("snare", p, q); } },
    },
  },
  // 彙靈
  26: {
    Q: ({ bolt }) => { bolt("hook", 0.32, 42, 16); },
    can: (g, p, k) => (k === "E" ? !!friend(g, p, 14, 1.2) : k === "R" ? !(p.once & 2) && !!grave(g, p) : true),
    E: ({ g, p }) => { const q = friend(g, p, 15, 1.4); if (!q) return; for (const f of own(g, p, "link")) { g.ps[f.stage].t.bond = 0; f.life = 0; } q.t.bond = K.bond; q.by.bond = p.id; const f = add(g, p, "link", p, 1, K.bond); f.stage = q.id; g.emit("aegis", q); },
    R: ({ g, p }) => { const s = grave(g, p, 3.4); if (!s) return; const t = g.r.core ? K.rite : 0.1; p.t.channel = t; s.life = Math.max(s.life, t + 0.2); add(g, p, "rite", s, 3, t).stage = s.stage; g.emit("toll", p, p, 0, "rite", s); },
    after: (g, p, q, _basic, k) => { if (k !== "hook" || q.dead || q.hp <= 0) return; q.t.fetter = 5; q.by.fetter = p.id; q.vx = q.vz = 0; q.t.rush = 0; const f = add(g, p, "reel", q, 0.5, 0.24); f.stage = q.id; f.damage = Math.max(0, dist(p, q) / 2) / 0.24; g.emit("snare", p, q); },
    steps: {
      reel: (g, p, f, dt) => { const q = g.ps[f.stage]; if (!q || q.dead || p.dead || held(g, q) || dist(p, q) < 1.6) { f.life = 0; return; } const d = dir(angle(q, p)); shift(q, d.x * f.damage * dt, d.z * f.damage * dt, g.fx); follow(q, f); },
      link: (g, p, f) => { follow(p, f); const q = g.ps[f.stage]; if (p.dead || q.dead || !q.t.bond || q.by.bond !== p.id || dist3(p, q) > 18) { f.life = 0; if (q.by.bond === p.id) q.t.bond = 0; } },
      soul: (g, _p, f, dt) => {
        const q = g.ps[f.stage]; if (!q.dead) { f.life = 0; return; } if (f.time < 0.4) return; const near_ = (m: P) => !m.dead && dist(m, f) < 1.4 && Math.abs(m.y - f.y) < 1.8;
        // 彙靈走近就吸收：回復 40 並重置 E。大招就緒時會留著隊友的魂火，等著牽回來
        const m = g.ps.find((m) => m.a === 26 && near_(m) && !(m.team === q.team && saving(g, m))); if (m) { f.life = 0; heal(g, m, 40, m); m.cd.E = 0; g.emit("soul", m, m, 0, "soul", f); return; }
        // 對手踩住半秒也能熄滅魂火，不讓人牽回去
        f.vy = g.ps.some((m) => m.team !== q.team && near_(m)) ? f.vy + dt : Math.max(0, f.vy - dt); if (f.vy >= 0.5) { f.life = 0; g.emit("break", g.ps.find((m) => m.team !== q.team && near_(m))!, q, 0, "soul", { x: f.x, y: f.y + 0.6, z: f.z }); }
      },
      rite: (g, p, f) => {
        const q = g.ps[f.stage], s = g.fx.find((e) => e.kind === "soul" && e.stage === f.stage && e.life > 0); if (p.dead || p.t.air || (p.t.mute && !p.t.rally) || !q.dead || !s) { f.life = 0; p.t.channel = 0; return; } if (f.life > 0) return;
        p.t.channel = 0; s.life = 0; raise(g, p, q, blocked(s.x, s.y, s.z, g.fx, 0.38) ? p : s);
      },
    },
  },
};

