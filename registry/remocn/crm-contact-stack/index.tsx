"use client";
import { AbsoluteFill, Img } from "remotion";
import { useSceneConfig, useSceneFrame } from "@/lib/remocn/frame-rate";
import { p1, p2, p3, p4, p5 } from "./assets";
import { ramp, stackBoundary, stackMotion } from "./motion";

export type MerchContact = {
  name: string;
  location: string;
  role: string;
  source: string;
  email: string;
  image: string;
  /** Starting status; cycles on the active row after cursor press. */
  status?: string;
  /** Row-end action — Hot leads use the alert bell in the film. */
  action?: "bell" | "chat";
};

export type StatusTag = {
  label: string;
  color: string;
};

export type CrmContactStackProps = {
  contacts?: MerchContact[];
  statusTags?: StatusTag[];
  accentColor?: string;
  holdFrames?: number;
  activeIndex?: number;
  showCursor?: boolean;
  showAction?: boolean;
  background?: string;
  /** Degrees of Y-axis yaw for left↔right flip into the next UI panel. */
  panelYaw?: number;
  entranceOwner?: "component" | "transition";
  exitOwner?: "component" | "transition";
};

/**
 * MerchUp merchant leads — column order matched to CJM 52–60s:
 * avatar · name+location · Hot/Warm/Cold · role · source · email · action.
 */
export const DEFAULT_CONTACTS: MerchContact[] = [
  {
    name: "Mia Chen",
    location: "Austin, USA",
    role: "Store Manager",
    source: "LinkedIn",
    email: "mia.chen@uptrillion.com",
    image: p4,
    status: "Hot",
    action: "bell",
  },
  {
    name: "Jordan Blake",
    location: "Austin, USA",
    role: "Terminal Ops",
    source: "Angelist",
    email: "jordan.b@merchup.com",
    image: p2,
    status: "Cold",
    action: "chat",
  },
  {
    name: "Sam Rivera",
    location: "Dallas, USA",
    role: "Merchant Lead",
    source: "Github",
    email: "sam.r@merchup.com",
    image: p1,
    status: "Warm",
    action: "chat",
  },
  {
    name: "Ava Ng",
    location: "Austin, UAE",
    role: "Cashier Lead",
    source: "LinkedIn",
    email: "ava.ng@uptrillion.com",
    image: p3,
    status: "Warm",
    action: "chat",
  },
  {
    name: "Chris Park",
    location: "Austin, USA",
    role: "Shift Owner",
    source: "Github",
    email: "chris.p@merchup.com",
    image: p5,
    status: "Cold",
    action: "chat",
  },
];

/** Film pills are soft blue-gray fills with muted ink — not saturated chips. */
export const DEFAULT_STATUS_TAGS: StatusTag[] = [
  { label: "Hot", color: "#3b82f6" },
  { label: "Warm", color: "#64748b" },
  { label: "Cold", color: "#94a3b8" },
  { label: "Hot", color: "#3b82f6" },
];

/** Split at @ like the film (no mailto / no link chrome). */
function EmailLines({ email }: { email: string }) {
  const at = email.indexOf("@");
  const user = at >= 0 ? email.slice(0, at + 1) : email;
  const domain = at >= 0 ? email.slice(at + 1) : "";
  return (
    <div
      style={{
        fontSize: 13,
        fontWeight: 500,
        color: "#64748b",
        textAlign: "right",
        lineHeight: 1.25,
        textDecoration: "none",
        borderBottom: "none",
        whiteSpace: "nowrap",
      }}
    >
      <div style={{ textDecoration: "none" }}>{user}</div>
      {domain ? <div style={{ textDecoration: "none" }}>{domain}</div> : null}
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
        transform: `scale(${1 - press * 0.1})`,
        filter: "drop-shadow(0 8px 12px #0b1f4d55)",
        pointerEvents: "none",
        zIndex: 6,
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

function Bell() {
  return (
    <div
      style={{
        width: 36,
        height: 36,
        borderRadius: 11,
        background: "#fde8e4",
        display: "grid",
        placeItems: "center",
        flexShrink: 0,
      }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path
          d="M6 9a6 6 0 1 1 12 0c0 3.2.8 4.4 1.5 5.2.3.3.1.8-.3.8H4.8c-.4 0-.6-.5-.3-.8C5.2 13.4 6 12.2 6 9Z"
          stroke="#e11d48"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M10 18a2 2 0 0 0 4 0"
          stroke="#e11d48"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function Chat() {
  return (
    <div
      style={{
        width: 36,
        height: 36,
        borderRadius: 11,
        background: "#e8f0ff",
        display: "grid",
        placeItems: "center",
        flexShrink: 0,
      }}
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
        <path
          d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v6A2.5 2.5 0 0 1 16.5 15H11l-4 3.5V15H7.5A2.5 2.5 0 0 1 5 12.5v-6Z"
          stroke="#3b82f6"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function StatusPill({
  label,
  color,
  reveal,
  flip,
}: {
  label: string;
  color: string;
  reveal: number;
  flip: number;
}) {
  // Film: soft translucent fill, muted ink, no chrome that reads as an underline.
  return (
    <div
      style={{
        height: 28,
        padding: "0 14px",
        borderRadius: 999,
        background: `color-mix(in srgb,${color} 12%,#ffffff)`,
        color,
        fontSize: 13,
        fontWeight: 600,
        letterSpacing: "-0.01em",
        display: "grid",
        placeItems: "center",
        whiteSpace: "nowrap",
        border: "none",
        boxShadow: "inset 0 1px 0 #ffffffaa",
        opacity: 0.4 + reveal * 0.6,
        transform: `scale(${0.94 + flip * 0.06})`,
        textDecoration: "none",
      }}
    >
      {label}
    </div>
  );
}

export function CrmContactStack({
  contacts = DEFAULT_CONTACTS,
  statusTags = DEFAULT_STATUS_TAGS,
  accentColor = "#2f6bff",
  holdFrames = 30,
  activeIndex = 0,
  showCursor = true,
  showAction = true,
  background = "#5b9dff",
  panelYaw = 0,
  entranceOwner = "component",
  exitOwner = "component",
}: CrmContactStackProps) {
  const f = useSceneFrame();
  const { width, height } = useSceneConfig();
  const fit = Math.min(width / 1280, height / 720);
  const list = contacts.slice(0, 5);
  const active = Math.min(
    Math.max(0, activeIndex),
    Math.max(0, list.length - 1),
  );
  const m = stackMotion(f, holdFrames, active);
  // Measured from CJM 52–60 stills: row pitch ≈ 124 → rowH 108 + gap 16.
  const rowH = 108;
  const gap = 16;
  const panelTop = 118;
  const panelPad = 22;
  const panelLeft = 110;
  const panelWidth = 1060;
  const cursorY = panelTop + panelPad + rowH * 0.55 + active * (rowH + gap);
  const yaw = Number.isFinite(panelYaw) ? panelYaw : 0;
  const activeTag = statusTags[m.tagIndex % statusTags.length]!;
  const prevTag =
    statusTags[(m.tagIndex + statusTags.length - 1) % statusTags.length]!;
  const shownTag = m.tagFlip < 0.5 ? prevTag : activeTag;
  const scanY = panelTop + panelPad + m.scanRow * (rowH + gap) + rowH * 0.5;

  return (
    <AbsoluteFill
      style={{
        background: background === "transparent" ? "transparent" : background,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        data-crm-stack-boundary
        style={stackBoundary(f, m.total, entranceOwner, exitOwner)}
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
            color: "#0f172a",
            perspective: 1400,
          }}
        >
          {background !== "transparent" && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(ellipse at 50% 38%, #b4d6ff 0%, #5a94ff 52%, #2f6bff 100%)",
              }}
            />
          )}

          <div
            data-contact-panel
            style={{
              position: "absolute",
              left: panelLeft,
              top: panelTop,
              width: panelWidth,
              borderRadius: 34,
              padding: `${panelPad}px ${panelPad}px`,
              background: "linear-gradient(165deg,#ffffff6a,#ffffff2e)",
              border: "1.5px solid #ffffffd0",
              boxShadow: "inset 0 1px 0 #ffffffb8, 0 28px 70px #0b1f4d2e",
              backdropFilter: "blur(24px) saturate(135%)",
              WebkitBackdropFilter: "blur(24px) saturate(135%)",
              opacity: m.panelIn,
              transform: `translateY(${(1 - m.panelIn) * 22}px) rotateY(${yaw}deg)`,
              transformStyle: "preserve-3d",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap }}>
              {list.map((row, i) => {
                const enter = m.row(i);
                const selected = i === active;
                const glow = selected ? m.highlight : 0;
                const opaque = 0.58 + enter * 0.3 + glow * 0.2;
                const y = (1 - enter) * 22 * (1 - enter * 0.35);
                const tagForRow = selected
                  ? shownTag
                  : statusTags[i % statusTags.length]!;
                const resting =
                  row.status ?? statusTags[i % statusTags.length]!.label;
                const restingColor =
                  statusTags.find((t) => t.label === resting)?.color ??
                  tagForRow.color;
                const action =
                  row.action ??
                  (resting === "Hot" || (selected && shownTag.label === "Hot")
                    ? "bell"
                    : "chat");
                return (
                  <div
                    key={`${row.name}-${i}`}
                    data-contact-row={i}
                    style={{
                      height: rowH,
                      borderRadius: 26,
                      padding: "0 20px",
                      display: "grid",
                      gridTemplateColumns: showAction
                        ? "56px minmax(140px,1.15fr) 78px minmax(90px,0.85fr) minmax(80px,0.7fr) minmax(120px,1fr) 40px"
                        : "56px minmax(140px,1.15fr) 78px minmax(90px,0.85fr) minmax(80px,0.7fr) minmax(120px,1fr)",
                      alignItems: "center",
                      columnGap: 12,
                      background: `rgba(255,255,255,${opaque})`,
                      border: "1px solid rgba(255,255,255,0.9)",
                      boxShadow:
                        selected && glow > 0.05
                          ? `inset 0 1px 0 #ffffff, 0 0 0 2px color-mix(in srgb,${accentColor} 32%,transparent), 0 12px 28px #0b1f4d22`
                          : "inset 0 1px 0 #ffffffcc, 0 8px 18px #0b1f4d14",
                      opacity: enter,
                      transform: `translateY(${y}px) scale(${0.985 + enter * 0.015 + (selected ? glow * 0.015 : 0)})`,
                    }}
                  >
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: "50%",
                        overflow: "hidden",
                        background: "#dbe7f5",
                        boxShadow: "0 4px 10px #0f172a22",
                      }}
                    >
                      <Img
                        src={row.image}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                    <div style={{ minWidth: 0, textDecoration: "none" }}>
                      <div
                        style={{
                          fontSize: 17,
                          fontWeight: 700,
                          letterSpacing: "-0.01em",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          textDecoration: "none",
                          borderBottom: "none",
                        }}
                      >
                        {row.name}
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          fontWeight: 500,
                          color: "#94a3b8",
                          marginTop: 2,
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          textDecoration: "none",
                          borderBottom: "none",
                        }}
                      >
                        {row.location}
                      </div>
                    </div>
                    <div style={{ display: "grid", justifyItems: "center" }}>
                      <StatusPill
                        label={
                          selected && m.statusReveal > 0.2
                            ? shownTag.label
                            : resting
                        }
                        color={
                          selected && m.statusReveal > 0.2
                            ? shownTag.color
                            : restingColor
                        }
                        reveal={
                          selected
                            ? m.statusReveal
                            : ramp(f, 24 + i * 5, 38 + i * 5)
                        }
                        flip={selected ? m.tagFlip : 1}
                      />
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: "#1e293b",
                        textAlign: "center",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        textDecoration: "none",
                        borderBottom: "none",
                      }}
                    >
                      {row.role}
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: "#1e293b",
                        textAlign: "center",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        textDecoration: "none",
                        borderBottom: "none",
                      }}
                    >
                      {row.source}
                    </div>
                    <EmailLines email={row.email} />
                    {showAction ? (
                      action === "bell" ? (
                        <Bell />
                      ) : (
                        <Chat />
                      )
                    ) : null}
                  </div>
                );
              })}
            </div>

            {/* Soft luminous scan beam — CJM ~58s (glow band, not a hairline underline). */}
            <div
              data-scan-bar
              style={{
                position: "absolute",
                left: panelPad + 8,
                right: panelPad + 8,
                top: scanY - panelTop,
                height: 18,
                borderRadius: 999,
                pointerEvents: "none",
                background:
                  "linear-gradient(90deg, transparent 0%, #93c5fd55 18%, #c4b5fd88 50%, #93c5fd55 82%, transparent 100%)",
                boxShadow:
                  "0 0 22px #60a5fa77, 0 0 48px #a78bfa44, inset 0 0 10px #ffffff55",
                opacity: m.scan * 0.92,
                filter: "blur(0.6px)",
                transform: `translateY(-50%) scaleX(${0.78 + m.scan * 0.22})`,
              }}
            />
          </div>

          {showCursor && (
            <div style={{ opacity: m.cursorIn }}>
              <Cursor
                x={panelLeft + panelWidth - 90 - (1 - m.cursorIn) * 60}
                y={cursorY - 10}
                press={m.press}
                color={accentColor}
              />
            </div>
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
