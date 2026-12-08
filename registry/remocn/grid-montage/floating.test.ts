import { expect, test } from "bun:test";
import { floatingGridPose, floatingGridTiming } from "./floating";

test("hold shifts collapse and exit together without stretching entrance", () => {
  const a = floatingGridTiming(0),
    b = floatingGridTiming(60);
  expect(b.entranceEnd).toBe(a.entranceEnd);
  expect(b.collapseAt - a.collapseAt).toBe(60);
  expect(b.end - b.exitAt).toBe(15);
});
test("all six pages converge to the same center and hide UI", () => {
  for (let i = 0; i < 6; i++) {
    const p = floatingGridPose(105, i);
    expect(p.x + p.w / 2).toBe(640);
    expect(p.y + p.h / 2).toBe(360);
    expect(p.reveal).toBe(0);
  }
});
test("one page stays centered at its settled pose", () => {
  const p = floatingGridPose(60, 0, 1);
  expect(p.x).toBe(240);
  expect(p.y).toBe(135);
  expect(p.w).toBe(800);
});
test("rotations move during hold, scale with strength and resolve to zero", () => {
  const a = floatingGridPose(40, 1, 6, 30, 1, 1),
    b = floatingGridPose(70, 1, 6, 30, 1, 1),
    zero = floatingGridPose(40, 1, 6, 30, 1, 0),
    end = floatingGridPose(105, 1, 6, 30, 1, 1);
  expect(a.cameraRoll).not.toBe(b.cameraRoll);
  expect(a.rotation).toBe(b.rotation);
  expect(a.tiltX).toBe(0);
  expect(zero.tiltX).toBe(0);
  expect(end.rotation).toBe(0);
  expect(end.tiltY).toBe(0);
  expect(end.cameraRoll).toBe(0);
});
