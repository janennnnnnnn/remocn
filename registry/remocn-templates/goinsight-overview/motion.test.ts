import { expect, test } from "bun:test";
import { overviewMotion } from "./motion";

test("15f paired boundaries and hold extension", () => {
  expect(overviewMotion(0).enter).toBe(0);
  expect(overviewMotion(15).enter).toBe(1);
  expect(overviewMotion(165).exit).toBe(0);
  expect(overviewMotion(179).exit).toBe(1);
  expect(overviewMotion(179, 30).exit).toBe(0);
  expect(overviewMotion(209, 30).exit).toBe(1);
  expect(overviewMotion(179, 30).chart).toBe(1);
  expect(overviewMotion(0, NaN).end).toBe(180);
});
