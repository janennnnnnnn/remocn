import type { ComponentConfig } from "@/lib/customizer-config";
import { orbitPillTiming } from "./timing";

const transitions = {
  "focus-push": {},
  "rotate-clockwise": {},
  "rotate-counterclockwise": {},
  fade: {},
};
export const config: ComponentConfig = {
  componentName: "OrbitNodePill",
  importPath: "@/components/remocn/orbit-node-pill",
  lists: {
    nodeImages: {
      preserveEmpty: true,
      default: ["", "", ""],
      description: "节点图片 URL（空白使用 Figma 素材）",
      min: 1,
      max: 8,
    },
    roleLabels: {
      preserveEmpty: true,
      default: ["Reseller", "Merchant", "Manager"],
      description: "角色名称（对应图片顺序）",
      min: 1,
      max: 8,
    },
    selectedIds: {
      default: ["reseller", "merchant", "manager"],
      description: "收拢保留的节点 ID",
      max: 5,
    },
  },
  controls: {
    nodeCount: {
      type: "number",
      default: 3,
      min: 1,
      max: 8,
      step: 1,
      description: "节点数量（不超过已配置图片数）",
      hiddenFromList: false,
    },
    showRoles: { type: "boolean", default: true, description: "显示角色标签" },
    leftText: {
      type: "string",
      default: "keep everyone",
      description: "左侧文案",
    },
    rightText: { type: "string", default: "aligned", description: "右侧文案" },
    logoSrc: {
      type: "string",
      default: "",
      description: "主 Logo URL（空白使用 MerchUp）",
    },
    cornerLogoSrc: {
      type: "string",
      default: "",
      description: "角标 Logo URL（空白使用主 Logo）",
    },
    centerLogoSrc: {
      type: "string",
      default: "",
      description: "中心 Logo URL（空白使用主 Logo）",
    },
    imageMode: {
      type: "enum",
      default: "portrait",
      description: "节点图片样式",
      variants: { portrait: {}, logo: {} },
    },
    showBrand: { type: "boolean", default: true, description: "显示右上 Logo" },
    showPlus: { type: "boolean", default: true, description: "显示加号" },
    showOrbit: { type: "boolean", default: true, description: "显示轨道" },
    accentColor: { type: "color", default: "#6728f4", description: "主色" },
    bottomColor: {
      type: "color",
      default: "#eee7ff",
      description: "底部背景色",
    },
    holdFrames: {
      type: "number",
      default: 30,
      min: 0,
      max: 300,
      step: 1,
      description: "终态停留 (f)",
      hiddenFromList: false,
    },
    fontSize: {
      type: "number",
      default: 48,
      min: 20,
      max: 72,
      step: 1,
      description: "文案字号",
      hiddenFromList: false,
    },
    entranceTransition: {
      type: "enum",
      default: "focus-push",
      description: "入场衔接（固定 15f）",
      variants: transitions,
    },
    exitTransition: {
      type: "enum",
      default: "focus-push",
      description: "退场衔接（固定 15f）",
      variants: transitions,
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
  fps: 60,
  durationInFrames: 276,
  compositionWidth: 1280,
  compositionHeight: 720,
  previewBackdrop: { type: "color", value: "#f4f0ff" },
  getDurationInFrames: (values) =>
    Math.ceil(
      orbitPillTiming({
        holdFrames:
          typeof values.holdFrames === "number" ? values.holdFrames : 30,
        speed: typeof values.speed === "number" ? values.speed : 1,
      }).end * 2,
    ),
};
