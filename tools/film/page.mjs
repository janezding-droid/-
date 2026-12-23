import { chromium } from "playwright";
/** 虛擬時鐘：頁面只在 tick() 時前進，畫面與模擬完全可重現 */
export async function open(w, h, { quality = 1, hero = 2, seed = 7, touch = false } = {}) {
  const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--disable-frame-rate-limit"] });
  const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch }), p = await c.newPage(); p.setDefaultTimeout(300000);
  await c.route(/googleapis|firebaseio|firebaseapp/, (r) => r.abort()); p.on("pageerror", (e) => console.log("ERR", e.message, e.stack?.split("\n")[1]));
  await p.addInitScript(([hero, quality, seed]) => {
    localStorage.yhHero = hero; localStorage.yhQuality = quality; localStorage.yhProfile = "";
    let now = 0, q = [], s = seed; const real = window.requestAnimationFrame.bind(window), rn = performance.now.bind(performance); window.__manual = false; window.__rn = rn;
    window.requestAnimationFrame = (f) => (window.__manual ? (q.push(f), 1) : real((t) => f(window.__manual ? now : t)));
    performance.now = () => (window.__manual ? now : rn());
    window.__start = () => { now = rn(); window.__manual = true; return new Promise((r) => real(() => real(r))); };
    window.__tick = (ms) => { now += ms; const l = q; q = []; for (const f of l) f(now); };
    window.__seed = (v) => { s = v; Math.random = () => { s = (Math.imul(1664525, s) + 1013904223) >>> 0; return s / 4294967296; }; };
  }, [hero, quality, seed]);
  await p.goto("http://127.0.0.1:5180/"); await p.waitForFunction(() => document.getElementById("boot").hidden); return { b, p };
}
