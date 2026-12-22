import bin from "@sparticuz/chromium";
import { chromium } from "playwright";
const b = await chromium.launch({
  executablePath: await bin.executablePath(),
  args: [
    "--no-sandbox",
    "--enable-unsafe-swiftshader",
    "--use-angle=swiftshader",
  ],
});
try {
  const page = await b.newPage({
    viewport: { width: 820, height: 420 },
    hasTouch: true,
  });
  page.on("pageerror", (e) => console.log("error", e.message));
  page.on("console", (m) => {
    if (["error", "warning"].includes(m.type()))
      console.log(m.text().slice(0, 240));
  });
  await page.goto("http://127.0.0.1:5210");
  await page.waitForTimeout(2000);
  await page.screenshot({ path: "/tmp/newlobby.jpg" });
  for (const i of [0,1,2,3,4,5]) {
    await page.locator("#heroes button").nth(i).click();
    await page.waitForTimeout(900);
    await page.click("#preview");
    await page.waitForTimeout(1150);
    await page.screenshot({ path: "/tmp/shot" + i + ".jpg" });
    console.log(i);
  }
} finally {
  await b.close();
}
