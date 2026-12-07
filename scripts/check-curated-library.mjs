import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright-core";

const entries = JSON.parse(
  await readFile("config/curated-components.json", "utf8"),
);
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROME_PATH,
});
const page = await browser.newPage({ viewport: { width: 1600, height: 1100 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
const categories = [...new Set(entries.map((e) => e.href.split("/")[2]))];
for (const cat of categories) {
  const res = await page.goto(`http://localhost:3000/docs/${cat}`, {
    waitUntil: "networkidle",
    timeout: 120000,
  });
  assert.equal(res.status(), 200);
  const expected = entries.filter((e) => e.href.startsWith(`/docs/${cat}/`));
  for (const e of expected)
    assert.ok(
      await page.locator(`article a[href="${e.href}"]`).count(),
      `missing ${e.href}`,
    );
  console.log("PASS category", cat, expected.length);
}
for (const href of [
  "/docs/typography/focus-blur-resolve",
  "/docs/numbers/live-ticker",
  "/docs/ui-blocks/glass-code-walk",
  "/docs/product-scenes/card-create",
  "/docs/media/theme-flip",
  "/docs/social/logo-enter",
  "/docs/effects/glass-lens",
  "/docs/logo-stings/blink-cut",
  "/docs/camera/dolly-zoom",
  "/docs/templates/launch-anything",
]) {
  const r = await page.goto(`http://localhost:3000${href}`, {
    waitUntil: "networkidle",
    timeout: 120000,
  });
  assert.equal(r.status(), 200);
  await page.locator("[data-docs-player]").first().waitFor();
  if (href.endsWith("card-create") || href.endsWith("theme-flip"))
    assert.ok(await page.getByLabel("定制备注").count());
}
for (const href of [
  "/docs/typography/character-blur-cycle",
  "/docs/numbers/abacus-count",
  "/docs/templates/release-teaser",
]) {
  await page.goto(`http://localhost:3000${href}`, { waitUntil: "networkidle" });
  assert.ok(page.url().endsWith("/docs/typography"));
}
const response = await page.request.get(
  "http://localhost:3000/api/search?query=live ticker",
);
const hits = await response.json();
assert.ok(hits.some((h) => h.url === "/docs/numbers/live-ticker"));
assert.ok(hits.every((h) => entries.some((e) => e.href === h.url)));
await page.setViewportSize({ width: 390, height: 844 });
await page.goto("http://localhost:3000/docs/typography", {
  waitUntil: "networkidle",
});
assert.ok(
  await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
);
assert.deepEqual(errors, []);
await browser.close();
console.log(
  "PASS curated catalog routes, previews, notes, hidden pages, search and mobile",
);
