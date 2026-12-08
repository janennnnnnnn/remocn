"use client";
import { AbsoluteFill, Img, Sequence } from "remotion";
import { CenteredWordBuild } from "@/components/remocn/centered-word-build";
import { landscapeBackground } from "@/components/remocn/search-composer-zoom/assets";
import { LandscapeBackground } from "@/components/remocn/search-composer-zoom/background";
import { merchupLogo } from "@/components/remocn/ui-grid-assemble/assets";
import {
  boundary,
  type MotionOwners,
  progress,
} from "@/components/remocn/ui-surround-text/motion";
import { useSceneConfig, useSceneFrame } from "@/lib/remocn/frame-rate";
import { originalMark } from "./assets";
import { brandMotion } from "./motion";
export type BrandResolveOutroProps = MotionOwners & {
  logoSrc?: string;
  headline?: string;
  benefitOne?: string;
  benefitTwo?: string;
  holdFrames?: number;
  accentColor?: string;
  showGlow?: boolean;
  showLandscape?: boolean;
};
export function BrandResolveOutro({
  logoSrc = "",
  headline = "",
  benefitOne = "No scattered tools.",
  benefitTwo = "Less complexity.",
  holdFrames = 30,
  accentColor = "#087cff",
  showGlow = true,
  showLandscape = true,
  entranceOwner = "component",
  exitOwner = "component",
}: BrandResolveOutroProps) {
  const f = useSceneFrame(),
    { width, height } = useSceneConfig(),
    fit = Math.min(width / 1280, height / 720),
    m = brandMotion(f, holdFrames);
  const textPhase = progress(f, 38, 52) * (1 - progress(f, 124, 138));
  const firstWidth = Math.min(850, Math.max(100, benefitOne.length * 22));
  const secondWidth = Math.min(850, Math.max(100, benefitTwo.length * 22));
  const activeWidth =
    firstWidth + (secondWidth - firstWidth) * progress(f, 78, 96);
  const dock = progress(f, 142, 178);
  const roamingX = 640 - ((activeWidth + 24) / 2) * textPhase;
  const markX = roamingX + ((logoSrc ? 640 : 524.256) - roamingX) * dock;
  const markY = 360 - 80 * dock;
  const markSize = 64 + 40 * m.resolve;
  const markWidth = markSize + ((logoSrc ? 300 : 68.512) - markSize) * dock;
  const markHeight = markSize + (68.512 - markSize) * dock;
  return (
    <AbsoluteFill style={{ background: "white", overflow: "hidden" }}>
      <AbsoluteFill
        data-scene-boundary
        style={boundary(f, m.total, entranceOwner, exitOwner)}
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
          {showGlow && (
            <div
              data-brand-glow
              style={{
                position: "absolute",
                inset: -200,
                opacity: (1 - m.scene) * 0.65,
                background: `radial-gradient(ellipse at ${40 + Math.sin(f / 65) * 20}% 55%,${accentColor}25,transparent 48%),radial-gradient(ellipse at 70% 65%,#cbbcff35,transparent 42%)`,
                filter: "blur(40px)",
              }}
            />
          )}
          {showLandscape && (
            <div
              data-brand-landscape
              style={{ position: "absolute", inset: 0, opacity: m.scene }}
            >
              <LandscapeBackground src={landscapeBackground} frame={f} moving />
            </div>
          )}
          {[0, 1, 2].map((i) => (
            <div
              data-brand-ring
              key={i}
              style={{
                position: "absolute",
                left: 640 - (220 + i * 165) / 2,
                top: 360 - (220 + i * 165) / 2,
                width: 220 + i * 165,
                height: 220 + i * 165,
                borderRadius: "50%",
                background: `radial-gradient(circle,transparent 60%,${accentColor}0c 85%,#ffffffc0)`,
                boxShadow: `0 10px 40px ${accentColor}10,inset 0 0 20px ${accentColor}10`,
                opacity:
                  (1 - progress(f, 25 + i * 5, 55 + i * 5)) * (1 - i * 0.16),
                transform: `scale(${1.4 - 0.5 * m.gather})`,
              }}
            />
          ))}
          <Img
            src={logoSrc || originalMark}
            data-brand-mark
            style={{
              position: "absolute",
              left: markX - markWidth / 2,
              top: markY - markHeight / 2,
              width: markWidth,
              height: markHeight,
              opacity: progress(f, 8, 22),
              transform: `scale(${0.65 + 0.35 * m.gather})`,
              filter: `drop-shadow(0 4px 15px ${accentColor}35) blur(${(1 - m.gather) * 5}px)`,
              objectFit: "contain",
            }}
          />
          {[
            { text: benefitOne, start: 42, opacity: m.first, id: "first" },
            { text: benefitTwo, start: 86, opacity: m.second, id: "second" },
          ].map((beat) => (
            <div
              key={beat.id}
              data-brand-benefit={beat.id}
              style={{
                position: "absolute",
                left:
                  (1280 -
                    64 -
                    24 -
                    (beat.id === "first" ? firstWidth : secondWidth)) /
                    2 +
                  88,
                top: 305,
                width: beat.id === "first" ? firstWidth : secondWidth,
                height: 110,
                opacity: beat.opacity,
                filter: `blur(${(1 - beat.opacity) * 6}px)`,
                transform: `translateY(${10 * (1 - beat.opacity)}px)`,
              }}
            >
              <Sequence from={beat.start} layout="none">
                <CenteredWordBuild
                  text={beat.text}
                  fontSize={44}
                  wordGap={6}
                  color="#172c47"
                  exitAt={m.total + 30}
                />
              </Sequence>
            </div>
          ))}
          {!logoSrc && (
            <div
              data-brand-logo
              style={{
                position: "absolute",
                left: 490,
                top: 235,
                width: 300,
                height: 90,
                opacity: 1,
                clipPath: `inset(0 ${(1 - progress(f, 158, 186)) * 77.16}% 0 22.84%)`,
              }}
            >
              <Img
                src={logoSrc || merchupLogo}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
          )}
          {headline.trim() && (
            <div
              data-brand-headline
              style={{
                position: "absolute",
                left: 0,
                top: 335,
                width: 1280,
                height: 95,
                opacity: m.scene,
              }}
            >
              <Sequence from={164} layout="none">
                <CenteredWordBuild
                  text={headline}
                  fontSize={38}
                  wordGap={7}
                  color="#172c47"
                  exitAt={m.total + 30}
                />
              </Sequence>
            </div>
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
