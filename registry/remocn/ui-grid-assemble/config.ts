import { floatingGridTiming } from "@/components/remocn/grid-montage/floating";
import type { ComponentConfig } from "@/lib/customizer-config";
export const config: ComponentConfig = {
  componentName: "UIGridAssemble",
  importPath: "@/components/remocn/ui-grid-assemble",
  controls: {
    showIntroLogo: {
      type: "boolean",
      default: true,
      description: "开头 Logo 展开",
    },
    showOutroLogo: {
      type: "boolean",
      default: true,
      description: "结尾收拢为 Logo",
    },
    logoSrc: {
      type: "string",
      default: "",
      description: "替换 Logo URL（留空使用 MerchUp）",
    },
    count: {
      type: "number",
      hiddenFromList: false,
      default: 6,
      min: 1,
      max: 6,
      step: 1,
      description: "页面数量",
    },
    holdFrames: {
      type: "number",
      hiddenFromList: false,
      default: 30,
      min: 0,
      max: 300,
      step: 1,
      description: "停留帧数 (f)",
    },
    cameraStrength: {
      type: "number",
      hiddenFromList: false,
      default: 1,
      min: 0,
      max: 2,
      step: 0.1,
      description: "透视镜头强度",
    },
    cornerRadius: {
      type: "number",
      hiddenFromList: false,
      default: 12,
      min: 0,
      max: 32,
      step: 1,
      description: "页面圆角",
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
    floatingGridTiming(typeof v.holdFrames === "number" ? v.holdFrames : 30)
      .end + 30,
};
