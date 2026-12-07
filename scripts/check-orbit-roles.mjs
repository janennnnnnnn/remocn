import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROME_PATH,
});
const page = await browser.newPage({ viewport: { width: 1600, height: 1100 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
const base = "http://localhost:3000/docs/product-scenes/orbit-node-pill";
for (const [count, expected] of [
  [1, 1],
  [2, 2],
  [3, 3],
  [8, 3],
]) {
  await page.goto(`${base}?orbit_node_pill_nodeCount=${count}`, {
    waitUntil: "networkidle",
  });
  const seek = page.getByRole("slider", {
    name: "Seek orbit node pill preview",
  });
  await seek.press("Space");
  await seek.press("Home");
  await seek.press("Shift+ArrowRight");
  await page.waitForTimeout(100);
  assert.equal(await page.locator("[data-orbit-node]").count(), expected);
  assert.equal(
    await page
      .locator('[data-orbit-node="integration"],[data-orbit-node="data"]')
      .count(),
    0,
  );
  if (count === 3) {
    assert.deepEqual(
      await page.locator("[data-orbit-role]").allTextContents(),
      ["Reseller", "Merchant", "Manager"],
    );
    await page
      .locator("[data-docs-player] .aspect-video")
      .screenshot({ path: "out/orbit-node-pill/role-labels.png" });
  }
}
const query = new URLSearchParams({
  orbit_node_pill_nodeCount: "4",
  orbit_node_pill_nodeImages: [
    "",
    "",
    "",
    "/motion-library/orbit-node-pill/person-1.png",
  ].join("\n"),
  orbit_node_pill_roleLabels: [
    "Reseller",
    "Merchant",
    "Manager",
    "Support",
  ].join("\n"),
  orbit_node_pill_selectedIds: [
    "reseller",
    "merchant",
    "manager",
    "node-4",
  ].join("\n"),
});
await page.goto(`${base}?${query}`, { waitUntil: "networkidle" });
const seek = page.getByRole("slider", { name: "Seek orbit node pill preview" });
await seek.press("Space");
await seek.press("Home");
for (let i = 0; i < 3; i++) await seek.press("Shift+ArrowRight");
for (let i = 0; i < 15; i++) await seek.press("ArrowRight");
await page.waitForTimeout(100);
assert.equal(await page.locator("[data-orbit-node]").count(), 4);
assert.equal(
  await page
    .locator('[data-orbit-node="node-4"] [data-orbit-role]')
    .textContent(),
  "Support",
);
assert.equal(
  await page
    .locator('[data-orbit-node="node-4"]')
    .getAttribute("data-selected"),
  "true",
);
await page.goto(`${base}?orbit_node_pill_showRoles=false`, {
  waitUntil: "networkidle",
});
await seek.press("Space");
await seek.press("Home");
await seek.press("Shift+ArrowRight");
assert.equal(await page.locator("[data-orbit-role]").count(), 0);
assert.deepEqual(errors, []);
console.log(
  "PASS: 1/2/3 nodes, no automatic placeholders at 8, editable role labels, adding/selecting a real fourth portrait and hiding roles",
);
await browser.close();
