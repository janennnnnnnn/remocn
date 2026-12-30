"use client";

import { type CSSProperties, type ReactNode, useId } from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { useSceneFrame } from "@/lib/remocn/frame-rate";

// All cues are local seconds. No wall-clock transitions or media dependencies.
const sans = '"Avenir Next", "Century Gothic", Arial, sans-serif';
const serif = 'Georgia, "Times New Roman", serif';
const mono = '"SFMono-Regular", Consolas, "Liberation Mono", monospace';
const abs = { position: "absolute" } as const;
const mid: CSSProperties = {
  ...abs,
  left: "50%",
  top: "50%",
  whiteSpace: "nowrap",
  transform: "translate(-50%, -50%)",
};
const fillText: CSSProperties = {
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  color: "transparent",
};
const ramp = (t: number, start: number, end: number) =>
  Math.max(0, Math.min(1, (t - start) / (end - start)));
const smooth = (t: number, start: number, end: number) => {
  const v = ramp(t, start, end);
  return v * v * (3 - 2 * v);
};
const at = (t: number, times: number[], values: number[]) =>
  interpolate(t, times, values, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
function useSeconds() {
  return useSceneFrame() / 30;
}
function Stage({
  children,
  background = "#fff",
}: {
  children: ReactNode;
  background?: string;
}) {
  return (
    <AbsoluteFill
      style={{
        background,
        overflow: "hidden",
        fontFamily: sans,
        color: "#131516",
        lineHeight: 1,
      }}
    >
      {children}
    </AbsoluteFill>
  );
}

// 12_s01 · hold on the cropped word, then open the frame only in the final beat.
function OversizedWord() {
  const t = useSeconds();
  const ink = useId();
  const scale = at(t, [0, 1.73, 1.77, 1.8, 1.833], [1, 1, 0.958, 0.92, 0.912]);
  return (
    <Stage background="radial-gradient(ellipse at 54% 62%,#ecdee2 2%,transparent 47%),radial-gradient(ellipse at 11% 67%,#d6eafd,transparent 54%),radial-gradient(ellipse at 82% 86%,#cce4ff,transparent 51%),radial-gradient(ellipse at 68% 30%,#eaf0fd 12%,transparent 59%),#fdfefe">
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        style={{ overflow: "visible", transform: `scale(${scale})` }}
      >
        <defs>
          <linearGradient id={ink} x1="0" x2="1" y1=".75" y2=".5">
            <stop stopColor="#1276e4" offset=".27" />
            <stop stopColor="#579df4" offset=".59" />
            <stop stopColor="#acd2fc" offset="1" />
          </linearGradient>
        </defs>
        <text
          x="640"
          y="644"
          textAnchor="middle"
          fontFamily={sans}
          fontSize="822"
          fontWeight="400"
          letterSpacing="-35"
          fill={`url(#${ink})`}
          textLength="1454"
          lengthAdjust="spacingAndGlyphs"
        >
          Now
        </text>
      </svg>
    </Stage>
  );
}

// 13_s01 · one moving rail, with each card coming through the focal plane.
const queries = [
  "Which stores still need stock?",
  "Show returns by product line",
  "Find missing delivery dates",
  "Where are orders on hold?",
  "Which items sold out first?",
  "List all delayed shipments",
];

function QueryRail({ t }: { t: number }) {
  const track = at(
    t,
    [2.02, 2.45, 3, 3.3, 3.63, 3.9, 4.2, 4.37, 4.6],
    [389, 383, 380, 328, 190, 6, -199, -384, -675],
  );
  const arrive = 1 - ramp(t, 2.03, 2.63);
  const tilt = smooth(t, 3.75, 4.62);
  return (
    <AbsoluteFill
      style={{
        perspective: 1550,
        WebkitMaskImage: "linear-gradient(to right,black 82%,transparent 99%)",
      }}
    >
      {queries.map((text, i) => {
        const y = track + i * 191;
        const near =
          i === 0 ? 0 : smooth(t, 3.7, 4.05) * (1 - smooth(y, 30, 488));
        const approach = smooth(t, 4.335, 4.63);
        const z = near + approach;
        const start = [2.06, 3.12, 3.41, 3.65, 3.92, 4.14][i];
        const enter = smooth(t, start, start + 0.18);
        const reveal = ramp(t, start, start + (i === 0 ? 0.98 : 0.74));
        const magnify = 1 + 1.5 * arrive ** 4 + z * 0.45 + 0.9 * approach ** 2;
        const angle = (i === 0 ? 0.12 : -0.6) - tilt * 13;
        const shift = at(
          t,
          [2, 2.3, 2.8, 3.6, 4.35, 4.6],
          [220, 65, 0, 0, -79, 145],
        );
        const width = 933 - i * 17;
        return (
          <div
            key={text}
            style={{
              ...abs,
              top: y - 79 + 65 * (1 - enter),
              left: (1280 - width) / 2 + shift + near * 80,
              width,
              height: 158,
              borderRadius: 37,
              background: "white",
              display: "flex",
              alignItems: "center",
              paddingLeft: 70,
              boxSizing: "border-box",
              gap: 43,
              color: "#3b6058",
              zIndex: 10 - i,
              boxShadow: "-15px 30px 40px -8px #0004, -2px 2px 32px #0f1d2311",
              transform: `rotateZ(${angle}deg) rotateY(${tilt * 15}deg) scale(${magnify})`,
              filter: `blur(${8 * arrive ** 2 + near * 9 + approach * 14}px)`,
              opacity: i === 0 ? 1 : enter,
            }}
          >
            <svg
              width="56"
              height="56"
              viewBox="0 0 56 56"
              fill="none"
              stroke="#35534d"
              strokeWidth="3.8"
              style={{ flexShrink: 0 }}
            >
              <circle cx="22" cy="22" r="17.5" />
              <path d="M34 34L52 52" />
            </svg>
            <div
              style={{
                fontFamily: sans,
                fontSize: 47,
                fontWeight: 500,
                whiteSpace: "nowrap",
                letterSpacing: -1,
                backgroundImage:
                  "linear-gradient(90deg,#496d65,#839e97 65%,#c2cfc9)",
                ...fillText,
                WebkitMaskImage: `linear-gradient(90deg, black ${reveal * 102 - 26}%, transparent ${reveal * 102 + 14}%)`,
              }}
            >
              {text}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
}

function TimeRipples({ t }: { t: number }) {
  const hit = smooth(t, 7.22, 7.36);
  const exit = smooth(t, 8.39, 8.74);
  const size = at(
    t,
    [7.22, 7.31, 7.52, 8.4, 8.59, 8.73],
    [0.05, 0.8, 1, 1.32, 1.52, 4.7],
  );
  return (
    <>
      <AbsoluteFill
        style={{
          opacity: hit * (1 - smooth(t, 8.61, 8.74)),
          background: "#fafafa",
        }}
      >
        {[665, 480, 312, 164].map((radius, i) => (
          <div
            key={radius}
            style={{
              ...mid,
              width: 2 * radius,
              height: 2 * radius,
              borderRadius: "50%",
              transform: `translate(-50%,-50%) scale(${size}) rotate(${(t - 7.28) * (i % 2 ? 1 : -1) * 115 + i * 94}deg)`,
              background: `radial-gradient(circle at center,#fcfcfc 0%,#fcfcfc88 50%,transparent 72%),conic-gradient(from 8deg,#fefefe,#ebeced 18%,#bfc2c6 28%,#e5e6e7 44%,#fff 63%,#f9f9fa 81%,#dbdee1 87%,#fefefe 100%)`,
              boxShadow:
                "inset 7px 10px 23px #ffffff95,inset -10px 12px 37px -29px #2633485c,16px 45px 97px -44px #20283634",
            }}
          />
        ))}
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(ellipse at 50% 53%,#77808c,transparent 68%)",
            opacity: 0.55 * Math.sin(exit * Math.PI),
          }}
        />
      </AbsoluteFill>
      <div
        style={{
          ...mid,
          display: "flex",
          alignItems: "baseline",
          gap: 22,
          fontSize: 112,
          letterSpacing: -4,
          transform: `translate(-50%, -50%) translateX(${-98 * hit + 45 * exit}px) scale(${1 + 0.26 * (1 - smooth(t, 6.15, 6.78)) - 0.48 * exit})`,
          opacity: smooth(t, 6.1, 6.25),
        }}
      >
        <span
          style={{
            ...fillText,
            backgroundImage:
              hit > 0
                ? "linear-gradient(90deg,#9baba7,#477267)"
                : "linear-gradient(90deg,#9a9a9a,#171717)",
            fontSize: 112 - 26 * hit,
          }}
        >
          Less
        </span>
        {hit > 0 ? (
          <span style={{ color: "#142f34", opacity: hit }}>time</span>
        ) : null}
      </div>
    </>
  );
}

function QueryCascade() {
  const t = useSeconds();
  const retreat =
    1 - 0.18 * ramp(t, 0.96, 1.78) - 0.54 * ramp(t, 1.78, 2.06) ** 2;
  const focus = smooth(t, 4.59, 4.98);
  const shrink = smooth(t, 5.77, 6.15);
  const colorWave = at(t, [4.62, 4.82, 5.08, 5.77], [10, 49, 104, 152]);
  return (
    <Stage background="#fdfdfd">
      {t < 2.033 ? (
        <div
          style={{
            ...mid,
            display: "flex",
            paddingBlock: 100,
            fontSize: 98,
            letterSpacing: -4,
            transform: `translate(-50%,-50%) translateY(${-44 + 50 * smooth(t, 0.31, 0.49)}px) scale(${retreat})`,
            WebkitMaskImage: `linear-gradient(to right,#000 ${70 - 50 * ramp(t, 1, 2)}%,transparent ${111 - 44 * ramp(t, 1, 2)}%)`,
          }}
        >
          <span>So&nbsp;</span>
          {Array.from("many").map((letter, i) => {
            const fly = smooth(t, 0.626 + i * 0.078, 0.861 + i * 0.078);
            return (
              <span
                key={letter}
                style={{
                  opacity: Math.min(1, fly * 2.3),
                  transform: `translateY(${-81 * (1 - fly)}px)`,
                }}
              >
                {letter}
              </span>
            );
          })}
        </div>
      ) : null}
      {t >= 2.033 && t < 4.6 ? <QueryRail t={t} /> : null}
      {t >= 4.6 && t < 6.145 ? (
        <div
          style={{
            ...mid,
            fontSize: 131,
            letterSpacing: -3,
            ...fillText,
            backgroundImage: `linear-gradient(95deg,#597b74 ${colorWave - 56}%,#f5f9f8 ${colorWave}%,#71978e ${colorWave + 36}%)`,
            transform: `translate(-50%,-50%) translateX(${200 * (1 - focus)}px) rotate(${(focus - 1) * 27}deg) scale(${1.02 + 1.25 * (1 - focus) - 0.11 * smooth(t, 5, 5.75) - 0.48 * shrink})`,
            opacity: 1 - smooth(t, 6, 6.145),
            filter: `blur(${15 * (1 - focus) + 5 * shrink}px)`,
          }}
        >
          requests
        </div>
      ) : null}
      {t >= 6.1 ? <TimeRipples t={t} /> : null}
    </Stage>
  );
}

// 16_s03 · an editorial grid and four independent rows of sample identifiers.
const codes = [
  ["08.", "08.", -0.05, 0.2],
  ["#6.%", "314.", 0.35, 0.735],
  ["+%/2", "026.", 0.73, 1.1],
  ["59+", "61.", 1.12, 1.43],
] as const;
function ExposureDigits() {
  const t = useSeconds();
  const shift = smooth(t, 0.02, 0.42);
  const left = 840 - 77 * shift;
  const guide = [66 - 19 * shift, 595 - 44 * shift, 695 - 44 * shift];
  return (
    <Stage background="#fcfcfb">
      <svg width="1280" height="720" viewBox="0 0 1280 720">
        <g stroke="#c6d2cd" strokeDasharray="6 6" strokeWidth="1.4">
          {[319, 410].map((y) => (
            <path key={y} d={`M0 ${y}H860`} />
          ))}
          {guide.map((x) => (
            <path
              key={x}
              d={`M${x} 0V720`}
              opacity={x === guide[2] ? shift : 1}
            />
          ))}
        </g>
        {guide.map((x, i) => (
          <g key={x} opacity={i === 2 ? shift : 1}>
            {[319, 410].map((y) => (
              <rect
                key={y}
                x={x - 7.5}
                y={y - 7.5}
                width="15"
                height="15"
                fill="#b4c9c0"
              />
            ))}
          </g>
        ))}
        <text
          x={guide[0] + 25}
          y="386"
          fontSize="65"
          fontFamily={serif}
          fill="#141715"
          textLength="446"
          lengthAdjust="spacingAndGlyphs"
        >
          Exposed files
        </text>
        <g
          transform={`translate(${guide[1] + 50} 363) scale(${smooth(t, 0.097, 0.226)})`}
          stroke="black"
          strokeWidth="5"
          fill="none"
        >
          <circle r="28" />
          <ellipse rx="13" ry="28" />
          <path d="M-27 -9H27 M-27 9H27" />
        </g>
        <rect x={left} width="600" height="720" fill="#79c9af" />
        {codes.map(([before, after, start, finish], i) => {
          const progress = ramp(t, start, finish);
          return (
            <g
              key={after}
              transform={`translate(${left + 49 + (i % 2) * 92} ${143 + i * 182})`}
              opacity={smooth(t, -0.075 + i * 0.077, 0.092 + i * 0.077)}
              fill="#fff"
              fontSize="147"
              fontFamily={mono}
            >
              {Array.from(after).map((digit, j) => {
                const v = progress * after.length - j;
                return (
                  <text
                    key={j}
                    x={87 * j}
                    y="0"
                    opacity={1 - 0.58 * Math.sin(Math.PI * progress)}
                  >
                    {v > 0.51 ? digit : before[j]}
                  </text>
                );
              })}
            </g>
          );
        })}
      </svg>
    </Stage>
  );
}

// 19_s01 · interface layers and the central line travel on independent axes.
const panel: CSSProperties = {
  ...abs,
  background: "#fff",
  border: "1px solid #c8cccf",
  borderRadius: 12,
  boxShadow: "0 9px 28px #1d2c421c",
  boxSizing: "border-box",
  fontFamily: "Arial, sans-serif",
};
function Pointer({
  x,
  y,
  label,
  color = "#1677e9",
  flip = false,
  scale = 1,
}: {
  x: number;
  y: number;
  label: string;
  color?: string;
  flip?: boolean;
  scale?: number;
}) {
  return (
    <div
      style={{
        ...abs,
        left: x,
        top: y,
        transformOrigin: "0 0",
        transform: `scale(${scale})`,
        fontFamily: "Arial, sans-serif",
        fontSize: 17,
        fontWeight: 600,
        color: "white",
        whiteSpace: "nowrap",
      }}
    >
      <svg
        style={{
          ...abs,
          left: flip ? -25 : 0,
          top: 0,
          transform: flip ? "scaleX(-1)" : undefined,
        }}
        width="27"
        height="27"
        viewBox="0 0 27 27"
      >
        <path
          d="M2 2L24 10L15 14L11 24Z"
          fill={color}
          stroke="white"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
      <div
        style={{
          ...abs,
          top: 7,
          ...(flip ? { right: 22 } : { left: 22 }),
          borderRadius: 33,
          padding: "12px 18px",
          background: color,
          boxShadow: "0 3px 8px #0001",
        }}
      >
        {label}
      </div>
    </div>
  );
}

function MessageRows({ style }: { style: CSSProperties }) {
  return (
    <div style={{ ...panel, width: 327, padding: 8, ...style }}>
      {[
        "Missing item",
        "Account locked",
        "Delivery status",
        "Missing item",
        "Invoice copy",
      ].map((subject, i) => (
        <div
          key={i}
          style={{
            height: 65,
            display: "flex",
            alignItems: "center",
            paddingInline: 12,
            gap: 13,
            border: "1.5px solid #bfc3c7",
            borderRadius: 9,
            marginBottom: 4,
          }}
        >
          <svg width="37" height="37" viewBox="0 0 36 36">
            <rect width="36" height="36" rx="9" fill="#edf0f0" />
            <circle cx="18" cy="13" r="6" fill="#7f8789" />
            <path d="M6 29Q6 20 18 20T30 29Z" fill="#7f8789" />
          </svg>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>{subject}</div>
            <div style={{ fontSize: 11, marginTop: 5, color: "#697174" }}>
              {i % 2
                ? "Could you check the latest update?"
                : "I’m still waiting for a reply."}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

const folders = [
  ["Incoming", "M3 5H21V18H3Z M3 14H8L10 16H14L16 14H21"],
  ["Waiting", "M21 12A9 9 0 1 0 3 12A9 9 0 1 0 21 12M12 6V12L16 14"],
  ["Closed", "M21 12A9 9 0 1 0 3 12A9 9 0 1 0 21 12M8 12L11 15L17 8"],
  ["Folders", "M2 6H10L13 9H22V19H2Z"],
  ["Views", "M6 9L12 15L18 9"],
];
function QueueCard({ t }: { t: number }) {
  const fly = smooth(t, 1.55, 1.805);
  const count = Math.floor(86 + t * 41);
  return (
    <div
      style={{
        ...abs,
        top: 37 - 41 * smooth(t, 0, 0.62) - 478 * fly,
        left: 237 - 44 * smooth(t, 0, 0.62) - 523 * fly,
        width: 304,
        height: 246,
        transform: `scale(${1 + fly * 1.85 + 0.08 * smooth(t, 0, 0.65)})`,
        filter: `blur(${fly * 5}px)`,
      }}
    >
      <div
        style={{
          ...panel,
          inset: 0,
          border: "none",
          padding: "23px 10px",
          boxShadow: "0 7px 36px #1e1f2236",
        }}
      >
        {folders.map(([label, path], i) => (
          <div
            key={label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              height: 39,
              paddingInline: 17,
              background: i === 0 ? "#f9e5e3" : "transparent",
              color: i === 0 ? "#b13231" : "#2c2d30",
              borderRadius: 7,
              fontSize: 17,
              fontWeight: i === 0 || i === 3 ? 600 : 400,
            }}
          >
            <svg
              width="25"
              height="25"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.7"
              fill={i === 3 ? "#888" : "none"}
            >
              <path d={path} />
            </svg>
            {label}
            {i === 0 ? (
              <span style={{ marginLeft: "auto", fontSize: 16 }}>{count}</span>
            ) : null}
          </div>
        ))}
      </div>
      <Pointer
        x={234 + 6 * Math.sin(t * 4)}
        y={161 + 8 * Math.cos(t * 5)}
        label="Ops"
      />
    </div>
  );
}

function CaseWindows({ t }: { t: number }) {
  const fly = smooth(t, 1.535, 2.13);
  const drift = ramp(t, 0.1, 1.4);
  const zoom = smooth(t, 2.78, 3.38);
  return (
    <AbsoluteFill
      style={{
        transform: `scale(${1 + 0.025 * drift + 0.16 * fly + 0.6 * zoom})`,
        opacity: 1 - 0.2 * fly,
      }}
    >
      <div
        style={{
          ...panel,
          top: -60,
          left: 111,
          width: 393,
          height: 345,
          boxShadow: "none",
          background: "linear-gradient(white,#fefefe)",
        }}
      />
      <MessageRows
        style={{
          right: 32 - 35 * fly,
          top: -32,
          opacity: 0.63,
          transform: "scale(.8)",
          transformOrigin: "top right",
          WebkitMaskImage: "linear-gradient(transparent 10%,#000 96%)",
        }}
      />
      <MessageRows
        style={{
          left: 21 - 62 * fly,
          top: 494 + 15 * drift,
          opacity: 0.79,
          WebkitMaskImage: "linear-gradient(black 10%,transparent 69%)",
        }}
      />
      <div
        style={{
          ...abs,
          left: 684 + 70 * fly,
          top: 424 + 26 * drift + 55 * fly,
          width: 425,
          height: 333,
        }}
      >
        <div
          style={{
            ...panel,
            inset: "0 -21px -12px 41px",
            boxShadow: "none",
            border: "2px solid #b8bec3",
          }}
        >
          <div
            style={{
              ...abs,
              right: 55,
              top: 28,
              padding: 14,
              borderRadius: 15,
              background: "#eff0f1",
            }}
          >
            <div
              style={{
                width: 39,
                height: 39,
                borderRadius: "50%",
                border: "6px dotted #30373b",
                transform: `rotate(${t * 165}deg)`,
              }}
            />
          </div>
        </div>
        <div
          style={{
            ...panel,
            top: 104,
            left: 143,
            width: 367,
            height: 255,
            background:
              "repeating-linear-gradient(white 0px 9px,#ebeced 10px 11px)",
          }}
        />
        <div
          style={{ ...panel, top: 48, width: 321, height: 297, padding: 16 }}
        >
          <div style={{ display: "flex", gap: 5 }}>
            {["#e49787", "#efca72", "#a8d392"].map((c) => (
              <div
                key={c}
                style={{ background: c, width: 6, height: 6, borderRadius: 8 }}
              />
            ))}
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 17 }}>
            {[5, 9, 7].map((n) => (
              <div key={n} style={{ width: 84 }}>
                {Array.from({ length: n }, (_, j) => (
                  <div
                    key={j}
                    style={{
                      width: 78 - ((j * 11) % 27),
                      height: 6,
                      borderRadius: 2,
                      background: j ? "#ecedef" : "#ccced0",
                      marginBottom: 6,
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            ...panel,
            top: 122 + 132 * fly,
            left: -196,
            width: 317,
            height: 211,
            border: "none",
            opacity: 0.8,
          }}
        >
          <div
            style={{
              ...abs,
              top: 0,
              left: 35,
              whiteSpace: "nowrap",
              fontSize: 15,
              background: "linear-gradient(115deg,#d7d7d7,#686d70)",
              padding: "13px 30px",
              borderRadius: 50,
              color: "#fff",
            }}
          >
            Open requests{" "}
            <span
              style={{
                ...abs,
                top: -9,
                right: 4,
                borderRadius: 8,
                background: "#de3333",
                padding: "4px 10px",
                fontSize: 10,
                fontWeight: 700,
              }}
            >
              NEW
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "end",
              gap: 17,
              margin: "58px 40px 0",
              height: 129,
            }}
          >
            {[23, 31, 16, 29, 64, 111].map((height, i) => (
              <div
                key={i}
                style={{
                  width: 23,
                  height,
                  background: "linear-gradient(#c8c9ca,#242526)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
      <Pointer
        x={1030 - 24 * drift + 444 * fly}
        y={196 + 18 * drift - 119 * fly}
        label="Desk"
        scale={0.79 + fly}
        flip
      />
      {t < 0.36 ? (
        <Pointer x={110 - 100 * t} y={685 + 166 * t} label="Help" />
      ) : null}
      <QueueCard t={t} />
    </AbsoluteFill>
  );
}

// Explicit letter advances keep the last push centred on the counter of the "o".
const investigation = "Trace the root cause... again?";
function TypedQuestion({ t }: { t: number }) {
  const typed = Math.floor(
    at(
      t,
      [1.632, 1.8, 2, 2.2, 2.27, 2.46],
      [0, 6, 13, 20, 23, investigation.length],
    ),
  );
  const advance = (c: string) =>
    91 *
    (" ilt.".includes(c)
      ? 0.244
      : c === "r"
        ? 0.32
        : "T?".includes(c)
          ? 0.56
          : "sc".includes(c)
            ? 0.482
            : 0.518);
  const offsets = [0];
  for (const c of investigation)
    offsets.push(offsets[offsets.length - 1] + advance(c));
  const target = investigation.indexOf("o");
  const centerOfO = offsets[target] + 91 * 0.278;
  const pan = smooth(t, 3.06, 3.335);
  const zoom = at(
    t,
    [
      1.63, 1.82, 2.09, 2.27, 2.65, 2.94, 3.13, 3.167, 3.2, 3.233, 3.267, 3.3,
      3.333, 3.367,
    ],
    [
      0.42, 0.69, 0.946, 1, 1.02, 1.07, 1.3, 1.94, 2.97, 4.26, 6.31, 10.5,
      19.65, 23.5,
    ],
  );
  const x = at(t, [1.62, 1.8, 2, 2.2, 2.47], [589, 449, 407, 521, 640]);
  const pivot = (offsets[typed] / 2) * (1 - pan) + centerOfO * pan;
  return (
    <svg
      width="1280"
      height="720"
      viewBox="0 0 1280 720"
      style={{
        ...abs,
        inset: 0,
        filter: `blur(${0.31 * Math.max(0, zoom - 2)}px)`,
      }}
    >
      <g
        transform={`translate(${x} ${360 + 39 * smooth(t, 1.62, 2.065) - 40 * pan}) scale(${zoom}) translate(${-pivot} 24)`}
      >
        <text
          fontFamily="Arial, sans-serif"
          fontSize="91"
          fill="#0a0a0a"
          x={offsets.slice(0, typed).join(" ")}
        >
          {investigation.slice(0, typed)}
        </text>
        {t < 2.14 || (t > 2.71 && t < 2.93) ? (
          <rect x={offsets[typed] + 4} y="-69" width="5.5" height="80" />
        ) : null}
      </g>
    </svg>
  );
}

function RepeatInvestigation() {
  const t = useSeconds();
  const line =
    t < 0.746
      ? "One more alert"
      : t < 0.86
        ? "One more"
        : t < 0.99
          ? "One"
          : "";
  const selected = " · New".slice(0, Math.ceil(6 * (1 - ramp(t, 0, 0.102))));
  return (
    <Stage background="#fefefe">
      <CaseWindows t={t} />
      {t < 1.63 ? (
        <div
          style={{
            ...mid,
            top: 368,
            left: at(t, [0, 0.25, 0.69, 0.99], [520, 521, 640, 620]),
            fontFamily: "Arial, sans-serif",
            fontSize: 48,
            letterSpacing: -1.55,
            color: "#0a0a0a",
          }}
        >
          {line}
          <span style={{ background: "#195cca", color: "white" }}>
            {selected}
          </span>
          {t < 0.17 || (t > 0.85 && t < 1.12) ? (
            <span
              style={{
                ...abs,
                left: "100%",
                height: 43,
                top: 3,
                borderRight: "4px solid currentColor",
              }}
            />
          ) : null}
        </div>
      ) : (
        <TypedQuestion t={t} />
      )}
    </Stage>
  );
}

// 10_s01 · each quadrant owns its cuts; only the opening flash is synchronous.
const cell: CSSProperties = {
  width: 580,
  height: 342,
  position: "relative",
  overflow: "hidden",
  background: "#fff",
};
const steps = ["Receive", "Prepare", "Pack", "Dispatch", "Inspect"];
const cases = [
  "Restock list",
  "Check count",
  "Missing item",
  "Arrival date",
  "Open order",
  "New label",
  "Pick list",
  "Return note",
  "Item code",
  "Lost parcel",
];

function QueueTable({ t }: { t: number }) {
  return (
    <div
      style={{
        ...panel,
        width: 328,
        height: 176,
        overflow: "hidden",
        borderRadius: 7,
        fontSize: 7,
      }}
    >
      <div
        style={{
          height: 15,
          paddingInline: 10,
          display: "flex",
          alignItems: "center",
          background: "#e2e6ea",
          color: "#38465b",
          fontWeight: 700,
        }}
      >
        Daily queue
      </div>
      {cases.map((name, i) => (
        <div
          key={name}
          style={{
            height: 15,
            display: "grid",
            alignItems: "center",
            gridTemplateColumns: "49px 93px 67px 61px 1fr",
            paddingInline: 8,
            color: "#424757",
            background:
              i === Math.floor(t * 7) % 10
                ? "#e7f1fc"
                : i % 2
                  ? "#f5f8fa"
                  : "white",
          }}
        >
          <span>#{1805 + i}</span>
          <b>{name}</b>
          <span style={{ color: "#317fa2" }}>
            {i % 3 ? "Pending" : "On hold"}
          </span>
          <span>{i % 2 ? "Support" : "Warehouse"}</span>
          <span>
            {[0, 1, 2].map((k) => (
              <span
                key={k}
                style={{
                  display: "inline-block",
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: ["#9eb0bf", "#282d45", "#e8c47d"][(k + i) % 3],
                  marginLeft: -1,
                }}
              />
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}

function ChartPanel({ t }: { t: number }) {
  const end = at(
    t,
    [1.05, 1.18, 1.66, 1.97, 2.33, 2.91],
    [14, 24, 33, 37, 40, 42],
  );
  const ys = Array.from(
    { length: 44 },
    (_, i) =>
      61 -
      i * 0.7 +
      Math.sin(i * 1.75) * 10 +
      Math.sin(i * 0.51) * 9 +
      Math.max(0, 96 - Math.abs(i - 29) * 4.4),
  );
  return (
    <div
      style={{
        ...panel,
        width: 272,
        height: 177,
        overflow: "hidden",
        borderRadius: 6,
      }}
    >
      <svg viewBox="0 0 272 177" width="272" height="177">
        <rect width="272" height="13" fill="#e4e9ed" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={7 + i * 6} cy="6" r="1.8" fill="#a4a8ba" />
        ))}
        {[30, 66, 102, 138].map((y) => (
          <path key={y} d={`M0 ${y}h272`} stroke="#f0f2f5" />
        ))}
        {ys.map((y, i) => {
          const y0 = ys[Math.max(0, i - 1)];
          const color = y0 < y ? "#c6687c" : "#328c81";
          return (
            <g
              key={i}
              transform={`translate(${7 + i * 5.45} 0)`}
              stroke={color}
              opacity={i < end ? 1 : 0}
            >
              <path
                d={`M0 ${Math.min(y, y0) - 7}V${Math.max(y, y0) + 10}`}
                strokeWidth=".6"
              />
              <path d={`M0 ${y0}V${y}`} strokeWidth="3.25" />
            </g>
          );
        })}
        <rect
          x={end * 5.45 + 6}
          y={ys[Math.floor(end)] - 4}
          width="27"
          height="9"
          fill="#268c72"
          rx="2"
        />
      </svg>
    </div>
  );
}

function DataDesk({ t }: { t: number }) {
  const flash = t === 0;
  const change = smooth(t, 2.24, 2.57);
  const title = ["At", "the", "desk"];
  if (!flash && t < 1.04)
    return (
      <div style={cell}>
        <svg width="580" height="342">
          {Array.from({ length: 57 }, (_, i) => {
            const h =
              3 +
              Math.floor(
                19 * (0.5 + 0.5 * Math.sin(i * 1.4)) * Math.cos(i * 0.16) ** 2,
              );
            const x = i < 25 ? i * 5 : 578 - (56 - i) * 4.6;
            const y =
              35 + Math.abs(x - 286) * 0.8 - 60 * Math.sin(i * 0.18 + t * 0.55);
            return (
              <path
                key={i}
                d={`M${x} ${y - 8 * h}v${h * 9}`}
                stroke="#c7c9cc"
                strokeWidth="3"
                strokeDasharray="3 5"
              />
            );
          })}
        </svg>
        <div
          style={{
            ...abs,
            left: 154,
            top: 151,
            display: "flex",
            gap: 14,
            fontFamily: "Arial, sans-serif",
            fontSize: 47,
            fontWeight: 700,
            letterSpacing: -1.5,
          }}
        >
          {title.map((word, i) => {
            const start = [0.015, 0.155, 0.255][i];
            return (
              <span
                key={word}
                style={{
                  opacity: t >= start ? 1 : 0,
                  color: t < start + 0.115 ? "#a98bdf" : "black",
                  transform: `translateY(${17 * (1 - smooth(t, start, start + 0.108))}px)`,
                }}
              >
                {word}
              </span>
            );
          })}
        </div>
      </div>
    );
  return (
    <div
      style={{
        ...cell,
        background:
          "linear-gradient(182deg,#ffffff 7%,#edf4ff 42%,#96c4ff 100%)",
      }}
    >
      <div
        style={{
          ...abs,
          left: 429 - change * 22,
          top: 26 + change * 187,
          width: 210,
          height: 150,
          background: "#151932",
          boxShadow: "0 6px 6px #69819b35",
        }}
      >
        <svg width="190" height="150">
          {Array.from({ length: 35 }, (_, i) => (
            <ellipse
              key={i}
              rx={53 - i * 0.93}
              ry={13 + i * 0.32}
              cx="76"
              cy="74"
              transform={`rotate(${i * 47 + t * 6} 76 74)`}
              fill="none"
              stroke={i % 3 ? "#6095dd" : "#24dfac"}
              opacity=".45"
              strokeWidth=".48"
            />
          ))}
          <circle cx="76" cy="74" r="7" fill="#76e1c1" opacity=".75" />
        </svg>
      </div>
      <div
        style={{
          ...abs,
          top: 167 - change * 214,
          left: 479 - 75 * change,
          width: 145,
          background: "white",
          height: 134,
          borderRadius: 4,
          padding: 9,
        }}
      >
        {cases.slice(0, 3).map((name, i) => (
          <div key={name} style={{ display: "flex", marginBottom: 8, gap: 5 }}>
            <div
              style={{
                width: 13,
                height: 13,
                borderRadius: 15,
                background: ["#bd852a", "#505e75", "#789bb4"][i],
              }}
            />
            <div style={{ fontSize: 8, color: "#515968", lineHeight: 1.3 }}>
              <b>{name}</b>
              <br />
              Waiting for feedback
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          ...panel,
          top: 181 + 19 * change,
          left: 65 + Math.sin(t * 4) * 17,
          padding: 8,
          borderRadius: 8,
        }}
      >
        <div
          style={{
            width: 20,
            height: 20,
            borderRadius: "50%",
            background:
              "repeating-linear-gradient(45deg,#124844 0 3px,#56c7cb 3px 5px)",
          }}
        />
      </div>
      <div
        style={{
          ...abs,
          left: -31 - change * 190,
          top: -24 - change * 123,
          transform: "scale(.84)",
          transformOrigin: "top left",
        }}
      >
        <QueueTable t={t} />
      </div>
      <div
        style={{
          ...abs,
          top: 49 + change * 32,
          left: 213 - 57 * change,
          opacity: smooth(t, 1.14, 1.27),
          fontFamily: "Arial, sans-serif",
          fontSize: 17,
          background: "#e4e8eb",
          color: "#9aa0aa",
          padding: "9px 41px 12px 13px",
          borderRadius: 7,
        }}
      >
        {change > 0.35 ? "Loading cases…" : "Checking reports…"}
      </div>
      <div style={{ ...abs, left: 147 - 268 * change, top: 89 - 125 * change }}>
        <ChartPanel t={t} />
      </div>
      {change > 0 ? (
        <div
          style={{ ...abs, left: 268 - 140 * change, top: 97, opacity: change }}
        >
          <QueueTable t={t} />
        </div>
      ) : null}
      <svg
        width="21"
        height="23"
        style={{
          ...abs,
          left: 354 - 160 * change + Math.cos(t * 5) * 20,
          top: 186 + Math.sin(t * 7) * 30 - 36 * change,
        }}
      >
        <path
          d="M2 1L18 13L10 14L6 21Z"
          fill="#77ade6"
          stroke="#fff"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
function ReviewLog({ t }: { t: number }) {
  const opened = smooth(t, 0.22, 0.77);
  const details = smooth(t, 1.39, 1.59);
  const px = 455 - 211 * opened;
  const done = t > 2.66;
  return (
    <div style={cell}>
      <div
        style={{
          ...abs,
          left: 20,
          top: 132,
          fontSize: 18,
          lineHeight: 1.8,
          fontFamily: "Arial, sans-serif",
          color: "#76767d",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {done
            ? "Check complete"
            : t > 1.25
              ? "Sorting cases"
              : "Finding matches"}
          {done ? (
            <span style={{ color: "#9aac5c" }}>✓</span>
          ) : (
            <span
              style={{
                width: 11,
                height: 11,
                border: "1px solid #888",
                borderRightColor: "transparent",
                borderRadius: 15,
                transform: `rotate(${t * 340}deg)`,
              }}
            />
          )}
        </div>
        {["Queue loaded", "Notes grouped", "Review pending"].map((step, i) => (
          <div
            key={step}
            style={{
              display: "flex",
              gap: 5,
              color: ["#9f9fa7", "#70b28b", "#bc7887"][i],
              fontSize: 14,
              marginLeft: 15 + 14 * i,
              opacity: smooth(t, [0.02, 1.25, 2.55][i], [0.23, 1.5, 2.84][i]),
            }}
          >
            <span
              style={{
                width: 13,
                height: 12,
                borderLeft: "1px solid #c7c9c9",
                borderBottom: "1px solid #c7c9c9",
              }}
            />
            {step}
          </div>
        ))}
      </div>
      <div
        style={{
          ...abs,
          left: px,
          width: 420,
          height: 342,
          overflow: "hidden",
          background: "#14783e",
        }}
      >
        {Array.from({ length: 6 }, (_, i) => (
          <div
            key={i}
            style={{
              ...abs,
              top: Math.floor((t * 4 + i * 5) % 3) * 15,
              left: 28 + ((i * 83 + Math.floor(t * 9) * 16) % 352),
              width: 15,
              height: 15,
              background: "#fff",
              opacity: i % 4 ? 0.96 : 0.4,
            }}
          />
        ))}
        <div
          style={{
            ...abs,
            top: 37,
            left: 30,
            width: 292,
            height: 316,
            padding: 18,
            background: "#fff",
            borderRadius: "14px 14px 0 0",
            color: "#313131",
            fontFamily: "Arial, sans-serif",
            fontSize: 10,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              ...abs,
              inset: 15,
              transform: `translateX(${280 * details}px)`,
            }}
          >
            <div style={{ margin: "0 0 12px", color: "#82888b" }}>
              Find a request
            </div>
            {cases.map((entry, i) => (
              <div
                key={entry}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  marginBottom: 12,
                  opacity: smooth(t, 0.37 + 0.045 * i, 0.51 + 0.045 * i),
                }}
              >
                <span
                  style={{
                    display: "block",
                    width: 9,
                    height: 9,
                    background: i < 4 ? "#bba1dc" : "#8bb9b0",
                    borderRadius: 3,
                  }}
                />
                {entry} · {i % 2 ? "Waiting for notes" : "Ready to review"}
              </div>
            ))}
          </div>
          <div
            style={{
              ...abs,
              top: 24,
              left: 24 - 316 * (1 - details),
              width: 265,
              lineHeight: 1.4,
            }}
          >
            <b>Reconcile inventory counts</b>
            <p>Match each shipment to an open request.</p>
            {["Compare the last two entries", "Check the warehouse report"].map(
              (heading, i) => (
                <div key={heading} style={{ marginTop: 19 }}>
                  <b>{heading}</b>
                  <div
                    style={{
                      marginTop: 8,
                      padding: 11,
                      background: "#f3f3f3",
                      fontFamily: mono,
                      fontSize: 8,
                      lineHeight: 1.5,
                      color: "#804f66",
                    }}
                  >
                    <div>row_id = {290 + i}</div>
                    <div style={{ color: "#365869" }}>state = "pending"</div>
                    <div>items = [12, 18, 26]</div>
                  </div>
                </div>
              ),
            )}
          </div>
          <div
            style={{
              ...abs,
              inset: 0,
              background: "linear-gradient(155deg,#fff,#eedf9b 65%,#fff)",
              opacity: 0.86 * (1 - smooth(t, 0.4, 0.86)),
            }}
          />
        </div>
        {t < 0.29
          ? ["Pick", "Count", "Restock"].map((s, i) => (
              <div
                key={s}
                style={{
                  ...abs,
                  top: 76 + i * 22,
                  left: 42 + i * 33,
                  fontSize: 10,
                  background: ["#a7ac57", "#dd918d", "#e0ad7c"][i],
                  borderRadius: 30,
                  padding: "4px 10px",
                  opacity: 1 - smooth(t, 0.08, 0.28),
                  color: "white",
                }}
              >
                {s}
              </div>
            ))
          : null}
        {t > 1.15 ? (
          <Pointer
            x={143 + 30 * Math.sin(t * 5)}
            y={253 + 45 * Math.cos(t * 7)}
            label="Stock"
            color={t > 2.57 ? "#171b1b" : t > 1.65 ? "#377b65" : "#aba921"}
            scale={0.6}
          />
        ) : null}
        {t > 1.31 ? (
          <Pointer
            x={204 + 37 * Math.cos(t * 5)}
            y={20 + 143 * smooth(t, 1.35, 2.1)}
            label="Ops"
            color={t > 2.57 ? "#171b1b" : t > 1.9 ? "#377b65" : "#aba921"}
            scale={0.6}
            flip
          />
        ) : null}
      </div>
    </div>
  );
}

function MachineBay({ t, phase }: { t: number; phase: number }) {
  const id = useId();
  const metal = `url(#${id}-metal)`;
  const amber = phase === 1;
  const scan = phase === 2;
  const arm = amber ? "#f58628" : "#ecf0ed";
  const steel = amber ? "#77361d" : "#7c989c";
  const u = Math.sin(t * 4);
  return (
    <svg width="290" height="342" viewBox="0 0 290 342">
      <defs>
        <linearGradient id={`${id}-metal`}>
          <stop stopColor="#182837" />
          <stop offset=".24" stopColor="#76838e" />
          <stop offset=".45" stopColor="#d1d5cd" />
          <stop offset=".65" stopColor="#697a89" />
          <stop offset="1" stopColor="#182028" />
        </linearGradient>
        <linearGradient id={`${id}-bay`} x2=".36" y2="1">
          <stop stopColor={scan ? "#345061" : "#483930"} />
          <stop offset=".46" stopColor={scan ? "#708b92" : "#d8d1c9"} />
          <stop offset="1" stopColor="#121c26" />
        </linearGradient>
      </defs>
      <rect width="290" height="342" fill={`url(#${id}-bay)`} />
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i} opacity=".67">
          <rect
            x={i * 34 - 11}
            width={i % 2 ? 14 : 9}
            height="342"
            fill={metal}
          />
          <path
            d={`M0 ${i * 50}L290 ${i * 49 - 27}`}
            stroke="#43505a"
            strokeWidth="8"
          />
        </g>
      ))}
      {[32, 144, 256].map((x) => (
        <g key={x} transform={`translate(${x} 24)`}>
          <rect
            x="-34"
            y="-10"
            width="68"
            height="20"
            rx="5"
            fill="#fff6d2"
            opacity=".53"
          />
          <rect x="-27" y="-5" width="54" height="10" rx="2" fill="#fff9e7" />
        </g>
      ))}
      <path d="M61 182H141L283 342H-36Z" fill="#303540" />
      {Array.from({ length: 16 }, (_, i) => {
        const p = ((i + t * 3) % 16) / 16;
        return (
          <path
            key={i}
            d={`M${62 - 108 * p} ${184 + 160 * p} h${80 + 249 * p}`}
            stroke="#a8a79f"
            strokeWidth={1 + 6 * p}
            opacity=".8"
          />
        );
      })}
      {scan ? (
        <g>
          <path
            d="M106 26L202 12L290 56V282L204 318L88 286V85Z"
            fill="#1c2731"
          />
          <path d="M106 26L202 12L180 104L88 85Z" fill="#354858" />
          <path d="M202 12L290 44V109L180 104Z" fill="#283746" />
          <path d="M187 119H302V231H187Z" fill="#060b12" />
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={202 + i * 36}
              y="122"
              width="27"
              height="52"
              fill={metal}
            />
          ))}
          <rect
            x="187"
            y={174 + 8 * u}
            width="126"
            height="11"
            fill="#ef3046"
            opacity=".46"
          />
          <rect x="187" y={178 + 8 * u} width="126" height="3" fill="#ffd5db" />
          <circle cx="110" cy="133" r="4" fill="#35dd95" />
          <path d="M65 270L207 242L285 276L171 315L65 298Z" fill="#586b76" />
          <path d="M65 270L171 290L285 276L171 315L65 298Z" fill="#212f3d" />
          {[118, 145, 172].map((x) => (
            <circle
              key={x}
              cx={x}
              cy="222"
              r="7"
              stroke={metal}
              strokeWidth="3"
              fill="#14212c"
            />
          ))}
        </g>
      ) : (
        [1, 0].map((i) => {
          const w = i ? 59 : 133 + 26 * u;
          const h = i ? 144 : 171 + 12 * Math.cos(3 * t);
          const elbowX = i ? 79 : 188 - 9 * u;
          const elbowY = i ? 98 : 65;
          const base = i ? -24 : 275;
          const path = `M${base} 260L${elbowX} ${elbowY} L${w} ${h}`;
          return (
            <g key={i} opacity={i ? 0.83 : 1}>
              <path
                d={path}
                fill="none"
                stroke="#232a2e"
                strokeWidth="52"
                strokeLinejoin="round"
              />
              <path
                d={path}
                fill="none"
                stroke={steel}
                strokeWidth="45"
                strokeLinejoin="round"
              />
              <path
                d={path}
                fill="none"
                stroke={arm}
                strokeWidth="33"
                strokeLinejoin="round"
              />
              <path
                d={path}
                fill="none"
                stroke="#fffcdf"
                strokeOpacity=".42"
                strokeWidth="6"
                strokeLinejoin="round"
                transform="translate(-7 -4)"
              />
              <circle
                cx={elbowX}
                cy={elbowY}
                r="32"
                fill={steel}
                stroke={arm}
                strokeWidth="5"
              />
              <circle cx={elbowX} cy={elbowY} r="17" fill={metal} />
              <g transform={`translate(${w} ${h}) rotate(${7 * u})`}>
                <rect
                  x="-48"
                  y="55"
                  width="96"
                  height="73"
                  fill={amber ? "#354550" : "#c89665"}
                />
                <path
                  d="M-48 55L-35 42H57L48 55Z"
                  fill={amber ? "#9aafb8" : "#f4d9a8"}
                />
                <path
                  d="M48 55L57 42V109L48 128Z"
                  fill={amber ? "#111f2d" : "#805334"}
                />
                <path
                  d="M-45 60H44M0 57V127"
                  stroke="#fff6cf"
                  strokeWidth="5"
                  opacity=".45"
                />
                <path
                  d="M-51 77V32L-16 22L0 4L14 22L51 32V77"
                  fill="none"
                  stroke="#1b272c"
                  strokeWidth="12"
                />
                <rect x="-17" y="-8" width="34" height="40" fill={metal} />
                <circle r="23" fill={arm} stroke={steel} strokeWidth="6" />
              </g>
            </g>
          );
        })
      )}
    </svg>
  );
}

function AssemblyLine({ t }: { t: number }) {
  const idx = t < 1.722 ? 2 : t < 2.556 ? 3 : 4;
  const offset = 2 + smooth(t, 1.615, 1.785) + smooth(t, 2.458, 2.635);
  return (
    <div style={{ ...cell, display: "flex" }}>
      <svg width="290" height="342" viewBox="0 0 290 342">
        <path
          d="M44 159L58 173L44 187"
          stroke="#a3cac2"
          fill="none"
          strokeWidth="4"
        />
        {steps.map((name, i) => {
          const d = i - offset;
          return (
            <g
              key={name}
              transform={`translate(${83 - d * d * 4} ${187 + d * 54}) rotate(${d * 8})`}
            >
              <text
                fontSize="41"
                fontFamily={serif}
                letterSpacing="-1.6"
                fill={i === idx ? "#18191b" : "#c8c8c8"}
              >
                {name}
              </text>
              {i === idx ? (
                <path d="M-8 -34v5M-8 0v5" stroke="#86c4af" strokeWidth="5" />
              ) : null}
            </g>
          );
        })}
      </svg>
      <MachineBay t={t} phase={idx - 2} />
    </div>
  );
}

function WaitClock({ t }: { t: number }) {
  const clock = t > 1.51 || t === 0;
  const label =
    t === 0
      ? "Time in queue"
      : t < 1.6
        ? "Still"
        : t < 2.1
          ? "Still waiting"
          : "Still waiting for parts";
  const shown =
    t < 3
      ? label
      : ["Costs", "keep", "rising"].map((word, i) => {
          const lift = smooth(t, 3 + 0.078 * i, 3.154 + 0.078 * i);
          const old = ["Still", "waiting", "for parts"][i];
          const width = [66, 108, 103][i] * (1 - lift) + [76, 67, 85][i] * lift;
          return (
            <span
              key={word}
              style={{
                position: "relative",
                display: "inline-block",
                overflow: "hidden",
                width,
                height: 44,
                marginInline: 3,
                whiteSpace: "nowrap",
              }}
            >
              <span
                style={{
                  ...abs,
                  inset: 0,
                  transform: `translateY(${-44 * lift}px)`,
                }}
              >
                {old}
              </span>
              <span
                style={{
                  ...abs,
                  inset: 0,
                  transform: `translateY(${44 * (1 - lift)}px)`,
                }}
              >
                {word}
              </span>
            </span>
          );
        });
  return (
    <div style={{ ...cell, fontFamily: serif }}>
      {clock ? (
        <div
          style={{
            ...abs,
            top: 195,
            left: 84,
            width: 401,
            height: 401,
            border: "10px solid #dfddcd",
            borderRadius: "50%",
            boxSizing: "border-box",
          }}
        >
          {[t * 270, t * 31 - 66].map((angle, i) => (
            <div
              key={i}
              style={{
                ...abs,
                bottom: "50%",
                left: "50%",
                width: 7,
                height: i ? 140 : 177,
                background: "#d4d5c8",
                transformOrigin: "50% 100%",
                transform: `rotate(${angle}deg)`,
              }}
            />
          ))}
        </div>
      ) : (
        <>
          <svg width="580" height="342" viewBox="0 0 580 342">
            <path
              d="M166 0V342M410 0V342M0 108H580M0 146H580M0 185H580"
              stroke="#d6dad7"
              strokeDasharray="2 4"
            />
            {[166, 410].map((x) => (
              <path
                key={x}
                d={`M${x} 141v6m0 31v6`}
                stroke="#c9d0cb"
                strokeWidth="5"
              />
            ))}
            <g transform={`translate(290 300) rotate(${t * 12})`}>
              {Array.from({ length: 35 }, (_, i) => {
                const y = -102 + 6 * i;
                const x = Math.sqrt(107 ** 2 - y * y);
                const start = x * (0.4 * Math.cos(i * 0.56 + 1.1) + 0.23);
                return (
                  <path
                    key={i}
                    d={`M${-x} ${y}h${x * (0.28 + 0.25 * Math.sin(i * 0.27))} M${start} ${y}H${x}`}
                    stroke="#91c9b7"
                    strokeWidth="4"
                    strokeDasharray="4 2"
                  />
                );
              })}
            </g>
          </svg>
          <div
            style={{
              ...abs,
              top: 114,
              left: 0,
              width: "100%",
              textAlign: "center",
              fontSize: 29,
              lineHeight: 1.1,
              letterSpacing: -1.1,
            }}
          >
            <span style={{ opacity: smooth(t, 0, 0.24) }}>Parts</span>{" "}
            <span style={{ opacity: smooth(t, 0.16, 0.4) }}>on order</span>
            <div style={{ opacity: smooth(t, 0.3, 0.68) }}>in transit</div>
          </div>
        </>
      )}
      <AbsoluteFill
        style={{
          background: clock
            ? "radial-gradient(90% 32% at 50% 103%,#a6e6d7,transparent)"
            : "linear-gradient(transparent 75%,white)",
        }}
      />
      {clock ? (
        <div
          style={{
            ...abs,
            top: 143,
            width: "100%",
            textAlign: "center",
            fontSize: 34,
            letterSpacing: -1.5,
          }}
        >
          {shown}
        </div>
      ) : null}
    </div>
  );
}

function ReviewMosaic() {
  const t = useSeconds();
  return (
    <Stage background="#fcfcfb">
      <div
        style={{
          ...mid,
          width: 1160,
          height: 684,
          display: "grid",
          gridTemplateColumns: "580px 580px",
          gridTemplateRows: "342px 342px",
          border: "3px solid #356cb8",
          borderRadius: 32,
          overflow: "hidden",
          whiteSpace: "normal",
        }}
      >
        <DataDesk t={t} />
        {t === 0 ? (
          <div
            style={{
              ...cell,
              textAlign: "center",
              paddingTop: 70,
              boxSizing: "border-box",
              background:
                "radial-gradient(85% 67% at 44% 123%, #a3cb74,transparent),linear-gradient(transparent 43%,#f5e6a4)",
            }}
          >
            <div style={{ fontSize: 30 }}>Cases in review</div>
            <div
              style={{
                fontSize: 109,
                fontWeight: 700,
                color: "#419269",
                letterSpacing: -5,
              }}
            >
              08
            </div>
            <svg
              width="580"
              height="145"
              style={{ ...abs, bottom: 0, left: 0 }}
            >
              <path
                d="M0 4C95 0 45 101 150 73S252 124 301 136S420 23 510 101L580 130V145H0Z"
                fill="#b5ba68"
                opacity=".4"
              />
            </svg>
          </div>
        ) : (
          <ReviewLog t={t} />
        )}
        {t === 0 ? (
          <div style={{ ...cell, display: "flex" }}>
            {[2, 0, 1].map((phase) => (
              <div
                key={phase}
                style={{
                  width: 193,
                  overflow: "hidden",
                  borderRight: "4px solid white",
                }}
              >
                <MachineBay t={0} phase={phase} />
              </div>
            ))}
          </div>
        ) : (
          <AssemblyLine t={t} />
        )}
        <WaitClock t={t} />
      </div>
    </Stage>
  );
}

// 14_s01 · a fixed studio set. Coordinates are in the 1280 × 720 composition.
function FoldedStack({
  x,
  y,
  count,
  dark = false,
  scale = 1,
}: {
  x: number;
  y: number;
  count: number;
  dark?: boolean;
  scale?: number;
}) {
  const swatches = dark
    ? ["#172234", "#2e3040", "#171921", "#23232d"]
    : [
        "#454e65",
        "#27364a",
        "#4c5d74",
        "#68778a",
        "#9aabb6",
        "#d0b79e",
        "#e5d8c2",
      ];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {Array.from({ length: count }, (_, i) => (
        <g
          key={i}
          transform={`translate(${Math.sin(x + i * 3.43) * 5} ${-12 * i}) rotate(${Math.cos(x + i * 5.45) * 2.4})`}
        >
          <path
            d="M-48 -4Q-50 -16 -30 -15L33 -15Q51 -16 49 -9L48 -2Q31 3 -41 0Q-48 1 -48 -4Z"
            fill={swatches[i % swatches.length]}
            stroke="#161221"
            strokeOpacity=".43"
          />
          <path
            d="M-46 -12Q-26 -16 -9 -13L42 -12"
            stroke="#f8e9d4"
            strokeWidth="2"
            opacity=".27"
            fill="none"
          />
          <path
            d="M-44 -6L-37 -8L17 -6L47 -8M-21 -14Q-30 -7 -22 0"
            fill="none"
            stroke="#080813"
            strokeWidth="1.3"
            opacity=".38"
          />
          <path
            d="M-46 -3H45"
            stroke="#ffeece"
            strokeDasharray="3 2"
            strokeOpacity=".22"
          />
        </g>
      ))}
    </g>
  );
}

function StockroomSet() {
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;
  return (
    <svg width="1280" height="720" style={abs} viewBox="0 0 1280 720">
      <defs>
        <radialGradient id={`${id}-wall`} cx=".42" cy=".72" r=".85">
          <stop stopColor="#a24c1a" />
          <stop offset=".55" stopColor="#78350f" />
          <stop offset="1" stopColor="#451b04" />
        </radialGradient>
        <linearGradient id={`${id}-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#a14b19" stopOpacity="0" />
          <stop offset=".55" stopColor="#c96830" stopOpacity=".7" />
          <stop offset="1" stopColor="#e69057" />
        </linearGradient>
        <linearGradient id={`${id}-crate`} x2=".5" y2="1">
          <stop stopColor="#c04b18" />
          <stop offset=".68" stopColor="#aa3708" />
          <stop offset="1" stopColor="#bb440d" />
        </linearGradient>
        <linearGradient id={`${id}-steel`}>
          <stop stopColor="#49372d" />
          <stop offset=".38" stopColor="#dbb390" />
          <stop offset=".65" stopColor="#956d4f" />
          <stop offset="1" stopColor="#4f3b2c" />
        </linearGradient>
        <radialGradient id={`${id}-shadow`}>
          <stop stopColor="#240f02" stopOpacity=".85" />
          <stop offset="1" stopColor="#3f1702" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1280" height="720" fill={paint("wall")} />
      <rect y="520" width="1280" height="200" fill={paint("floor")} />
      <ellipse cx="585" cy="648" rx="408" ry="64" fill={paint("shadow")} />
      <ellipse cx="621" cy="684" rx="175" ry="19" fill={paint("shadow")} />
      <ellipse cx="990" cy="684" rx="207" ry="24" fill={paint("shadow")} />
      <ellipse cx="246" cy="676" rx="390" ry="21" fill={paint("shadow")} />
      <g>
        <ellipse
          cx="633"
          cy="25"
          rx="86"
          ry="27"
          fill="#ffefa8"
          opacity=".22"
          style={{ filter: "blur(23px)" }}
        />
        {[
          [633, 20],
          [587, 35],
          [679, 35],
          [633, 42],
        ].map(([x, y]) => (
          <g key={y + x}>
            <path d={`M${x} 0v${y}`} stroke="#d5a486" strokeWidth="1.2" />
            <ellipse cx={x} cy={y - 2} rx="28" ry="8" fill="#d5bbb2" />
            <ellipse cx={x} cy={y + 1} rx="28" ry="7" fill="#fff9f3" />
          </g>
        ))}
      </g>
      <g>
        <rect x="652" y="581" width="123" height="72" rx="4" fill="#7e482b" />
        <rect x="675" y="581" width="31" height="72" fill="#945b3b" />
        <rect x="495" y="563" width="323" height="15" rx="2" fill="#896a53" />
        <rect x="550" y="454" width="275" height="22" rx="5" fill="#ad8a6b" />
        <rect x="549" y="455" width="275" height="5" rx="2" fill="#e2c0a0" />
        {[552, 791, 813].map((x) => (
          <rect
            key={x}
            x={x}
            y="471"
            width="12"
            height={x === 791 ? 160 : 190}
            fill={paint("steel")}
          />
        ))}
        <FoldedStack x={721} y={454} count={3} scale={0.87} />
        <FoldedStack x={805} y={455} count={2} scale={0.84} />
        <path d="M764 432L847 434L840 451L767 448Z" fill="#bd916b" />
        <path d="M760 432L793 425L847 434L819 438Z" fill="#ecd4ad" />
        <FoldedStack x={701} y={564} count={6} scale={0.77} />
        <FoldedStack x={773} y={564} count={6} scale={0.73} dark />
        <FoldedStack x={646} y={564} count={7} scale={0.67} />
      </g>
      <g>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i} transform={`translate(${i * 96 - 4} 442)`}>
            <rect
              x="3"
              y="235"
              width="90"
              height="47"
              fill="#a33603"
              opacity=".47"
              style={{ filter: "blur(6px)" }}
            />
            {[0, 1].map((j) => (
              <g key={j} transform={`translate(0 ${j * 110})`}>
                <rect
                  y="1"
                  width="96"
                  height={j ? 125 : 110}
                  fill="#561c0b"
                  rx="3"
                />
                <rect
                  width="94"
                  height={j ? 122 : 108}
                  fill={paint("crate")}
                  rx="3"
                />
                <rect
                  width="94"
                  height={j ? 122 : 108}
                  fill="#691d00"
                  opacity={((i * 3 + j * 7) % 5) * 0.052}
                  rx="3"
                />
                <path
                  d={`M2 ${j ? 120 : 106}V2H93`}
                  fill="none"
                  stroke="#ffb274"
                  strokeOpacity=".35"
                />
                <rect
                  x="33"
                  y="13"
                  width="30"
                  height="9"
                  rx="4.5"
                  fill="#230f0b"
                  stroke="#cf5521"
                />
                <rect
                  x="71"
                  y="11"
                  width="13"
                  height="6"
                  rx="1"
                  fill={
                    ["#ad6252", "#307563", "#507ca4", "#ac7137", "#d2693e"][
                      (i + 3 * j) % 5
                    ]
                  }
                />
                <circle
                  cx="88"
                  cy={j ? 116 : 102}
                  r="1.5"
                  fill="#ffd0a2"
                  opacity=".7"
                />
              </g>
            ))}
          </g>
        ))}
        <path d="M50 442L55 374L100 380L109 442Z" fill="#b98862" />
        <path d="M56 378L96 385L93 388H60Z" fill="#875534" />
        <FoldedStack x={85} y={442} count={6} scale={0.53} />
        <FoldedStack x={136} y={442} count={4} scale={0.73} dark />
        <path d="M121 406C146 395 204 401 205 410V442H142Z" fill="#202439" />
        <ellipse cx="192" cy="421" rx="16" ry="21" fill="#191b27" />
        <ellipse cx="192" cy="421" rx="7" ry="9" fill="#a0714f" />
        <ellipse cx="192" cy="421" rx="5" ry="7" fill="#362420" />
      </g>
      <g>
        {[933, 978, 1089].map((x, i) => (
          <g key={x} transform={`translate(${x} ${i ? 665 : 646})`}>
            <ellipse rx="14" ry="20" fill="#291916" />
            <ellipse cx="4" rx="9" ry="16" fill="#4d3f38" />
            <circle cx="4" r="5" fill="#a09380" />
            <path d="M-11 -25L1 0" stroke="#836047" strokeWidth="9" />
          </g>
        ))}
        <path
          d="M917 623L914 479Q912 461 886 455L854 449 M942 641L938 492Q938 466 910 463L872 457"
          stroke={paint("steel")}
          strokeWidth="6"
          fill="none"
        />
        <path
          d="M856 449L893 457L901 529L880 524L880 557L851 546L845 527Z"
          fill="#354056"
        />
        <path
          d="M864 456L855 524L869 538L882 480L888 519"
          fill="none"
          stroke="#576579"
          strokeWidth="5"
        />
        <path
          d="M909 611H1086L1126 627L1129 643L962 651L909 628Z"
          fill="#8a6d58"
        />
        <path d="M962 636L1128 628V644L963 652Z" fill="#aa9280" />
        <rect x="1000" y="507" width="81" height="97" rx="6" fill="#b88663" />
        <rect x="1029" y="507" width="21" height="43" fill="#81543c" />
        <FoldedStack x={980} y={624} count={9} scale={1.04} />
        <FoldedStack x={990} y={545} count={2} scale={0.8} />
        <FoldedStack x={1072} y={625} count={8} scale={1.02} dark />
      </g>
    </svg>
  );
}

// Grip, knee and cuff are keyed separately: the waistband folds back past the knee.
type Point = [number, number];
const poseTimes = [0, 0.99, 1.18, 1.39, 1.6, 1.8, 2.01, 2.19, 2.41, 2.76, 3.2];
function foldPose(t: number) {
  const p = (xs: number[], ys: number[]): Point => [
    at(t, poseTimes, xs),
    at(t, poseTimes, ys),
  ];
  return {
    waist: p(
      [729, 732, 734, 719, 712, 728, 795, 760, 675, 666, 661],
      [337, 338, 320, 290, 251, 239, 312, 429, 462, 450, 447],
    ),
    knee: p(
      [718, 714, 730, 723, 720, 715, 699, 681, 666, 655, 650],
      [460, 460, 440, 408, 374, 362, 375, 356, 354, 342, 340],
    ),
    cuff: p(
      [706, 715, 732, 735, 738, 713, 717, 722, 680, 665, 662],
      [607, 606, 584, 548, 500, 494, 489, 474, 484, 474, 465],
    ),
    near: p(
      [691, 694, 716, 708, 727, 702, 697, 695, 654, 651, 644],
      [348, 350, 334, 305, 315, 391, 385, 364, 373, 369, 367],
    ),
    far: p(
      [765, 768, 750, 736, 728, 744, 790, 762, 693, 678, 675],
      [352, 350, 334, 304, 263, 250, 322, 426, 428, 414, 405],
    ),
    farElbow: p(
      [711, 711, 701, 687, 685, 685, 737, 731, 708, 708, 705],
      [398, 397, 381, 358, 322, 310, 364, 376, 381, 381, 377],
    ),
    nearElbow: p(
      [626, 627, 637, 634, 640, 633, 640, 640, 612, 588, 574],
      [393, 394, 382, 362, 349, 404, 410, 403, 411, 404, 399],
    ),
  };
}

function Denim({
  t,
  pose,
  prefix,
}: {
  t: number;
  pose: ReturnType<typeof foldPose>;
  prefix: string;
}) {
  const pinch = 1 - smooth(t, 1.035, 1.43);
  const strip = (
    a: Point,
    b: Point,
    width: number,
    endWidth: number,
    belt: boolean,
    key: string,
  ) => {
    const [x, y] = a;
    const length = Math.hypot(b[0] - x, b[1] - y);
    const angle = (Math.atan2(x - b[0], b[1] - y) * 180) / Math.PI;
    return (
      <g key={key} transform={`translate(${x} ${y}) rotate(${angle})`}>
        <path
          d={`M${-width} -4Q0 -9 ${width} -4 L${endWidth} ${length + 4} Q3 ${length + 9} ${-endWidth} ${length + 4}Z`}
          fill={`url(#${prefix}-light)`}
          stroke="#67788d"
          strokeWidth="1.4"
        />
        <path
          d={`M${-width + 3} -4L${-endWidth + 3} ${length + 3} M${width - 4} 1L${endWidth - 3} ${length + 1}`}
          stroke="#f2e0bb"
          strokeOpacity=".65"
          strokeWidth="1.4"
          strokeDasharray="3 1.6"
        />
        <path
          d={`M${-width + 7} 7L${-endWidth + 12} ${length * 0.69} Q-9 ${length * 0.45} ${width - 3} 28 L-9 48Z`}
          fill="#35455f"
          fillOpacity=".18"
        />
        <path
          d={`M${width - 6} 20Q-9 ${length * 0.6} 8 ${length}L${endWidth - 7} ${length}Z`}
          fill="#eff6fe"
          opacity=".27"
        />
        {belt ? (
          <g>
            <path
              d={`M${-width} 0h${width * 2}M${-width} 10h${width * 2}M${width - 5} 12Q${width - 4} 35 0 35`}
              stroke="#4d657f"
              strokeWidth="2"
              fill="none"
            />
            <rect
              x="-7"
              y="-4"
              width="6"
              height="19"
              rx="2"
              fill="#bccbd6"
              stroke="#617489"
            />
            <circle cx={width - 8} cy="5" r="2" fill="#ecc8ac" />
          </g>
        ) : (
          <path
            d={`M${-endWidth} ${length - 5} h${endWidth * 2}`}
            stroke="#536984"
            strokeWidth="2"
          />
        )}
      </g>
    );
  };
  const { waist, knee, cuff } = pose;
  const apart = 31 * pinch + 23 * Math.sin(pinch * Math.PI);
  return (
    <g>
      {[1, -1].map((side) => {
        const bottom: Point = [
          cuff[0] + side * apart,
          cuff[1] - side * 6 * pinch,
        ];
        const midPoint: Point = [knee[0] + side * 23 * pinch, knee[1]];
        return strip(midPoint, bottom, 22, 23, false, `cuff-${side}`);
      })}
      {[1, -1].map((side) => {
        const top: Point = [waist[0] + side * 18 * pinch, waist[1]];
        const midPoint: Point = [knee[0] + side * 23 * pinch, knee[1]];
        return strip(top, midPoint, 22, 22, true, `top-${side}`);
      })}
    </g>
  );
}

function Arm({
  shoulder,
  elbow,
  hand,
  near = false,
}: {
  shoulder: Point;
  elbow: Point;
  hand: Point;
  near?: boolean;
}) {
  const x = elbow[0] * 0.68 + shoulder[0] * 0.32;
  const y = elbow[1] * 0.68 + shoulder[1] * 0.32;
  const sleeve = `M${shoulder.join(" ")}Q${shoulder[0] - (near ? 8 : -5)} ${shoulder[1] + 13} ${x} ${y}`;
  const skin = `M${x} ${y}L${elbow.join(" ")}L${hand.join(" ")}`;
  return (
    <g>
      <path
        d={skin}
        stroke={near ? "#b36347" : "#924737"}
        strokeWidth="19"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={skin}
        transform="translate(2 -2)"
        stroke={near ? "#e79871" : "#c47756"}
        strokeWidth="13"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={sleeve}
        stroke={near ? "#315070" : "#253b58"}
        strokeWidth="34"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={sleeve}
        transform="translate(-3 -1)"
        stroke={near ? "#577697" : "#485975"}
        strokeWidth="22"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={sleeve}
        transform="translate(-5 -3)"
        stroke="#94acb9"
        opacity=".5"
        strokeWidth="7"
        fill="none"
        strokeLinecap="round"
      />
      <g
        transform={`translate(${x} ${y}) rotate(${(Math.atan2(shoulder[0] - elbow[0], elbow[1] - shoulder[1]) * 180) / Math.PI})`}
      >
        <rect x="-18" y="-7" width="36" height="16" rx="4" fill="#405c7a" />
        <path d="M-16 -4H16M-16 6H16" stroke="#7094ac" strokeWidth="2" />
      </g>
    </g>
  );
}

function Hand({ point, reverse = false }: { point: Point; reverse?: boolean }) {
  return (
    <g
      transform={`translate(${point.join(" ")}) scale(${reverse ? -1 : 1} 1) rotate(-14)`}
    >
      <ellipse cx="1" cy="0" rx="11" ry="10" fill="#d88a67" />
      <path
        d="M-6 -3Q-1 -14 9 -11L15 -8Q19 -4 13 -5L7 -5"
        fill="#efa580"
        stroke="#b5664d"
        strokeWidth=".9"
      />
      {[-4, 0, 4].map((y, i) => (
        <rect
          key={y}
          x="-1"
          y={y}
          width={18 - i * 2}
          height="4.4"
          rx="2"
          fill={i ? "#e89977" : "#f6b289"}
          stroke="#a95139"
          strokeWidth=".8"
        />
      ))}
    </g>
  );
}

function Storekeeper({ t }: { t: number }) {
  const id = useId();
  const pose = foldPose(t);
  const lower = smooth(t, 2.32, 2.86);
  const head =
    5 + 14 * lower - 13 * smooth(t, 1.09, 1.6) + 13 * smooth(t, 1.85, 2.27);
  const gripFront = t >= 2.28;
  const farArm = (
    <Arm shoulder={[664, 332]} hand={pose.far} elbow={pose.farElbow} />
  );
  return (
    <svg viewBox="0 0 1280 720" width="1280" height="720" style={abs}>
      <defs>
        <linearGradient id={`${id}-light`}>
          <stop stopColor="#586b85" />
          <stop offset=".12" stopColor="#8498af" />
          <stop offset=".45" stopColor="#b6c7d5" />
          <stop offset=".74" stopColor="#a2b3c6" />
          <stop offset="1" stopColor="#72869e" />
        </linearGradient>
        <linearGradient id={`${id}-dark`}>
          <stop stopColor="#12182b" />
          <stop offset=".38" stopColor="#2f354c" />
          <stop offset="1" stopColor="#101622" />
        </linearGradient>
        <linearGradient id={`${id}-shirt`} x1="0" x2="1" y1="1" y2="0">
          <stop stopColor="#22324c" />
          <stop offset=".6" stopColor="#466382" />
          <stop offset="1" stopColor="#91a6bb" />
        </linearGradient>
      </defs>
      <ellipse
        cx="648"
        cy="682"
        rx="63"
        ry="7"
        fill="#3c190b"
        opacity=".64"
        style={{ filter: "blur(3px)" }}
      />
      {[1, 0].map((i) => (
        <g key={i} transform={`translate(${625 + i * 31} ${i ? -5 : 0})`}>
          <path
            d="M-12 637L11 637L15 657L38 672Q41 678 35 681H-15Z"
            fill={i ? "#391d15" : "#542b1f"}
          />
          <path d="M-13 671Q20 679 37 673L39 681H-16Z" fill="#20120e" />
          <path
            d="M0 654L17 665"
            stroke="#995337"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M-10 418Q-29 449 -24 500L-21 545L-25 651H15L25 527L24 475L20 418Z"
            fill={`url(#${id}-dark)`}
          />
          <path
            d="M-10 447L-16 539L-12 636M-16 535L9 550L-19 545"
            fill="none"
            stroke="#484c62"
            strokeWidth="2"
            opacity=".45"
          />
          <path d="M-26 639L17 639L16 654L-26 654Z" fill="#677187" />
          <path d="M-26 651L16 651" stroke="#9aabb8" strokeWidth="1.6" />
        </g>
      ))}
      <path
        d="M610 417L675 417L678 449Q676 467 655 466L636 462L610 466Z"
        fill={`url(#${id}-dark)`}
      />
      <path
        d="M616 430Q621 450 606 451M653 429V464L647 470"
        stroke="#47465b"
        fill="none"
        strokeWidth="2"
      />
      {farArm}
      <g transform={`rotate(${lower * 4} 642 418)`}>
        <path
          d="M606 325L630 308L652 307L672 320Q690 348 671 383L674 420H613L604 370Q595 338 606 325Z"
          fill={`url(#${id}-shirt)`}
        />
        <path
          d="M626 318L648 335L666 416M612 408L657 400M622 395L645 407"
          stroke="#192d48"
          fill="none"
          strokeWidth="1.7"
          opacity=".69"
        />
        <path
          d="M620 355H641L643 378L631 384L621 379Z"
          fill="#4a6681"
          stroke="#253f61"
        />
        <path d="M623 360H642" stroke="#aac2ca" />
        {[346, 364, 382, 400].map((y, i) => (
          <circle key={y} cx={651 + i * 4} cy={y} r="1.9" fill="#ecc69b" />
        ))}
        <path d="M629 289H649L654 319L648 332L626 315Z" fill="#b26549" />
        <path
          d="M624 309L650 333L632 329L624 339L616 316ZM652 308L663 321L656 333L651 325Z"
          fill="#7996ac"
          stroke="#2d4868"
          strokeWidth="1.6"
        />
        <g transform={`rotate(${head} 640 308)`}>
          <ellipse cx="616" cy="288" rx="13" ry="16" fill="#14131e" />
          <path
            d="M625 298Q607 283 624 266Q651 251 664 269Q672 288 658 303Z"
            fill="#171520"
          />
          <path
            d="M627 284Q632 268 654 269L664 274L665 286L670 294L665 296Q664 310 655 311L639 304L631 296Z"
            fill="#e9a17b"
          />
          <path
            d="M635 285Q642 281 647 270L661 275L664 282Q648 281 647 296L656 310L639 304L631 295Z"
            fill="#c57754"
          />
          <path
            d="M622 284C619 257 659 249 666 276Q652 276 643 269Q640 283 631 288Z"
            fill="#201925"
          />
          <path
            d="M624 274Q637 258 653 266"
            stroke="#544047"
            strokeWidth="3"
            opacity=".7"
            fill="none"
          />
          <ellipse cx="633" cy="290" rx="5" ry="7" fill="#d98865" />
          <circle cx="633" cy="296" r="2.4" fill="#f4d79d" />
          <path
            d="M650 282Q655 280 659 283M651 286Q656 289 659 286"
            stroke="#351f22"
            strokeWidth="1.9"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M658 300L663 299"
            stroke="#9d4032"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>
      </g>
      <path d="M610 414L676 414V427H610Z" fill="#472a24" />
      <rect
        x="649"
        y="415"
        width="14"
        height="11"
        fill="none"
        stroke="#bb9462"
        strokeWidth="2.8"
      />
      {[618, 638, 670].map((x) => (
        <rect key={x} x={x} y="412" width="5" height="18" fill="#23283b" />
      ))}
      <Denim t={t} pose={pose} prefix={id} />
      {gripFront ? (
        <g>
          <path
            d={`M${pose.farElbow.join(" ")}L${pose.far.join(" ")}`}
            stroke="#bc7151"
            strokeWidth="17"
            strokeLinecap="round"
          />
          <path
            d={`M${pose.farElbow.join(" ")}L${pose.far.join(" ")}`}
            stroke="#df9370"
            strokeWidth="9"
            strokeLinecap="round"
          />
        </g>
      ) : null}
      <Hand point={pose.far} reverse />
      <Arm shoulder={[612, 335]} hand={pose.near} elbow={pose.nearElbow} near />
      <Hand point={pose.near} />
    </svg>
  );
}

const tasks = [
  "Count stock by size",
  "Check orders from yesterday",
  "Flag missing labels",
  "Confirm the next delivery",
  "Compare supplier lead times",
  "Prepare a restock list",
];

function RoleTitle({
  turn = 0,
  reveal = 1,
}: {
  turn?: number;
  reveal?: number;
}) {
  return (
    <div
      style={{
        height: 52,
        display: "flex",
        alignItems: "center",
        gap: 10,
        whiteSpace: "nowrap",
        paddingInline: 17,
        fontSize: 17,
        fontWeight: 500,
      }}
    >
      <svg
        width="25"
        height="25"
        viewBox="-13 -13 26 26"
        style={{ flexShrink: 0, transform: `rotate(${turn}deg)` }}
      >
        {[0, 60, 120, 180, 240, 300].map((a, i) => (
          <rect
            key={a}
            x="-2.1"
            y="-11.8"
            width="4.2"
            height="7.6"
            rx="2.1"
            transform={`rotate(${a})`}
            fill={i % 2 ? "#ffa472" : "#fd683f"}
          />
        ))}
      </svg>
      <span style={{ opacity: reveal }}>Stockroom</span>
      <span style={{ color: "#b5aca6", fontWeight: 400, opacity: reveal }}>
        Shift lead
      </span>
    </div>
  );
}
function StockroomTasks() {
  const t = useSeconds();
  const style: CSSProperties = {
    ...abs,
    left: 790,
    background: "#241f1ce6",
    border: "1px solid #46291c99",
    color: "#fffcf6",
    borderRadius: 11,
    boxShadow: "0 7px 16px #27150024",
    overflow: "hidden",
    boxSizing: "border-box",
    fontFamily: sans,
  };
  const lift = 10 * smooth(t, 0, 0.19);
  return (
    <Stage background="#78360f">
      <StockroomSet />
      <Storekeeper t={t} />
      <div style={{ ...style, top: 79 - lift, width: 269 }}>
        <RoleTitle />
      </div>
      <div
        style={{
          ...style,
          top: 151 - lift,
          width: at(t, [0, 0.1, 0.2, 0.35], [119, 247, 320, 366]),
          height: at(
            t,
            [0, 0.14, 0.32, 0.5, 0.65, 0.8],
            [36, 52, 66, 160, 213, 224],
          ),
        }}
      >
        <RoleTitle turn={t * 235} reveal={smooth(t, 0.06, 0.22)} />
        {tasks.map((task, i) => {
          const appear = smooth(t, 0.411 + i * 0.096, 0.608 + i * 0.096);
          return (
            <div
              key={task}
              style={{
                height: 26,
                display: "flex",
                alignItems: "center",
                gap: 9,
                fontSize: 16.2,
                color: "#ede4da",
                paddingLeft: 20,
                whiteSpace: "nowrap",
                opacity: appear,
                transform: `translateY(${6 * (1 - appear)}px)`,
              }}
            >
              <svg
                width="15"
                height="15"
                viewBox="-8 -8 16 16"
                style={{ transform: `rotate(${i * 41 + t * 155}deg)` }}
              >
                <circle
                  r="6.2"
                  fill="none"
                  stroke="#d5c4b7"
                  strokeWidth="1.4"
                  strokeDasharray="31 8"
                  strokeLinecap="round"
                />
              </svg>
              {task}
            </div>
          );
        })}
      </div>
    </Stage>
  );
}

export const scenes = {
  "prob-oversized-word": OversizedWord,
  "prob-query-cascade": QueryCascade,
  "prob-review-mosaic": ReviewMosaic,
  "prob-stockroom-tasks": StockroomTasks,
  "prob-repeat-investigation": RepeatInvestigation,
  "prob-exposure-digits": ExposureDigits,
};
