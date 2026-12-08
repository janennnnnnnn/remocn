import { expect, test } from "bun:test";
import { boundary, duration, progress } from "./motion";

test("paired boundary resolves scale and blur then fades out on final frame", () => {
  expect(boundary(0, 150).opacity).toBe(0);
  expect(boundary(15, 150)).toEqual({
    opacity: 1,
    filter: "blur(0px)",
    transform: "scale(1)",
  });
  expect(boundary(149, 150).opacity).toBe(0);
  expect(boundary(0, 150, "transition", "transition").opacity).toBe(1);
});
test("hold moves exit without stretching content progress", () => {
  expect(duration(90) - duration(30)).toBe(60);
  expect(duration(Number.NaN)).toBe(150);
  expect(progress(75, 25, 75)).toBe(1);
});
