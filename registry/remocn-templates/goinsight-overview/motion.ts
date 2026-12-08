export const GOINSIGHT_FPS = 30;
export const GOINSIGHT_FRAMES = 180;
export const BOUNDARY_FRAMES = 15;
export function ease(value: number) {
  const p = Math.max(0, Math.min(1, value));
  return p * p * (3 - 2 * p);
}
export const progress = (frame: number, start: number, length: number) =>
  ease((frame - start) / length);
export function overviewMotion(frame: number, holdFrames = 0) {
  const hold = Math.max(
    0,
    Math.round(Number.isFinite(holdFrames) ? holdFrames : 0),
  );
  const end = GOINSIGHT_FRAMES + hold;
  const enter = progress(frame, 0, 15),
    exit = progress(frame, end - 15, 14);
  return {
    end,
    enter,
    exit,
    reveal: progress(frame, 16, 25),
    focus: progress(frame, 76, 25),
    chart: progress(frame, 35, 40),
  };
}
export const overviewStoryboard = [
  { from: 0, to: 15, label: "配对入场", action: "200% → 100%；Blur 16 → 0" },
  {
    from: 15,
    to: 52,
    label: "文字镜头",
    action: "Centered Word Build 主标题逐词出现",
  },
  {
    from: 52,
    to: 75,
    label: "中央 Logo",
    action: "主标题轻微推近并模糊，中央 Logo 流光胶囊出现",
  },
  {
    from: 75,
    to: 105,
    label: "Logo → UI",
    action: "Inline Pill Takeover 胶囊展开为 UI 面板",
  },
  {
    from: 105,
    to: 165,
    label: "UI 镜头",
    action: "Growth Line 趋势图绘制；三张玻璃指标卡按透视入场；Hold 可延长",
  },
  {
    from: 165,
    to: 180,
    label: "配对退场",
    action: "100% → 200%；Blur 0 → 16；淡出",
  },
] as const;
