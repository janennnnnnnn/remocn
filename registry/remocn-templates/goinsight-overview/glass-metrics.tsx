"use client";
import { useId } from "react";
import { progress } from "./motion";
export const GLASS_METRICS = [
  {
    id: "terminals",
    label: "Total installed terminals",
    value: 1276,
    x: 70,
    y: 454,
    depth: 75,
    color: "#6fbbff",
    width: 249,
  },
  {
    id: "models",
    label: "Number of models",
    value: 68,
    x: 984,
    y: 156,
    depth: 105,
    color: "#69dbda",
    width: 217,
  },
  {
    id: "versions",
    label: "Number of app versions",
    value: 188,
    x: 1001,
    y: 452,
    depth: 55,
    color: "#a8beff",
    width: 217,
  },
] as const;
export function glassMetricMotion(frame: number, index: number) {
  const start = 103 + index * 6;
  return {
    start,
    outline: progress(frame, start, 18),
    surface: progress(frame, start + 5, 13),
    icon: progress(frame, start + 7, 13),
    label: progress(frame, start + 12, 11),
    number: progress(frame, start + 16, 22),
    position: progress(frame, start, 24),
  };
}
// Smartphone and Code paths match the existing Motion Library icons; grid marks device-model variants.
const ICON_PATHS = {
  terminals: [
    "M7 2H17A2 2 0 0 1 19 4V20A2 2 0 0 1 17 22H7A2 2 0 0 1 5 20V4A2 2 0 0 1 7 2Z",
    "M12 18h.01",
  ],
  models: ["M3 3h7v7H3Z", "M14 3h7v7h-7Z", "M3 14h7v7H3Z", "M14 14h7v7h-7Z"],
  versions: ["M8 6 2 12 8 18", "M16 18 22 12 16 6", "M14 4 10 20"],
} as const;
export function GlassMetrics({
  frame: f,
  camera = true,
}: {
  frame: number;
  camera?: boolean;
}) {
  const instanceId = useId().replace(/:/g, "");
  const turn = camera ? Math.sin((f - 102) * 0.018) * 5 : 0;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        perspective: 1400,
        pointerEvents: "none",
        transformStyle: "preserve-3d",
      }}
    >
      {GLASS_METRICS.map((m, i) => {
        const p = glassMetricMotion(f, i);
        const h = 132;
        return (
          <div
            data-glass-metric={m.id}
            key={m.id}
            style={{
              position: "absolute",
              left: m.x,
              top: m.y,
              width: m.width,
              height: h,
              borderRadius: 12,
              color: "#f5f9ff",
              opacity: f < p.start ? 0 : 1,
              transform: `translateY(${(1 - p.position) * 28 + (camera ? Math.sin(f * 0.026 + i) * 4 : 0)}px) translateZ(${m.depth}px) rotateY(${camera ? turn + (i === 0 ? 6 : -7) : 0}deg) rotateX(${camera ? -4 + Math.sin(f * 0.014) * 2 : 0}deg)`,
              transformOrigin: i === 0 ? "right center" : "left center",
            }}
          >
            <div
              data-glass-surface
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 12,
                opacity: p.surface,
                background:
                  "linear-gradient(143.312deg,rgba(255,255,255,.85) -35.263%,rgba(255,255,255,.12) 16.979%,rgba(114,214,241,.50) 80.83%)",
                backdropFilter: "blur(8px) saturate(140%)",
                WebkitBackdropFilter: "blur(8px) saturate(140%)",
                boxShadow:
                  "0 14px 34px -6px rgba(3,10,36,.28),inset 1px 1.5px 1.5px rgba(255,255,255,.72),inset -1px -1.5px 2px rgba(0,139,248,.32),inset 0 0 16px rgba(255,255,255,.10)",
              }}
            />
            <div
              data-glass-reflection
              style={{
                position: "absolute",
                inset: 1.5,
                borderRadius: 10.5,
                opacity: p.surface,
                background:
                  "radial-gradient(ellipse at 3% 0%,rgba(255,255,255,.10),transparent 48%),radial-gradient(ellipse at 100% 100%,rgba(114,214,241,.08),transparent 52%)",
                boxShadow: "inset 0 0 0 .7px rgba(255,255,255,.16)",
                pointerEvents: "none",
              }}
            />
            <svg
              width={m.width}
              height={h}
              viewBox={`0 0 ${m.width} ${h}`}
              style={{ position: "absolute", inset: 0, overflow: "visible" }}
              aria-hidden
            >
              <defs>
                <linearGradient
                  id={`${instanceId}-${m.id}-edge`}
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0" stopColor="#79b4e8" />
                  <stop offset=".45" stopColor="white" stopOpacity=".12" />
                  <stop offset="1" stopColor="#008bf8" />
                </linearGradient>
                <linearGradient
                  id={`${instanceId}-${m.id}-light`}
                  x1="0"
                  y1="0"
                  x2=".7"
                  y2="1"
                >
                  <stop stopColor="white" stopOpacity=".85" />
                  <stop offset=".45" stopColor="white" stopOpacity="0" />
                  <stop offset="1" stopColor="#72d6f1" stopOpacity=".4" />
                </linearGradient>
              </defs>
              <rect
                x="2.2"
                y="2.2"
                width={m.width - 4.4}
                height={h - 4.4}
                rx="9.8"
                fill="none"
                stroke={`url(#${instanceId}-${m.id}-light)`}
                strokeWidth="2"
                opacity={p.surface}
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset={1 - p.outline}
              />
              <rect
                data-glass-outline
                x=".75"
                y=".75"
                width={m.width - 1.5}
                height={h - 1.5}
                rx="11.25"
                fill="none"
                stroke={`url(#${instanceId}-${m.id}-edge)`}
                strokeOpacity="1"
                strokeWidth="1.2"
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset={1 - p.outline}
                strokeLinecap="round"
              />
              <path
                d={`M22 53H${m.width - 22}`}
                fill="none"
                stroke="#b7d6ff"
                strokeOpacity=".16"
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset={1 - p.label}
              />
            </svg>
            <div
              style={{
                position: "absolute",
                left: 19,
                top: 18,
                right: 17,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <svg
                data-glass-icon={m.id}
                width="23"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke={m.color}
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                role="img"
                aria-label={`${m.label} icon`}
                style={{ flexShrink: 0 }}
              >
                {ICON_PATHS[m.id].map((path, j) => (
                  <path
                    key={path}
                    d={path}
                    pathLength="1"
                    strokeDasharray="1"
                    strokeDashoffset={1 - progress(f, p.start + 7 + j * 3, 10)}
                  />
                ))}
              </svg>
              <div
                data-glass-label
                style={{
                  fontSize: 12,
                  color: "rgba(255,255,255,.88)",
                  textShadow: "0 1px 3px rgba(3,10,36,.18)",
                  lineHeight: 1.25,
                  opacity: p.label,
                  transform: `translateY(${(1 - p.label) * 5}px)`,
                }}
              >
                {m.label}
              </div>
            </div>
            <div
              data-glass-value
              style={{
                position: "absolute",
                left: 22,
                top: 65,
                fontSize: 42,
                fontWeight: 600,
                letterSpacing: -1.8,
                fontVariantNumeric: "tabular-nums",
                textShadow: "0 1px 4px rgba(3,10,36,.12)",
                lineHeight: 1.08,
                opacity: progress(f, p.start + 16, 9),
                transform: `translateY(${(1 - progress(f, p.start + 16, 9)) * 9}px)`,
              }}
            >
              {Math.round(m.value * p.number).toLocaleString("en-US")}
            </div>
          </div>
        );
      })}
    </div>
  );
}
