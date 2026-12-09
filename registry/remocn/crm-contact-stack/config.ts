import type { ComponentConfig } from "@/lib/customizer-config";
import { stackDuration } from "./motion";

export const config: ComponentConfig = {
  componentName: "CrmContactStack",
  importPath: "@/components/remocn/crm-contact-stack",
  controls: {
    accentColor: {
      type: "color",
      default: "#2f6bff",
      description: "主色",
    },
    background: {
      type: "color",
      default: "#5b9dff",
      description: "背景色；transparent 透明",
    },
    activeIndex: {
      type: "number",
      default: 0,
      min: 0,
      max: 4,
      step: 1,
      hiddenFromList: false,
      description: "高亮行索引",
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
    showAction: {
      type: "boolean",
      default: true,
      description: "行尾铃铛 / 聊天图标",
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
  durationInFrames: 160,
  compositionWidth: 1280,
  compositionHeight: 720,
  getDurationInFrames: (v) =>
    stackDuration(typeof v.holdFrames === "number" ? v.holdFrames : 30),
};
