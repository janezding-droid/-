import chromiumBin from "@sparticuz/chromium";
import { chromium } from "playwright";
const b = await chromium.launch({
  executablePath: await chromiumBin.executablePath(),
  args: [
    "--no-sandbox",
    "--enable-unsafe-swiftshader",
    "--use-angle=swiftshader",
  ],
});
for (const t of [true, false]) {
  const page = await b.newPage({
    viewport: t ? { width: 844, height: 390 } : { width: 1200, height: 720 },
    hasTouch: t,
  });
  page.on("pageerror", (e) => console.log("error", e.message));
  page.on("console", (s) => {
    if (["error", "warning"].includes(s.type()))
      console.log(s.text().slice(0, 250));
  });
  await page.goto("http://127.0.0.1:5180");
  await page.waitForTimeout(2600);
  await page.screenshot({ path: "/tmp/lobby" + t + ".jpg" });
  await page.click("#dev");
  await page.fill("#frounds", "1");
  await page.fill("#fprep", "4");
  await page.fill("#fgold", "500");
  await page.click("#apply");
  await page.click("#solo");
  await page.click("#store");
  await page.click("#buy0");
  await page.waitForFunction(() =>
    document.querySelector("#status").innerText.includes("換點"),
  );
  console.log(
    await page.locator("#health").innerText(),
    await page.locator("#status").innerText(),
  );
  await page.screenshot({ path: "/tmp/play" + t + ".jpg" });
  if (t) {
    const button = await page.locator("[data-k=Q]").boundingBox();
    await page.touchscreen.tap(
      button.x + button.width / 2,
      button.y + button.height / 2,
    );
    await page.waitForFunction(
      () => parseFloat(document.querySelector("[data-k=Q] em").textContent) > 0,
    );
    console.log("Touch Q OK");
  } else {
    await page.keyboard.down("w");
    await page.waitForTimeout(550);
    await page.keyboard.up("w");
    await page.keyboard.press("q");
    await page.waitForFunction(
      () =>
        document.querySelector("#guide").innerText.includes("Q") ||
        document.querySelector("#health").innerText.includes("300 G"),
    );
  }
  await page.close();
}
await b.close();
