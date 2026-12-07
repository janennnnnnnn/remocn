"use client";
import Link from "next/link";
import {
  PERSONAL_CATEGORIES,
  PUBLISHED_COMPONENTS,
} from "@/config/personal-library";
import { storyboardEntries } from "@/config/storyboard";
import { STORYBOARD_SECTIONS } from "@/config/storyboard-sections";
import { useClassification } from "../classification";

function OwnLibrary() {
  const { mode } = useClassification();
  if (mode === "storyboard")
    return (
      <div className="flex flex-col gap-5">
        <p className="text-caption text-muted-foreground">
          视频五阶段 · 共享工具
        </p>
        {STORYBOARD_SECTIONS.map((s) => (
          <section key={s.id}>
            <Link
              href={`/docs/storyboard/${s.id}`}
              className="text-sm font-medium"
            >
              {s.title}
            </Link>
            <p className="mt-1 text-caption text-muted-foreground">
              {storyboardEntries(s.id).length} components
            </p>
          </section>
        ))}
      </div>
    );
  return (
    <div className="flex flex-col gap-5">
      <p className="text-caption text-muted-foreground">
        My components · {PUBLISHED_COMPONENTS.length}
      </p>
      {PERSONAL_CATEGORIES.map((category) => (
        <section key={category.slug}>
          <Link href={`/docs/${category.slug}`} className="text-sm font-medium">
            {category.title}
          </Link>
          <p className="mt-1 text-caption text-muted-foreground">
            {
              PUBLISHED_COMPONENTS.filter((c) =>
                c.href.startsWith(`/docs/${category.slug}/`),
              ).length
            }{" "}
            components
          </p>
        </section>
      ))}
    </div>
  );
}
export function DocsRail() {
  return (
    <div className="hidden w-(--docs-rail) shrink-0 xl:block">
      <div
        data-docs-rail
        className="sticky top-0 flex max-h-svh flex-col gap-7 overflow-y-auto pt-10 pb-10 pl-8"
      >
        <OwnLibrary />
      </div>
    </div>
  );
}
export function RailCards() {
  return (
    <div className="mt-8 rounded-card border border-hairline p-5 xl:hidden">
      <OwnLibrary />
    </div>
  );
}
