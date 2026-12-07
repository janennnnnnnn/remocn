import { notFound } from "next/navigation";
import { StoryboardBrowser } from "@/components/docs/storyboard-browser";
import {
  STORYBOARD_SECTIONS,
  type StoryboardSection,
} from "@/config/storyboard-sections";
export function generateStaticParams() {
  return STORYBOARD_SECTIONS.map((s) => ({ section: s.id }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const item = STORYBOARD_SECTIONS.find((s) => s.id === section);
  return {
    title: `${item?.title ?? "视频五阶段"} · Motion Library`,
    description: item?.description,
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (!STORYBOARD_SECTIONS.some((s) => s.id === section)) notFound();
  return (
    <StoryboardBrowser key={section} section={section as StoryboardSection} />
  );
}
