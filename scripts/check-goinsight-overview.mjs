import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright-core";

await mkdir("out/goinsight-overview", { recursive: true });
const browser = await chromium.launch({
  headless: true,
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const page = await browser.newPage({ viewport: { width: 1600, height: 1100 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
const url = "http://localhost:3000/docs/templates/goinsight-overview";
await page.goto(url, { waitUntil: "networkidle", timeout: 120000 });
const seek = page.getByRole("slider", {
  name: "Seek goinsight overview preview",
});
await seek.waitFor();
await seek.press("Space");
await seek.press("Home");
const content = page.locator("[data-goinsight-content]");
assert.equal(await content.evaluate((e) => +getComputedStyle(e).opacity), 0);
for (const frame of [40, 70, 95, 140]) {
  await seek.press("Home");
  for (let i = 0; i < Math.floor(frame / 30); i++)
    await seek.press("Shift+ArrowRight");
  for (let i = 0; i < frame % 30; i++) await seek.press("ArrowRight");
  await page
    .locator("[data-docs-player] .aspect-video")
    .screenshot({ path: `out/goinsight-overview/frame-${frame}.png` });
}
await seek.press("Home");
for (let i = 0; i < 3; i++) await seek.press("Shift+ArrowRight");
for (let i = 0; i < 20; i++) await seek.press("ArrowRight");
const firstCard = page.locator('[data-glass-metric="terminals"]');
const partialStroke = +(await firstCard
  .locator("[data-glass-outline]")
  .getAttribute("stroke-dashoffset"));
assert.ok(partialStroke > 0 && partialStroke < 1);
assert.equal(
  await firstCard
    .locator("[data-glass-label]")
    .evaluate((e) => +getComputedStyle(e).opacity),
  0,
);
assert.equal(
  await firstCard
    .locator("[data-glass-value]")
    .evaluate((e) => +getComputedStyle(e).opacity),
  0,
);
await seek.press("Home");
for (let i = 0; i < 5; i++) await seek.press("Shift+ArrowRight");
for (let i = 0; i < 5; i++) await seek.press("ArrowRight");
assert.deepEqual(await page.locator("[data-glass-value]").allTextContents(), [
  "1,276",
  "68",
  "188",
]);
assert.equal(await page.locator("[data-glass-metric] img").count(), 0);
for (const path of await page
  .locator("[data-glass-outline], [data-glass-icon] path")
  .all())
  assert.equal(+(await path.getAttribute("stroke-dashoffset")), 0);
await seek.press("End");
assert.equal(await content.evaluate((e) => +getComputedStyle(e).opacity), 0);
await page.goto(
  `${url}?goinsight_overview_showTable=false&goinsight_overview_holdFrames=30&goinsight_overview_entranceOwner=transition&goinsight_overview_exitOwner=transition`,
  { waitUntil: "networkidle" },
);
await seek.press("Space");
await seek.press("Home");
assert.equal(await content.evaluate((e) => +getComputedStyle(e).opacity), 1);
assert.equal(+(await seek.getAttribute("aria-valuemax")), 210);
assert.equal(
  await page.getByText("Terminal Details", { exact: true }).count(),
  0,
);
await seek.press("Shift+ArrowRight");
await seek.press("Shift+ArrowRight");
for (let n = 0; n < 10; n++) await seek.press("ArrowRight");
assert.ok(
  await content
    .locator("img")
    .evaluateAll(
      (images) =>
        images.length > 0 &&
        images.every((e) => e.complete && e.naturalWidth > 0),
    ),
);
assert.equal(await page.locator("[data-glass-metric]").count(), 3);
assert.equal(await page.locator("[data-goinsight-background]").count(), 0);
assert.equal(
  await page.getByText("PAX · DATA DISPLAY", { exact: true }).count(),
  0,
);
assert.equal(
  await page
    .getByText("Illustrative data · UI adapted from GoInsight", { exact: true })
    .count(),
  0,
);
await page.goto(
  `${url}?goinsight_overview_showMetrics=false&goinsight_overview_cameraMotion=false`,
  { waitUntil: "networkidle" },
);
assert.equal(await page.locator("[data-glass-metric]").count(), 0);
await seek.press("Space");
await seek.press("Home");
await seek.press("Shift+ArrowRight");
assert.deepEqual(errors, []);
console.log(
  "PASS: frames, paired boundaries, logo, table toggle, Hold and external transition ownership",
);
await browser.close();
