import type { CSSProperties } from "react";

export const ramp = (frame: number, start: number, end: number) => {
  const p = Math.max(
    0,
    Math.min(1, (frame - start) / Math.max(1, end - start)),
  );
  return p * p * (3 - 2 * p);
};

export const railDuration = (hold = 30) =>
  120 + Math.max(0, Math.round(Number.isFinite(hold) ? hold : 30));

export function railBoundary(
  frame: number,
  total: number,
  entrance = "component",
  exit = "component",
): CSSProperties {
  const a = entrance === "component" ? ramp(frame, 0, 15) : 1;
  const b = exit === "component" ? ramp(frame, total - 15, total - 1) : 0;
  return {
    opacity: a * (1 - b),
    filter: `blur(${16 * (1 - a + b)}px)`,
    transform: `scale(${2 - a + b})`,
  };
}

/**
 * Rematched to still-s5 / s5-dense2:
 * glass in → continuous drift → cursor → press → float+tag settle → tag cycle.
 * Dense mid-frames already show float+cursor; keep the settle early in the beat.
 */
export function railMotion(frame: number, hold = 30) {
  const total = railDuration(hold);
  const holdEnd = total - 15;
  // Continuous drift ~1.15 pitches (badge travel ~150–160px in dense stills).
  const driftSpan = Math.max(1, holdEnd - 14);
  const drift = Math.max(0, Math.min(1, (frame - 14) / driftSpan));
  const pressIn = ramp(frame, 44, 52);
  const pressOut = ramp(frame, 52, 62);
  const press = pressIn * (1 - pressOut);
  const select = ramp(frame, 48, 68);
  // After select settles, cycle status tags through 4 states.
  const tagClock = Math.max(0, frame - 62);
  const tagIndex = Math.floor(tagClock / 14) % 4;
  const tagFlip = ramp(tagClock % 14, 0, 5);
  return {
    total,
    cardIn: ramp(frame, 8, 22),
    drift,
    badgeIn: ramp(frame, 18, 36),
    cursorIn: ramp(frame, 28, 44),
    press,
    select,
    floatPop: ramp(frame, 50, 68),
    ring: ramp(frame, 48, 62),
    tagIndex,
    tagFlip,
    holdEnd,
  };
}
