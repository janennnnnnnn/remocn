import type { CSSProperties } from "react";

export const ramp = (frame: number, start: number, end: number) => {
  const p = Math.max(
    0,
    Math.min(1, (frame - start) / Math.max(1, end - start)),
  );
  return p * p * (3 - 2 * p);
};

export const stackDuration = (hold = 30) =>
  130 + Math.max(0, Math.round(Number.isFinite(hold) ? hold : 30));

export function stackBoundary(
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
 * Rematched to CJM 52–60 dense stills:
 * quick panel → tight cascade → cursor press → status cycle → soft scan on row 1–2.
 */
export function stackMotion(frame: number, hold = 30, activeIndex = 0) {
  const total = stackDuration(hold);
  const pressIn = ramp(frame, 62, 70);
  const pressOut = ramp(frame, 70, 80);
  const press = pressIn * (1 - pressOut);
  const highlight = ramp(frame, 66, 86);
  const statusReveal = ramp(frame, 72, 90);
  const tagClock = Math.max(0, frame - 80);
  const tagIndex = Math.floor(tagClock / 14) % 4;
  const tagFlip = ramp(tagClock % 14, 0, 5);
  // Soft scan beam across Damian-equivalent row (~58s in film).
  const scanClock = Math.max(0, frame - 92);
  const scanPulse = ramp(scanClock, 0, 8) * (1 - ramp(scanClock, 16, 26));
  const scanRow = Math.min(3, Math.floor(scanClock / 20) + 1);
  return {
    total,
    panelIn: ramp(frame, 8, 24),
    // Tighter stagger = film cascade (rows land closer together).
    row: (i: number) => ramp(frame, 14 + i * 5, 32 + i * 5),
    cursorIn: ramp(frame, 46, 64),
    press,
    highlight,
    statusReveal,
    tagIndex,
    tagFlip,
    activeIndex,
    scan: scanPulse,
    scanRow,
  };
}
