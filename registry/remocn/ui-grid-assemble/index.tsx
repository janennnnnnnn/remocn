"use client";
import { AbsoluteFill, Img, Sequence } from "remotion";
import { GridMontage } from "@/components/remocn/grid-montage";
import { floatingGridTiming } from "@/components/remocn/grid-montage/floating";
import { useSceneFrame } from "@/lib/remocn/frame-rate";
import { merchupLogo } from "./assets";
import { MERCHUP_PAGES, MerchUpPage } from "./pages";
export type UIGridAssembleProps = {
  showIntroLogo?: boolean;
  showOutroLogo?: boolean;
  logoSrc?: string;
  count?: number;
  holdFrames?: number;
  cameraStrength?: number;
  cornerRadius?: number;
  entranceOwner?: "component" | "transition";
  exitOwner?: "component" | "transition";
};
export function UIGridAssemble({
  showIntroLogo = true,
  showOutroLogo = true,
  logoSrc = "",
  count = 6,
  holdFrames = 30,
  cameraStrength = 1,
  cornerRadius = 12,
  entranceOwner = "component",
  exitOwner = "component",
}: UIGridAssembleProps) {
  const frame = useSceneFrame();
  const timing = floatingGridTiming(holdFrames);
  const n = Math.max(
    1,
    Math.min(6, Math.round(Number.isFinite(count) ? count : 6)),
  );
  const ramp = (a: number, b: number) => {
    const p = Math.max(0, Math.min(1, (frame - a) / (b - a)));
    return p * p * (3 - 2 * p);
  };
  const incoming = entranceOwner === "component" ? ramp(0, 15) : 1;
  const outgoing =
    exitOwner === "component" ? ramp(timing.exitAt + 30, timing.end + 29) : 0;
  const introLogo = showIntroLogo ? 1 - ramp(15, 30) : 0;
  const outroLogo = showOutroLogo
    ? ramp(timing.collapseAt + 15, timing.exitAt + 15)
    : 0;
  const logoOpacity = Math.max(introLogo, outroLogo);
  return (
    <AbsoluteFill style={{ background: "white", overflow: "hidden" }}>
      <AbsoluteFill
        data-grid-boundary
        style={{
          opacity: incoming * (1 - outgoing),
          filter: `blur(${16 * (1 - incoming + outgoing)}px)`,
          transform: `scale(${2 - incoming + outgoing})`,
        }}
      >
        <AbsoluteFill
          style={{
            opacity: (showIntroLogo ? ramp(15, 30) : 1) * (1 - outroLogo),
          }}
        >
          <Sequence from={15} layout="none">
            <GridMontage
              layout="floating"
              floatingCount={n}
              floatingHold={holdFrames}
              cameraStrength={cameraStrength}
              rotationStrength={0}
              radius={cornerRadius}
              background="transparent"
              scenes={MERCHUP_PAGES.slice(0, n).map((page) => (
                <MerchUpPage key={page} page={page} />
              ))}
            />
          </Sequence>
        </AbsoluteFill>
        <AbsoluteFill
          data-grid-logo
          style={{
            alignItems: "center",
            justifyContent: "center",
            opacity: logoOpacity,
            transform: `scale(${1 + 0.15 * (1 - logoOpacity)})`,
            filter: `blur(${8 * (1 - logoOpacity)}px)`,
            pointerEvents: "none",
          }}
        >
          <Img
            src={logoSrc || merchupLogo}
            style={{ width: "24%", height: "20%", objectFit: "contain" }}
          />
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
