"use client";
import { AbsoluteFill, Sequence } from "remotion";
import { CenteredWordBuild } from "@/components/remocn/centered-word-build";
import { MerchUpPage } from "@/components/remocn/ui-grid-assemble/pages";
import { useSceneConfig, useSceneFrame } from "@/lib/remocn/frame-rate";
import { boundary, duration, type MotionOwners, progress } from "./motion";
export type UISurroundTextProps = MotionOwners & {
  headline?: string;
  ending?: string;
  holdFrames?: number;
  accentColor?: string;
  showPages?: boolean;
};
export function UISurroundText({
  headline = "One platform.",
  ending = "Still switching tools?",
  holdFrames = 30,
  accentColor = "#087cff",
  showPages = true,
  entranceOwner = "component",
  exitOwner = "component",
}: UISurroundTextProps) {
  const f = useSceneFrame(),
    { width, height } = useSceneConfig();
  const total = duration(holdFrames),
    out = progress(f, 55, 82),
    reveal = progress(f, 15, 38),
    fit = Math.min(width / 1280, height / 720);
  return (
    <AbsoluteFill style={{ background: "white", overflow: "hidden" }}>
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
            perspective: 1500,
          }}
        >
          <div
            data-surround-orbit
            style={{
              position: "absolute",
              inset: 0,
              transformOrigin: "640px 360px",
              transform: `rotateZ(${-9 + 18 * progress(f, 15, 70)}deg) scale(${1.12 - 0.12 * progress(f, 15, 55) + out * 0.22})`,
            }}
          >
            {showPages &&
              (["dashboard", "apps", "report", "devices"] as const).map(
                (page, i) => {
                  const x = [-70, 990, 30, 970][i],
                    y = [-90, -80, 480, 475][i];
                  return (
                    <div
                      data-surround-page
                      key={page}
                      style={{
                        position: "absolute",
                        left: x + (x + 180 - 640) * out * 0.6,
                        top: y + (y + 101.5 - 360) * out * 0.4,
                        width: 360,
                        height: 203,
                        borderRadius: 12,
                        overflow: "hidden",
                        opacity: reveal * (1 - out),
                        filter: `blur(${(1 - reveal + out) * 6}px)`,
                        boxShadow: "0 10px 35px #127cff18",
                        transform: `rotateX(${i % 2 ? -9 : 9}deg) rotateY(${i % 2 ? -14 : 14}deg) rotateZ(${(i % 2 ? 1 : -1) * 0}deg)`,
                      }}
                    >
                      <div
                        style={{
                          width,
                          height,
                          transform: `scale(${360 / width})`,
                          transformOrigin: "0 0",
                        }}
                      >
                        <MerchUpPage page={page} />
                      </div>
                    </div>
                  );
                },
              )}
          </div>
          <div
            data-surround-headline
            style={{
              position: "absolute",
              inset: 0,
              opacity: 1 - out,
              transform: `scale(${1 + 0.35 * out})`,
              filter: `blur(${out * 10}px)`,
            }}
          >
            <Sequence from={15} layout="none">
              <CenteredWordBuild
                exitAt={total + 30}
                text={headline}
                fontSize={74}
                color={accentColor}
              />
            </Sequence>
          </div>
          <div
            data-surround-ending
            style={{
              position: "absolute",
              inset: 0,
              opacity: out,
              filter: `blur(${(1 - out) * 10}px)`,
              transform: `scale(${1.25 - 0.25 * out})`,
            }}
          >
            <Sequence from={55} layout="none">
              <CenteredWordBuild
                exitAt={total + 30}
                text={ending}
                fontSize={76}
                color="#131b2b"
              />
            </Sequence>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
