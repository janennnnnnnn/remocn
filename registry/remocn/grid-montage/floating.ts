/** A six-page floating stage, measured from the Codex reference around source f480–529. */
const SLOTS = [
  { x: 145, y: 112, w: 395, z: 65, rotation: -1.6 },
  { x: 850, y: 142, w: 325, z: 10, rotation: 1.4 },
  { x: 78, y: 485, w: 292, z: -5, rotation: -1.2 },
  { x: 785, y: 510, w: 420, z: 40, rotation: 0.9 },
  { x: 550, y: 355, w: 285, z: -50, rotation: -1 },
  { x: 455, y: -48, w: 265, z: -80, rotation: 1.1 },
];
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const ramp = (f: number, a: number, b: number) => {
  const p = clamp((f - a) / (b - a));
  return p * p * (3 - 2 * p);
};
export function floatingGridTiming(holdFrames = 30) {
  const hold = Math.max(
    0,
    Math.round(Number.isFinite(holdFrames) ? holdFrames : 30),
  );
  return {
    entranceEnd: 15,
    revealEnd: 32,
    settledAt: 60,
    collapseAt: 60 + hold,
    exitAt: 75 + hold,
    end: 90 + hold,
  };
}
export function floatingGridPose(
  frame: number,
  index: number,
  count = 6,
  holdFrames = 30,
  cameraStrength = 1,
  rotationStrength = 1,
) {
  const timing = floatingGridTiming(holdFrames),
    i = Math.max(0, Math.min(5, index));
  const slot =
    count === 1 ? { x: 240, y: 135, w: 800, z: 0, rotation: 0 } : SLOTS[i];
  const enter = ramp(frame, i * 1.6, 15 + i * 1.6),
    reveal = ramp(frame, 7 + i * 2, 23 + i * 2),
    collapse = ramp(frame, timing.collapseAt, timing.exitAt);
  const cx = slot.x + slot.w / 2,
    cy = slot.y + (slot.w * 9) / 32;
  const w = slot.w * (0.92 + 0.08 * enter) * (1 - collapse) + 56 * collapse;
  const motion = Number.isFinite(cameraStrength)
    ? Math.max(0, Math.min(2, cameraStrength))
    : 1;
  const spin = Number.isFinite(rotationStrength)
    ? Math.max(0, Math.min(2, rotationStrength))
    : 1;
  const settle = 1 - collapse;
  return {
    x:
      (cx - 640) * (1 - collapse) +
      640 -
      w / 2 +
      (i % 2 ? 1 : -1) * (1 - enter) * 45,
    y: (cy - 360) * (1 - collapse) + 360 - (w * 9) / 32 + (1 - enter) * 32,
    w,
    h: (w * 9) / 16,
    z: slot.z * (1 - collapse),
    rotation: 0,
    tiltX: 0,
    tiltY: 0,
    cameraRoll:
      (-12 + 24 * ramp(frame, 0, timing.collapseAt + 1)) * spin * settle,
    opacity: enter,
    reveal: reveal * (1 - collapse),
    blur: collapse * 9,
    cameraX:
      (65 * (1 - ramp(frame, 0, 56)) -
        16 * ramp(frame, 56, timing.collapseAt + 1)) *
      motion,
    cameraY: (-12 + 22 * ramp(frame, 0, 65)) * motion * settle,
    cameraYaw:
      (-4 + 7 * ramp(frame, 0, timing.collapseAt + 1)) * motion * spin * settle,
    cameraPitch:
      (3 - 4 * ramp(frame, 0, timing.collapseAt + 1)) * motion * spin * settle,
    collapse,
  };
}
