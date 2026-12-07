export const STORYBOARD_STAGES = [
  {
    id: "hook",
    title: "Hook｜吸引注意",
    question: "为什么值得继续看？",
    description: "用标题、视觉或场景抓住注意，让观众识别自己的任务。",
  },
  {
    id: "problem",
    title: "Problem｜说明问题",
    question: "现在卡在哪里？",
    description: "展示信息堆积、重复操作和理解负担。",
  },
  {
    id: "fix",
    title: "Fix｜展示解决方案",
    question: "产品怎么解决？",
    description: "展示关键页面、操作路径、功能卡片和实际产品过程。",
  },
  {
    id: "payoff",
    title: "Payoff｜展示结果",
    question: "客户最终获得什么？",
    description: "用前后对比、状态、图表和结果展示产品价值。",
  },
  {
    id: "logo-cta",
    title: "Logo + CTA｜品牌与行动",
    question: "记住谁，下一步做什么？",
    description: "呈现品牌、总结主张，并给观众明确的下一步。",
  },
] as const;
export type StoryboardStage = (typeof STORYBOARD_STAGES)[number]["id"];
export const STORYBOARD_SECTIONS = [
  ...STORYBOARD_STAGES,
  {
    id: "shared",
    title: "共享工具",
    question: "五个阶段都能使用",
    description:
      "Typography、Transitions、Camera、Effects 和背景共用，不限制在单一章节。",
  },
  {
    id: "templates",
    title: "完整模板",
    question: "把五个阶段编排成完整视频",
    description: "完整影片模板负责叙事和镜头编排，不归入某一个阶段。",
  },
] as const;
export type StoryboardSection = (typeof STORYBOARD_SECTIONS)[number]["id"];
export const STORYBOARD_SECTION_IDS: readonly string[] =
  STORYBOARD_SECTIONS.map((s) => s.id);
