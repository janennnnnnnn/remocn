"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import {
  PERSONAL_CATEGORIES,
  PUBLISHED_COMPONENTS,
} from "@/config/personal-library";
import { cn } from "@/lib/utils";
export type Classification = "type" | "storyboard";
const KEY = "motion-library-classification",
  EVENT = "motion-library-classification-change";
let memory: Classification = "type";
function snapshot(): Classification {
  try {
    return localStorage.getItem(KEY) === "storyboard" ? "storyboard" : "type";
  } catch {
    return memory;
  }
}
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT, callback);
  };
}
function serverSnapshot(): Classification {
  return "type";
}
export function useClassification() {
  const pathname = usePathname();
  const stored = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const isStage = pathname.startsWith("/docs/storyboard");
  const isType = PERSONAL_CATEGORIES.some(
    (c) => pathname === `/docs/${c.slug}`,
  );
  const mode: Classification = isStage
    ? "storyboard"
    : isType
      ? "type"
      : stored;
  useEffect(() => {
    const next = isStage ? "storyboard" : isType ? "type" : undefined;
    if (!next || snapshot() === next) return;
    memory = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {}
    window.dispatchEvent(new Event(EVENT));
  }, [isStage, isType]);
  const setMode = (next: Classification) => {
    memory = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {}
    window.dispatchEvent(new Event(EVENT));
  };
  return { mode, setMode };
}
export function ClassificationSwitcher({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const { mode, setMode } = useClassification();
  const router = useRouter(),
    pathname = usePathname();
  const select = (next: Classification) => {
    setMode(next);
    const isDetail = PUBLISHED_COMPONENTS.some((c) => c.href === pathname);
    if (!isDetail)
      router.push(
        next === "storyboard" ? "/docs/storyboard/hook" : "/docs/typography",
      );
    onNavigate?.();
  };
  return (
    <div className="mb-3">
      <p className="mb-1.5 px-1 text-caption text-muted-foreground">分类方式</p>
      <fieldset
        aria-label="分类方式"
        className="flex gap-1 rounded-control-sm bg-capsule p-1"
      >
        {(
          [
            { value: "type", label: "组件类型" },
            { value: "storyboard", label: "视频五阶段" },
          ] as const
        ).map((item) => (
          <button
            type="button"
            key={item.value}
            aria-pressed={mode === item.value}
            onClick={() => select(item.value)}
            className={cn(
              "min-w-0 flex-1 cursor-pointer rounded-tile px-2 py-2 text-caption outline-none focus-visible:ring-2 focus-visible:ring-ring",
              mode === item.value
                ? "bg-surface font-medium text-foreground shadow-sm"
                : "text-muted-foreground hover:bg-surface/60",
            )}
          >
            {item.label}
          </button>
        ))}
      </fieldset>
    </div>
  );
}
