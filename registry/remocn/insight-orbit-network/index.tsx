"use client";
import { useId } from "react";
import { AbsoluteFill, Img } from "remotion";
import { useSceneConfig, useSceneFrame } from "@/lib/remocn/frame-rate";
import { avatarSrc, DEFAULT_NODE_IMAGES } from "./assets";
import { OrbitBackdrop } from "./background";
import { ORBIT_ICONS, ORBIT_LABELS, OrbitIcon } from "./icons";
import {
  orbitBoundary,
  orbitCenter,
  orbitNode,
  orbitTiming,
  ramp,
  safeNodeCount,
} from "./motion";

export type InsightOrbitNetworkProps = {
  /** Center portrait / mark URL. Empty uses the bundled avatar. */
  logoSrc?: string;
  /** Row keeps the lockup horizontal; stack puts mark/caption top-to-bottom. */
  logoLayout?: "row" | "stack";
  logoCaption?: string;
  backgroundSrc?: string;
  animateBackground?: boolean;
  nodeCount?: number;
  nodeIcons?: string[];
  /** Prefer 3D / product PNGs; empty slots fall back to flat icons. */
  nodeImages?: string[];
  nodeLabels?: string[];
  showLabels?: boolean;
  accentColor?: string;
  holdFrames?: number;
  orbitSpeed?: number;
  iconScale?: number;
  showParticles?: boolean;
  entranceOwner?: "component" | "transition";
  exitOwner?: "component" | "transition";
};

const WHITE_ORB = {
  background: "linear-gradient(155deg,#ffffff 0%,#f7fafc 48%,#e8eef5 100%)",
  border: "1px solid #d7e2ee",
  boxShadow:
    "0 14px 32px #1a3d5822,0 2px 6px #1a3d5814,inset 0 1px 0 #ffffff,inset 0 -10px 18px #c5d6e818",
} as const;

export function InsightOrbitNetwork({
  logoSrc = "",
  logoLayout = "row",
  logoCaption = "",
  backgroundSrc = "",
  animateBackground = true,
  nodeCount = 6,
  nodeIcons = [...ORBIT_ICONS],
  nodeImages = [...DEFAULT_NODE_IMAGES],
  nodeLabels = ORBIT_LABELS,
  showLabels = false,
  accentColor = "#79b9ff",
  holdFrames = 30,
  orbitSpeed = 1.35,
  iconScale = 1,
  showParticles = true,
  entranceOwner = "component",
  exitOwner = "component",
}: InsightOrbitNetworkProps) {
  const f = useSceneFrame(),
    { width, height } = useSceneConfig(),
    fit = Math.min(width / 1280, height / 720),
    timing = orbitTiming(holdFrames),
    count = safeNodeCount(nodeCount),
    id = useId().replace(/:/g, "");
  const reveal = ramp(f, 10, 45),
    collapse = ramp(f, timing.collapseAt, timing.fuseAt),
    fadeOut = ramp(f, timing.fuseAt, timing.exitAt),
    center = orbitCenter(f, holdFrames),
    speed = Number.isFinite(orbitSpeed)
      ? Math.max(0, Math.min(2, orbitSpeed))
      : 1.35,
    size = Number.isFinite(iconScale)
      ? Math.max(0.7, Math.min(1.4, iconScale))
      : 1;
  const stacked = logoLayout === "stack";
  const caption = logoCaption.trim();
  const centerSrc = logoSrc || avatarSrc;
  return (
    <AbsoluteFill style={{ background: "#eef5ff", overflow: "hidden" }}>
      <AbsoluteFill
        data-orbit-boundary
        style={orbitBoundary(f, timing.end, entranceOwner, exitOwner)}
      >
        <div
          data-orbit-stage
          style={{
            position: "absolute",
            width: 1280,
            height: 720,
            left: (width - 1280 * fit) / 2,
            top: (height - 720 * fit) / 2,
            transform: `scale(${fit})`,
            transformOrigin: "0 0",
            fontFamily: "Arial,sans-serif",
          }}
        >
          <OrbitBackdrop
            frame={f}
            src={backgroundSrc}
            moving={animateBackground}
          />
          {showParticles && (
            <svg
              data-orbit-particles
              width="1280"
              height="720"
              style={{
                position: "absolute",
                inset: 0,
                opacity: 0.28 * reveal * (1 - fadeOut),
              }}
              aria-hidden="true"
            >
              {Array.from({ length: 48 }, (_, i) => {
                const x = 340 + ((i * 97) % 600),
                  y = (i * 71 - f * 0.18 + 1440) % 720;
                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r={i % 7 === 0 ? 1.1 : 0.55}
                    fill="#c9e7ff"
                    opacity={0.2 + (i % 5) * 0.12}
                  />
                );
              })}
            </svg>
          )}
          <svg
            data-orbit-rings
            width="1280"
            height="720"
            style={{
              position: "absolute",
              inset: 0,
              opacity: reveal * (1 - collapse),
            }}
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={`${id}-stroke`} x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#cdeaff" stopOpacity=".8" />
                <stop offset=".45" stopColor={accentColor} stopOpacity=".2" />
                <stop offset="1" stopColor="#8d9fff" stopOpacity=".65" />
              </linearGradient>
              <filter
                id={`${id}-glow`}
                x="-100%"
                y="-100%"
                width="300%"
                height="300%"
              >
                <feGaussianBlur stdDeviation="4" />
              </filter>
            </defs>
            {[245, 385].map((r, i) => (
              <g key={r}>
                <circle
                  cx="640"
                  cy="360"
                  r={r}
                  fill="none"
                  stroke={`url(#${id}-stroke)`}
                  strokeWidth="1.2"
                  strokeDasharray={`${2 * Math.PI * r}`}
                  strokeDashoffset={(1 - reveal) * 2 * Math.PI * r}
                />
                <g
                  transform={`rotate(${(i ? -1 : 1) * f * 0.9 * speed} 640 360)`}
                >
                  <circle
                    cx="640"
                    cy="360"
                    r={r}
                    fill="none"
                    stroke={accentColor}
                    strokeWidth="6"
                    strokeDasharray={`${r * 0.46} ${2 * Math.PI * r - r * 0.46}`}
                    filter={`url(#${id}-glow)`}
                  />
                  <circle
                    data-orbit-trail
                    cx="640"
                    cy="360"
                    r={r}
                    fill="none"
                    stroke="#f3fbff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray={`${r * 0.46} ${2 * Math.PI * r - r * 0.46}`}
                  />
                </g>
              </g>
            ))}
          </svg>
          <div
            data-orbit-center
            data-logo-layout={logoLayout}
            style={{
              position: "absolute",
              left: 480,
              top: 200,
              width: 320,
              height: 320,
              borderRadius: "50%",
              ...WHITE_ORB,
              display: "flex",
              flexDirection: stacked ? "column" : "row",
              alignItems: "center",
              justifyContent: "center",
              gap: stacked ? 10 : 0,
              opacity: center.opacity,
              transform: `scale(${center.scale})`,
              filter: `blur(${center.blur}px)`,
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 10,
                borderRadius: "50%",
                border: `2px solid ${accentColor}40`,
              }}
            />
            <Img
              data-orbit-logo
              data-orbit-avatar
              src={centerSrc}
              style={{
                width: stacked ? 148 : 196,
                height: stacked ? 148 : 196,
                borderRadius: "50%",
                objectFit: "cover",
                position: "relative",
                boxShadow: "0 6px 18px #17385228",
              }}
            />
            {stacked && caption ? (
              <div
                data-orbit-logo-caption
                style={{
                  position: "relative",
                  maxWidth: 180,
                  textAlign: "center",
                  fontSize: 15,
                  fontWeight: 600,
                  letterSpacing: "0.02em",
                  color: "#244967",
                }}
              >
                {caption}
              </div>
            ) : null}
          </div>
          {Array.from({ length: count }, (_, i) => {
            const p = orbitNode(f, i, count, holdFrames, speed),
              diameter = p.size,
              image = nodeImages[i];
            return (
              <div
                data-orbit-node={i}
                key={i}
                style={{
                  position: "absolute",
                  left: p.x - diameter / 2,
                  top: p.y - diameter / 2,
                  width: diameter,
                  height: diameter,
                  opacity: p.opacity,
                  transform: `scale(${p.scale})`,
                  filter: `blur(${p.blur}px)`,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "50%",
                    ...WHITE_ORB,
                    display: "grid",
                    placeItems: "center",
                    color: "#3a6184",
                    overflow: "hidden",
                  }}
                >
                  {image ? (
                    <Img
                      data-orbit-node-image
                      src={image}
                      style={{
                        width: diameter * 0.72,
                        height: diameter * 0.72,
                        objectFit: "contain",
                      }}
                    />
                  ) : (
                    <OrbitIcon
                      name={nodeIcons[i] || ORBIT_ICONS[i % ORBIT_ICONS.length]}
                      size={diameter * 0.4 * size}
                    />
                  )}
                </div>
                {showLabels && (
                  <div
                    data-orbit-label
                    style={{
                      position: "absolute",
                      left: -60,
                      right: -60,
                      top: diameter + 12,
                      textAlign: "center",
                      fontSize: 15,
                      color: "#244967",
                      opacity: 1 - p.collapse,
                    }}
                  >
                    {nodeLabels[i] || ORBIT_LABELS[i % ORBIT_LABELS.length]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
