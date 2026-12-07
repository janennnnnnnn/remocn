import type { Showcase } from "@/lib/showcases";
import curatedComponents from "./curated-components.json";
import { STORYBOARD_SECTION_IDS } from "./storyboard-sections";

export const LIBRARY_NAME = "Motion Library";
export const LIBRARY_DESCRIPTION = "我的可复用动效组件与完整视频作品。";

export type PersonalComponent = {
  name: string;
  title: string;
  description: string;
  category: string;
  customizationNote?: string;
  href: string;
  posterUrl?: string;
  published: boolean;
};

// Curated display catalog. Retained source files keep dependency imports and future reclassification safe.
export const PERSONAL_COMPONENTS: PersonalComponent[] = curatedComponents;
export const PERSONAL_SHOWCASES: (Showcase & { published: boolean })[] = [];
export const PUBLISHED_COMPONENTS = PERSONAL_COMPONENTS.filter(
  (component) => component.published,
);

export const LIBRARY_NAV = [
  { label: "Components", href: "/docs/typography" },
  { label: "Showcases", href: "/showcases" },
] as const;

const UPSTREAM_SECTIONS = [
  "/docs",
  "/studio",
  "/blog",
  "/changelog",
  "/sponsors",
  "/lab",
  "/plugin",
  "/remotion-text-animations",
  "/remotion-mcp-server",
  "/remotion-data-video",
  "/llms",
  "/llms.txt",
  "/llms-full",
  "/llms-full.txt",
  "/llms-components.txt",
  "/llms.md",
  "/index.md",
];

export const PERSONAL_CATEGORIES = [
  {
    slug: "typography",
    title: "Typography",
    description: "按清单保留的组件，等待下一轮分类。",
  },
  {
    slug: "numbers",
    title: "Numbers",
    description: "按清单保留的组件，等待下一轮分类。",
  },
  {
    slug: "ui-blocks",
    title: "UI Blocks",
    description: "按清单保留的组件，等待下一轮分类。",
  },
  {
    slug: "product-scenes",
    title: "Product Scenes",
    description: "按清单保留的组件，等待下一轮分类。",
  },
  {
    slug: "media",
    title: "Media",
    description: "按清单保留的组件，等待下一轮分类。",
  },
  {
    slug: "transitions",
    title: "Transitions",
    description: "保留全部转场。",
  },
  {
    slug: "social",
    title: "Social",
    description: "按清单保留的组件，等待下一轮分类。",
  },
  {
    slug: "effects",
    title: "Effects",
    description: "按清单保留的组件，等待下一轮分类。",
  },
  {
    slug: "logo-stings",
    title: "Logo Stings",
    description: "按清单保留的组件，等待下一轮分类。",
  },
  {
    slug: "camera",
    title: "Camera",
    description: "保留全部镜头组件。",
  },
  {
    slug: "templates",
    title: "Templates",
    description: "按清单保留的组件，等待下一轮分类。",
  },
  {
    slug: "motion-graphics",
    title: "Motion Graphics",
    description: "我的液态玻璃背景组件。",
  },
];
export function isPublishedLibraryUrl(pathname: string): boolean {
  const clean = pathname.replace(/\.md$/, "").replace(/\/$/, "");
  return (
    clean === "/docs/storyboard" ||
    STORYBOARD_SECTION_IDS.some((id) => clean === `/docs/storyboard/${id}`) ||
    PUBLISHED_COMPONENTS.some((c) => c.href === clean) ||
    PERSONAL_CATEGORIES.some((c) => clean === `/docs/${c.slug}`)
  );
}
export function isHiddenLibraryPath(pathname: string): boolean {
  if (isPublishedLibraryUrl(pathname)) return false;
  return UPSTREAM_SECTIONS.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}
