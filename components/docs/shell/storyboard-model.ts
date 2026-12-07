import { storyboardEntries } from "@/config/storyboard";
import { STORYBOARD_SECTIONS } from "@/config/storyboard-sections";
import type { SidebarModel } from "./sidebar-model";
export function buildStoryboardModel(): SidebarModel {
  return {
    tab: "components",
    groups: STORYBOARD_SECTIONS.map((section) => {
      const entries = storyboardEntries(section.id);
      return {
        id: `storyboard-${section.id}`,
        name: section.title,
        indexUrl: `/docs/storyboard/${section.id}`,
        count: entries.length,
        newCount: 0,
        pinned: false,
        showCount: true,
        entries: entries.map((c) => ({
          kind: "page" as const,
          name: c.title,
          url: c.href,
          isNew: false,
        })),
      };
    }),
  };
}
