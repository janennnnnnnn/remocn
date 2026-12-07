"use client";
import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from "@remotion/transitions";
import { AbsoluteFill } from "remotion";
import { type Handoff, pairedBoundary } from "./timing";

type OrbitPillTransitionProps = { kind?: Handoff };
function Presentation({
  children,
  presentationProgress,
  presentationDirection,
  passedProps: { kind = "focus-push" },
}: TransitionPresentationComponentProps<OrbitPillTransitionProps>) {
  const state = pairedBoundary(
    presentationProgress * 15,
    presentationDirection === "entering",
    kind,
  );
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          opacity: state.opacity,
          transform: `scale(${state.scale}) rotate(${state.rotation}deg)`,
          filter: `blur(${state.blur}px)`,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
export function orbitPillTransition(
  props: OrbitPillTransitionProps = {},
): TransitionPresentation<OrbitPillTransitionProps> {
  return { component: Presentation, props };
}
