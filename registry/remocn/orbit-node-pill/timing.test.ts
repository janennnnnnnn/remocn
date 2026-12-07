import { describe, expect, it } from "bun:test";
import {
  type Handoff,
  linkOrbitPillHandoff,
  orbitPillTiming,
  pairedBoundary,
  retainedNodes,
} from "./timing";

describe("orbit node pill lifecycle", () => {
  it("has fixed 15f boundaries even when speed changes", () => {
    for (const speed of [0.25, 1, 4]) {
      const t = orbitPillTiming({ speed });
      expect(t.entranceEnd).toBe(15);
      expect(t.end - t.exitStart).toBe(15);
      expect(t.bodyEnd - 15).toBe(78 / speed);
    }
  });
  it("only extends the final hold", () => {
    const a = orbitPillTiming(),
      b = orbitPillTiming({ holdFrames: 90 });
    expect(a.end).toBe(138);
    expect(b.bodyEnd).toBe(a.bodyEnd);
    expect(b.exitStart - a.exitStart).toBe(60);
  });
  it("pairs focus enlargement on exit with reduction on entrance", () => {
    expect(pairedBoundary(0, false).scale).toBe(1);
    expect(pairedBoundary(15, false).scale).toBe(2);
    expect(pairedBoundary(0, true).scale).toBe(2);
    expect(pairedBoundary(15, true).scale).toBe(1);
    expect(pairedBoundary(15, false).blur).toBe(16);
    expect(pairedBoundary(15, true).blur).toBe(0);
  });
  it("pairs every family on the same 15f overlap", () => {
    for (const kind of [
      "focus-push",
      "rotate-clockwise",
      "rotate-counterclockwise",
      "fade",
    ] as Handoff[]) {
      expect(linkOrbitPillHandoff(kind)).toEqual({
        exit: kind,
        entrance: kind,
        overlapFrames: 15,
        owner: "transition",
      });
      for (const f of [0, 5, 10, 15]) {
        expect(
          pairedBoundary(f, true, kind).opacity +
            pairedBoundary(f, false, kind).opacity,
        ).toBeCloseTo(1);
      }
      expect(pairedBoundary(0, true, kind).opacity).toBe(0);
      expect(pairedBoundary(15, false, kind).opacity).toBe(0);
    }
  });
  it("matches rotation direction through the boundary", () => {
    expect(pairedBoundary(15, false, "rotate-clockwise").rotation).toBe(24);
    expect(pairedBoundary(0, true, "rotate-clockwise").rotation).toBe(-24);
    expect(pairedBoundary(15, false, "rotate-counterclockwise").rotation).toBe(
      -24,
    );
    expect(pairedBoundary(0, true, "rotate-counterclockwise").rotation).toBe(
      24,
    );
  });
  it("keeps selected identities and safely ignores stale IDs", () => {
    expect(retainedNodes(["a", "b", "c"], ["b", "missing", "a", "b"])).toEqual([
      "b",
      "a",
    ]);
    expect(retainedNodes(["a"], [])).toEqual([]);
  });
});
