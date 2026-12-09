import type { ComponentConfig } from "@/lib/customizer-config";
import { DEFAULT_NODE_IMAGES } from "./assets";
import { ORBIT_ICONS, ORBIT_LABELS } from "./icons";
import { orbitTiming } from "./motion";
export const config: ComponentConfig = {
  componentName: "InsightOrbitNetwork",
  importPath: "@/components/remocn/insight-orbit-network",
  lists: {
    nodeIcons: {
      default: [...ORBIT_ICONS],
      description:
        "面性兜底 Icon：terminal / apps / traffic / status / models / analytics",
      min: 1,
      max: 8,
    },
    nodeImages: {
      default: [...DEFAULT_NODE_IMAGES],
      preserveEmpty: true,
      description: "节点 3D / 图片 URL（空白回退面性 Icon）",
      min: 0,
      max: 8,
    },
    nodeLabels: {
      default: ORBIT_LABELS,
      description: "节点名称",
      min: 1,
      max: 8,
    },
  },
  controls: {
    backgroundSrc: {
      type: "string",
      default: "",
      description: "替换背景图片 URL（留空用白→浅蓝软渐变）",
    },
    animateBackground: {
      type: "boolean",
      default: true,
      description: "软渐变轻微漂移",
    },
    logoSrc: {
      type: "string",
      default: "",
      description: "替换中心头像 / Logo URL（留空用人像）",
    },
    logoLayout: {
      type: "enum",
      default: "row",
      description: "Logo 排布",
      variants: { row: {}, stack: {} },
    },
    logoCaption: {
      type: "text-content",
      default: "",
      description: "上下排布时 Logo 下方文案",
    },
    nodeCount: {
      type: "number",
      default: 6,
      min: 1,
      max: 8,
      step: 1,
      hiddenFromList: false,
      description: "轨道节点数量",
    },
    showLabels: {
      type: "boolean",
      default: false,
      description: "显示业务名称",
    },
    showParticles: {
      type: "boolean",
      default: true,
      description: "细小背景粒子",
    },
    orbitSpeed: {
      type: "number",
      default: 1.35,
      min: 0,
      max: 2,
      step: 0.05,
      hiddenFromList: false,
      description: "节点与流光速度",
    },
    iconScale: {
      type: "number",
      default: 1,
      min: 0.7,
      max: 1.4,
      step: 0.1,
      hiddenFromList: false,
      description: "Icon 大小",
    },
    accentColor: {
      type: "color",
      default: "#79b9ff",
      description: "轨道与玻璃高光",
    },
    holdFrames: {
      type: "number",
      default: 30,
      min: 0,
      max: 300,
      step: 1,
      hiddenFromList: false,
      description: "延长环绕展示 (f)",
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
    orbitTiming(typeof v.holdFrames === "number" ? v.holdFrames : 30).end,
};
