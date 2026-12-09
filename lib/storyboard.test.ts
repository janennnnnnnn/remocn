import { describe, expect, test } from "bun:test";
import {
  isPublishedLibraryUrl,
  PUBLISHED_COMPONENTS,
} from "@/config/personal-library";
import { storyboardEntries, storyboardInfo } from "@/config/storyboard";
import {
  STORYBOARD_SECTIONS,
  STORYBOARD_STAGES,
} from "@/config/storyboard-sections";

describe("storyboard classification", () => {
  test("every curated item has metadata and a visible section", () => {
    const visible = new Set(
      STORYBOARD_SECTIONS.flatMap((s) =>
        storyboardEntries(s.id).map((c) => c.name),
      ),
    );
    for (const c of PUBLISHED_COMPONENTS) {
      expect(storyboardInfo(c.name)).toBeDefined();
      expect(visible.has(c.name)).toBe(true);
    }
  });
  test("primary stages partition content without duplicates", () => {
    const groups = STORYBOARD_STAGES.map((s) => storyboardEntries(s.id, false));
    expect(groups.map((g) => g.length)).toEqual([21, 4, 43, 20, 16]);
    expect(new Set(groups.flat().map((c) => c.name)).size).toBe(104);
  });
  test("shared tools and templates remain separately accessible", () => {
    expect(storyboardEntries("shared")).toHaveLength(114);
    expect(storyboardEntries("templates")).toHaveLength(2);
    for (const s of STORYBOARD_SECTIONS)
      expect(isPublishedLibraryUrl(`/docs/storyboard/${s.id}`)).toBe(true);
  });
  test("secondary uses reuse the original component URL", () => {
    for (const s of STORYBOARD_STAGES)
      for (const c of storyboardEntries(s.id))
        expect(PUBLISHED_COMPONENTS.find((p) => p.name === c.name)?.href).toBe(
          c.href,
        );
  });
});
