import type { ComponentConfig } from "@/lib/customizer-config";
import { brandDuration } from "./motion";
export const config: ComponentConfig = {
  componentName: "BrandResolveOutro",
  importPath: "@/components/remocn/brand-resolve-outro",
  controls: {
    benefitOne: {
      type: "text-content",
      default: "No scattered tools.",
      description: "第一句利益点",
    },
    benefitTwo: {
      type: "text-content",
      default: "Less complexity.",
      description: "第二句利益点",
    },
    showLandscape: {
      type: "boolean",
      default: true,
      description: "品牌结束场景",
    },
    logoSrc: { type: "string", default: "", description: "替换 Logo URL" },
    headline: {
      type: "text-content",
      default: "",
      description: "品牌标题（默认隐藏）",
    },
    showGlow: { type: "boolean", default: true, description: "流光背景" },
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
  durationInFrames: 240,
  compositionWidth: 1280,
  compositionHeight: 720,
  getDurationInFrames: (v) =>
    brandDuration(typeof v.holdFrames === "number" ? v.holdFrames : 30),
};
