import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright-core";

await mkdir("out/orbit-node-pill", { recursive: true });
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROME_PATH,
});
const page = await browser.newPage({ viewport: { width: 1600, height: 1100 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
const url = "http://localhost:3000/docs/product-scenes/orbit-node-pill";
await page.goto(url, { waitUntil: "networkidle", timeout: 120000 });
const seek = page.getByRole("slider", { name: "Seek orbit node pill preview" });
await seek.waitFor();
await seek.press("Space");
await seek.press("Home");
await page.waitForTimeout(150);
assert.equal(+(await seek.getAttribute("aria-valuemax")), 138);
assert.equal(
  await page
    .locator("[data-orbit-scene]")
    .evaluate((el) => +getComputedStyle(el).opacity),
  0,
);
const allImages = await page
  .locator("[data-orbit-scene] img")
  .evaluateAll((imgs) =>
    imgs.map((i) => ({
      ok: i.complete && i.naturalWidth > 0,
      src: i.src.slice(0, 25),
    })),
  );
assert.ok(allImages.length >= 5);
assert.ok(
  allImages.every((i) => i.ok),
  JSON.stringify(allImages),
);
for (const [frame, name] of [
  [30, "orbit"],
  [60, "collapse"],
  [105, "caption"],
  [132, "exit"],
]) {
  await seek.press("Home");
  for (let n = 0; n < Math.floor(frame / 30); n++)
    await seek.press("Shift+ArrowRight");
  for (let n = 0; n < frame % 30; n++) await seek.press("ArrowRight");
  await page.waitForTimeout(120);
  assert.equal(+(await seek.getAttribute("aria-valuenow")), frame);
  await page
    .locator("[data-docs-player] .aspect-video")
    .screenshot({ path: `out/orbit-node-pill/${name}.png` });
  if (frame === 105) {
    const visible = await page
      .locator("[data-orbit-node]")
      .evaluateAll((ns) =>
        ns
          .filter((n) => +getComputedStyle(n).opacity > 0.99)
          .map((n) => n.dataset.orbitNode),
      );
    assert.deepEqual(visible, ["reseller", "merchant", "manager"]);
    assert.ok(
      await page
        .locator("[data-left-caption]")
        .evaluate((el) => el.clientWidth > 250),
    );
  }
}
await seek.press("End");
assert.equal(
  await page
    .locator("[data-orbit-scene]")
    .evaluate((el) => +getComputedStyle(el).opacity),
  0,
);
await page.goto(
  url +
    "?orbit_node_pill_leftText=" +
    encodeURIComponent("连接所有客户与设备，洞察数据管理的每一步") +
    "&orbit_node_pill_rightText=" +
    encodeURIComponent("快速查看与分析") +
    "&orbit_node_pill_showPlus=false&orbit_node_pill_showBrand=false&orbit_node_pill_showOrbit=false",
  { waitUntil: "networkidle" },
);
await seek.press("Space");
await seek.press("Home");
for (let i = 0; i < 3; i++) await seek.press("Shift+ArrowRight");
for (let i = 0; i < 15; i++) await seek.press("ArrowRight");
await page.waitForTimeout(150);
assert.equal(await page.locator("[data-orbit-plus]").count(), 0);
assert.equal(await page.getByAltText("Brand logo").count(), 0);
await page
  .locator("[data-docs-player] .aspect-video")
  .screenshot({ path: "out/orbit-node-pill/chinese-caption.png" });
await page.goto(
  url +
    "?orbit_node_pill_entranceOwner=transition&orbit_node_pill_exitOwner=transition",
  { waitUntil: "networkidle" },
);
await seek.press("Space");
await seek.press("Home");
assert.equal(
  await page
    .locator("[data-orbit-scene]")
    .evaluate((el) => +getComputedStyle(el).opacity),
  1,
);
await seek.press("End");
assert.equal(
  await page
    .locator("[data-orbit-scene]")
    .evaluate((el) => +getComputedStyle(el).opacity),
  1,
);
await page.goto("http://localhost:3000/docs/product-scenes", {
  waitUntil: "networkidle",
});
assert.ok(
  await page
    .locator('article a[href="/docs/product-scenes/orbit-node-pill"]')
    .count(),
);
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(url, { waitUntil: "networkidle" });
assert.ok(
  await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
);
assert.deepEqual(errors, []);
await browser.close();
console.log(
  "PASS: orbit, identity-preserving collapse, captions, material assets, transparent endpoints, external boundary ownership, toggles and mobile",
);
