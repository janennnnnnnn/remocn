import { progress } from "@/components/remocn/ui-surround-text/motion";
export function brandDuration(hold = 30) {
  return 210 + Math.max(0, Math.round(Number.isFinite(hold) ? hold : 30));
}
export function brandMotion(frame: number, hold = 30) {
  return {
    total: brandDuration(hold),
    gather: progress(frame, 15, 42),
    first: progress(frame, 42, 52) * (1 - progress(frame, 78, 90)),
    second: progress(frame, 86, 96) * (1 - progress(frame, 122, 138)),
    resolve: progress(frame, 128, 158),
    scene: progress(frame, 155, 180),
  };
}
