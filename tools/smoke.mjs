import { chromium } from "playwright";
const b = await chromium.launch({ args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const c = await b.newContext({ viewport: { width: 960, height: 540 } }), p = await c.newPage(); let errs = 0;
p.on("pageerror", (e) => { errs++; console.log("ERR", e.message, e.stack?.split("\n")[1]); }); p.on("console", (m) => { if (m.type() === "error" && !/404/.test(m.text())) { errs++; console.log("CON", m.text().slice(0, 200)); } });
await p.addInitScript(() => { localStorage.yhHero = 1; localStorage.yhQuality = 1; });
await p.goto("http://127.0.0.1:4173/"); await p.waitForFunction(() => document.getElementById("boot").hidden, null, { timeout: 120000 }); await p.waitForTimeout(800); await p.screenshot({ path: "/tmp/yh_p0.jpg", type: "jpeg", quality: 88 });
await p.click("#preview"); await p.waitForTimeout(1100); await p.screenshot({ path: "/tmp/yh_p1.jpg", type: "jpeg", quality: 88 });
await p.click("#solo"); await p.waitForTimeout(600); console.log("lock", await p.evaluate(() => !!document.pointerLockElement));
await p.keyboard.press("2"); await p.waitForTimeout(400); console.log("mods", await p.evaluate(() => __yh.g.ps[0].mods)); await p.evaluate(() => { __yh.g.time = 0; });
await p.waitForTimeout(500); await p.keyboard.down("w"); await p.waitForTimeout(1500); const v = await p.evaluate(() => { const q = __yh.g.ps[0]; return [q.z, Math.hypot(q.vx, q.vz), __yh.view.hands.sprint]; }); console.log("run", v); await p.screenshot({ path: "/tmp/yh_p2.jpg", type: "jpeg", quality: 88 });
await p.keyboard.down("d"); await p.waitForTimeout(500); await p.keyboard.up("w"); await p.waitForTimeout(500); console.log("strafe roll", await p.evaluate(() => __yh.view.kin.roll)); await p.keyboard.up("d");
await p.mouse.move(480, 270); await p.mouse.move(560, 250); await p.waitForTimeout(200); console.log("look", await p.evaluate(() => [__yh.ctl.yaw, __yh.ctl.pitch]));
await p.keyboard.press("Space"); await p.waitForTimeout(150); console.log("jump y", await p.evaluate(() => __yh.g.ps[0].y));
await p.keyboard.down("e"); await p.waitForTimeout(300); console.log("aim", await p.evaluate(() => __yh.ctl.aim)); await p.keyboard.up("e"); await p.waitForTimeout(500); console.log("cd E", await p.evaluate(() => __yh.g.ps[0].cd.E));
// 全 AI 觀戰式耐久：本機角色也交給 AI，加速模擬
await p.evaluate(() => { __yh.g.ps[0].bot = true; });
let shots = 3; for (let i = 0; i < 26; i++) { await p.waitForTimeout(1500); const s = await p.evaluate(() => { const y = __yh, g = y.g, q = g.ps[0]; y.ctl.yaw = q.yaw; y.ctl.pitch = q.pitch; const n = g.fx.length; for (let k = 0; k < 150 && g.phase !== "end"; k++) { y.view.snap(g); g.step(); } y.ctl.yaw = q.yaw; y.ctl.pitch = q.pitch; return [g.phase, g.leg, g.scores.join(":"), n, q.t.combat > 0, !!q.dead]; }); if (s[4] && shots < 9) await p.screenshot({ path: `/tmp/yh_p${shots++}.jpg`, type: "jpeg", quality: 88 }); if (s[0] === "end") break; }
await p.evaluate(() => { const g = __yh.g; while (g.phase !== "end") g.step(); }); await p.waitForTimeout(900); await p.screenshot({ path: "/tmp/yh_pend.jpg", type: "jpeg", quality: 88 });
console.log("shots", shots, "errors", errs, "actors", await p.evaluate(() => [__yh.g.scores, document.querySelector("#panel h2")?.textContent, __yh.view.renderer.info.memory])); await b.close();
