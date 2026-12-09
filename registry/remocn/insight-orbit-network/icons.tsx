import type { ReactNode } from "react";

export const ORBIT_ICONS = [
  "terminal",
  "apps",
  "traffic",
  "status",
  "models",
  "analytics",
] as const;

export const ORBIT_LABELS = [
  "Terminals",
  "Applications",
  "Data usage",
  "Device status",
  "Models",
  "Analytics",
];

/** Flat filled glyphs — used only when a node has no 3D / image URL. */
const paths: Record<string, ReactNode> = {
  terminal: (
    <>
      <rect x="5" y="2" width="14" height="20" rx="3" fill="currentColor" />
      <rect
        x="8"
        y="5"
        width="8"
        height="11"
        rx="1"
        fill="#fff"
        opacity=".92"
      />
      <rect x="9.5" y="18.5" width="5" height="1.4" rx=".7" fill="#fff" />
    </>
  ),
  apps: (
    <>
      <rect x="3" y="3" width="8" height="8" rx="2" fill="currentColor" />
      <rect x="13" y="3" width="8" height="8" rx="2" fill="currentColor" />
      <rect x="3" y="13" width="8" height="8" rx="2" fill="currentColor" />
      <rect x="13" y="13" width="8" height="8" rx="2" fill="currentColor" />
    </>
  ),
  traffic: (
    <>
      <path
        d="M5 3v18M2 18l3 3 3-3M19 21V3m-3 3 3-3 3 3"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <rect x="10" y="7" width="4" height="2.2" rx="1" fill="currentColor" />
      <rect x="10" y="11" width="4" height="2.2" rx="1" fill="currentColor" />
      <rect x="10" y="15" width="4" height="2.2" rx="1" fill="currentColor" />
    </>
  ),
  status: (
    <>
      <path
        d="M12 2 3.5 5.8v5.4c0 5.2 8.5 10.2 8.5 10.2s8.5-5 8.5-10.2V5.8L12 2Z"
        fill="currentColor"
      />
      <path
        d="M8.2 12.1 10.8 14.7 15.8 9"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  ),
  models: (
    <>
      <rect x="3" y="4" width="12" height="16" rx="2.5" fill="currentColor" />
      <path
        d="M17 7h3.2A1.3 1.3 0 0 1 21.5 8.3v10.4a1.3 1.3 0 0 1-1.3 1.3H17"
        fill="currentColor"
      />
      <rect x="6.2" y="7.2" width="5.5" height="1.6" rx=".8" fill="#fff" />
      <rect x="6.2" y="15.2" width="5.5" height="1.6" rx=".8" fill="#fff" />
    </>
  ),
  analytics: (
    <>
      <path
        d="M3 21V3h2.2v18H3Zm3.6 0V13h3.4v8H6.6Zm5.2 0V8h3.4v13h-3.4Zm5.2 0V4.5H20.8V21h-3.8Z"
        fill="currentColor"
      />
    </>
  ),
};

export function OrbitIcon({
  name,
  size = 30,
}: {
  name: string;
  size?: number;
}) {
  return (
    <svg
      data-orbit-icon={name in paths ? name : "terminal"}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {paths[name] ?? paths.terminal}
    </svg>
  );
}
