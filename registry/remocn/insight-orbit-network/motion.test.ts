import { expect, test } from "bun:test";
import {
  orbitBoundary,
  orbitCenter,
  orbitNode,
  orbitTiming,
  safeNodeCount,
} from "./motion";

test("hold moves convergence and fixed 15f exit without stretching entry", () => {
  const a = orbitTiming(0),
    b = orbitTiming(90);
  expect(a.entranceEnd).toBe(b.entranceEnd);
  expect(b.collapseAt - a.collapseAt).toBe(90);
  expect(b.fuseAt - b.collapseAt).toBe(10);
  expect(b.end - b.exitAt).toBe(15);
  expect(orbitTiming().end).toBe(180);
  expect(orbitTiming(Number.NaN).end).toBe(180);
});

test("orbital paths move while icons have no rotation transform", () => {
  const a = orbitNode(65, 0),
    b = orbitNode(95, 0);
  expect(a.x).not.toBe(b.x);
  expect(a.y).not.toBe(b.y);
  expect(orbitNode(65, 0, 6, 30, 0)).toEqual(orbitNode(95, 0, 6, 30, 0));
});

test("nodes fuse into the brand anchor then fade with the center", () => {
  // Default hold=30 → fuseAt 160, exitAt 165.
  for (let i = 0; i < 8; i++) {
    const mid = orbitNode(160, i, 8);
    expect(mid.x).toBe(640);
    expect(mid.y).toBe(360);
    expect(mid.opacity).toBeGreaterThan(0);
  }
  for (let i = 0; i < 8; i++) {
    const done = orbitNode(165, i, 8);
    expect(done.x).toBe(640);
    expect(done.y).toBe(360);
    expect(done.opacity).toBe(0);
  }
  expect(orbitCenter(160).opacity).toBeGreaterThan(0);
  expect(orbitCenter(165).opacity).toBe(0);
});

test("node quantities and paired boundaries are safe", () => {
  expect(safeNodeCount(-3)).toBe(1);
  expect(safeNodeCount(99)).toBe(8);
  expect(safeNodeCount(Number.NaN)).toBe(6);
  expect(orbitBoundary(0, 180).opacity).toBe(0);
  expect(orbitBoundary(15, 180).transform).toBe("scale(1)");
  expect(orbitBoundary(179, 180).opacity).toBe(0);
  expect(orbitBoundary(0, 180, "transition", "transition").opacity).toBe(1);
});
