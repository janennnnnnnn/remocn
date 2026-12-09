"use client";
import { Img } from "remotion";

/** MerchUp-style soft plate: white → light blue. Optional `src` swaps in a still. */
export function OrbitBackdrop({
  frame,
  src = "",
  moving = true,
}: {
  frame: number;
  src?: string;
  moving?: boolean;
}) {
  const drift = moving ? frame * 0.08 : 0;
  return (
    <div data-orbit-backdrop style={{ position: "absolute", inset: 0 }}>
      {src ? (
        <Img
          src={src}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      ) : (
        <div
          data-orbit-soft-ground
          style={{
            position: "absolute",
            inset: 0,
            background: `
              radial-gradient(ellipse 90% 70% at ${48 + (drift % 8)}% 18%,#ffffff 0%,#f4f9ff 42%,transparent 72%),
              radial-gradient(ellipse 80% 60% at ${62 - (drift % 6)}% 88%,#cfe4ff 0%,#e8f3ff 45%,transparent 70%),
              linear-gradient(180deg,#ffffff 0%,#eef5ff 48%,#d7e9ff 100%)
            `,
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg,#ffffff40,transparent 38%,#9ec8ff14)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
