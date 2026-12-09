import type { CSSProperties } from "react";

export const ramp = (frame: number, start: number, end: number) => {
  const p = Math.max(
    0,
    Math.min(1, (frame - start) / Math.max(1, end - start)),
  );
  return p * p * (3 - 2 * p);
};

export function orbitTiming(hold = 30) {
  const h = Math.max(0, Math.round(Number.isFinite(hold) ? hold : 30));
  return {
    entranceEnd: 15,
    establishedAt: 50,
    /** Nodes pull into the center; center softens with them. */
    collapseAt: 120 + h,
    /** Fully fused into one cluster. */
    fuseAt: 130 + h,
    /** Cluster finished fading; paired boundary takes the last 15f. */
    exitAt: 135 + h,
    end: 150 + h,
  };
}

export const safeNodeCount = (count = 6) =>
  Math.max(1, Math.min(8, Math.round(Number.isFinite(count) ? count : 6)));

export function orbitMerge(frame: number, hold = 30) {
  const timing = orbitTiming(hold);
  const pull = ramp(frame, timing.collapseAt, timing.fuseAt);
  const fade = ramp(frame, timing.fuseAt, timing.exitAt);
  return { ...timing, pull, fade, merge: Math.max(pull, fade) };
}

export function orbitNode(
  frame: number,
  index: number,
  count = 6,
  hold = 30,
  speed = 1,
) {
  const timing = orbitTiming(hold),
    n = safeNodeCount(count),
    i = Math.max(0, Math.min(n - 1, index)),
    s = Number.isFinite(speed) ? Math.max(0, Math.min(2, speed)) : 1;
  const entry = ramp(frame, 12 + i * 3, 30 + i * 3),
    pull = ramp(frame, timing.collapseAt, timing.fuseAt),
    fade = ramp(frame, timing.fuseAt, timing.exitAt),
    radius = (i % 2 ? 385 : 245) * (0.6 + 0.4 * entry) * (1 - pull),
    theta =
      ((-125 + (i * 360) / n + (frame - 30) * (i % 2 ? -0.38 : 0.52) * s) *
        Math.PI) /
      180;
  return {
    x: 640 + Math.cos(theta) * radius,
    y: 360 + Math.sin(theta) * radius,
    size: i % 2 ? 96 : 82,
    // Stay visible while pulling in; only vanish once fused.
    opacity: entry * (1 - fade),
    scale: (0.78 + 0.22 * entry) * (1 - pull * 0.45),
    blur: (1 - entry) * 5 + pull * 4 + fade * 10,
    collapse: pull,
    fade,
  };
}

export function orbitCenter(frame: number, hold = 30) {
  const enter = ramp(frame, 4, 23),
    settle = ramp(frame, 6, 32),
    m = orbitMerge(frame, hold);
  return {
    opacity: enter * (1 - m.fade),
    scale: (0.88 + 0.12 * settle) * (1 - m.pull * 0.42),
    blur: (1 - enter) * 10 + m.pull * 5 + m.fade * 12,
    pull: m.pull,
    fade: m.fade,
  };
}

export function orbitBoundary(
  frame: number,
  total: number,
  entrance = "component",
  exit = "component",
): CSSProperties {
  const a = entrance === "component" ? ramp(frame, 0, 15) : 1,
    b = exit === "component" ? ramp(frame, total - 15, total - 1) : 0;
  return {
    opacity: a * (1 - b),
    filter: `blur(${16 * (1 - a + b)}px)`,
    transform: `scale(${2 - a + b})`,
  };
}
