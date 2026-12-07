import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const browser = await chromium.launch({
  headless: true,
  executablePath:
    process.env.CHROME_PATH ||
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.goto("http://localhost:3000/docs/typography", {
  waitUntil: "networkidle",
  timeout: 120000,
});
await page
  .getByRole("button", { name: "视频五阶段", exact: true })
  .first()
  .click();
await page.waitForURL("**/docs/storyboard/hook");
await page
  .getByRole("heading", { name: "Hook｜吸引注意", exact: true })
  .waitFor();
for (const stage of [
  "problem",
  "fix",
  "payoff",
  "logo-cta",
  "shared",
  "templates",
]) {
  const res = await page.goto(
    `http://localhost:3000/docs/storyboard/${stage}`,
    { waitUntil: "networkidle", timeout: 120000 },
  );
  assert.equal(res.status(), 200);
  assert.ok(await page.locator('article a[href^="/docs/"]').count());
}
await page.goto("http://localhost:3000/docs/storyboard/fix", {
  waitUntil: "networkidle",
});
await page.getByRole("checkbox").uncheck();
await page.getByText("显示 37 / 37", { exact: false }).waitFor();
await page.getByLabel("搜索阶段组件").fill("not-a-component-xyz");
await page.getByText("没有匹配的组件，请调整搜索或类型筛选。").waitFor();
await page.getByLabel("搜索阶段组件").fill("");
await page.getByRole("checkbox").check();
const link = page
  .locator('article a[href="/docs/product-scenes/orbit-node-pill"]')
  .first();
await link.click();
await page.waitForURL("**/docs/product-scenes/orbit-node-pill");
assert.equal(
  await page
    .getByRole("button", { name: "视频五阶段", exact: true })
    .first()
    .getAttribute("aria-pressed"),
  "true",
);
await page
  .getByRole("button", { name: "组件类型", exact: true })
  .first()
  .click();
assert.ok(page.url().endsWith("/orbit-node-pill"));
assert.equal(
  await page
    .getByRole("button", { name: "组件类型", exact: true })
    .first()
    .getAttribute("aria-pressed"),
  "true",
);
await page.reload({ waitUntil: "networkidle" });
assert.equal(
  await page
    .getByRole("button", { name: "组件类型", exact: true })
    .first()
    .getAttribute("aria-pressed"),
  "true",
);
await page.setViewportSize({ width: 390, height: 844 });
await page.goto("http://localhost:3000/docs/storyboard/hook", {
  waitUntil: "networkidle",
});
assert.ok(
  await page
    .getByRole("button", { name: "组件类型", exact: true })
    .first()
    .isVisible(),
);
assert.equal(
  await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
  false,
);
await page.screenshot({ path: "out/storyboard-mobile.png" });
await page.setViewportSize({ width: 1440, height: 1000 });
await page.screenshot({ path: "out/storyboard-desktop.png" });
assert.deepEqual(errors, []);
console.log(
  "PASS: all seven sections, classification switch, original detail links, remembered mode, filters and mobile layout",
);
await browser.close();
