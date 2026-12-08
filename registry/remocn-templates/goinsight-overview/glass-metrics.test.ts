import { expect, test } from "bun:test";
import { GLASS_METRICS, glassMetricMotion } from "./glass-metrics";

test("card parts are drawn in order instead of fading in as one image", () => {
  const a = glassMetricMotion(109, 0);
  expect(a.outline).toBeGreaterThan(0);
  expect(a.icon).toBe(0);
  expect(a.label).toBe(0);
  expect(a.number).toBe(0);
  const b = glassMetricMotion(122, 0);
  expect(b.outline).toBe(1);
  expect(b.icon).toBeGreaterThan(0);
  expect(b.label).toBeGreaterThan(0);
  expect(b.number).toBeLessThan(1);
  for (let i = 0; i < 3; i++) {
    expect(glassMetricMotion(155, i).number).toBe(1);
    expect(glassMetricMotion(102 + i * 6, i).outline).toBe(0);
  }
  expect(GLASS_METRICS.map((m) => m.id)).toEqual([
    "terminals",
    "models",
    "versions",
  ]);
});
