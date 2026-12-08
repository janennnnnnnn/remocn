"use client";
import { type CSSProperties, useId } from "react";
import { Img } from "remotion";
/** A generated landscape plate with localized, deterministic grass and water deformation. */
export function LandscapeBackground({
  src,
  frame,
  moving = true,
  blur = 0,
}: {
  src: string;
  frame: number;
  moving?: boolean;
  blur?: number;
}) {
  const id = useId().replace(/:/g, ""),
    t = moving ? frame : 0;
  const plate: CSSProperties = {
    position: "absolute",
    left: -28,
    top: -28,
    width: 1336,
    height: 776,
    maxWidth: "none",
    objectFit: "cover",
  };
  return (
    <div
      data-landscape-motion={moving}
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        filter: `blur(${blur}px)`,
      }}
    >
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        style={{ position: "absolute" }}
      >
        <defs>
          <filter
            id={`${id}-grass`}
            x="-5%"
            y="-5%"
            width="110%"
            height="110%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".018 .06"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={moving ? 2.4 * Math.sin(t / 24) : 0}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
          <filter
            id={`${id}-water`}
            x="-5%"
            y="-5%"
            width="110%"
            height="110%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency={`${0.014 + Math.sin(t / 75) * 0.001} .11`}
              numOctaves="2"
              seed="19"
              result="water"
            />
            <feOffset
              in="water"
              dx={Math.sin(t / 35) * 5}
              dy={t * 0.025}
              result="flow"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="flow"
              scale={moving ? 4 + Math.sin(t / 18) * 1.5 : 0}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
      <div
        data-landscape-camera
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${-t * 0.025}px,${Math.sin(t / 95) * 1.5}px) scale(${1 + t * 0.00012})`,
        }}
      >
        <Img data-composer-background src={src} style={plate} />
        <div
          data-landscape-grass
          style={{
            position: "absolute",
            inset: 0,
            maskImage:
              "linear-gradient(transparent 50%,black 57%,black 70%,transparent 77%)",
            WebkitMaskImage:
              "linear-gradient(transparent 50%,black 57%,black 70%,transparent 77%)",
          }}
        >
          <Img src={src} style={{ ...plate, filter: `url(#${id}-grass)` }} />
        </div>
        <div
          data-landscape-water
          style={{
            position: "absolute",
            inset: 0,
            maskImage: "linear-gradient(transparent 73%,black 80%)",
            WebkitMaskImage: "linear-gradient(transparent 73%,black 80%)",
          }}
        >
          <Img src={src} style={{ ...plate, filter: `url(#${id}-water)` }} />
        </div>
      </div>
    </div>
  );
}
