"use client";
import { AbsoluteFill, Img } from "remotion";
import { useSceneConfig, useSceneFrame } from "@/lib/remocn/frame-rate";
import { a1, a2, a3, float as floatSrc } from "./assets";
import { railBoundary, railMotion, ramp } from "./motion";

export type LeadAvatar = {
  image: string;
  badge: "down" | "call" | "none";
};

export type StatusTag = {
  label: string;
  color: string;
};

export type LeadAvatarRailProps = {
  people?: LeadAvatar[];
  floatImage?: string;
  /** @deprecated Prefer `statusTags` — kept so old props still render. */
  floatRole?: string;
  statusTags?: StatusTag[];
  accentColor?: string;
  holdFrames?: number;
  showCursor?: boolean;
  background?: string;
  /** Degrees of Y-axis yaw for left↔right panel flip into the next beat. */
  panelYaw?: number;
  entranceOwner?: "component" | "transition";
  exitOwner?: "component" | "transition";
};

const DEFAULT_PEOPLE: LeadAvatar[] = [
  { image: a1, badge: "down" },
  { image: a2, badge: "down" },
  { image: a3, badge: "call" },
  { image: a1, badge: "down" },
  { image: a2, badge: "none" },
  { image: a3, badge: "call" },
  { image: a1, badge: "down" },
];

/** Film still-s5a opens on "Sales Manager"; then cycles presence states. */
export const DEFAULT_STATUS_TAGS: StatusTag[] = [
  { label: "Sales Manager", color: "#2f6bff" },
  { label: "On call", color: "#16a34a" },
  { label: "Busy", color: "#ef4444" },
  { label: "Online", color: "#2f6bff" },
];
/** Measured from still-s5 / s5-dense2: glass ≈ 804×280 @ (238,248); avatar ≈ 176; pitch ≈ 136. */
const GLASS = { left: 238, top: 232, width: 804, height: 280, radius: 40 };
const AVATAR = 176;
const PITCH = 136;
const FLOAT = 148;
const BADGE = 34;

function Badge({
  kind,
  opacity,
}: {
  kind: LeadAvatar["badge"];
  opacity: number;
}) {
  if (kind === "none") return null;
  const bg = kind === "down" ? "#ef4444" : "#22c55e";
  return (
    <div
      style={{
        position: "absolute",
        right: -2,
        top: -2,
        width: BADGE,
        height: BADGE,
        borderRadius: "50%",
        background: bg,
        display: "grid",
        placeItems: "center",
        border: "2.5px solid #ffffff",
        boxShadow: "0 4px 10px #0f172a33",
        opacity,
        transform: `scale(${0.75 + opacity * 0.25})`,
      }}
    >
      {kind === "down" ? (
        /* Film still-s5: red badge = thumbs-down (reject / not a fit). */
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="white"
          aria-hidden
        >
          <path d="M17 14V2H7.5a2.5 2.5 0 0 0-2.45 2.03L4 12.5A2.5 2.5 0 0 0 6.5 15H10v4.5a2.5 2.5 0 0 0 2.5 2.5h.2a1.8 1.8 0 0 0 1.76-1.4L17 14Zm3-12h-1.5v12H20a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1Z" />
        </svg>
      ) : (
        /* Film still-s5: green badge = phone handset (call / reachable). */
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="white"
          aria-hidden
        >
          <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z" />
        </svg>
      )}
    </div>
  );
}

function Face({
  src,
  size,
  ring,
}: {
  src: string;
  size: number;
  ring?: string;
}) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        overflow: "hidden",
        border: ring ? `3.5px solid ${ring}` : "3px solid #ffffffee",
        boxShadow: ring
          ? `0 0 0 4px color-mix(in srgb,${ring} 35%,transparent), 0 12px 28px #0f172a33`
          : "0 10px 24px #0f172a28",
        background: "#dbe7f5",
        flexShrink: 0,
      }}
    >
      <Img
        src={src}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </div>
  );
}

function Cursor({
  x,
  y,
  press,
  color,
}: {
  x: number;
  y: number;
  press: number;
  color: string;
}) {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 46 46"
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `scale(${1 - press * 0.12})`,
        filter: "drop-shadow(0 8px 12px #0b1f4d55)",
        pointerEvents: "none",
        zIndex: 5,
      }}
    >
      <path
        d="M9 5 L9 38 L18.5 29.2 L24.8 40 L30.5 37.2 L24.2 26.5 L36 26.5 Z"
        fill={color}
        stroke="#ffffff"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M11 8 L11 33 L18 26.5 L23.2 35.5 L27.2 33.6 L22 24.8 L32 24.8 Z"
        fill="#7aa7ff"
        opacity="0.55"
      />
    </svg>
  );
}

export function LeadAvatarRail({
  people = DEFAULT_PEOPLE,
  floatImage = floatSrc,
  floatRole,
  statusTags = DEFAULT_STATUS_TAGS,
  accentColor = "#2f6bff",
  holdFrames = 30,
  showCursor = true,
  background = "#4f8dff",
  panelYaw = 0,
  entranceOwner = "component",
  exitOwner = "component",
}: LeadAvatarRailProps) {
  const f = useSceneFrame();
  const { width, height } = useSceneConfig();
  const fit = Math.min(width / 1280, height / 720);
  const m = railMotion(f, holdFrames);
  const row = people.length >= 5 ? people : DEFAULT_PEOPLE;
  // Drift ~1.15× pitch across the live window (measured badge travel ~150–160px).
  const driftPx = -m.drift * PITCH * 1.15;
  const tags =
    statusTags.length > 0
      ? statusTags
      : [{ label: floatRole ?? "Online", color: accentColor }];
  const tag = tags[m.tagIndex % tags.length]!;
  const prevTag = tags[(m.tagIndex + tags.length - 1) % tags.length]!;
  const tagLabel =
    m.tagFlip < 1 && m.floatPop > 0.85
      ? m.tagFlip < 0.5
        ? prevTag.label
        : tag.label
      : tag.label;
  const tagColor =
    m.tagFlip < 1 && m.floatPop > 0.85
      ? m.tagFlip < 0.5
        ? prevTag.color
        : tag.color
      : tag.color;
  const floatY = GLASS.top + GLASS.height + 18 - m.select * 6;
  const yaw = Number.isFinite(panelYaw) ? panelYaw : 0;

  return (
    <AbsoluteFill
      style={{
        background: background === "transparent" ? "transparent" : background,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        data-lead-avatar-boundary
        style={railBoundary(f, m.total, entranceOwner, exitOwner)}
      >
        <div
          style={{
            position: "absolute",
            width: 1280,
            height: 720,
            left: (width - 1280 * fit) / 2,
            top: (height - 720 * fit) / 2,
            transform: `scale(${fit})`,
            transformOrigin: "0 0",
            fontFamily:
              "Inter, ui-sans-serif, system-ui, -apple-system, Arial, sans-serif",
            perspective: 1400,
          }}
        >
          {background !== "transparent" && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(ellipse at 42% 28%, #b7d8ff 0%, #5b96ff 42%, #2f6bff 72%, #1d4ed8 100%)",
              }}
            />
          )}

          <div
            data-lead-panel
            style={{
              position: "absolute",
              inset: 0,
              transform: `rotateY(${yaw}deg)`,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Glass rail — measured 804×280 */}
            <div
              data-avatar-glass
              style={{
                position: "absolute",
                left: GLASS.left,
                top: GLASS.top,
                width: GLASS.width,
                height: GLASS.height,
                borderRadius: GLASS.radius,
                background: "linear-gradient(165deg,#ffffff78,#ffffff30)",
                border: "1.5px solid #ffffffd8",
                boxShadow: "inset 0 1px 0 #ffffffcc, 0 28px 70px #0b1f4d30",
                backdropFilter: "blur(24px) saturate(140%)",
                WebkitBackdropFilter: "blur(24px) saturate(140%)",
                opacity: m.cardIn,
                transform: `translateY(${(1 - m.cardIn) * 18}px)`,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  // Overlap via negative margin: pitch 136 on size 176 → −40.
                  paddingLeft: 48,
                  transform: `translateX(${driftPx}px)`,
                }}
              >
                {row.map((person, i) => {
                  const center = Math.floor(row.length / 2);
                  const dist = Math.abs(i - center);
                  const scale = 1 - dist * 0.045;
                  const opacity = Math.max(0.18, 1 - dist * 0.28);
                  const blur = dist * 2.6;
                  const selectedLift =
                    i === center ? m.ring * 0.06 + m.press * 0.03 : 0;
                  return (
                    <div
                      key={i}
                      style={{
                        position: "relative",
                        width: AVATAR,
                        height: AVATAR,
                        marginRight: PITCH - AVATAR,
                        opacity,
                        filter: blur > 0.25 ? `blur(${blur}px)` : undefined,
                        transform: `scale(${scale + selectedLift})`,
                        flexShrink: 0,
                        zIndex: 20 - dist,
                      }}
                    >
                      <Face
                        src={person.image}
                        size={AVATAR}
                        ring={
                          i === center && m.ring > 0.2 ? accentColor : undefined
                        }
                      />
                      <Badge
                        kind={person.badge}
                        opacity={m.badgeIn * ramp(f, 24 + i * 2, 38 + i * 2)}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Floating selected avatar + cycling status tag */}
            <div
              style={{
                position: "absolute",
                left: 1280 / 2 - FLOAT / 2 - 70,
                top: floatY,
                display: "flex",
                alignItems: "center",
                gap: 14,
                opacity: m.floatPop,
                transform: `translateY(${(1 - m.floatPop) * 28}px) scale(${0.86 + m.floatPop * 0.14 + m.press * 0.04})`,
                zIndex: 3,
              }}
            >
              <Face src={floatImage} size={FLOAT} ring={accentColor} />
              <div
                style={{
                  height: 44,
                  padding: "0 18px",
                  borderRadius: 999,
                  background: tagColor,
                  color: "#ffffff",
                  fontSize: 17,
                  fontWeight: 700,
                  letterSpacing: "-0.01em",
                  display: "grid",
                  placeItems: "center",
                  boxShadow: `0 10px 24px color-mix(in srgb,${tagColor} 45%,transparent)`,
                  whiteSpace: "nowrap",
                  border: "1.5px solid #ffffffcc",
                  transform: `scale(${0.92 + m.tagFlip * 0.08})`,
                  opacity: 0.55 + m.tagFlip * 0.45,
                }}
              >
                {tagLabel}
              </div>
            </div>

            {showCursor && (
              <div style={{ opacity: m.cursorIn, zIndex: 4 }}>
                <Cursor
                  x={640 - 10 + (1 - m.cursorIn) * 70}
                  y={GLASS.top + GLASS.height - 18 - (1 - m.cursorIn) * 24}
                  press={m.press}
                  color={accentColor}
                />
              </div>
            )}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
