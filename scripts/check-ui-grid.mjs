import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright-core";

await mkdir("out/ui-grid", { recursive: true });
const browser = await chromium.launch({
  headless: true,
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const page = await browser.newPage({ viewport: { width: 1600, height: 1100 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.goto("http://localhost:3000/docs/media/ui-grid-assemble", {
  waitUntil: "networkidle",
  timeout: 120000,
});
const seek = page.getByRole("slider", {
  name: "Seek ui grid assemble preview",
});
await seek.waitFor({ timeout: 120000 });
await seek.press("Space");
await seek.press("Home");
assert.equal(
  await page
    .locator("[data-grid-boundary]")
    .evaluate((e) => +getComputedStyle(e).opacity),
  0,
);
await seek.press("ArrowRight", { noWaitAfter: true });
for (let i = 1; i < 50; i++) await seek.press("ArrowRight");
assert.equal(await page.locator("[data-grid-page]").count(), 6);
assert.equal(await page.locator("[data-merchup-page]").count(), 6);
assert.ok((await page.locator("[data-merchup-redacted]").count()) > 20);
// Verify both logo handoffs at their clear holds.
await seek.press("Home");
for (let i = 0; i < 15; i++) await seek.press("ArrowRight");
assert.equal(
  await page
    .locator("[data-grid-logo]")
    .evaluate((e) => +getComputedStyle(e).opacity),
  1,
);
await page.screenshot({ path: "out/ui-grid/logo-intro.png" });
await seek.press("Home");
for (let i = 0; i < 125; i++) await seek.press("ArrowRight");
assert.equal(
  await page
    .locator("[data-grid-logo]")
    .evaluate((e) => +getComputedStyle(e).opacity),
  1,
);
await page.screenshot({ path: "out/ui-grid/logo-outro.png" });
await page.screenshot({ path: "out/ui-grid/frame-50.png", fullPage: true });
await seek.press("End");
assert.equal(
  await page
    .locator("[data-grid-boundary]")
    .evaluate((e) => +getComputedStyle(e).opacity),
  0,
);
assert.deepEqual(errors, []);
console.log(
  "PASS: six native pages, masked identifiers, transparent first/last boundary, no browser errors",
);
await browser.close();
