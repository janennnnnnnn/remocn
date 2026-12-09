import type { ComponentConfig } from "@/lib/customizer-config";
import { railDuration } from "./motion";

export const config: ComponentConfig = {
  componentName: "LeadAvatarRail",
  importPath: "@/components/remocn/lead-avatar-rail",
  controls: {
    floatRole: {
      type: "text-content",
      default: "On call",
      description: "备用标签（无 statusTags 时）",
    },
    accentColor: {
      type: "color",
      default: "#2f6bff",
      description: "主色",
    },
    background: {
      type: "color",
      default: "#4f8dff",
      description: "背景色；transparent 透明",
    },
    panelYaw: {
      type: "number",
      default: 0,
      min: -90,
      max: 90,
      step: 1,
      hiddenFromList: false,
      description: "面板 Y 轴翻转角 (°)",
    },
    showCursor: {
      type: "boolean",
      default: true,
      description: "显示光标",
    },
    holdFrames: {
      type: "number",
      default: 30,
      min: 0,
      max: 300,
      step: 1,
      hiddenFromList: false,
      description: "中段停留帧数 (f)",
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
  durationInFrames: 150,
  compositionWidth: 1280,
  compositionHeight: 720,
  getDurationInFrames: (v) =>
    railDuration(typeof v.holdFrames === "number" ? v.holdFrames : 30),
};
