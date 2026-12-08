import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const b = await chromium.launch({
  headless: true,
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const p = await b.newPage({ viewport: { width: 1600, height: 1100 } });
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
async function load(folder, slug) {
  await p.goto(`http://localhost:3000/docs/${folder}/${slug}`, {
    waitUntil: "networkidle",
    timeout: 120000,
  });
  const s = p.getByRole("slider", {
    name: `Seek ${slug.replaceAll("-", " ")} preview`,
  });
  await s.waitFor();
  const pause = p.getByRole("button", { name: /Pause.*preview/i });
  if (await pause.count()) await pause.first().click();
  return s;
}
async function seek(s, n) {
  await s.press("Home");
  for (let i = 0; i < n; i++) await s.press("ArrowRight");
}
const a = await load("product-scenes", "ui-surround-text");
await seek(a, 105);
assert.equal(
  await p.locator("[data-surround-ending]").evaluate((e) => +e.style.opacity),
  1,
);
assert.ok(
  (await p.locator("[data-surround-ending]").innerText())
    .replace(/\s/g, "")
    .includes("Stillswitchingtools?"),
);
assert.ok(
  (
    await p
      .locator("[data-surround-page]")
      .evaluateAll((es) => es.map((e) => +e.style.opacity))
  ).every((n) => n === 0),
);
await p.screenshot({ path: "out/merchup-scenes/surround-question.png" });
const s = await load("logo-stings", "brand-resolve-outro");
for (const [frame, id] of [
  [65, "first"],
  [110, "second"],
]) {
  await seek(s, frame);
  assert.equal(
    await p
      .locator(`[data-brand-benefit="${id}"]`)
      .evaluate((e) => +e.style.opacity),
    1,
  );
  await p.screenshot({ path: `out/merchup-scenes/brand-${id}.png` });
}
for (const f of [150, 168, 178]) {
  await seek(s, f);
  assert.equal(
    await p.locator("[data-brand-mark]").evaluate((e) => +e.style.opacity),
    1,
  );
  await p.screenshot({ path: `out/merchup-scenes/seamless-${f}.png` });
}
await seek(s, 220);
assert.equal(await p.locator("[data-brand-headline]").count(), 0);
assert.equal(
  await p.locator("[data-brand-logo]").evaluate((e) => +e.style.opacity),
  1,
);
assert.equal(
  await p.locator("[data-brand-landscape]").evaluate((e) => +e.style.opacity),
  1,
);
assert.equal(await p.locator("[data-brand-tagline]").count(), 0);
assert.equal(
  await p.locator("[data-brand-logo]").evaluate((e) => e.style.width),
  "300px",
);
await p.screenshot({ path: "out/merchup-scenes/brand-ending.png" });
await s.press("End");
assert.equal(
  await p.locator("[data-scene-boundary]").evaluate((e) => +e.style.opacity),
  0,
);
assert.deepEqual(errors, []);
console.log(
  "PASS: question, both benefits, final landscape/logo/tagline and paired exit",
);
await b.close();
