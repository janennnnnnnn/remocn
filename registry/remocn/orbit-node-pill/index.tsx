"use client";
import { useMemo } from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import {
  useSceneConfig,
  useSceneFrame,
  useSceneFrameCount,
} from "@/lib/remocn/frame-rate";
import {
  defaultLogo,
  managerImage,
  merchantImage,
  resellerImage,
} from "./assets";
import { type OrbitNode, orbitNodePosition, resolveOrbitNodes } from "./nodes";
import {
  type Handoff,
  orbitPillTiming,
  pairedBoundary,
  progress,
  retainedNodes,
} from "./timing";

export type { OrbitNode } from "./nodes";

const DEFAULT_NODES: OrbitNode[] = [
  {
    id: "reseller",
    label: "Reseller",
    src: resellerImage,
    roleColor: "#00b884",
  },
  {
    id: "merchant",
    label: "Merchant",
    src: merchantImage,
    roleColor: "#ff9900",
  },
  {
    id: "manager",
    label: "Manager",
    src: managerImage,
    roleColor: "#087dff",
  },
];
export interface OrbitNodePillProps {
  nodes?: OrbitNode[];
  nodeImages?: string[];
  nodeCount?: number;
  roleLabels?: string[];
  showRoles?: boolean;
  selectedIds?: string[];
  logoSrc?: string;
  cornerLogoSrc?: string;
  centerLogoSrc?: string;
  leftText?: string;
  rightText?: string;
  accentColor?: string;
  bottomColor?: string;
  showBrand?: boolean;
  showPlus?: boolean;
  showOrbit?: boolean;
  imageMode?: "portrait" | "logo";
  entranceTransition?: Handoff;
  exitTransition?: Handoff;
  entranceOwner?: "component" | "transition";
  exitOwner?: "component" | "transition";
  holdFrames?: number;
  speed?: number;
  fontSize?: number;
}
const source = (src: string) =>
  /^(data:|https?:|blob:)/.test(src) ? src : staticFile(src.replace(/^\//, ""));
function NodeImage({
  node,
  mode,
}: {
  node: OrbitNode;
  mode: "portrait" | "logo";
}) {
  const crop = mode === "portrait" ? node.crop : undefined;
  return (
    <Img
      src={source(node.src)}
      alt={node.label}
      style={
        crop
          ? {
              position: "absolute",
              maxWidth: "none",
              width: `${100 / crop.size}%`,
              height: `${100 / crop.size}%`,
              left: `${(-crop.x / crop.size) * 100}%`,
              top: `${(-crop.y / crop.size) * 100}%`,
            }
          : {
              width: "100%",
              height: "100%",
              objectFit:
                mode === "logo" || node.fit === "contain" ? "contain" : "cover",
              padding: mode === "logo" || node.fit === "contain" ? 10 : 0,
            }
      }
    />
  );
}
export function OrbitNodePill({
  nodes = DEFAULT_NODES,
  nodeImages,
  nodeCount,
  roleLabels,
  showRoles = true,
  selectedIds = ["reseller", "merchant", "manager"],
  logoSrc = defaultLogo,
  cornerLogoSrc,
  centerLogoSrc,
  leftText = "keep everyone",
  rightText = "aligned",
  accentColor = "#6728f4",
  bottomColor = "#eee7ff",
  showBrand = true,
  showPlus = true,
  showOrbit = true,
  imageMode = "portrait",
  entranceTransition = "focus-push",
  exitTransition = "focus-push",
  entranceOwner = "component",
  exitOwner = "component",
  holdFrames = 30,
  speed = 1,
  fontSize = 48,
}: OrbitNodePillProps) {
  const frame = useSceneFrame(),
    { width, height, durationInFrames } = useSceneConfig();
  const outputStep = useSceneFrameCount()(1);
  const resolvedLogo = logoSrc || defaultLogo;
  const safeSpeed = Math.max(0.25, speed),
    tl = orbitPillTiming({ holdFrames, speed });
  const t = Math.min(78, Math.max(0, (frame - 15) * safeSpeed));
  const enter =
    entranceOwner === "transition"
      ? { opacity: 1, scale: 1, blur: 0, rotation: 0 }
      : pairedBoundary(frame, true, entranceTransition);
  const exit =
    exitOwner === "transition"
      ? { opacity: 1, scale: 1, blur: 0, rotation: 0 }
      : pairedBoundary(frame - tl.exitStart, false, exitTransition);
  const list = resolveOrbitNodes(nodes, {
    nodeImages,
    roleLabels,
    nodeCount,
    imageMode,
  });
  const keep = retainedNodes(
      list.map((n) => n.id),
      selectedIds,
    ),
    collapse = progress(t, 30, 15),
    orbitAppear = progress(t, 3, 10),
    pillAppear = progress(t, 42, 8),
    left = progress(t, 48, 12),
    right = progress(t, 66, 12);
  const fittedFont = Math.min(72, Math.max(20, fontSize));
  const [leftW, rightW] = useMemo(() => {
    const measure = (text: string) => {
      if (typeof document === "undefined")
        return text.length * fittedFont * 0.55;
      const ctx = document.createElement("canvas").getContext("2d");
      if (!ctx) return text.length * fittedFont * 0.55;
      ctx.font = `500 ${fittedFont}px Arial`;
      return ctx.measureText(text).width;
    };
    return [measure(leftText), measure(rightText)];
  }, [leftText, rightText, fittedFont]);
  const small = 56,
    gap = 14,
    padding = 20,
    plusSize = 36;
  const pillW =
    padding * 2 +
    keep.length * small +
    Math.max(0, keep.length - 1) * gap +
    (showPlus ? (keep.length ? gap : 0) + plusSize : 0);
  const groupW =
    leftW + rightW + pillW + (leftText ? 24 : 0) + (rightText ? 24 : 0);
  const fit = Math.min(1, 1120 / Math.max(1, groupW));
  const pillCenter =
    640 +
    (leftW * left - rightW * right) / 2 +
    ((leftText ? 24 : 0) * left - (rightText ? 24 : 0) * right) / 2;
  const pillLeft = pillCenter - pillW / 2;
  const boundaryStyle = {
    opacity: enter.opacity * exit.opacity,
    transform: `scale(${enter.scale * exit.scale}) rotate(${enter.rotation + exit.rotation}deg)`,
    filter: `blur(${enter.blur + exit.blur}px)`,
  };
  const orbOpacity = 1 - progress(t, 32, 6),
    orbScale =
      (1 + 0.9 * (1 - progress(t, 0, 10))) * (1 - 0.65 * progress(t, 30, 8));
  return (
    <AbsoluteFill
      data-orbit-scene
      style={{
        opacity:
          exitOwner === "component" && frame >= durationInFrames - outputStep
            ? 0
            : enter.opacity * exit.opacity,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg,#fff 30%,${bottomColor} 100%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1280,
          height: 720,
          transform: `scale(${width / 1280},${height / 720})`,
          transformOrigin: "0 0",
        }}
      >
        <AbsoluteFill
          data-orbit-boundary
          style={{ ...boundaryStyle, opacity: 1 }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `scale(${1 + (fit - 1) * pillAppear})`,
              transformOrigin: "640px 360px",
            }}
          >
            {showOrbit && (
              <svg
                width={1280}
                height={720}
                style={{
                  position: "absolute",
                  opacity: (1 - collapse) * orbitAppear,
                  overflow: "visible",
                }}
                aria-hidden="true"
              >
                {[-42, 40, 83].map((angle, i) => (
                  <ellipse
                    key={angle}
                    cx={640}
                    cy={330}
                    rx={245}
                    ry={64 + i * 6}
                    fill="none"
                    stroke={accentColor}
                    strokeOpacity={0.28}
                    strokeWidth={0.8}
                    strokeDasharray={`${440 + i * 30} 80`}
                    transform={`rotate(${angle + t * (i % 2 ? -1.4 : 1.1)} 640 330)`}
                  />
                ))}
              </svg>
            )}
            <div
              data-orbit-hub
              style={{
                position: "absolute",
                left: 640 - 178,
                top: 330 - 178,
                width: 356,
                height: 356,
                opacity: orbOpacity,
                transform: `scale(${orbScale})`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  background: `radial-gradient(circle at 46% 42%,${accentColor} 0%,${accentColor} 44%,${accentColor}aa 65%,transparent 74%)`,
                  filter: "blur(18px)",
                }}
              />
              <Img
                src={source(centerLogoSrc || resolvedLogo)}
                alt="Center logo"
                style={{
                  position: "absolute",
                  left: 73,
                  top: 152,
                  width: 210,
                  height: 52,
                  objectFit: "contain",
                  filter:
                    "brightness(0) invert(1) drop-shadow(0 0 7px #ffffff88)",
                }}
              />
            </div>
            <div
              data-node-pill
              style={{
                position: "absolute",
                left: pillLeft,
                top: 320,
                width: pillW,
                height: 80,
                borderRadius: 40,
                background: "rgba(255,255,255,.96)",
                boxShadow: "0 10px 30px #2b17420d,0 1px 3px #ffffffcc inset",
                opacity: pillAppear,
              }}
            />
            {list.map((node, i) => {
              const slot = keep.indexOf(node.id),
                selected = slot >= 0,
                origin = orbitNodePosition(i, list.length);
              const spread = 0.7 + 0.3 * orbitAppear;
              const ox = 640 + origin[0] * spread,
                oy = 330 + origin[1] * spread;
              const targetX = selected
                ? pillLeft + padding + small / 2 + slot * (small + gap)
                : 640 + origin[0] * 1.6;
              const targetY = selected ? 360 : 330 + origin[1] * 1.6;
              const size = 88 + (small - 88) * collapse;
              const alpha = orbitAppear * (selected ? 1 : 1 - collapse);
              return (
                <div
                  key={node.id}
                  data-orbit-node={node.id}
                  data-selected={selected}
                  style={{
                    position: "absolute",
                    left: ox + (targetX - ox) * collapse - size / 2,
                    top: oy + (targetY - oy) * collapse - size / 2,
                    width: size,
                    height: size,
                    opacity: alpha,
                    overflow: "visible",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: "50%",
                      overflow: "hidden",
                      background: node.background ?? "#e6dcff",
                      boxShadow: `0 0 0 2px ${node.roleColor ?? accentColor}`,
                    }}
                  >
                    <NodeImage node={node} mode={imageMode} />
                  </div>
                  {showRoles && (
                    <span
                      data-orbit-role
                      style={{
                        position: "absolute",
                        top: size + 12,
                        left: "50%",
                        transform: "translateX(-50%)",
                        opacity: 1,
                        border: `1.5px solid ${node.roleColor ?? accentColor}`,
                        borderRadius: 24,
                        padding: `${7 - collapse * 3}px ${15 - collapse * 9}px`,
                        background: "#071a36",
                        color: "#fff",
                        fontFamily: "Arial, sans-serif",
                        fontSize: 18 - collapse * 7,
                        lineHeight: `${24 - collapse * 10}px`,
                        whiteSpace: "nowrap",
                        maxWidth: 220 - collapse * 144,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {node.label}
                    </span>
                  )}
                </div>
              );
            })}
            {showPlus && (
              <div
                data-orbit-plus
                style={{
                  position: "absolute",
                  left: pillLeft + pillW - padding - plusSize,
                  top: 342,
                  width: plusSize,
                  height: plusSize,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#303030",
                  color: "white",
                  fontFamily: "Arial",
                  fontSize: 28,
                  fontWeight: 300,
                  opacity: progress(t, 36, 4),
                  transform: `scale(${1 + 2 * (1 - progress(t, 36, 8))})`,
                }}
              >
                +
              </div>
            )}
            <div
              data-left-caption
              style={{
                position: "absolute",
                left: pillLeft - 24 - leftW * left,
                top: 331,
                width: leftW * left,
                height: 64,
                overflow: "hidden",
                color: "#2d1650",
                fontFamily: "Arial, sans-serif",
                fontSize: fittedFont,
                fontWeight: 500,
                lineHeight: "60px",
                whiteSpace: "nowrap",
              }}
            >
              {leftText}
            </div>
            <div
              data-right-caption
              style={{
                position: "absolute",
                left: pillLeft + pillW + 24,
                top: 331,
                width: rightW * right,
                height: 64,
                overflow: "hidden",
                color: accentColor,
                fontFamily: "Arial, sans-serif",
                fontSize: fittedFont,
                fontWeight: 500,
                lineHeight: "60px",
                whiteSpace: "nowrap",
              }}
            >
              <span
                style={{
                  display: "block",
                  transform: `translateX(${-rightW * (1 - right)}px)`,
                }}
              >
                {rightText}
              </span>
            </div>
          </div>
        </AbsoluteFill>
        {showBrand && (
          <Img
            src={source(cornerLogoSrc || resolvedLogo)}
            alt="Brand logo"
            style={{
              position: "absolute",
              right: 36,
              top: 30,
              width: 170,
              height: 40,
              objectFit: "contain",
            }}
          />
        )}
      </div>
    </AbsoluteFill>
  );
}
