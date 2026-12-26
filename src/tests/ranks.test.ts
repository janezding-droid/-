import assert from "node:assert/strict";
import { test } from "vitest";
import { Motor } from "../ai/decide";
import { LAG } from "../config/ai";
import { chain } from "../ai/ranks/chains";
import { Game } from "../core/game";
import { rules } from "../config/rules";
import { coreRules, coreSetup, formats } from "../config/core";
import { add } from "../core/skills";
import { clock } from "../ai/ranks/tactics";
import { empty } from "../core/model";
import { exits } from "../config/maps";
import { travel } from "../ai/path";

import { readBeat, type Rhythm } from "../ai/ranks/tempo";

test("三十名特務的接技條件、拆除時機與出招節奏", () => {
  const used = new Set<number>();
  function setup(a: number, d: number) {
    const g = new Game({ ...rules, ...coreRules, ...formats.core4, ...coreSetup(1), size: 1, bots: 0, ai: 7 }, [a, 2], 0);
    g.fx = [];
    g.phase = "play";
    g.tick = 100;
    const [p, q] = g.ps;
    Object.assign(p, { x: 0, y: 0, z: 0, yaw: 0, pitch: 0, orb: 6, load: 3, ground: true });
    Object.assign(q, { x: 0, y: 0, z: -d, yaw: Math.PI, pitch: 0, ground: true });
    p.t.safe = q.t.safe = 0;
    p.cd.A = p.cd.Q = p.cd.E = p.cd.R = 0;
    const expect = (k?: string) => {
      assert.equal(chain(g, p, q)?.k, k, "skill " + a + " expected " + k + " got " + chain(g, p, q)?.k);
      used.add(a);
    };
    return {
      p,
      q,
      g,
      expect,
      own: (kind: string, z: number, r = 2) => add(g, p, kind, { x: 0, y: 0, z }, r, 3, 0),
    };
  }
  {
    const { p, q, expect } = setup(0, 4);
    p.orb = 0;
    p.cd.E = 3;
    expect();
    q.bleed = 2;
    q.t.bleed = 4;
    expect("Q");
    q.bleed = 0;
    p.cd.E = 0;
    expect("E");
  }
  {
    const { expect } = setup(1, 9);
    expect("Q");
  }
  {
    const { expect, own } = setup(2, 2);
    own("barrel", -0.5);
    expect("A");
  }
  {
    const { expect, own } = setup(3, 4);
    expect("Q");
    own("wall", -3);
    expect("E");
  }
  {
    const { p, q, expect } = setup(4, 12);
    expect("Q");
    q.t.hooked = 1;
    expect("R");
    p.orb = 0;
    expect("E");
  }
  {
    const { p, expect } = setup(5, 7);
    p.hp = p.max * 0.4;
    expect("R");
  }
  {
    const { p, expect } = setup(6, 3);
    p.t.chain = 0.8;
    p.combo = 2;
    expect("A");
  }
  {
    const { q, expect } = setup(7, 12);
    q.t.mark = 1;
    expect("R");
  }
  {
    const { q, p, expect, own } = setup(8, 7);
    expect("Q");
    p.cd.Q = 2;
    p.orb = 0;
    own("wave", -3);
    expect();
    q.t.wet = 1;
    expect("E");
  }
  {
    const { q, expect } = setup(9, 12);
    q.t.blind = 1;
    expect("R");
  }
  {
    const { q, expect } = setup(10, 12);
    expect("Q");
    q.t.root = 1;
    expect("R");
  }
  {
    const { q, expect } = setup(11, 16);
    expect("R");
    q.t.prey = 1;
    expect("Q");
  }
  {
    const { expect, own } = setup(12, 15);
    expect("Q");
    own("bramble", -16, 3.6);
    expect("R");
  }
  {
    const { p, expect } = setup(13, 8);
    expect("Q");
    p.t.steady = 1;
    expect("E");
    p.again = "E";
    p.t.again = 1;
    p.cd.E = 8;
    p.t.steady = 0;
    expect("E");
  }
  {
    const { p, expect, own } = setup(14, 7);
    expect("E");
    p.t.carry = 1;
    own("bulwark", -2).time = 0.9;
    expect("Q");
  }
  {
    const { p, expect, own } = setup(15, 11);
    p.again = "R";
    p.t.again = 2;
    p.orb = 0;
    own("axe", -10);
    expect("R");
  }
  {
    const { q, expect } = setup(16, 8);
    q.t.poison = 1;
    expect("E");
  }
  {
    const { p, expect } = setup(17, 8);
    p.again = "E";
    p.t.again = 2;
    p.cd.E = 9;
    expect("E");
  }
  {
    const { expect, own } = setup(18, 8);
    expect("E");
    own("screen", -2).time = 0.6;
    expect("A");
  }
  {
    const { p, expect } = setup(19, 9);
    p.t.again = 1;
    p.again = "E";
    p.hp = p.max * 0.2;
    expect("E");
  }
  {
    const { q, expect } = setup(20, 18);
    expect("Q");
    q.t.seen = 1;
    expect("R");
  }
  {
    const { g, expect, own } = setup(21, 8);
    g.core.st = "drop";
    expect("E");
    own("campflag", 0);
    expect("Q");
  }
  {
    const { p, q, expect, own } = setup(22, 10);
    p.orb = 0;
    p.load = 0;
    expect();
    own("spear", -15);
    expect("E");
    q.x = 6;
    expect();
  }
  {
    const { expect, own } = setup(23, 16);
    expect("Q");
    own("inkpool", -16);
    expect("R");
  }
  {
    const { q, expect } = setup(24, 4);
    expect("E");
    q.t.nododge = 1;
    expect("Q");
  }
  {
    const { g, q, expect } = setup(25, 4);
    add(g, q, "castA", q, 0.3, 0.28, 44, true);
    expect("Q");
  }
  {
    const { expect } = setup(26, 11);
    expect("Q");
  }
  {
    const { expect, own } = setup(27, 7);
    expect("Q");
    own("beacon", -6);
    own("beacon", -8);
    expect("R");
  }
  {
    const { q, expect } = setup(28, 7);
    expect("Q");
    q.doom = 3;
    expect("E");
    q.t.root = 1;
    expect("R");
  }
  {
    const { expect, own } = setup(29, 12);
    expect("Q");
    own("snarenet", -5);
    expect("A");
  }
  assert.equal(used.size, 30);
  {
    const { g, p, q } = setup(7, 9);
    g.attack = 1;
    Object.assign(g.core, { st: "live", x: p.x, y: p.y, z: p.z, half: 2.5, t: 2.97 });
    const i = empty(0);
    i.act = "A";
    assert(clock(g, p, i, q));
    assert(i.use);
    assert.equal(i.act, undefined);
    g.core.t = 10;
    p.bar = 2.51;
    p.use = true;
    clock(g, p, i, q);
    assert.equal(i.use, false);
  }
  {
    const { g, p, q } = setup(7, 3);
    q.a = 0;
    const book = new Map<number, Rhythm>();
    g.emit("swing", q, q, 0, "A");
    readBeat(g, p, q, book);
    for (let j = 0; j < 16; j++) {
      g.tick++;
      readBeat(g, p, q, book);
    }
    assert(readBeat(g, p, q, book).parry);
    g.tick += 40;
    readBeat(g, p, q, book);
    assert.equal(book.get(q.id)?.start, -999);
  }
});
test("指令佇列：每個指令恰好延遲 0.15 秒，跳刻後舊指令作廢", () => {
  for (const hz of [30, 60, 75, 90, 120, 144]) {
    const m = new Motor(),
      still = { x: 0, z: 0, yaw: 0, pitch: 0 },
      lag = Math.ceil(LAG * hz);
    for (let tick = 0; tick < 200; tick++) {
      const order = { ...still, yaw: 1, jump: true, act: "E" as const },
        want = { ...order },
        out = m.push(tick, hz, tick === 61 ? order : still, still);
      order.yaw = 0;
      assert.deepEqual(out, tick === 61 + lag ? want : still);
    }
    m.push(200, hz, { ...still, act: "R" }, still);
    for (let tick = 202; tick < 230; tick++) assert.deepEqual(m.push(tick, hz, still, still), still);
  }
});
test("奪寶：帶著寶物或去撿寶物時，任何一階都不會被交戰走位帶離路線", () => {
  for (const ai of [4, 7]) {
    let kept = 0,
      all = 0;
    const g = new Game({ ...rules, size: 2, bots: 0, ai, rounds: 1, duration: 60, prep: 0.1, seed: 77 }, [2, 5, 12, 9], 0);
    let was = 0;
    while (g.phase !== "end") {
      g.step();
      const p = g.ps.find((q) => q.bag && !q.dead);
      if (p) {
        const e = exits[g.exit],
          d = travel(p, e);
        if (was && Math.abs(d - was) < 2) {
          all++;
          if (d <= was + 0.02) kept++;
        }
        was = d;
      } else was = 0;
    }
    assert(all > 60 && kept / all > 0.7, `${ai}: ${kept}/${all}`);
  }
}, 60000);
