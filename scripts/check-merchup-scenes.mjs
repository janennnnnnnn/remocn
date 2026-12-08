import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright-core";

await mkdir("out/merchup-scenes", { recursive: true });
const browser = await chromium.launch({
  headless: true,
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const page = await browser.newPage({ viewport: { width: 1600, height: 1100 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
for (const [folder, slug, frame] of [
  ["product-scenes", "ui-surround-text", 45],
  ["ui-blocks", "search-composer-zoom", 80],
  ["logo-stings", "brand-resolve-outro", 110],
]) {
  await page.goto(`http://localhost:3000/docs/${folder}/${slug}`, {
    waitUntil: "networkidle",
    timeout: 120000,
  });
  const seek = page.getByRole("slider", {
    name: `Seek ${slug.replaceAll("-", " ")} preview`,
  });
  await seek.waitFor({ timeout: 120000 });
  await seek.press("Space");
  await seek.press("Home");
  assert.equal(
    await page
      .locator("[data-scene-boundary]")
      .evaluate((e) => +getComputedStyle(e).opacity),
    0,
  );
  for (let f = 0; f < frame; f++) await seek.press("ArrowRight");
  if (slug === "ui-surround-text")
    assert.equal(await page.locator("[data-surround-page]").count(), 4);
  if (slug === "search-composer-zoom") {
    assert.equal(
      await page.locator("[data-composer-text]").innerText(),
      "Find active terminals across every merchant",
    );
    assert.equal(await page.locator("[data-composer-tags]").count(), 1);
  }
  if (slug === "brand-resolve-outro")
    assert.equal(
      await page
        .locator("[data-brand-logo] img")
        .evaluate((e) => e.complete && e.naturalWidth > 0),
      true,
    );
  await page.screenshot({
    path: `out/merchup-scenes/${slug}.png`,
    fullPage: false,
  });
  await seek.press("End");
  assert.equal(
    await page
      .locator("[data-scene-boundary]")
      .evaluate((e) => +getComputedStyle(e).opacity),
    0,
  );
  console.log("PASS", slug);
}
assert.deepEqual(errors, []);
await browser.close();
