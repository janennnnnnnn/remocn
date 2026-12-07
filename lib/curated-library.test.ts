import { describe, expect, it } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import {
  isHiddenLibraryPath,
  PERSONAL_CATEGORIES,
  PUBLISHED_COMPONENTS,
} from "@/config/personal-library";
import registry from "@/registry/remocn/registry.json";
import templates from "@/registry/remocn-templates/registry.json";

describe("curated motion catalog", () => {
  it("every selection resolves to its original docs page and registry component", () => {
    const names = new Set(
      [...registry.items, ...templates.items].map((x) => x.name),
    );
    expect(new Set(PUBLISHED_COMPONENTS.map((c) => c.href)).size).toBe(
      PUBLISHED_COMPONENTS.length,
    );
    for (const c of PUBLISHED_COMPONENTS) {
      expect(names.has(c.name)).toBe(true);
      const mdx = readFileSync(`content${c.href}.mdx`, "utf8");
      expect(mdx).toContain(`component: ${c.name}`);
      expect(
        PERSONAL_CATEGORIES.some((k) => c.href.startsWith(`/docs/${k.slug}/`)),
      ).toBe(true);
      expect(isHiddenLibraryPath(c.href)).toBe(false);
    }
  });
  it("keeps the full transitions and camera collections", () => {
    for (const cat of ["transitions", "camera"]) {
      const slugs = readdirSync(`content/docs/${cat}`)
        .filter(
          (p) =>
            p.endsWith(".mdx") &&
            readFileSync(`content/docs/${cat}/${p}`, "utf8").includes(
              "\ncomponent:",
            ),
        )
        .map((p) => p.replace(".mdx", ""));
      expect(
        PUBLISHED_COMPONENTS.filter((c) => c.href.startsWith(`/docs/${cat}/`))
          .map((c) => c.href.split("/").at(-1))
          .sort(),
      ).toEqual(slugs.sort());
    }
  });
  it("hides omitted items and deduplicates repeated requests", () => {
    for (const path of [
      "/docs/typography/character-blur-cycle",
      "/docs/typography/soft-blur-in",
      "/docs/numbers/abacus-count",
      "/docs/ui-blocks/terminal-simulator",
      "/docs/logo-stings/logo-focus-cycle",
      "/docs/templates/release-teaser",
    ])
      expect(isHiddenLibraryPath(path)).toBe(true);
    for (const name of ["focus-blur-resolve", "rolodex-flip"])
      expect(PUBLISHED_COMPONENTS.filter((c) => c.name === name).length).toBe(
        1,
      );
  });
  it("records all five customization requests without claiming they are finished", () => {
    expect(
      PUBLISHED_COMPONENTS.filter((c) => c.customizationNote)
        .map((c) => c.name)
        .sort(),
    ).toEqual(
      [
        "card-create",
        "mobile-paywall",
        "app-store-listing",
        "video-call",
        "theme-flip",
      ].sort(),
    );
  });
  it("keeps all ten original Mobile items", () => {
    for (const slug of [
      "app-store-listing",
      "home-widget",
      "live-activity",
      "notification-avalanche",
      "now-playing",
      "phone-scroll",
      "phone-trio",
      "ride-tracking",
      "streak-reward",
      "swipe-deck",
    ])
      expect(PUBLISHED_COMPONENTS.some((c) => c.name === slug)).toBe(true);
  });
});
