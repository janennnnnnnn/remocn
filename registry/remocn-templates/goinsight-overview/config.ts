import type { ComponentConfig } from "@/lib/customizer-config";
export const config: ComponentConfig = {
  componentName: "GoInsightOverview",
  importPath: "@/components/remocn/templates/goinsight-overview",
  controls: {
    headline: {
      type: "text-content",
      default: "Your fleet. One clear view.",
      description: "镜头标题",
    },
    logoSrc: {
      type: "string",
      default: "",
      description: "Logo URL（留空使用官方 GoInsight）",
    },
    accentColor: { type: "color", default: "#126dff", description: "图表主色" },
    showTable: { type: "boolean", default: true, description: "显示终端明细" },
    showMetrics: {
      type: "boolean",
      default: true,
      description: "显示前景玻璃指标卡",
    },
    cameraMotion: {
      type: "boolean",
      default: true,
      description: "透视镜头运动",
    },
    holdFrames: {
      type: "number",
      default: 0,
      min: 0,
      max: 180,
      step: 1,
      description: "延长停留 (f)",
      hiddenFromList: false,
    },
    entranceOwner: {
      type: "enum",
      default: "component",
      description: "入场控制",
      variants: { component: {}, transition: {} },
    },
    exitOwner: {
      type: "enum",
      default: "component",
      description: "退场控制",
      variants: { component: {}, transition: {} },
    },
  },
  fps: 30,
  durationInFrames: 180,
  compositionWidth: 1280,
  compositionHeight: 720,
  getDurationInFrames: (v) =>
    180 +
    Math.max(
      0,
      Math.round(
        typeof v.holdFrames === "number" && Number.isFinite(v.holdFrames)
          ? v.holdFrames
          : 0,
      ),
    ),
};
