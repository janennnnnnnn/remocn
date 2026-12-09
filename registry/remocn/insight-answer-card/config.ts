import type { ComponentConfig } from "@/lib/customizer-config";
import { answerDuration } from "./motion";
export const config: ComponentConfig = {
  componentName: "InsightAnswerCard",
  importPath: "@/components/remocn/insight-answer-card",
  lists: {
    insights: {
      default: [
        "11 terminals are offline.",
        "Offline duration ranges from 1.04 to 2.29 days.",
        "Review affected devices by model and merchant.",
      ],
      min: 1,
      max: 4,
      description: "洞察说明（每行一项）",
    },
  },
  controls: {
    question: {
      type: "text-content",
      default: "Which terminals need attention?",
      description: "问题气泡",
    },
    headline: {
      type: "text-content",
      default: "Your fleet, understood.",
      description: "解读标题",
    },
    backgroundSrc: {
      type: "string",
      default: "",
      description: "替换背景图片 URL（留空用白→浅蓝软渐变）",
    },
    merchantAvatarSrc: {
      type: "string",
      default: "",
      description: "提问侧商家头像 URL（默认 MerchUp merchant PNG）",
    },
    agentAvatarSrc: {
      type: "string",
      default: "",
      description: "回复侧 Agent 头像 URL（默认 MerchUp ops PNG）",
    },
    animateBackground: {
      type: "boolean",
      default: true,
      description: "软渐变轻微漂移",
    },
    showMetrics: {
      type: "boolean",
      default: true,
      description: "显示关键指标卡",
    },
    installedTerminals: {
      type: "number",
      default: 1276,
      min: 0,
      max: 100000,
      step: 1,
      hiddenFromList: false,
      description: "终端数量（示例数据）",
    },
    offlineTerminals: {
      type: "number",
      default: 11,
      min: 0,
      max: 10000,
      step: 1,
      hiddenFromList: false,
      description: "离线终端（示例数据）",
    },
    modelCount: {
      type: "number",
      default: 68,
      min: 0,
      max: 1000,
      step: 1,
      hiddenFromList: false,
      description: "型号数量（示例数据）",
    },
    holdFrames: {
      type: "number",
      default: 30,
      min: 0,
      max: 300,
      step: 1,
      hiddenFromList: false,
      description: "延长完整结果停留 (f)",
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
  durationInFrames: 240,
  compositionWidth: 1280,
  compositionHeight: 720,
  getDurationInFrames: (v) =>
    answerDuration(typeof v.holdFrames === "number" ? v.holdFrames : 30),
};
