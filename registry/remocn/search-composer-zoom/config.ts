import { duration } from "@/components/remocn/ui-surround-text/motion";
import type { ComponentConfig } from "@/lib/customizer-config";
export const config: ComponentConfig = {
  componentName: "SearchComposerZoom",
  importPath: "@/components/remocn/search-composer-zoom",
  controls: {
    animateBackground: {
      type: "boolean",
      default: true,
      description: "草地与湖面动态",
    },
    backgroundStyle: {
      type: "enum",
      default: "c4d",
      description: "背景风格",
      variants: { c4d: {}, "soft-blue": {} },
    },
    backgroundSrc: {
      type: "string",
      default: "",
      description: "替换背景图片 URL",
    },
    showClickGlow: {
      type: "boolean",
      default: true,
      description: "点击渐变流光",
    },
    cornerRadius: {
      type: "number",
      default: 44,
      min: 24,
      max: 48,
      step: 1,
      hiddenFromList: false,
      description: "输入框圆角",
    },
    title: {
      type: "text-content",
      default: "What would you like to manage?",
      description: "标题",
    },
    prompt: {
      type: "text-content",
      default: "Find active terminals across every merchant",
      description: "输入文字",
    },
    showTags: { type: "boolean", default: true, description: "显示建议标签" },
    showAttachment: {
      type: "boolean",
      default: true,
      description: "显示添加入口",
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
