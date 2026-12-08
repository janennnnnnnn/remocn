import { expect, test } from "bun:test";
import { brandDuration, brandMotion } from "./motion";

test("benefits are distinct and final brand appears after them", () => {
  expect(brandMotion(65).first).toBe(1);
  expect(brandMotion(65).second).toBe(0);
  expect(brandMotion(110).first).toBe(0);
  expect(brandMotion(110).second).toBe(1);
  expect(brandMotion(185).second).toBe(0);
  expect(brandMotion(185).scene).toBe(1);
});
test("hold extends brand ending without stretching benefit beats", () => {
  expect(brandDuration()).toBe(240);
  expect(brandDuration(90)).toBe(300);
  expect(brandMotion(110, 90).second).toBe(brandMotion(110, 30).second);
});
