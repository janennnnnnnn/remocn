"use client";
import type { CSSProperties, ReactNode } from "react";
import {
  AbsoluteFill,
  Img,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CenteredWordBuild } from "@/components/remocn/centered-word-build";
import { GrowthLine } from "@/components/remocn/growth-line";
import { InlinePillTakeover } from "@/components/remocn/inline-pill-takeover";
import { goInsightLogo } from "./assets";
import { GlassMetrics } from "./glass-metrics";
import { overviewMotion, progress } from "./motion";

export { GOINSIGHT_FPS, GOINSIGHT_FRAMES, overviewStoryboard } from "./motion";
export type GoInsightOverviewProps = {
  headline?: string;
  logoSrc?: string;
  accentColor?: string;
  showTable?: boolean;
  showMetrics?: boolean;
  cameraMotion?: boolean;
  holdFrames?: number;
  entranceOwner?: "component" | "transition";
  exitOwner?: "component" | "transition";
};
const card: CSSProperties = {
  background: "rgba(255,255,255,.97)",
  border: "1px solid #e6ebf4",
  borderRadius: 12,
  boxShadow: "0 4px 18px #10254506",
  padding: 20,
  color: "#16253e",
};
function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div style={{ fontSize: 12, color: "#718098", marginBottom: 6 }}>
        {label}
      </div>
      <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: -1 }}>
        {value}
      </div>
    </div>
  );
}
function ChartCard({
  title,
  children,
  style,
}: {
  title: string;
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <div style={{ ...card, ...style }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 15,
          fontWeight: 650,
          marginBottom: 16,
        }}
      >
        {title}
        <span style={{ color: "#94a4bb" }}>···</span>
      </div>
      {children}
    </div>
  );
}
function Dashboard({
  f,
  accentColor,
  showTable,
}: {
  f: number;
  accentColor: string;
  showTable: boolean;
}) {
  const m = overviewMotion(f);
  const panelIn = 1;
  return (
    <div
      data-goinsight-dashboard
      style={{
        border: "1px solid #a3c9ff77",
        borderRadius: 18,
        overflow: "visible",
        padding: 9,
        background: "linear-gradient(135deg,#ffffffaa,#e4efff44)",
        boxShadow: "0 30px 100px #0008,0 0 35px #0c82ff22",
        opacity: panelIn,
        transform: `translateY(${(1 - panelIn) * 95}px) rotateX(${(1 - panelIn) * 14}deg) rotateY(${(1 - panelIn) * -5}deg)`,
      }}
    >
      <div
        style={{
          borderRadius: 11,
          overflow: "hidden",
          background: "#f0f4f9",
        }}
      >
        <div
          style={{
            height: 43,
            background: "#fff",
            display: "flex",
            alignItems: "center",
            gap: 30,
            padding: "0 18px",
            fontSize: 11,
            color: "#7b8ba3",
            borderBottom: "1px solid #e3eaf3",
          }}
        >
          <b style={{ color: "#142443", fontSize: 13 }}>GoInsight</b>
          <span>Dataset</span>
          <span style={{ color: accentColor }}>Data Display</span>
          <span>Team</span>
          <span>Scheduled Report</span>
          <span style={{ marginLeft: "auto" }}>Workspace · PAX demo</span>
        </div>
        <div style={{ padding: 16 }}>
          <div
            style={{
              display: "flex",
              gap: 9,
              padding: "10px 12px",
              background: "#fff",
              borderRadius: 7,
              marginBottom: 13,
              fontSize: 10,
              color: "#657894",
            }}
          >
            {[
              "App Version",
              "Merchant",
              "Model",
              "Terminal SN",
              "Updated Time",
            ].map((label, i) => (
              <div
                key={label}
                style={{
                  background: i === 2 ? "#dce9ff" : "#eef3ff",
                  padding: "7px 12px",
                  minWidth: 125,
                  color: i === 2 ? accentColor : undefined,
                }}
              >
                {label}
                <span style={{ float: "right", marginLeft: 24 }}>⌄</span>
              </div>
            ))}
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 13,
            }}
          >
            <ChartCard
              title="Model Distribution"
              style={{
                position: "relative",
                zIndex: 2,
                transform: `translateZ(${m.focus * 48}px) translateY(${-m.focus * 9}px)`,
                borderColor: m.focus > 0.4 ? accentColor : "#e6ebf4",
                boxShadow: `0 ${8 + m.focus * 16}px ${24 + m.focus * 20}px #1768df${m.focus > 0.4 ? "28" : "06"}`,
              }}
            >
              <div style={{ display: "flex", gap: 28 }}>
                <Metric
                  label="Total Terminals"
                  value={Math.round(1276 * m.chart).toLocaleString("en-US")}
                />
                <Metric
                  label="Models"
                  value={String(Math.round(68 * m.chart))}
                />
              </div>
              <div
                style={{
                  height: 138,
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="140"
                  height="140"
                  viewBox="0 0 140 140"
                  aria-label="Model distribution donut"
                >
                  <title>Model distribution</title>
                  <circle
                    cx="70"
                    cy="70"
                    r="45"
                    fill="none"
                    stroke="#edf2fa"
                    strokeWidth="18"
                  />
                  {[
                    [0.37, accentColor],
                    [0.23, "#00bcd0"],
                    [0.18, "#59c995"],
                    [0.13, "#92adff"],
                    [0.09, "#ffbd72"],
                  ].map(([part, color], i, arr) => {
                    const offset = arr
                      .slice(0, i)
                      .reduce((a, v) => a + Number(v[0]), 0);
                    return (
                      <circle
                        key={String(color)}
                        cx="70"
                        cy="70"
                        r="45"
                        fill="none"
                        stroke={String(color)}
                        strokeWidth="18"
                        strokeDasharray={`${Number(part) * 282.74 * m.chart} 282.74`}
                        strokeDashoffset={-offset * 282.74}
                        transform="rotate(-90 70 70)"
                      />
                    );
                  })}
                </svg>
                <div
                  style={{
                    fontSize: 10,
                    lineHeight: 2,
                    color: "#6b7f9c",
                  }}
                >
                  A920
                  <br />
                  E600M
                  <br />
                  A123
                  <br />
                  Others
                </div>
              </div>
            </ChartCard>
            <ChartCard
              title="Version Distribution"
              style={{
                opacity: progress(f, 30, 16),
                transform: `translateY(${(1 - progress(f, 30, 16)) * 16}px)`,
              }}
            >
              <Metric label="App Versions" value="188" />
              <div style={{ marginTop: 17 }}>
                {["1.0", "1.0.1", "1.6.0", "10.0.3", "11.0.0"].map((v, i) => (
                  <div
                    key={v}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      height: 25,
                      fontSize: 10,
                      color: "#71829a",
                    }}
                  >
                    <span style={{ width: 44 }}>{v}</span>
                    <div
                      style={{
                        height: 8,
                        background: i === 0 ? accentColor : "#c8d9f7",
                        width: (155 - i * 22) * progress(f, 34 + i * 3, 24),
                        borderRadius: 2,
                      }}
                    />
                  </div>
                ))}
              </div>
            </ChartCard>
            <ChartCard
              title="Terminal Trend"
              style={{
                opacity: progress(f, 36, 16),
                transform: `translateY(${(1 - progress(f, 36, 16)) * 16}px)`,
              }}
            >
              <div
                data-growth-line-slot
                style={{
                  position: "relative",
                  height: 208,
                  overflow: "hidden",
                  borderRadius: 8,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    width: 1280,
                    height: 720,
                    transform: "scale(.235)",
                    transformOrigin: "0 0",
                    left: 0,
                    top: 12,
                  }}
                >
                  <GrowthLine
                    value="1,276"
                    label="Installed terminals"
                    milestones={[]}
                    steepness={2}
                    accent={accentColor}
                    ink="#1a3457"
                    theme="light"
                    background="transparent"
                    grain={false}
                    fontFamily="Arial, sans-serif"
                    delay={42}
                    timing={{
                      draw: { start: 0, length: 31 },
                      pull: { start: 10, length: 21, detach: true },
                      hit: { start: 31, length: 18, detach: true },
                    }}
                  />
                </div>
              </div>
            </ChartCard>
          </div>
          {showTable && (
            <div
              style={{
                ...card,
                marginTop: 13,
                padding: "10px 15px",
                opacity: progress(f, 46, 20),
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 650,
                  marginBottom: 8,
                }}
              >
                Terminal Details
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.6fr 1fr 1.5fr 1fr 1fr",
                  color: "#8797ad",
                  fontSize: 9,
                  padding: "0 0 7px",
                }}
              >
                {[
                  "Terminal SN",
                  "Model",
                  "App Version",
                  "Reseller",
                  "Status",
                ].map((v) => (
                  <span key={v}>{v}</span>
                ))}
              </div>
              {["0823013828", "0823013829"].map((sn, i) => (
                <div
                  key={sn}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1.6fr 1fr 1.5fr 1fr 1fr",
                    fontSize: 10,
                    padding: "7px 0",
                    borderTop: "1px solid #edf1f7",
                    color: "#5a6f8b",
                  }}
                >
                  <span>{sn}</span>
                  <span>A920</span>
                  <span>{i ? "1.0.1" : "1.0"}</span>
                  <span>Sub_RE{i + 1}</span>
                  <span style={{ color: "#159f74" }}>Installed</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
export function GoInsightOverview({
  headline = "Your fleet. One clear view.",
  logoSrc = "",
  accentColor = "#126dff",
  showTable = true,
  showMetrics = true,
  cameraMotion = true,
  holdFrames = 0,
  entranceOwner = "component",
  exitOwner = "component",
}: GoInsightOverviewProps) {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const f = (frame * 30) / fps;
  const m = overviewMotion(f, holdFrames),
    en = entranceOwner === "component" ? 1 - m.enter : 0,
    ex = exitOwner === "component" ? m.exit : 0;
  const opacity =
    (entranceOwner === "component" ? m.enter : 1) *
    (exitOwner === "component" ? 1 - m.exit : 1);
  const fit = Math.min(width / 1280, height / 720);
  const split = progress(f, 54, 19);
  const titleOpacity = 1 - progress(f, 62, 15);
  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        background: "transparent",
        fontFamily: "Inter,Arial,sans-serif",
      }}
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
          data-goinsight-content
          style={{
            position: "absolute",
            inset: 0,
            opacity,
            transform: `scale(${1 + en + ex})`,
            filter: `blur(${(en + ex) * 16}px)`,
          }}
        >
          <Sequence
            from={Math.round((15 * fps) / 30)}
            durationInFrames={Math.round((65 * fps) / 30)}
            layout="none"
            name="01 · Centered Word Build"
          >
            <div
              data-goinsight-title
              style={{
                position: "absolute",
                inset: 0,
                opacity: titleOpacity,
                transform: `scale(${1 + split * 0.12})`,
                filter: `blur(${split * 9}px)`,
              }}
            >
              <CenteredWordBuild
                text={headline}
                fontSize={58}
                color="#f3f8ff"
                fontWeight={600}
                wordGap={7}
                settleFrames={9}
                exitAt={60}
                exitFrames={10}
              />
            </div>
          </Sequence>
          <div
            data-ui-camera
            style={{
              position: "absolute",
              inset: 0,
              perspective: 1400,
              transformStyle: "preserve-3d",
              transform: cameraMotion
                ? `perspective(1400px) rotateX(${progress(f, 82, 30) * (-3 + Math.sin(f * 0.018) * 2)}deg) rotateY(${progress(f, 82, 30) * (-7 + progress(f, 105, 60) * 10)}deg) scale(${1 - progress(f, 82, 30) * 0.14})`
                : "scale(.86)",
            }}
          >
            <Sequence
              from={Math.round((52 * fps) / 30)}
              layout="none"
              name="02 · Inline Pill Takeover → GoInsight UI"
            >
              <InlinePillTakeover
                glow
                before=""
                after=""
                insert=""
                insertNode={
                  <Img
                    alt="GoInsight"
                    src={logoSrc.trim() || goInsightLogo}
                    style={{ width: 156, height: 32, objectFit: "contain" }}
                  />
                }
                fontSize={50}
                pillWidth={214}
                pillColor="#102542"
                pillTextColor="#fff"
                contentWidth={1000}
                contentHeight={530}
                contentRadius={16}
                pillGrowAt={23}
                pillGrowFrames={28}
                content={
                  <div
                    style={{
                      width: 1080,
                      transform: "scale(.91)",
                      transformOrigin: "0 0",
                    }}
                  >
                    <Dashboard
                      f={f - 59}
                      accentColor={accentColor}
                      showTable={showTable}
                    />
                  </div>
                }
              />
            </Sequence>
          </div>
          {showMetrics && <GlassMetrics frame={f} camera={cameraMotion} />}
        </div>
      </div>
    </AbsoluteFill>
  );
}
