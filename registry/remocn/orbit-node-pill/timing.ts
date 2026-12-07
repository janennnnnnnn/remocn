export const BOUNDARY_FRAMES = 15;
export type Handoff =
  | "focus-push"
  | "rotate-clockwise"
  | "rotate-counterclockwise"
  | "fade";
const clamp = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (v: number) => {
  const p = clamp(v);
  return p * p * (3 - 2 * p);
};
export const progress = (f: number, start: number, length: number) =>
  smooth((f - start) / Math.max(0.001, length));
export function orbitPillTiming({
  holdFrames = 30,
  speed = 1,
}: {
  holdFrames?: number;
  speed?: number;
} = {}) {
  const safeSpeed = Math.max(0.25, Number.isFinite(speed) ? speed : 1);
  const hold = Math.max(0, Number.isFinite(holdFrames) ? holdFrames : 30);
  const bodyEnd = 15 + 78 / safeSpeed;
  const exitStart = bodyEnd + hold;
  return { entranceEnd: 15, bodyEnd, exitStart, end: exitStart + 15 };
}
/** One 15f boundary; outgoing and incoming are linked by the same family. */
export function pairedBoundary(
  frame: number,
  entering: boolean,
  kind: Handoff = "focus-push",
) {
  const p = smooth(frame / BOUNDARY_FRAMES),
    remaining = entering ? 1 - p : p;
  const rotation = kind.startsWith("rotate")
    ? (entering ? -1 : 1) * remaining * (kind === "rotate-clockwise" ? 24 : -24)
    : 0;
  return {
    opacity: entering ? p : 1 - p,
    scale:
      kind === "focus-push"
        ? 1 + remaining
        : kind.startsWith("rotate")
          ? 1 + remaining * 0.12
          : 1,
    blur: kind === "fade" ? 0 : remaining * 16,
    rotation,
  };
}
/** A shared boundary is selected once, from the preceding scene's exit. */
export function linkOrbitPillHandoff(outgoing: Handoff) {
  return {
    exit: outgoing,
    entrance: outgoing,
    overlapFrames: BOUNDARY_FRAMES,
    owner: "transition" as const,
  };
}
export function orbitPillHandoff(
  values: {
    holdFrames?: number;
    speed?: number;
    entranceTransition?: Handoff;
    exitTransition?: Handoff;
  } = {},
) {
  const t = orbitPillTiming(values);
  return {
    referenceFps: 30,
    entrance: {
      startFrame: 0,
      endFrame: 15,
      transition: values.entranceTransition ?? "focus-push",
    },
    exit: {
      startFrame: t.exitStart,
      endFrame: t.end,
      transition: values.exitTransition ?? "focus-push",
    },
    bodyEnd: t.bodyEnd,
    endFrame: t.end,
  };
}
export function retainedNodes(ids: string[], selectedIds: string[]) {
  const available = new Set(ids);
  return [...new Set(selectedIds)]
    .filter((id) => available.has(id))
    .slice(0, 5);
}
