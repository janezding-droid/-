// film.mjs 寬 高 輸出前綴 fps 起 迄 step（step=抽格間隔；1=全部） 
import { open } from "./page.mjs"; import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs"; import { execSync } from "node:child_process";
const [, , W, H, OUT, STEP = "1", FROM = "0", TO = "99999"] = process.argv, w = +W, h = +H, take = JSON.parse(readFileSync(new URL("take.json", import.meta.url))), step = +STEP; mkdirSync(OUT, { recursive: true });
const { b, p } = await open(w, h, { quality: 1 });
await p.addStyleTag({ content: `#clock,#time,#score time,#panel,#notice,#status,#feed,#recap,#tools,#help,#perf,#draft,#boot,#rotate,.who,.bag > span,.ability b,#score span{display:none !important} .plate{display:none!important} dialog::backdrop{display:none} ${h > w ? "#guide{bottom:34px!important;right:20px!important}#health{bottom:40px!important;left:22px!important;width:230px!important}#score{top:18px!important;left:auto!important;right:14px!important;transform:none!important}" : ""}` });
await p.addScriptTag({ content: readFileSync("/tmp/setup.js", "utf8") });
await p.evaluate(async (t) => {
  const Y = __yh, g = __setup(Y.Game, { ...Y.rules, ...Y.coreRules, ...Y.formats.core4 }, t.t); g.S = Object.getPrototypeOf(g).step; g.step = () => {}; __seed(5); await Y.begin(g); Y.id = 1; await Y.view.warm(g.ps.map((q) => q.a)); Y.view.clean = true; Y.ctl.assist = 0; Y.ctl.read = () => ({ x: 0, z: 0, yaw: Y.ctl.yaw, pitch: Y.ctl.pitch });
  window.L = t.log; window.N = 0; window.A = []; window.F = 0; Y.tap.on = (k, gain, pan, distance) => A.push({ t: F / 60, k, gain, pan, distance }); Y.view.fb.seq = g.seq; Y.view.fb.round = g.leg; Y.ctl.yaw = L[0].yaw; Y.ctl.pitch = L[0].pitch; Y.view.kin.reset(g.ps[1]); Y.view.prev.clear();
  window.one = () => { const g = Y.g; Y.view.snap(g); const i = L[Math.min(F, L.length - 1)]; if (F < L.length && g.phase === "play") { g.S.call(g, { 1: i }); Y.ctl.yaw = i.yaw; Y.ctl.pitch = i.pitch; if (g.phase !== "play") { g.phase = "break"; g.time = 5; } } else { for (const q of g.ps) for (const k of ["t", "cd"]) for (const z of Object.keys(q[k])) q[k][z] = Math.max(0, q[k][z] - 1 / 60); const q = g.ps[1]; q.vx = q.vz = 0; Y.ctl.pitch += (0.02 - Y.ctl.pitch) * 0.05; g.tick++; g.time -= 1 / 60; for (const f of g.fx) { f.life -= 1 / 60; f.time += 1 / 60; } g.fx = g.fx.filter((f) => f.life > 0); } F++; };
  // 大廳相同的低負載：不畫地圖以外的東西由引擎自行剔除
  await __start(); __tick(1);
}, take);
const total = take.log.length + 110, t0 = Date.now(); let n = 0, done = 0;
for (let f = 0; f < Math.min(total, +TO); f++) {
  const shoot = f % step === 0 && f >= +FROM, file = `${OUT}/${String(f).padStart(5, "0")}.jpg`;
  if (step > 1 || f < +FROM) { await p.evaluate((d) => { one(); if (!d) { const c = __yh.view.composer; const r = __yh.view.renderer.render; __yh.view.composer = { render() {}, passes: [0, {}] }; __tick(1000 / 60); __yh.view.composer = c; } else __tick(1000 / 60); }, shoot); } else await p.evaluate(() => { one(); __tick(1000 / 60); });
  if (shoot) { writeFileSync(file, await p.screenshot({ type: "jpeg", quality: 93 })); done++; if (done % 60 === 0) { writeFileSync(OUT + "/progress.txt", `${f}/${total} ${((Date.now() - t0) / done / 1000).toFixed(2)}s/格`); } }
}
writeFileSync(OUT + "/audio.json", JSON.stringify(await p.evaluate(() => A))); writeFileSync(OUT + "/progress.txt", `完成 ${((Date.now() - t0) / done / 1000).toFixed(2)}s/格`); await b.close();
