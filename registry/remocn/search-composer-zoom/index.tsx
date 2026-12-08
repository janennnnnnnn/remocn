"use client";
import { AbsoluteFill, Sequence } from "remotion";
import { CenteredWordBuild } from "@/components/remocn/centered-word-build";
import { Typewriter } from "@/components/remocn/typewriter";
import {
  boundary,
  duration,
  type MotionOwners,
  progress,
} from "@/components/remocn/ui-surround-text/motion";
import { useSceneConfig, useSceneFrame } from "@/lib/remocn/frame-rate";
import { landscapeBackground } from "./assets";
import { LandscapeBackground } from "./background";
export type SearchComposerZoomProps = MotionOwners & {
  backgroundStyle?: "c4d" | "soft-blue";
  backgroundSrc?: string;
  animateBackground?: boolean;
  prompt?: string;
  title?: string;
  showTags?: boolean;
  showAttachment?: boolean;
  holdFrames?: number;
  accentColor?: string;
  cornerRadius?: number;
  showClickGlow?: boolean;
};
export function SearchComposerZoom({
  backgroundStyle = "c4d",
  backgroundSrc = "",
  animateBackground = true,
  prompt = "Find active terminals across every merchant",
  title = "What would you like to manage?",
  showTags = true,
  showAttachment = true,
  holdFrames = 30,
  accentColor = "#087cff",
  cornerRadius = 44,
  showClickGlow = true,
  entranceOwner = "component",
  exitOwner = "component",
}: SearchComposerZoomProps) {
  const f = useSceneFrame(),
    { width, height } = useSceneConfig(),
    total = duration(holdFrames),
    fit = Math.min(width / 1280, height / 720);
  const scenic = backgroundStyle === "c4d" || !!backgroundSrc;
  const ink = "#284b65";
  const zoom = progress(f, 65, 95),
    finish = progress(f, 110, 135),
    press = progress(f, 98, 103) * (1 - progress(f, 103, 110));
  const clickLight = showClickGlow
    ? progress(f, 98, 104) * (1 - progress(f, 120, 138))
    : 0;
  const lightTravel = progress(f, 98, 132);
  const ripple = progress(f, 101, 128);
  const approach = progress(f, 76, 98),
    cx = 750 + approach * 232,
    cy = 440 - approach * 86;
  const radius = Math.max(
    24,
    Math.min(48, Number.isFinite(cornerRadius) ? cornerRadius : 44),
  );
  return (
    <AbsoluteFill style={{ background: "#eaf3ff", overflow: "hidden" }}>
      <AbsoluteFill
        data-scene-boundary
        style={boundary(f, total, entranceOwner, exitOwner)}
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
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: -180,
              background: `radial-gradient(ellipse at ${30 + f * 0.2}% 20%,#8edbffb0,transparent 50%),radial-gradient(ellipse at 80% ${70 - f * 0.1}%,#a3a8ff90,transparent 55%),linear-gradient(145deg,#e9f5ff,#c7dfef)`,
              filter: "blur(40px)",
            }}
          />
          <div
            data-composer-camera
            style={{
              position: "absolute",
              inset: 0,
              transform: `translate(${-zoom * 160}px,${zoom * 4}px) scale(${1 + zoom * 0.7 + finish * 2.4})`,
              transformOrigin: "982px 354px",
            }}
          >
            {scenic && (
              <LandscapeBackground
                src={backgroundSrc || landscapeBackground}
                frame={f}
                moving={animateBackground}
                blur={zoom * 1.2}
              />
            )}
            <div
              data-composer-title
              style={{
                position: "absolute",
                top: 195,
                width: "100%",
                height: 70,
                opacity: 1 - zoom,
                margin: 0,
              }}
            >
              <Sequence from={15} layout="none">
                <CenteredWordBuild
                  text={title}
                  wordGap={5}
                  settleFrames={8}
                  fontSize={34}
                  color="#163b59"
                  exitAt={total + 30}
                />
              </Sequence>
            </div>
            <div
              data-composer
              style={{
                position: "absolute",
                left: 260,
                top: 310,
                width: 760,
                height: 88,
                borderRadius: radius,
                boxSizing: "border-box",
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "0 17px 0 24px",
                background: scenic
                  ? "linear-gradient(145deg,#ffffff36,#ffffff10)"
                  : "linear-gradient(145deg,#ffffff88,#ffffff30)",
                border: "1px solid #ffffffe0",
                boxShadow:
                  "inset 0 1px 1px #ffffffd0,inset 0 -2px 3px #57789112,0 12px 30px #27527d19",
                backdropFilter: "blur(20px) saturate(130%)",
              }}
            >
              {showAttachment && (
                <svg
                  data-composer-attachment
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={ink}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-label="Add attachment"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              )}
              <div
                data-composer-text
                style={{
                  flex: 1,
                  minWidth: 0,
                  overflow: "hidden",
                  whiteSpace: "nowrap",
                }}
              >
                <Typewriter
                  layout="inline"
                  text={prompt}
                  fontSize={19}
                  fontWeight={400}
                  color={ink}
                  cursorColor={ink}
                  timing={{ type: { start: 25, length: 50 } }}
                />
              </div>
              <div
                data-composer-model
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  font: "12px Arial",
                  whiteSpace: "nowrap",
                  color: "#45647b",
                }}
              >
                All merchants
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
              <svg
                data-composer-microphone
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke={ink}
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-label="Microphone"
              >
                <rect x="9" y="2" width="6" height="13" rx="3" />
                <path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M9 22h6" />
              </svg>
              <div
                data-composer-send
                data-pressed={press > 0.1}
                style={{
                  position: "relative",
                  isolation: "isolate",
                  width: 42,
                  height: 42,
                  flexShrink: 0,
                  borderRadius: "50%",
                  background:
                    f >= 98
                      ? `color-mix(in srgb,${accentColor} 18%,white)`
                      : "#fffffff5",
                  display: "grid",
                  placeItems: "center",
                  boxShadow: `0 2px 8px #31516b14,0 0 ${10 + clickLight * 18}px color-mix(in srgb,${accentColor} ${Math.round(clickLight * 65)}%,transparent)`,
                  transform: `scale(${1 - 0.13 * press})`,
                }}
              >
                <span
                  data-click-halo
                  style={{
                    position: "absolute",
                    inset: -20,
                    borderRadius: "50%",
                    pointerEvents: "none",
                    opacity: clickLight * 0.85,
                    background: `conic-gradient(from ${lightTravel * 360}deg,${accentColor},#68e8ff,#b57cff,#ffb1ef,${accentColor})`,
                    filter: "blur(15px)",
                    zIndex: -1,
                  }}
                />
                <span
                  data-click-flow
                  style={{
                    position: "absolute",
                    inset: -4,
                    borderRadius: "50%",
                    pointerEvents: "none",
                    opacity: clickLight,
                    background: `conic-gradient(from ${lightTravel * 420}deg,transparent 0deg,${accentColor} 95deg,#9ff7ff 155deg,white 180deg,#a273ff 235deg,transparent 295deg)`,
                    maskImage:
                      "radial-gradient(circle,transparent 60%,black 65%)",
                    WebkitMaskImage:
                      "radial-gradient(circle,transparent 60%,black 65%)",
                    filter: "drop-shadow(0 0 3px #9caeff)",
                    zIndex: 1,
                  }}
                />
                <span
                  data-click-face
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "50%",
                    pointerEvents: "none",
                    opacity: clickLight,
                    background: `linear-gradient(${120 + lightTravel * 180}deg,#efffff 5%,#c0e8ff 40%,#d7c6ff 72%,#f8eeff)`,
                    boxShadow:
                      "inset 0 1px 3px #ffffff,inset 0 -2px 6px #a7a9f575",
                    zIndex: 0,
                  }}
                />
                <span
                  data-click-ripple
                  style={{
                    position: "absolute",
                    inset: -4,
                    borderRadius: "50%",
                    pointerEvents: "none",
                    border: `1px solid ${accentColor}`,
                    opacity: clickLight * (1 - ripple) * 0.7,
                    transform: `scale(${1 + ripple * 1.5})`,
                    zIndex: -1,
                  }}
                />
                <svg
                  style={{ position: "relative", zIndex: 2 }}
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#536e82"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-label="Send"
                >
                  <path d="M12 20V4M5 11l7-7 7 7" />
                </svg>
              </div>
            </div>
            {showTags && (
              <div
                data-composer-tags
                style={{
                  position: "absolute",
                  left: 286,
                  top: 411,
                  display: "flex",
                  gap: 8,
                  opacity: 1 - zoom,
                }}
              >
                {["Find terminals", "View merchants", "Check transactions"].map(
                  (t) => (
                    <span
                      key={t}
                      style={{
                        borderRadius: 18,
                        padding: "5px 12px",
                        font: "12px Arial",
                        background: "#ffffff90",
                        color: "#486078",
                        border: "1px solid #ffffffb0",
                      }}
                    >
                      {t}
                    </span>
                  ),
                )}
              </div>
            )}
            <svg
              data-composer-cursor
              width="36"
              height="43"
              viewBox="0 0 36 43"
              style={{
                position: "absolute",
                left: cx,
                top: cy,
                overflow: "visible",
                opacity: progress(f, 73, 80),
                transform: `scale(${1 - 0.1 * press})`,
                transformOrigin: "0 0",
                filter: "drop-shadow(0 2px 2px #17324740)",
              }}
              aria-label="Pointer"
            >
              <path
                d="M2 2 30 23 18 25 12 38Z"
                fill="#111820"
                stroke="white"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
