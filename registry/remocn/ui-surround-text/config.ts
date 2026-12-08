import type { ComponentConfig } from "@/lib/customizer-config";
import { duration } from "./motion";
export const config: ComponentConfig = {
  componentName: "UISurroundText",
  importPath: "@/components/remocn/ui-surround-text",
  controls: {
    headline: {
      type: "text-content",
      default: "One platform.",
      description: "第一句",
    },
    ending: {
      type: "text-content",
      default: "Still switching tools?",
      description: "问题句",
    },
    showPages: { type: "boolean", default: true, description: "显示环绕页面" },
    holdFrames: {
      type: "number",
      default: 30,
      min: 0,
      max: 300,
      step: 1,
      hiddenFromList: false,
      description: "中段停留帧数 (f)",
    },
    accentColor: { type: "color", default: "#087cff", description: "主色" },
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
    duration(typeof v.holdFrames === "number" ? v.holdFrames : 30),
};
