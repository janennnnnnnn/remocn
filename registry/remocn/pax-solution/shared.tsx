"use client";

import { loadFont } from "@remotion/google-fonts/Roboto";
import type { ReactNode } from "react";
import { AbsoluteFill } from "remotion";
import { useSceneFrame } from "@/lib/remocn/frame-rate";

const { fontFamily: ROBOTO } = loadFont("normal", {
  weights: ["400", "500", "700"],
  subsets: ["latin"],
});

export { ROBOTO };

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
export const lerp = (from: number, to: number, progress: number) =>
  from + (to - from) * clamp01(progress);
export const easeOut = (progress: number) => 1 - (1 - clamp01(progress)) ** 3;
export const easeInOut = (progress: number) => {
  const t = clamp01(progress);
  return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
};
export const ramp = (
  frame: number,
  start: number,
  end: number,
  easing: (value: number) => number = easeOut,
) => easing((frame - start) / Math.max(1, end - start));

type CameraKey = readonly [frame: number, x: number, y: number, scale: number];

export function sampleCamera(frame: number, keys: readonly CameraKey[]) {
  const next = keys.findIndex(([at]) => at > frame);
  const [start, x, y, scale] =
    keys[next < 0 ? keys.length - 1 : Math.max(0, next - 1)];
  if (next <= 0) return { x, y, scale, moving: false };
  const [end, nextX, nextY, nextScale] = keys[next];
  const t = ramp(frame, start, end, easeInOut);
  return {
    x: lerp(x, nextX, t),
    y: lerp(y, nextY, t),
    scale: lerp(scale, nextScale, t),
    moving: x !== nextX || y !== nextY || scale !== nextScale,
  };
}

export function FrameShell({
  children,
  scale = 1,
  translateX = 0,
  translateY = 0,
}: {
  children: ReactNode;
  scale?: number;
  translateX?: number;
  translateY?: number;
}) {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "transparent",
        color: "#17202b",
        fontFamily: ROBOTO,
        WebkitFontSmoothing: "antialiased",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 1280,
          height: 720,
          transform: `translate(-50%, -50%) translate(${translateX}px, ${translateY}px) scale(${scale})`,
          transformOrigin: "center",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
}

export function AppWindow({
  children,
  title,
  subtitle,
}: {
  children: ReactNode;
  title: string;
  subtitle?: string;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        border: "1px solid #dce2e9",
        borderRadius: 18,
        background: "#ffffff",
        boxShadow: "0 24px 64px rgba(30, 42, 58, 0.16)",
      }}
    >
      <div
        style={{
          height: 56,
          borderBottom: "1px solid #e7ebf0",
          display: "flex",
          alignItems: "center",
          padding: "0 24px",
          gap: 12,
          color: "#313b49",
        }}
      >
        <div style={{ display: "flex", gap: 7 }}>
          {["#ff6d67", "#ffca42", "#36c95f"].map((color) => (
            <span
              key={color}
              style={{
                width: 9,
                height: 9,
                borderRadius: "50%",
                background: color,
              }}
            />
          ))}
        </div>
        <span style={{ fontSize: 14, fontWeight: 700 }}>{title}</span>
        {subtitle ? (
          <span style={{ fontSize: 12, color: "#8994a2" }}>{subtitle}</span>
        ) : null}
      </div>
      {children}
    </div>
  );
}

export function Cursor({
  x,
  y,
  opacity = 1,
  scale = 1,
  fill = "#ffffff",
}: {
  x: number;
  y: number;
  opacity?: number;
  scale?: number;
  fill?: string;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 22,
        height: 28,
        zIndex: 20,
        opacity,
        transform: `translate(${x}px, ${y}px) scale(${scale})`,
        transformOrigin: "0 0",
        filter: "drop-shadow(0 2px 2px rgba(0,0,0,0.2))",
      }}
    >
      <svg width="22" height="28" viewBox="0 0 22 28" aria-label="cursor">
        <path
          d="M2 2v20l5.3-4.2 3.8 8.1 3.2-1.6-3.8-8.1H19L2 2Z"
          fill={fill}
          stroke={fill === "#ffffff" ? "#17202b" : "#ffffff"}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function useCamera(
  start: number,
  end: number,
  from = 1,
  to = 1.08,
  xFrom = 0,
  xTo = -28,
) {
  const frame = useSceneFrame();
  const t = ramp(frame, start, end, easeInOut);
  return {
    frame,
    scale: lerp(from, to, t),
    translateX: lerp(xFrom, xTo, t),
  };
}
