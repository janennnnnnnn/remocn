import mapping from "@/docs/STORYBOARD_CLASSIFICATION.json";
import { PUBLISHED_COMPONENTS } from "./personal-library";
import {
  STORYBOARD_STAGES,
  type StoryboardSection,
  type StoryboardStage,
} from "./storyboard-sections";
export const SHARED_CATEGORIES = [
  "Typography",
  "Transitions",
  "Camera",
  "Effects",
  "Motion Graphics",
];
const byName = new Map(mapping.map((item) => [item.name, item]));
export function storyboardInfo(name: string) {
  return byName.get(name);
}
export function storyboardEntries(
  section: StoryboardSection,
  includeReusable = true,
) {
  return PUBLISHED_COMPONENTS.filter((c) => {
    if (section === "shared") return SHARED_CATEGORIES.includes(c.category);
    if (section === "templates") return c.category === "Templates";
    const info = byName.get(c.name);
    return (
      info?.role === "content" &&
      (includeReusable
        ? info.suitableStages.includes(section)
        : info.primaryStage === section)
    );
  });
}
export function stageLabels(name: string) {
  const info = byName.get(name);
  return STORYBOARD_STAGES.filter((s) => info?.suitableStages.includes(s.id));
}
export function primaryStage(name: string): StoryboardStage | undefined {
  const id = byName.get(name)?.primaryStage;
  return STORYBOARD_STAGES.find((s) => s.id === id)?.id;
}
