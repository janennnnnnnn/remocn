"use client";
import Link from "next/link";
import { useDeferredValue, useState } from "react";
import { storyboardEntries, storyboardInfo } from "@/config/storyboard";
import {
  STORYBOARD_SECTIONS,
  STORYBOARD_STAGES,
  type StoryboardSection,
} from "@/config/storyboard-sections";
import { ClassificationSwitcher } from "./classification";
import { ComponentCardGrid } from "./component-card-grid";
import { MobilePageBar } from "./shell/mobile-page-bar";
export function StoryboardBrowser({ section }: { section: StoryboardSection }) {
  const [query, setQuery] = useState(""),
    [category, setCategory] = useState("all"),
    [includeReusable, setIncludeReusable] = useState(true);
  const q = useDeferredValue(query.trim().toLowerCase());
  const meta =
    STORYBOARD_SECTIONS.find((s) => s.id === section) ?? STORYBOARD_SECTIONS[0];
  const all = storyboardEntries(section, includeReusable),
    categories = [...new Set(all.map((c) => c.category))];
  const entries = all.filter(
    (c) =>
      (category === "all" || c.category === category) &&
      q
        .split(/\s+/)
        .every((word) =>
          `${c.title} ${c.description} ${c.category}`
            .toLowerCase()
            .includes(word),
        ),
  );
  const narrative = STORYBOARD_STAGES.some((s) => s.id === section);
  return (
    <>
      <MobilePageBar
        crumbs={[
          { label: "视频五阶段", href: "/docs/storyboard/hook" },
          { label: meta.title },
        ]}
      />
      <article className="min-w-0 flex-1 px-5 pt-7 pb-14 lg:px-10 lg:pt-9 xl:mx-auto xl:w-full xl:max-w-(--docs-article-max)">
        <div className="mb-6 max-w-sm lg:hidden">
          <ClassificationSwitcher />
        </div>
        <p className="text-caption text-muted-foreground">
          Motion Library / 视频五阶段
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          {meta.title}
        </h1>
        <p className="mt-3 text-base text-muted-foreground">
          {meta.question} {meta.description}
        </p>
        <nav aria-label="视频阶段" className="mt-6 flex flex-wrap gap-2">
          {STORYBOARD_SECTIONS.map((s) => (
            <Link
              key={s.id}
              href={`/docs/storyboard/${s.id}`}
              aria-current={s.id === section ? "page" : undefined}
              className={`rounded-full border px-3 py-2 text-sm ${s.id === section ? "border-primary bg-primary/10 text-primary" : "border-hairline text-muted-foreground hover:bg-capsule"}`}
            >
              {s.title}
            </Link>
          ))}
        </nav>
        <div className="mt-6 grid gap-3 rounded-xl border border-hairline p-4 sm:grid-cols-2">
          <label className="text-sm">
            搜索组件
            <input
              aria-label="搜索阶段组件"
              placeholder="名称、用途或效果"
              className="mt-1 block w-full rounded-lg border border-hairline bg-background px-3 py-2"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <label className="text-sm">
            组件类型
            <select
              aria-label="筛选组件类型"
              className="mt-1 block w-full rounded-lg border border-hairline bg-background px-3 py-2"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="all">全部类型</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          {narrative && (
            <label className="flex items-center gap-2 text-sm sm:col-span-2">
              <input
                type="checkbox"
                checked={includeReusable}
                onChange={(e) => setIncludeReusable(e.target.checked)}
              />
              包含可复用于本阶段的组件（关闭后仅看主用途）
            </label>
          )}
        </div>
        {narrative && (
          <p className="mt-4 rounded-lg bg-capsule p-3 text-sm text-muted-foreground">
            章节决定讲什么，文字和转场决定怎么讲。
            <Link href="/docs/storyboard/shared" className="underline">
              共享工具
            </Link>
            中的 Typography、Transitions、Camera、Effects 和背景可以穿插使用。
          </p>
        )}
        <output className="mt-5 text-sm text-muted-foreground">
          显示 {entries.length} / {all.length} 个组件 ·
          保留原技术分类，不复制组件
        </output>
        {categories
          .filter((c) => category === "all" || c === category)
          .map((cat) => {
            const items = entries.filter((c) => c.category === cat);
            return items.length > 0 ? (
              <section key={cat} className="mt-8" aria-label={cat}>
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="text-xl font-semibold">{cat}</h2>
                  <span className="text-sm text-muted-foreground">
                    {items.length}
                  </span>
                </div>
                <ComponentCardGrid
                  className="mt-4"
                  items={items.map((c) => ({
                    name: c.title,
                    description: narrative
                      ? `${storyboardInfo(c.name)?.primaryStage === section ? "主用途" : "可复用"} · ${c.description}`
                      : c.description,
                    status: "stable",
                    href: c.href,
                    component: c.name,
                  }))}
                />
              </section>
            ) : null;
          })}
        {!entries.length && (
          <p className="mt-10 rounded-xl border p-8 text-center text-muted-foreground">
            没有匹配的组件，请调整搜索或类型筛选。
          </p>
        )}
      </article>
    </>
  );
}
