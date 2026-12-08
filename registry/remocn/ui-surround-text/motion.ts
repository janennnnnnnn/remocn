import type { CSSProperties } from "react";
export const progress = (frame: number, start: number, end: number) => {
  const p = Math.max(0, Math.min(1, (frame - start) / (end - start)));
  return p * p * (3 - 2 * p);
};
export const duration = (hold = 30) =>
  120 + Math.max(0, Math.round(Number.isFinite(hold) ? hold : 30));
export function boundary(
  frame: number,
  total: number,
  entrance = "component",
  exit = "component",
): CSSProperties {
  const a = entrance === "component" ? progress(frame, 0, 15) : 1,
    b = exit === "component" ? progress(frame, total - 15, total - 1) : 0;
  return {
    opacity: a * (1 - b),
    filter: `blur(${16 * (1 - a + b)}px)`,
    transform: `scale(${2 - a + b})`,
  };
}
export type MotionOwners = {
  entranceOwner?: "component" | "transition";
  exitOwner?: "component" | "transition";
};
