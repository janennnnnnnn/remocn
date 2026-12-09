"use client";
import type { CSSProperties } from "react";
import { AbsoluteFill, Easing, Img, interpolate, Sequence } from "remotion";
import { OrbitBackdrop } from "@/components/remocn/insight-orbit-network/background";
import { OrbitIcon } from "@/components/remocn/insight-orbit-network/icons";
import {
  orbitBoundary,
  ramp,
} from "@/components/remocn/insight-orbit-network/motion";
import { Typewriter } from "@/components/remocn/typewriter";
import { useSceneConfig, useSceneFrame } from "@/lib/remocn/frame-rate";
import { useGlide } from "@/lib/remocn/glide";
import { agentAvatar, merchantAvatar } from "./assets";
import { answerMotion } from "./motion";

export type InsightAnswerCardProps = {
  question?: string;
  headline?: string;
  backgroundSrc?: string;
  merchantAvatarSrc?: string;
  agentAvatarSrc?: string;
  animateBackground?: boolean;
  showMetrics?: boolean;
  installedTerminals?: number;
  offlineTerminals?: number;
  modelCount?: number;
  insights?: string[];
  holdFrames?: number;
  entranceOwner?: "component" | "transition";
  exitOwner?: "component" | "transition";
};

const glass: CSSProperties = {
  background: "linear-gradient(145deg,#ffffff75,#ffffff24 55%,#d8eaff45)",
  border: "1px solid #ffffffd9",
  backdropFilter: "blur(16px) saturate(125%)",
  WebkitBackdropFilter: "blur(16px) saturate(125%)",
  boxShadow:
    "inset 0 1px 3px #ffffffc9,inset 0 -1px 2px #ffffff50,0 14px 35px #123c5d1b",
};

/** Soft chat-composer / input-bar fill for insight rows. */
const insightBar: CSSProperties = {
  background: "linear-gradient(145deg,#ffffff88,#ffffff30)",
  border: "1px solid #ffffffe0",
  backdropFilter: "blur(14px) saturate(130%)",
  WebkitBackdropFilter: "blur(14px) saturate(130%)",
  boxShadow:
    "inset 0 1px 1px #ffffffd0,inset 0 -2px 3px #57789112,0 8px 18px #27527d14",
};

const DEFAULT_INSIGHTS = [
  "11 terminals are offline.",
  "Offline duration ranges from 1.04 to 2.29 days.",
  "Review affected devices by model and merchant.",
];

const CONTENT_LEFT = 28;
const HEADLINE_TOP = 20;
const HEADLINE_HEIGHT = 45;
const METRICS_TOP = 89;
const METRICS_HEIGHT = 91;
const INSIGHT_ROW_HEIGHT = 40;
const INSIGHT_GAP = 8;
const INSIGHT_BOTTOM_PAD = 22;

function replyCardHeight(showMetrics: boolean, insightCount: number) {
  const count = Math.max(1, Math.min(4, insightCount));
  const insightsTop = showMetrics ? 199 : 90;
  const insightsBlock =
    count * INSIGHT_ROW_HEIGHT + Math.max(0, count - 1) * INSIGHT_GAP;
  return insightsTop + insightsBlock + INSIGHT_BOTTOM_PAD;
}

/** Left-aligned word build — same rise cadence as CenteredWordBuild, flex-start. */
function LeftWordBuild({
  text,
  fontSize = 26,
  color = "#214760",
  wordGap = 5,
}: {
  text: string;
  fontSize?: number;
  color?: string;
  wordGap?: number;
}) {
  const frame = useSceneFrame();
  const glide = useGlide();
  const words = text.trim().split(/\s+/).filter(Boolean);
  const settleEasing = Easing.bezier(0.16, 1, 0.3, 1);
  const settleFrames = 9;
  const rise = 0.18;
  const accel = 0.75;

  if (words.length === 0) return null;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        overflow: "hidden",
      }}
    >
      <span
        style={{
          color,
          display: "inline-block",
          fontFamily:
            "var(--font-geist-sans, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif)",
          fontSize,
          fontWeight: 400,
          letterSpacing: "-0.02em",
          lineHeight: 1.1,
          whiteSpace: "nowrap",
        }}
      >
        {words.map((word, index) => {
          let start = 0;
          for (let step = 1; step <= index; step++) {
            start += wordGap * accel ** Math.max(step - 2, 0);
          }
          start = Math.round(start);
          if (frame < start) return null;
          const y = interpolate(
            frame,
            [start, start + settleFrames],
            [rise * fontSize, 0],
            {
              easing: settleEasing,
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            },
          );
          return (
            <span
              key={index}
              style={{
                display: "inline-block",
                marginLeft: index > 0 ? "0.25em" : undefined,
                transform: `translateY(${y}px)${glide(y > 0)}`,
              }}
            >
              {word}
            </span>
          );
        })}
      </span>
    </div>
  );
}

export function InsightAnswerCard({
  question = "Which terminals need attention?",
  headline = "Your fleet, understood.",
  backgroundSrc = "",
  merchantAvatarSrc = "",
  agentAvatarSrc = "",
  animateBackground = true,
  showMetrics = true,
  installedTerminals = 1276,
  offlineTerminals = 11,
  modelCount = 68,
  insights = DEFAULT_INSIGHTS,
  holdFrames = 30,
  entranceOwner = "component",
  exitOwner = "component",
}: InsightAnswerCardProps) {
  const merchantFace = merchantAvatarSrc || merchantAvatar;
  const agentFace = agentAvatarSrc || agentAvatar;
  const f = useSceneFrame(),
    { width, height } = useSceneConfig(),
    fit = Math.min(width / 1280, height / 720),
    m = answerMotion(f, holdFrames);
  const lines = insights.slice(0, 4);
  const cardHeight = replyCardHeight(showMetrics, lines.length);

  return (
    <AbsoluteFill style={{ background: "#c6dff0", overflow: "hidden" }}>
      <AbsoluteFill
        data-answer-boundary
        style={orbitBoundary(f, m.total, entranceOwner, exitOwner)}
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
            color: "#24445e",
            fontFamily: "Arial,sans-serif",
          }}
        >
          <OrbitBackdrop
            frame={f}
            src={backgroundSrc}
            moving={animateBackground}
          />
          <div
            data-answer-question
            style={{
              position: "absolute",
              left: 270,
              top: 135,
              width: 760,
              height: 78,
              borderRadius: 39,
              ...glass,
              opacity: m.question,
              transform: `translateY(${(1 - m.question) * 14}px)`,
              display: "flex",
              alignItems: "center",
              padding: "0 28px",
              boxSizing: "border-box",
            }}
          >
            <Typewriter
              layout="inline"
              text={question}
              fontSize={25}
              fontWeight={400}
              color="#264b69"
              cursorColor="#486b86"
              timing={{ type: { start: 18, length: 42 } }}
            />
          </div>
          <div
            style={{
              position: "absolute",
              left: 184,
              top: 143,
              width: 62,
              height: 62,
              borderRadius: "50%",
              ...glass,
              overflow: "hidden",
              opacity: m.question,
            }}
          >
            <Img
              src={merchantFace}
              alt="Merchant"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center 18%",
              }}
            />
          </div>
          <div
            data-answer-processing
            style={{
              position: "absolute",
              left: 940,
              top: 228,
              display: "flex",
              gap: 6,
              opacity: ramp(f, 55, 62) * (1 - ramp(f, 77, 87)),
            }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "#5d8bb4",
                  transform: `translateY(${Math.sin(f * 0.24 - i) * 3}px)`,
                }}
              />
            ))}
          </div>
          <div
            data-answer-reply
            style={{
              position: "absolute",
              left: 255,
              top: 250,
              width: 780,
              height: cardHeight,
              borderRadius: 12,
              ...glass,
              opacity: m.reply,
              transform: `translateY(${(1 - m.reply) * 18}px)`,
              filter: `blur(${(1 - m.reply) * 5}px)`,
            }}
          >
            <div
              data-answer-headline
              style={{
                position: "absolute",
                left: CONTENT_LEFT,
                top: HEADLINE_TOP,
                width: 520,
                height: HEADLINE_HEIGHT,
              }}
            >
              <Sequence from={76} layout="none">
                <LeftWordBuild
                  text={headline}
                  fontSize={26}
                  wordGap={5}
                  color="#214760"
                />
              </Sequence>
            </div>
            {showMetrics && (
              <div
                data-answer-metrics
                style={{
                  position: "absolute",
                  left: CONTENT_LEFT,
                  right: CONTENT_LEFT,
                  top: METRICS_TOP,
                  display: "grid",
                  gridTemplateColumns: "repeat(3,1fr)",
                  gap: 12,
                }}
              >
                {[
                  {
                    label: "Installed terminals",
                    value: installedTerminals,
                    icon: "terminal",
                  },
                  {
                    label: "Offline terminals",
                    value: offlineTerminals,
                    icon: "status",
                  },
                  { label: "Device models", value: modelCount, icon: "models" },
                ].map((item, i) => {
                  const entry = ramp(f, 92 + i * 5, 112 + i * 5),
                    value = Number.isFinite(item.value)
                      ? Math.max(0, Math.round(item.value))
                      : 0;
                  return (
                    <div
                      data-answer-metric
                      key={item.label}
                      style={{
                        height: METRICS_HEIGHT,
                        borderRadius: 12,
                        padding: "12px 14px",
                        boxSizing: "border-box",
                        border: "1px solid #ffffffb0",
                        background: "#ffffff32",
                        opacity: entry,
                        transform: `translateY(${(1 - entry) * 12}px)`,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 7,
                          fontSize: 12,
                          color: "#456983",
                        }}
                      >
                        <OrbitIcon name={item.icon} size={16} />
                        {item.label}
                      </div>
                      <div
                        style={{
                          marginTop: 8,
                          fontSize: 29,
                          fontVariantNumeric: "tabular-nums",
                          letterSpacing: -0.6,
                          color: i === 1 ? "#385d7c" : "#214760",
                        }}
                      >
                        {Math.round(
                          value * ramp(f, 96 + i * 5, 125 + i * 5),
                        ).toLocaleString("en-US")}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            <div
              data-answer-insights
              style={{
                position: "absolute",
                left: CONTENT_LEFT,
                right: CONTENT_LEFT,
                top: showMetrics ? 199 : 90,
                display: "flex",
                flexDirection: "column",
                gap: INSIGHT_GAP,
              }}
            >
              {lines.map((line, i) => (
                <div
                  data-answer-insight={i}
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    minHeight: INSIGHT_ROW_HEIGHT,
                    padding: "0 16px",
                    borderRadius: 20,
                    boxSizing: "border-box",
                    ...insightBar,
                    opacity: m.insights[i],
                    transform: `translateY(${(1 - m.insights[i]) * 6}px)`,
                  }}
                >
                  <Typewriter
                    layout="inline"
                    text={line}
                    cursor={false}
                    fontSize={17}
                    fontWeight={400}
                    color="#315a76"
                    timing={{ type: { start: 125 + i * 13, length: 20 } }}
                  />
                </div>
              ))}
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              left: 1055,
              top: 265,
              width: 62,
              height: 62,
              borderRadius: "50%",
              ...glass,
              overflow: "hidden",
              opacity: m.reply,
            }}
          >
            <Img
              src={agentFace}
              alt="Agent"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center 18%",
              }}
            />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
