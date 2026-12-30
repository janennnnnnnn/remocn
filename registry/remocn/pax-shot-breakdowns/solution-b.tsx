"use client";

import { type CSSProperties, type ReactNode, useId } from "react";
import { AbsoluteFill } from "remotion";
import { useSceneFrame } from "@/lib/remocn/frame-rate";

// Times are local seconds. All geometry is in the 1280 × 720 composition.
function useTime() {
  return useSceneFrame() / 30;
}
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const ramp = (t: number, from: number, to: number) =>
  clamp((t - from) / (to - from));
const ease = (t: number, from: number, to: number) => {
  const p = ramp(t, from, to);
  return p * p * (3 - 2 * p);
};
const mix = (a: number, b: number, p: number) => a + (b - a) * p;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const type = (line: string, p: number) =>
  line.slice(0, Math.round(clamp(p) * line.length));

// Piecewise interpolation through observed time/value pairs.
function track(t: number, ...keys: number[]) {
  for (let i = 2; i < keys.length; i += 2) {
    if (t <= keys[i])
      return mix(keys[i - 1], keys[i + 1], ramp(t, keys[i - 2], keys[i]));
  }
  return keys[keys.length - 1];
}
function box(
  left: number,
  top: number,
  width?: number | string,
  height?: number | string,
): CSSProperties {
  return {
    position: "absolute",
    left,
    top,
    width,
    height,
    boxSizing: "border-box",
  };
}
const center: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};
const row: CSSProperties = { display: "flex", alignItems: "center" };
const full: CSSProperties = { position: "absolute", inset: 0 };
const sans = '"Helvetica Neue", Helvetica, Arial, sans-serif';
const stageInk = "#23252a";
function Stage({
  background,
  children,
}: {
  background: string;
  children: ReactNode;
}) {
  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        fontFamily: sans,
        background,
        color: stageInk,
        WebkitFontSmoothing: "antialiased",
        lineHeight: 1.2,
      }}
    >
      {children}
    </AbsoluteFill>
  );
}

// Adjacent views of the same project. A negative build time represents the
// work that preceded the first empty preview frame.
const request = "Create an online shop for vintage clothing";
const tasks = [
  "Create profiles",
  "Set up inventory",
  "Build page layout",
  "Add welcome screen",
  "Design storefront",
  "Create item gallery",
];
function BuilderLight({ t }: { t: number }) {
  const x = track(
    t,
    -2.52,
    52,
    -2,
    61,
    -1.4,
    80,
    -1.31,
    0,
    0,
    -4,
    1,
    108,
    2.2,
    100,
  );
  const y = track(t, -2.52, 100, -1.4, 108, -1.31, 66, 0, 8, 1, 38, 2.2, 96);
  const warmth = ease(t, 0, 0.98);
  const tone = `rgb(255,${mix(130, 240, warmth)},${mix(72, 154, warmth)})`;
  return (
    <div
      style={{
        ...full,
        background: `radial-gradient(ellipse 74% 125% at ${x}% ${y}%, ${tone} 0%, #ffaf7955 54%,transparent 95%),radial-gradient(ellipse at ${100 - x}% 17%,#c7d2df,transparent 75%),linear-gradient(123deg,#b2b9d1,#9fa6c5 58%,#cbc6cf)`,
      }}
    />
  );
}

// Drawn side profile, clipped by the opening split screen.
function ProfilePanel({ t }: { t: number }) {
  const left = track(t, 0, 654, 0.15, 698, 0.233, 800, 0.317, 1040, 0.4, 1290);
  return (
    <div
      style={{
        ...box(left, 0, 1280, 720),
        overflow: "hidden",
        borderLeft: "6px solid #281d22",
        background: "linear-gradient(24deg,#b07545 0%,#ebc28b 48%,#1b1926 81%)",
      }}
    >
      <svg
        width="680"
        height="720"
        viewBox="0 0 680 720"
        style={{ ...box((654 - left) * 0.8, 0) }}
      >
        <path d="M248 265L380 236 381 356 268 390Z" fill="#8b4435" />
        <path
          d="M207 124Q157 142 162 184L169 207 147 243Q144 250 162 252L168 267L173 292Q174 315 210 318L262 298 324 247 320 133Z"
          fill="#dd8755"
        />
        <path
          d="M162 192Q183 180 211 191L185 194 164 199ZM166 262L188 265 168 271ZM172 288Q214 304 267 251L248 296Q180 345 172 288"
          fill="#75382f"
        />
        <path d="M169 209Q183 216 201 206Q186 220 172 217Z" fill="#21182b" />
        <ellipse cx="179" cy="214" rx="3" ry="5" fill="#201829" />
        <path d="M149 246L170 215 165 240 173 247Z" fill="#f5b571" />
        <path
          d="M166 181Q114 128 191 101Q253 35 357 99Q474 138 400 274L345 319 287 289 275 210 237 225 223 149Z"
          fill="#171629"
        />
        {range(18).map((i) => (
          <circle
            key={i}
            cx={283 + 114 * Math.cos(i * 0.29 - 3.16)}
            cy={186 + 88 * Math.sin(i * 0.29 - 3.16) - Math.max(0, 41 - i * 12)}
            r={29 + (i % 4) * 4}
            fill={i % 3 ? "#171629" : "#231a31"}
          />
        ))}
        <ellipse cx="259" cy="230" rx="22" ry="31" fill="#ca704a" />
        <path
          d="M248 227Q253 204 269 223L261 243 254 235"
          fill="none"
          stroke="#9e4f36"
          strokeWidth={4}
          strokeLinecap="round"
        />
        <path
          d="M300 290Q400 254 456 350L554 720H209L244 424 270 362Z"
          fill="#d98049"
        />
        <path d="M257 350L348 303 405 320 280 389Z" fill="#f4ab65" />
        <path
          d="M394 349Q487 363 468 542L467 687H0V617L242 562 304 399Z"
          fill="#753f3c"
        />
        <path
          d="M380 361Q477 353 437 487L362 628 0 693V605L208 559 297 406Z"
          fill="#eba364"
        />
        <path
          d="M207 558L275 603 244 566 299 578 278 545 338 402Z"
          fill="#b0563e"
        />
        <path d="M0 655L680 635V720H0Z" fill="#35242a" />
        <path d="M0 652L662 632" stroke="#ffa657" strokeWidth={7} />
      </svg>
    </div>
  );
}
function PromptCard({ t }: { t: number }) {
  const x = track(t, 0, 211, 0.23, 194, 0.43, 148, 0.75, 122, 1.1, 123);
  const px = track(
    t,
    0.6,
    1240,
    0.717,
    1149,
    0.833,
    1107,
    0.917,
    1092,
    1.1,
    1090,
  );
  const py = track(t, 0.6, 529, 0.717, 453, 0.833, 379, 0.917, 359, 1.1, 350);
  return (
    <>
      <div
        style={{
          ...box(x, 211, 1040, 298),
          padding: 18,
          background: "#ffffff91",
          borderRadius: 37,
          boxShadow: "0 21px 84px #ab634214",
          border: "1px solid #ffffff85",
        }}
      >
        <div
          style={{
            height: 149,
            borderRadius: 30,
            background: "#fff",
            fontSize: 43,
            letterSpacing: -1.5,
            padding: "31px 37px",
            color: t >= 1.15 ? "#966849" : "#28282a",
            boxSizing: "border-box",
          }}
        >
          {type(request, mix(0.39, 1, ramp(t, 0, 0.717)))}
          <span
            style={{
              color: "#efab63",
              fontWeight: 200,
              opacity: t < 0.95 ? 1 : 0,
            }}
          >
            |
          </span>
          <span
            style={{
              ...box(945, 108, 45, 45),
              ...center,
              borderRadius: 12,
              background: "#ffae54",
              fontSize: 29,
            }}
          >
            ↑
          </span>
        </div>
        <div style={{ fontSize: 16, fontWeight: 500, margin: "25px 0 10px" }}>
          Start with a sample project
        </div>
        <div style={{ ...row, justifyContent: "space-between" }}>
          {[
            "Weekly reporting dashboard",
            "Team resource library",
            "Interactive onboarding guide",
            "Community events calendar",
          ].map((label) => (
            <span
              key={label}
              style={{
                ...center,
                height: 33,
                padding: "0 16px",
                borderRadius: 25,
                border: "1.4px solid #6c625d",
                fontSize: 15,
              }}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
      {t >= 0.64 && (
        <svg
          width={38}
          height={46}
          style={{ ...box(px, py), filter: "drop-shadow(0 2px 2px #0004)" }}
        >
          <path
            d="M3 2L4 36 13 29 20 44 27 40 20 26 33 26Z"
            fill="#111"
            stroke="white"
            strokeWidth={2.4}
          />
        </svg>
      )}
      {t < 0.4 && <ProfilePanel t={t} />}
    </>
  );
}
function BuildLog({ t }: { t: number }) {
  const scroll = track(t, 0.57, 0, 0.8, 45, 1.05, 66, 1.26, 78, 1.42, 82);
  const reply =
    "I’ll put together a vintage shop with a catalog and seller profiles.";
  return (
    <div
      style={{
        ...box(0, 36, 347, 552),
        background: "#f5f8fb",
        overflow: "hidden",
      }}
    >
      <div style={{ ...box(0, -scroll, 347, 600) }}>
        <div
          style={{
            ...box(100, 23, 228, 79),
            padding: "12px 14px",
            background: "#e1e7ef",
            borderRadius: 10,
            fontSize: 12,
          }}
        >
          <div style={{ width: 165 }}>{request}</div>
          <div style={{ color: "#96a0ab", marginTop: 10, fontSize: 10 }}>
            Just now
          </div>
        </div>
        <div
          style={{
            ...box(20, 123, 248),
            opacity: ramp(t, -0.98, -0.82),
            fontSize: 12,
          }}
        >
          <div
            style={{
              ...row,
              gap: 7,
              color: "#788391",
              fontSize: 11,
              marginBottom: 8,
            }}
          >
            <span
              style={{
                width: 14,
                height: 14,
                background: "#ff964f",
                borderRadius: "50%",
              }}
            />
            Builder
          </div>
          <div style={{ minHeight: 35 }}>
            {type(reply, ramp(t, -0.9, -0.39))}
          </div>
          <div
            style={{
              marginTop: 12,
              borderRadius: 9,
              background: "#fff",
              boxShadow: "0 0 0 1px #edf1f4",
            }}
          >
            {tasks.map((label, i) => {
              const p = ramp(t, -0.4 + i * 0.31, -0.29 + i * 0.31);
              const done = t >= -0.16 + i * 0.31;
              return (
                <div
                  key={label}
                  style={{
                    ...row,
                    height: p * 46,
                    gap: 9,
                    overflow: "hidden",
                    paddingLeft: 14,
                    opacity: p,
                  }}
                >
                  <span
                    style={{
                      ...center,
                      borderRadius: "50%",
                      width: 14,
                      height: 14,
                      color: done ? "#2b9269" : "#8092a5",
                      background: done ? "#d7f5e9" : "#edf2f8",
                      fontSize: 11,
                    }}
                  >
                    {done ? "✓" : "·"}
                  </span>
                  <div>
                    {label}
                    <div
                      style={{ fontSize: 9, color: "#93a0aa", marginTop: 2 }}
                    >
                      {done ? "Ready" : "Generating…"}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div
        style={{
          ...box(16, 448, 314, 88),
          border: "1px solid #edf0f3",
          borderRadius: 12,
          padding: 16,
          fontSize: 13,
          color: "#949ba3",
          background: "white",
        }}
      >
        Describe a change
        <span style={{ ...box(285, 58), fontSize: 16 }}>↑</span>
      </div>
    </div>
  );
}

// Original catalog illustrations keep the layout editable and self-contained.
function ProductArt({ index }: { index: number }) {
  const id = useId();
  const wide = index === 0 || index > 3;
  const background = [
    "#7d7c73",
    "#a0a4af",
    "#d2c4b4",
    "#e7a837",
    "#d15223",
    "#485466",
  ][index];
  return (
    <svg
      width="100%"
      height="100%"
      viewBox={wide ? "0 0 310 182" : "0 0 146 182"}
      preserveAspectRatio="xMidYMid slice"
      style={{ display: "block", background }}
    >
      <defs>
        <linearGradient id={id} x1="0" x2="1" y1="0" y2="0.65">
          {(index === 2
            ? ["#102e28", "#337869", "#448878", "#0d3028"]
            : ["#b09c85", "#e7dcca", "#cec0ac", "#92816c"]
          ).map((stopColor, i) => (
            <stop key={stopColor} offset={i / 3} stopColor={stopColor} />
          ))}
        </linearGradient>
      </defs>
      {index === 0 && (
        <>
          {range(5).map((i) => (
            <rect
              key={i}
              y={25 + i * 35}
              width="310"
              height="13"
              fill="#39342f40"
            />
          ))}
          <path
            d="M49 -10L17 88 0 174 310 195 278 36Q267 -4 229 -10Z"
            fill={`url(#${id})`}
          />
          <path d="M71 -40L42 180 258 206 244 -13Z" fill={`url(#${id})`} />
          <path
            d="M72 -8L45 91 65 163M162 -10L137 189M232 20L245 176M62 55L133 65 119 119 52 109Z"
            fill="none"
            stroke="#806d57"
            strokeWidth={1.2}
          />
          <path
            d="M62 41L138 52 113 82 56 72Z"
            fill="#e4d5c0"
            stroke="#9c8b75"
            strokeWidth={1.3}
          />
          <path
            d="M79 -10L128 31 158 -2 186 32 226 -11"
            fill="#f4e6d2"
            stroke="#8d7863"
            strokeWidth="1.5"
          />
          <path
            d="M149 161L228 80 194 127 222 128ZM44 106L21 140 52 128 19 163ZM247 131L285 117 265 141 289 152 256 150Z"
            fill="#755c473a"
          />
          {[14, 82, 150].map((y, i) => (
            <circle
              key={y}
              cx={154 - i * 8}
              cy={y}
              r={6}
              fill="#4e3926"
              stroke="#a69583"
              strokeWidth={2}
            />
          ))}
        </>
      )}
      {index === 1 && (
        <>
          <path d="M0 132H146V182H0Z" fill="#cdcbcf" />
          <path
            d="M0 132H146M62 132L11 182M83 132L130 182"
            fill="none"
            stroke="#858387"
          />
          <ellipse cx="80" cy="165" rx="35" ry="4" fill="#48465477" />
          <path d="M55 78L58 163H71L75 108 81 163H93L97 77Z" fill="#1a2235" />
          <path
            d="M53 43L39 89 53 102 62 68 54 93 98 93 95 62 105 92 114 84 103 42 84 28 67 28Z"
            fill="#133caa"
          />
          <path
            d="M48 81L55 58 55 85 88 80 94 64 98 94 51 92Z"
            fill="#0e2771"
          />
          <path
            d="M60 21Q77 -1 89 21L96 57 79 44 63 63 55 52Z"
            fill="#a44b22"
          />
          <path d="M68 22L63 51 82 27 79 40 88 45 83 14Z" fill="#e08a45" />
          <path d="M57 160H72V169H49ZM81 159H94L104 169H81Z" fill="#161918" />
        </>
      )}
      {index === 2 && (
        <>
          <path
            d="M15 -3Q57 55 154 30"
            stroke="#fdf4d9"
            strokeWidth={4}
            fill="none"
          />
          <path
            d="M31 95C25 74 107 62 113 34Q142 38 111 98"
            stroke="#42372d"
            strokeWidth={3}
            fill="none"
          />
          <path
            d="M24 92Q22 86 40 86L113 88Q123 89 118 100L108 143Q73 150 35 145Z"
            fill={`url(#${id})`}
            stroke="#233932"
            strokeWidth={2}
          />
          <path
            d="M29 93Q73 97 117 93"
            stroke="#7ea799"
            strokeWidth={2}
            fill="none"
          />
        </>
      )}
      {index >= 3 && (
        <>
          <path
            d="M0 0L310 93 310 182H0Z"
            fill={index === 5 ? "#1b2532" : "#f1ca9a"}
          />
          <path
            d="M88 38L156 62 215 46 252 182H28Z"
            fill={index === 5 ? "#223d4d" : "#6b3626"}
          />
        </>
      )}
    </svg>
  );
}
const items = [
  "Cotton field jacket",
  "Cobalt knit",
  "Pine satchel",
  "Ochre scarf",
  "Leather tote",
  "Dark denim",
];
function Preview({ t }: { t: number }) {
  const pending: CSSProperties = {
    background: "#45608259",
    border: "1px dotted #849fbd91",
  };
  const gray = Math.round(mix(130, 70, ramp(t, 0, 0.45)));
  return (
    <div
      style={{
        ...box(347, 36, 700, 552),
        background: `rgb(${gray},${gray + 6},${gray + 22})`,
        borderRadius: 11,
        overflow: "hidden",
        color: "white",
        fontSize: 11,
      }}
    >
      {t > 0.09 && (
        <div
          style={{
            ...box(8, 8, 684, 42),
            ...row,
            justifyContent: "space-between",
            padding: "0 15px",
            ...(t < 0.27 ? pending : {}),
          }}
        >
          {t >= 0.27 && (
            <>
              <strong style={{ fontSize: 17, letterSpacing: 1.5 }}>SHOP</strong>
              <span>⌂　Home　　 ⌕　Explore　　 ＋　List　　 ✉　Inbox</span>
              <span>♧　　 ♡　　 ●</span>
            </>
          )}
        </div>
      )}
      <div
        style={{
          ...box(0, 56, 700),
          borderBottom: "1px solid #ffffff40",
          opacity: ramp(t, 0, 0.17),
        }}
      />
      {t > 0.19 && (
        <div style={{ ...box(24, 109, 89, 32), ...(t < 0.28 ? pending : {}) }}>
          {t >= 0.28 && (
            <>
              <div>New arrivals</div>
              <div style={{ fontSize: 9, opacity: 0.65, marginTop: 6 }}>
                12 pieces
              </div>
            </>
          )}
        </div>
      )}
      {t > 0.47 && (
        <span
          style={{
            ...box(591, 75, 85, 20),
            ...center,
            fontSize: 9,
            border: "1px solid #ffffff80",
            borderRadius: 4,
          }}
        >
          Newest　　 ⌄
        </span>
      )}
      {[0, 1].map((i) => (
        <div key={i} style={box(24, 151 + i * 298, 850)}>
          {t > 0.37 + i * 0.41 && (
            <div style={{ ...row, width: 651, height: 31, gap: 8 }}>
              <span
                style={{
                  ...center,
                  width: 31,
                  height: 31,
                  borderRadius: 30,
                  fontSize: 11,
                  fontWeight: 600,
                  background: i
                    ? "linear-gradient(45deg,#5f4a38,#d0ac71)"
                    : "linear-gradient(120deg,#a1897a,#553c34)",
                }}
              >
                {i ? "OS" : "HA"}
              </span>
              <div style={{ fontSize: 10 }}>
                {i ? "Oak Studio" : "Harbor Archive"}
                <div style={{ fontSize: 8, marginTop: 2, opacity: 0.7 }}>
                  ★ 4.9　·　Local seller
                </div>
              </div>
              <span
                style={{
                  marginLeft: "auto",
                  textDecoration: "underline",
                  fontSize: 10,
                }}
              >
                All listings
              </span>
            </div>
          )}
          <div style={{ ...box(0, 45), display: "flex", gap: 16 }}>
            {(i ? [4, 5] : [0, 1, 2, 3]).map((index, j) => {
              const at = (i ? 0.88 : 0.68) + j * 0.06;
              if (t < at - 0.12) return null;
              const loaded = t >= at - 0.002;
              return (
                <div
                  key={index}
                  style={{
                    width: j === 0 || i ? 311 : 148,
                    height: 231,
                    borderRadius: 5,
                    position: "relative",
                    overflow: "hidden",
                    ...(loaded ? { background: "#6a7283" } : pending),
                  }}
                >
                  {loaded && (
                    <>
                      <div style={{ height: 182 }}>
                        <ProductArt index={index} />
                      </div>
                      <div
                        style={{
                          ...box(9, 10),
                          borderRadius: 16,
                          padding: "2px 8px",
                          background: [
                            "#ffe6ea",
                            "#daeefa",
                            "#dff5dd",
                            "#ffeacc",
                          ][j],
                          fontSize: 8,
                          color: "#2c3943",
                        }}
                      >
                        {["One of a kind", "Vintage", "Like new", "Local"][j]}
                      </div>
                      <span
                        style={{
                          ...box(0, 154, "95%"),
                          textAlign: "right",
                          fontSize: 18,
                        }}
                      >
                        ♡
                      </span>
                      <div style={{ padding: "7px 9px", fontSize: 8 }}>
                        {items[index]}
                        <div style={{ opacity: 0.7, margin: "2px 0" }}>
                          Excellent condition
                        </div>
                        <b>${[94, 66, 89, 45, 115, 79][index]}.00</b>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
function Builder({ t }: { t: number }) {
  const zoom = track(t, 1.8, 1, 1.96, 1.025, 2.08, 1.075, 2.2, 1.29);
  const pulse = 0.5 + 0.5 * Math.sin(t * 15);
  return (
    <div
      style={{
        ...box(112, 56, 1056, 598),
        borderRadius: 14,
        border: "1px solid #ffffffc0",
        background: "#ffffff94",
        boxShadow: "0 16px 70px #36395317",
        transform: `scale(${zoom})`,
        transformOrigin: "35% 64%",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          ...box(9, 0, 1038, 36),
          ...row,
          justifyContent: "space-between",
          fontSize: 10,
          color: "#394459",
        }}
      >
        <span>
          <b>Storefront</b>　　　 Saved
        </span>
        <span>
          Workspace　　{" "}
          <b
            style={{
              background: "#ffffff75",
              padding: "4px 9px",
              borderRadius: 4,
            }}
          >
            Preview
          </b>
        </span>
        <span>
          ↗　　 ⌘　　 ◫　　 ⟳　　{" "}
          <b
            style={{
              color: "white",
              background: "#172230",
              padding: "5px 10px",
              borderRadius: 4,
            }}
          >
            Share
          </b>
        </span>
      </div>
      <BuildLog t={t} />
      {t < 0 ? (
        <div
          style={{
            ...box(347, 36, 700, 552),
            background: "#fff",
            borderRadius: 9,
          }}
        >
          <div
            style={{
              ...box(0, 245, "100%"),
              textAlign: "center",
              fontSize: 25,
              letterSpacing: -0.7,
              opacity: ramp(t, -1.34, -1.2),
            }}
          >
            <span
              style={{
                ...box(338, -50, 23, 23),
                borderRadius: 40,
                background: "#ff8b53",
                opacity: ramp(t, -1.19, -1.13),
                boxShadow: `0 0 0 8px #ff9a6460, 0 0 0 ${12 + 10 * pulse}px #ff9a6433`,
              }}
            />
            Building your storefront
            <div
              style={{
                fontSize: 15,
                color: "#a1a6b1",
                marginTop: 16,
                opacity: ramp(t, -1.12, -0.91),
              }}
            >
              Preparing{".".repeat(1 + (Math.floor((t + 2) * 6) % 3))}
            </div>
          </div>
        </div>
      ) : (
        <Preview t={t} />
      )}
    </div>
  );
}
function PromptHandoff() {
  const t = useTime();
  return (
    <Stage background="#bcc8da">
      <BuilderLight t={t - 2.516667} />
      {t < 1.2 ? <PromptCard t={t} /> : <Builder t={t - 2.516667} />}
    </Stage>
  );
}
function PreviewAssembly() {
  const t = useTime();
  return (
    <Stage background="#bcc8da">
      <BuilderLight t={t} />
      <Builder t={t} />
    </Stage>
  );
}

// A tool-assisted search. The highlight is part of the send control;
// no pointer appears in this shot.
const question = "Which team owns the research archive?";
const plan =
  "I’ll check the archive index for its workspace, then compare the people listed in the directory with the owners on the latest reports. I’ll also look for shared folders that point to the same collection and verify who can edit the original files.";
const replyIntro =
  "The research archive belongs to the Field Studies team. Their workspace contains the original interviews, transcripts and project notes. The design and editorial teams also link to the collection, but those links lead back to the same set of records. The latest research summaries still list Field Studies as the owner. You can find them in the directory under Research and Operations.";
const replyEnd =
  "For a new study, add the notes to the main collection in the research workspace. Everyone with access to the shared folders will see the update there.";
function TextStream({
  value,
  p,
  color = "#f0c580",
}: {
  value: string;
  p: number;
  color?: string;
}) {
  const visible = type(value, p);
  const cut = p >= 1 ? visible.length : Math.max(0, visible.length - 7);
  return (
    <span>
      {visible.slice(0, cut)}
      <span style={{ color }}>{visible.slice(cut)}</span>
    </span>
  );
}
function ConversationStart({ t }: { t: number }) {
  const x = track(
    t,
    0.3,
    0,
    0.35,
    -36,
    0.383,
    -157,
    0.45,
    -445,
    0.5,
    -795,
    0.55,
    -1110,
  );
  const shine = track(
    t,
    0.067,
    0,
    0.117,
    0.39,
    0.183,
    0.73,
    0.3,
    0.88,
    0.383,
    1,
  );
  return (
    <div
      style={{
        ...full,
        background: "linear-gradient(107deg,#241e1c,#121212)",
        opacity: 1 - ramp(t, 0.38, 0.545),
      }}
    >
      <div
        style={{
          ...box(x, 0, 1280, 720),
          filter: `blur(${ramp(t, 0.32, 0.47) * 9}px)`,
        }}
      >
        <div
          style={{
            ...box(-432, -102, 940),
            fontFamily: "Georgia, serif",
            fontSize: 130,
            letterSpacing: -5,
            color: "#fff4e7",
            textAlign: "right",
          }}
        >
          Welcome back
        </div>
        <div
          style={{
            ...box(-508, 125, 1280, 438),
            color: "#f5f4ef",
            background: "linear-gradient(90deg,#1d1b1b,#151515)",
            borderRadius: 53,
            boxShadow: "-12px -20px 81px #f8bf8380, 2px -22px 230px #f4cc8f55",
          }}
        >
          <div
            style={{
              ...box(-360, 61, 985),
              fontSize: 58,
              whiteSpace: "nowrap",
              textAlign: "right",
            }}
          >
            {question}
            {t > 0.14 ? "│" : ""}
          </div>
          <svg width="54" height="79" viewBox="0 0 54 79" style={box(990, 303)}>
            <rect x={15} y={8} width={24} height={44} rx={12} fill="#ddd" />
            <path
              d="M7 36a20 23 0 0 0 40 0M27 59v13m-11 0h22"
              stroke="#ddd"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
          <div
            style={{
              ...box(1090, 291, 105, 105),
              ...center,
              borderRadius: "50%",
              background: "#262720",
              overflow: "hidden",
              boxShadow: "0 0 44px #ffe99318",
            }}
          >
            <span
              style={{
                ...box(-80, shine * 229 - 93, 246, 54),
                background: "#fffefa",
                transform: "rotate(38deg)",
                filter: "blur(11px)",
                opacity: shine === 0 ? 0 : 1,
              }}
            />
            <svg width="56" height="56" viewBox="0 0 56 56">
              <path
                d="M5 28H48M30 10L48 28 30 46"
                stroke="white"
                strokeWidth="6"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
function Bubble({ t, lower = false }: { t: number; lower?: boolean }) {
  const start = lower ? 4.87 : 0.72;
  const show = ease(t, start, start + 0.325);
  const typed = lower ? ramp(t, 5.16, 5.94) : ramp(t, 0.941, 1.782);
  return (
    <div
      style={{
        ...box(
          284 + 57 * (1 - show),
          (lower ? 477 : 87) + 64 * (1 - show),
          811,
          lower ? 52 : 96,
        ),
        background: "#202020",
        borderRadius: 17,
        opacity: show,
        filter: `blur(${(1 - show) * 5}px)`,
        padding: "18px 24px",
        color: "#dad3c8",
        fontSize: 19,
      }}
    >
      <div
        style={{
          ...box(735, -24),
          fontSize: 13,
          letterSpacing: 3,
          color: "#888",
        }}
      >
        YOU
      </div>
      <TextStream
        value={lower ? "Perfect, I found the notes." : question}
        p={typed}
      />
    </div>
  );
}
function SearchSteps({ t }: { t: number }) {
  const reveal = track(t, 1.76, 0, 1.883, 0.26, 1.95, 0.66, 2.05, 1);
  const light = ramp(t, 1.8, 2.62);
  const drift = track(t, 1.76, 157, 1.95, 74, 2.05, 40, 2.5, 0);
  const active = (t - 2.8) * 3;
  return (
    <>
      <div
        style={{
          ...box(134, 228 + drift, 954, 165),
          overflow: "hidden",
          borderRadius: 19,
          clipPath: `inset(0 ${100 * (1 - reveal)}% 0 0 round 19px)`,
          background:
            "radial-gradient(ellipse at 13% 0%, #29543666,transparent 68%),linear-gradient(105deg,#183326,#10281e)",
          border: "1px solid #acfeb310",
          opacity: ramp(t, 1.76, 1.96),
        }}
      >
        <div
          style={{
            ...box(light * 1250 - 180, -100, 107, 370),
            transform: "rotate(22deg)",
            background:
              "linear-gradient(90deg,transparent,#d4ffda22,transparent)",
          }}
        />
        <div
          style={{
            ...box(27, 17),
            color: "#bbf6c8",
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: 2.5,
            textShadow: "0 0 17px #88ff76",
          }}
        >
          →　SEARCH PLAN
        </div>
        <div
          style={{
            ...box(32, 56, 895),
            color: "#bfcdc5",
            fontSize: 17,
            lineHeight: 1.54,
          }}
        >
          <TextStream value={plan} p={ramp(t, 1.94, 2.68)} color="#adfbda" />
        </div>
      </div>
      <div
        style={{
          ...box(141, 430, 2, 114 * ramp(t, 2.34, 2.78)),
          background: "#29796166",
        }}
      />
      {["Finding the archive", "Checking ownership", "Comparing records"].map(
        (item, i) => {
          const p = ramp(t, 2.32 + i * 0.12, 2.8 + i * 0.12);
          const flash = Math.exp(-((active - i) ** 2) * 4);
          return (
            <div
              key={item}
              style={{
                ...box(138, 416 + i * 56, 650, 30),
                ...row,
                opacity: clamp(p * 2),
                color: "#ddd",
                fontSize: 19,
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: "#60f6c2",
                  boxShadow: `0 0 11px #44ffc3,0 0 32px ${18 * flash}px #15fdb449,0 0 130px 53px #0be7c715`,
                }}
              />
              <span
                style={{
                  width: 99,
                  fontSize: 10,
                  letterSpacing: 2,
                  color: "#7e948c",
                  marginLeft: 18,
                }}
              >
                STEP 0{i + 1}
              </span>
              <TextStream value={item} p={p} color="#a6e8db" />
            </div>
          );
        },
      )}
    </>
  );
}
function Answer({ t }: { t: number }) {
  const y = track(
    t,
    3.68,
    964,
    3.817,
    635,
    3.883,
    493,
    3.983,
    349,
    4.083,
    244,
    4.283,
    144,
    4.45,
    130,
  );
  return (
    <>
      <div
        style={{
          ...box(76, y, 1020),
          color: "#c1c1c1",
          fontSize: 17,
          lineHeight: 1.58,
        }}
      >
        <span
          style={{
            fontSize: 20,
            fontWeight: 700,
            background: "linear-gradient(90deg,#668dff,#54f5d0,#d4f982)",
            WebkitBackgroundClip: "text",
            color: "transparent",
            filter: "drop-shadow(0 0 13px #55ffa179)",
          }}
        >
          Answer
        </span>
        <span style={{ fontSize: 11, marginLeft: 15, color: "#8b8b8b" }}>
          3 sources
        </span>
        <div style={{ marginTop: 10 }}>
          <TextStream
            value={replyIntro}
            p={ramp(t, 3.83, 4.558)}
            color="#7ddfc0"
          />
        </div>
        <div style={{ marginTop: 24 }}>
          <TextStream
            value={replyEnd}
            p={ramp(t, 4.55, 4.81)}
            color="#7ddfc0"
          />
        </div>
        <svg
          width={45}
          height={45}
          viewBox="-22 -22 44 44"
          style={{
            marginTop: 12,
            transform: `scale(${ease(t, 4.64, 5.04)}) rotate(${t * 128}deg)`,
          }}
        >
          {range(12).map((i) => (
            <path
              key={i}
              d="M0 11V19"
              strokeWidth={3.6}
              strokeLinecap="round"
              stroke="#ff9b74"
              opacity={0.3 + (0.7 * i) / 12}
              transform={`rotate(${30 * i})`}
            />
          ))}
        </svg>
      </div>
      <Bubble t={t} lower />
    </>
  );
}
function ToolTrace() {
  const t = useTime();
  const scroll = track(
    t,
    3.55,
    0,
    3.683,
    -17,
    3.75,
    -105,
    3.817,
    -262,
    3.883,
    -416,
    3.983,
    -565,
    4.117,
    -751,
  );
  const blur = track(t, 3.66, 0, 3.81, 6, 4.03, 0);
  return (
    <Stage background="#121212">
      {t < 0.56 && <ConversationStart t={t} />}
      {t < 4.12 && (
        <div
          style={{ ...box(0, scroll, 1280, 720), filter: `blur(${blur}px)` }}
        >
          <Bubble t={t} />
          <SearchSteps t={t} />
        </div>
      )}
      {t > 3.68 && <Answer t={t} />}
    </Stage>
  );
}

// The slider leads the numeric readout. At 25× the handle is already
// about 69% of the way across, so position is not derived from the value.
function OrderSlider() {
  const t = useTime();
  const close = t >= 1.165;
  const top = close
    ? track(
        t,
        1.167,
        326,
        1.433,
        269,
        1.667,
        247,
        1.9,
        226,
        2.167,
        145,
        2.4,
        80,
        2.64,
        47,
      )
    : track(t, 0.85, 572, 0.967, 523, 1.133, 392);
  const x = close
    ? track(t, 2.45, 180, 2.64, 142)
    : track(t, 0, 590, 0.1, 466, 0.23, 423, 0.47, 374, 0.73, 353, 1.13, 345);
  const scale = close ? 1 : 0.635;
  const amount = t < 0.43 ? 0 : t < 0.565 ? 1 : t < 0.666 ? 10 : 100;
  const multiple = Math.round(
    track(
      t,
      1.167,
      0,
      1.2,
      2,
      1.333,
      8,
      1.433,
      13,
      1.667,
      25,
      1.9,
      36,
      2.133,
      48,
      2.167,
      50,
    ),
  );
  const position = track(
    t,
    1.167,
    0.015,
    1.2,
    0.062,
    1.333,
    0.151,
    1.433,
    0.27,
    1.567,
    0.521,
    1.667,
    0.69,
    1.8,
    0.855,
    1.967,
    0.966,
    2.167,
    0.99,
  );
  const light = ease(t, 1.17, 2.2);
  const contraction = track(
    t,
    2.067,
    1,
    2.167,
    0.921,
    2.22,
    0.92,
    2.333,
    0.982,
    2.367,
    1,
  );
  const flare = ramp(t, 2.125, 2.52);
  const grow = ramp(t, 2.352, 2.655);
  const width =
    track(
      t,
      2.35,
      925,
      2.4,
      949,
      2.467,
      990,
      2.533,
      1062,
      2.567,
      1096,
      2.6,
      1133,
      2.633,
      1206,
    ) * contraction;
  const height = 160 * contraction + 456 * grow;
  const tilt = track(t, 0, 1.7, 0.22, 0, 0.35, 0.4, 0.66, 0);
  const blur = track(t, 1.12, 0, 1.25, 1.2, 1.7, 3.5, 2.3, 5);
  return (
    <Stage background="#010103">
      <div
        style={{
          ...box(x, top, 925, 420),
          transformOrigin: "0 0",
          transform: `scale(${scale}) rotate(${tilt}deg)`,
          color: "#fafaff",
          letterSpacing: -1,
        }}
      >
        <div
          style={{
            ...box(-110, -806, 1145, 1250),
            borderRadius: 58,
            background:
              "radial-gradient(ellipse 90% 70% at 32% 44%,#08090f, #010103)",
            boxShadow: "inset 0 0 22px #8e8e9415",
            filter: "blur(2px)",
          }}
        />
        <div
          style={{
            ...box(0, -700, 922, 115),
            ...row,
            border: "3px solid #13161d",
            borderRadius: 98,
            fontSize: 61,
            fontWeight: 500,
            filter: "blur(1.8px)",
          }}
        >
          <span
            style={{
              ...center,
              width: "47%",
              height: "92%",
              background: "#031b13",
              color: "#36ce83",
              borderRadius: 98,
            }}
          >
            Buy
          </span>
          <span style={{ ...center, width: "53%", color: "#dedee4" }}>
            Sell
          </span>
        </div>
        <div
          style={{
            ...box(0, -472, 925, 211),
            ...row,
            justifyContent: "space-between",
            filter: `blur(${blur * 1.6}px)`,
          }}
        >
          <div style={{ fontSize: 46 }}>
            Order size
            <div style={{ color: "#bebec6", marginTop: 3 }}>
              $5,500 available
            </div>
          </div>
          <div
            style={{
              fontSize: 153,
              fontWeight: 500,
              letterSpacing: -6,
              filter: `blur(${tilt * 1.5}px)`,
            }}
          >
            ${amount}
          </div>
        </div>
        <div
          style={{
            ...box(0, -227, 925),
            ...row,
            gap: 24,
            opacity: 0.84,
            filter: `blur(${blur + 1}px)`,
          }}
        >
          {["25%", "50%", "75%", "Max"].map((value) => (
            <div
              key={value}
              style={{
                ...center,
                background: "#18181b",
                color: "#c0c0c4",
                width: 211,
                height: 95,
                borderRadius: 22,
                fontSize: 44,
              }}
            >
              {value}
            </div>
          ))}
        </div>
        <div
          style={{
            ...box(0, 0, 925, 160),
            fontSize: 46,
            filter: `blur(${track(t, 0.9, 4, 1.18, 0.25, 1.93, 0, 2.4, 2.3, 2.6, 0)}px)`,
            opacity: track(t, 0.9, 0.43, 1.167, 1),
          }}
        >
          Multiplier
          <div
            style={{
              ...box(0, 96, 673, 26),
              borderRadius: 22,
              background: "#131417",
            }}
          >
            <div
              style={{
                ...box(0, 0, 673 * position, 26),
                borderRadius: 22,
                background: "#345fff",
                boxShadow: "0 0 10px #3358ed40",
              }}
            />
            {[0.03, 0.18, 0.337, 0.71, 0.976].map((p) => (
              <span
                key={p}
                style={{
                  ...box(671 * p, 42, 4, 4),
                  background: "#67686f",
                  borderRadius: 5,
                }}
              />
            ))}
            <span
              style={{
                ...box(673 * position - 21, -9, 44, 44),
                border: "2px solid #55555c",
                background: "#101013",
                borderRadius: "50%",
              }}
            />
          </div>
          <div
            style={{
              ...box(756, 80, 160, 57),
              ...center,
              borderRadius: 17,
              border: "2px solid #343846",
              fontSize: 39,
              color: "#d5d5de",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {multiple}×
          </div>
        </div>
        <div
          style={{
            ...box(
              (close ? 640 - x : 462.5) - width / 2,
              track(t, 2.33, 231, 2.4, 188, 2.48, 161, 2.57, 104, 2.64, 37),
              width,
              height,
            ),
            ...center,
            background: `linear-gradient(#3763ff 0%,#305bf4 ${grow * 110}%,#163eb6 100%)`,
            borderRadius: 35,
            overflow: "hidden",
            fontSize: 50,
            filter: `blur(${track(t, 1.2, 3, 1.9, 1, 2.22, 0)}px)`,
            opacity: track(t, 0.95, 0.25, 1.2, 0.48, 2.13, 0.86, 2.167, 1),
          }}
        >
          <span
            style={{
              ...full,
              background: "linear-gradient(#ffffff14,#0007)",
              opacity: 1 - ramp(t, 1.7, 2.4),
            }}
          />
          <span
            style={{
              ...full,
              background: "linear-gradient(#eff9ff8c,#d4f1ff66)",
              opacity: track(t, 2.117, 0, 2.167, 1, 2.333, 0.28, 2.467, 0),
            }}
          />
          {[-1, 1].map((sign) => (
            <span
              key={sign}
              style={{
                ...box(
                  width * (0.5 + sign * (0.11 + flare * 0.54)) - 54,
                  -60,
                  108,
                  height + 120,
                ),
                background: "#d6ebff",
                filter: "blur(27px)",
                opacity: Math.sin(flare * Math.PI) * 0.37,
              }}
            />
          ))}
          <span
            style={{
              opacity: (0.31 + light * 0.69) * (1 - ramp(t, 2.4, 2.57)),
              transform: `scale(${1 - 0.59 * grow})`,
            }}
          >
            Review order
          </span>
        </div>
      </div>
    </Stage>
  );
}

// The dashboard and relationship views share a moving field of diffuse light.
const green = "#216d53";
const gridScale: CSSProperties = {
  ...box(0, 0, 840, 472.5),
  transform: "scale(1.52380952)",
  transformOrigin: "0 0",
};
function GreenLight({ t }: { t: number }) {
  const focus = 39 + 20 * Math.sin(t * 1.4);
  return (
    <div
      style={{
        ...full,
        background: `radial-gradient(ellipse 66% 46% at ${focus}% -8%,#56cf99 0%,#169266 50%,transparent 80%),radial-gradient(ellipse 89% 53% at 100% 17%,#398f80,transparent 86%),radial-gradient(ellipse 79% 64% at 27% 5%,#236844,transparent 85%),linear-gradient(154deg,#134b2c,#102c23 57%,#002a1d)`,
      }}
    >
      <div
        style={{
          ...box(137 + 78 * Math.cos(3 * t), 64, 540, 265),
          background: "radial-gradient(ellipse,#84f2b052,transparent 68%)",
          filter: "blur(44px)",
        }}
      />
      <div
        style={{
          ...box(380 + 60 * Math.sin(3 * t), -327, 786, 400),
          borderRadius: "50%",
          background: "#00281d88",
          filter: "blur(66px)",
        }}
      />
      <div
        style={{
          ...box(99 + 238 * Math.sin(t), 422, 860, 360),
          background: "radial-gradient(ellipse,#1398688f,transparent 75%)",
          filter: "blur(53px)",
        }}
      />
    </div>
  );
}
function UpArrow({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32">
      <circle r="16" cx="16" cy="16" fill={green} />
      <path
        d="M11 22L21 10M12 11L21 10 22 19"
        stroke="#f8ffff"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
// Column heights and numbers each have their own rate of change.
const columns = [
  [101, 50, 308, 62],
  [152, 125, 317, 42],
  [102, 168, 350, 31],
  [100, 68, 406, 49],
  [104, 92, 449, 30],
  [102, 58, 368, 39],
  [102, 81, 424, 64],
  [100, 51, 425, 80],
  [101, 56, 289, 37],
  [103, 156, 309, 48],
  [86, 44, 351, 49],
];
function BoardGlide() {
  const t = Math.min(useTime(), 1.517);
  const lightId = useId();
  const x = track(
    t,
    0,
    706,
    0.083,
    316,
    0.217,
    187,
    0.317,
    158,
    0.417,
    139,
    0.517,
    128,
    0.85,
    110,
    1.283,
    90,
    1.383,
    101,
    1.45,
    135,
    1.517,
    225,
  );
  const y = track(
    t,
    0,
    -29,
    0.083,
    13,
    0.217,
    44,
    0.317,
    51,
    0.517,
    60,
    1.283,
    71,
    1.383,
    68,
    1.45,
    53,
    1.517,
    4,
  );
  const zoom = track(
    t,
    0,
    1.32,
    0.22,
    1.04,
    0.42,
    1,
    1.283,
    0.978,
    1.417,
    1.03,
    1.517,
    1.28,
  );
  const glare = 1 - ease(t, 0.035, 0.424);
  const streak = track(t, 0, 0, 0.25, 42, 0.5, 102, 1.3, 333, 1.517, 530);
  return (
    <Stage background="#0b432c">
      <div style={gridScale}>
        <GreenLight t={t} />
        <div
          style={{
            ...full,
            maskImage: `linear-gradient(90deg,#000 ${91 + glare ** 3 * 11}%, #000e ${95 + glare ** 3 * 11}%,#0001 100%)`,
          }}
        >
          <div
            style={{
              ...box(x, y, 1600, 870),
              transformOrigin: "0 0",
              filter: `blur(${4.2 * glare ** 2}px)`,
              transform: `scale(${zoom}) matrix3d(1,0.096,0,0.00043, 0,1,0,0, 0,0,1,0, 0,0,0,1)`,
            }}
          >
            <div
              style={{
                ...full,
                borderRadius: 80,
                border: "5px solid #d3f9e65e",
                boxShadow: `0 0 ${13 + glare * 32}px rgba(116,255,212,${0.08 + glare * 0.75}), inset 0 0 41px #84ffcc20`,
              }}
            />
            <div
              style={{
                ...box(35, 30, 1528, 750),
                background: `linear-gradient(130deg,rgba(237,255,249,${0.34 + 0.5 * glare}),#fcfff633)`,
                borderRadius: 55,
              }}
            />
            <div
              style={{
                ...box(80, 75, 1438, 700),
                borderRadius: 50,
                background: "#fbfbfb",
                color: "#282629",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  ...box(24, 24),
                  ...row,
                  gap: 21,
                  fontSize: 43,
                  fontWeight: 500,
                  letterSpacing: -1,
                  whiteSpace: "nowrap",
                }}
              >
                <UpArrow size={53} />
                Portfolio activity
              </div>
              {columns.map(([value, rate, baseline, slope], i) => {
                const top = baseline - slope * t;
                return (
                  <div
                    key={i}
                    style={{
                      ...box(25 + i * 95, 137, 95, 470),
                      borderLeft: "1.3px solid #e2e5e5",
                    }}
                  >
                    <div
                      style={{
                        ...box(5, top - 210, 83, 15),
                        borderRadius: 10,
                        background: green,
                      }}
                    />
                    <div
                      style={{
                        ...box(0, top - 186, 95),
                        fontSize: 27,
                        letterSpacing: -0.7,
                        textAlign: "center",
                        fontWeight: 500,
                      }}
                    >
                      ${Math.round(value + t * rate)}k
                    </div>
                  </div>
                );
              })}
              <div style={{ ...full, background: "#fff", opacity: glare }} />
            </div>
            <svg
              width={1000}
              height={800}
              style={{ ...box(0, 0), overflow: "visible" }}
            >
              <defs>
                <radialGradient
                  id={lightId}
                  gradientUnits="userSpaceOnUse"
                  cx={streak}
                  cy={track(t, 0, 260, 0.23, 65, 0.5, 0)}
                  r={177 + glare * 168}
                >
                  <stop stopColor="#d4fff9" stopOpacity={0.71 + glare * 0.29} />
                  <stop offset={1} stopColor="#69ffd1" stopOpacity={0} />
                </radialGradient>
              </defs>
              <path
                d="M3 800V80A77 77 0 0 1 80 3H1000"
                fill="none"
                stroke={`url(#${lightId})`}
                strokeWidth={5 + 6 * glare}
                style={{ filter: "drop-shadow(0 0 8px #83ffcf)" }}
              />
            </svg>
          </div>
        </div>
      </div>
    </Stage>
  );
}

// Nested glass frames leave room for the connectors behind the cards.
function Pane({
  x,
  y,
  w,
  h,
  children,
  opacity = 1,
  scale = 1,
  blur = 0,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  children: ReactNode;
  opacity?: number;
  scale?: number;
  blur?: number;
}) {
  const inset = Math.round(Math.min(w, h) * 0.105);
  return (
    <div
      style={{
        ...box(x, y, w, h),
        opacity,
        transform: `scale(${scale})`,
        filter: blur ? `blur(${blur}px)` : undefined,
      }}
    >
      <div
        style={{
          ...full,
          borderRadius: 17,
          border: "1px solid #ceffe738",
          boxShadow:
            "0 8px 18px #031a1780,0 1px 4px #052c25,inset 0 0 8px #afe4c02e",
          background:
            "radial-gradient(ellipse 34% 5% at 25% 0,#70ffbf80,transparent),radial-gradient(ellipse 33% 6% at 84% 100%,#52ffba78,transparent)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 6,
          borderRadius: 13,
          background: "linear-gradient(120deg,#f7fff94d,#ffffff31)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset,
          borderRadius: 9,
          background: "#fcfdfc",
          color: "#1d2321",
          overflow: "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );
}
function Person({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="-20 -20 40 40"
      style={{
        ...box(x - size / 2, y - size / 2),
        borderRadius: "50%",
        background: "linear-gradient(60deg,#00b473,#008358bb,#002f2399)",
        boxShadow: "0 2px 10px #0218108a",
      }}
    >
      <circle r="19.4" stroke="#e8fff573" strokeWidth={1} fill="none" />
      <circle r={5.3} cy={-6} stroke="#d8fffa" fill="none" />
      <path d="M-12 16C-12 -2 12 -2 12 16" stroke="#d8fffa" fill="none" />
    </svg>
  );
}
function Metric({
  title,
  value,
  small = false,
}: {
  title: string;
  value: number;
  small?: boolean;
}) {
  return (
    <div
      style={{
        ...box(0, 0, 230, 98),
        transform: small ? "scale(.87)" : "none",
        transformOrigin: "0 0",
      }}
    >
      <div style={{ ...box(12, 8), fontWeight: 600, fontSize: 10 }}>
        {title}
      </div>
      {range(3).map((i) => (
        <div
          key={i}
          style={{
            ...box(147 + i * 22, 11, 18, 5),
            borderRadius: 5,
            background: i === 2 ? green : "#e7edeb",
          }}
        />
      ))}
      {[
        [12, 24, 34],
        [12, 31, 28],
        [44, 31, 27],
        [12, 76, 116],
        [12, 85, 82],
        [100, 85, 74],
      ].map(([x, y, w], i) => (
        <div
          key={i}
          style={{
            ...box(x, y, w, 1.4),
            background: i === 0 || i === 2 ? "#395f55" : "#b1c4bd",
          }}
        />
      ))}
      <div
        style={{
          ...box(12, 43),
          fontSize: 17,
          fontWeight: 500,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        $ {value.toLocaleString("en-US")}
      </div>
      <div style={box(192, 63)}>
        <UpArrow size={19} />
      </div>
    </div>
  );
}
function MixChart({ p }: { p: number }) {
  const sweep = p * 270;
  return (
    <div style={{ ...full, opacity: clamp(p * 3) }}>
      <div style={{ ...box(9, 8), fontSize: 10, fontWeight: 600 }}>
        Revenue mix
      </div>
      <div
        style={{
          ...box(31, 37, 58, 58),
          borderRadius: "50%",
          background: `conic-gradient(${green} ${sweep}deg,transparent 0deg)`,
        }}
      />
      <div
        style={{
          ...box(28, 34, 58, 58),
          borderRadius: "50%",
          background: "conic-gradient(transparent 270deg,#e0e9e5 270deg)",
        }}
      />
      <svg width={118} height={140} style={box(0, 0)} fill="none">
        <path
          d="M13 31h14l10 11M79 86l6 6h22"
          stroke="#3a4f49"
          strokeWidth={0.7}
        />
        <text x={14} y={29} fontSize={6} fill="#252a26">
          25%
        </text>
        <text x={90} y={90} fontSize={6} fill="#252a26">
          75%
        </text>
        {[0, 1].map((i) => (
          <g key={i} transform={`translate(9 ${114 + i * 14})`}>
            <rect width={96} height={3} fill="#e1ece8" />
            <rect width={(i ? 76 : 42) * p} height={3} fill={green} />
            <path d="M0 -4H32m6 0h18" stroke="#a6b8b0" strokeWidth="1" />
          </g>
        ))}
      </svg>
    </div>
  );
}
function AreaPlot({ side, p }: { side: number; p: number }) {
  const id = useId();
  const curve = side
    ? "M25 70L42 76 66 62 85 73 108 61 132 53 151 62 175 42 201 49 230 27"
    : "M25 83 C36 81 40 23 56 50 S75 14 89 41 S108 6 122 38 S139 2 155 33 S178 0 191 24 S214 42 230 77";
  return (
    <svg width="100%" height="100%" viewBox="0 0 249 100">
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor="#0aaa69" />
          <stop offset="1" stopColor="#8ce6bf" stopOpacity={0.17} />
        </linearGradient>
      </defs>
      <text x={13} y={16} fontSize={9} fontWeight={600} fill="#18352d">
        {side ? "Weekly trend" : "Cash flow"}
      </text>
      <g style={{ clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }}>
        <path d={`${curve} L230 86 H25Z`} fill={`url(#${id})`} />
        <path d={curve} fill="none" stroke="#32ab7d" strokeWidth="1.3" />
      </g>
      {range(13).map((i) => (
        <rect
          key={i}
          x={21 + i * 17}
          y={92}
          width="7"
          height="2"
          fill="#52655c"
        />
      ))}
      {range(6).map((i) => (
        <rect
          key={i}
          x="10"
          y={29 + 11 * i}
          width="4"
          height="2"
          fill="#52655c"
        />
      ))}
    </svg>
  );
}

type Point = readonly [number, number];
function Wire({ points, p }: { points: Point[]; p: number }) {
  if (p <= 0) return null;
  const end = points[points.length - 1];
  let d = `M${points[0].join(" ")}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i];
    const cut = (other: Point) => {
      const dx = other[0] - x;
      const dy = other[1] - y;
      const f = Math.min(0.48, 10 / Math.max(1, Math.hypot(dx, dy)));
      return `${x + dx * f} ${y + dy * f}`;
    };
    d += ` L${cut(points[i - 1])} Q${x} ${y} ${cut(points[i + 1])}`;
  }
  return (
    <g>
      <path
        d={`${d} L${end.join(" ")}`}
        stroke="#b3e9d4"
        strokeWidth=".9"
        strokeOpacity=".52"
        fill="none"
        pathLength={1}
        strokeDasharray="1"
        strokeDashoffset={1 - p}
      />
      {[points[0], end].map(([x, y], i) => (
        <g key={i} opacity={i ? ramp(p, 0.76, 1) : ramp(p, 0, 0.16)}>
          <circle
            cx={x}
            cy={y}
            r={5.5}
            fill="#5affba"
            style={{ filter: "blur(4px)" }}
          />
          <circle cx={x} cy={y} r={2.3} fill="#ebfff8" />
        </g>
      ))}
    </g>
  );
}
function KnowledgeWipe({ t }: { t: number }) {
  const wipeId = useId();
  return (
    <svg width={840} height={473} style={box(0, 0)}>
      <text
        x={-12 - 9210 * Math.max(0, t - 0.017)}
        y="250"
        fill="#fff"
        fontSize={43}
        fontWeight="600"
      >
        Linked insights
      </text>
      {[
        ["#75faba", "M440 26Q480 24 547 43", 547, 43, 4],
        ["#b7e1d8", "M319 183Q454 119 677 149", 677, 149, 4],
        ["#20fc95", "M275 313C505 355 545 320 716 270", 716, 270, 19],
        ["#ffb629", "M173 417Q307 419 434 373", 434, 373, 18],
      ].map(([stroke, d, x, y, r], i) => (
        <g
          key={i}
          transform={`translate(${t * (i > 1 ? 3278 : 2050)} ${t * (i === 3 ? -1300 : 210)})`}
        >
          <defs>
            <linearGradient id={`${wipeId}-${i}`}>
              <stop stopColor={String(stroke)} stopOpacity={0} />
              <stop offset=".53" stopColor={String(stroke)} />
            </linearGradient>
          </defs>
          <path
            stroke={`url(#${wipeId}-${i})`}
            strokeWidth={i === 2 ? 6 : 2}
            d={String(d)}
            fill="none"
          />
          <circle cx={x} cy={y} r={r} fill="#fff" />
        </g>
      ))}
    </svg>
  );
}
function LinkedMetrics() {
  const t = useTime();
  const enter = track(
    t,
    0.115,
    0.05,
    0.183,
    0.48,
    0.383,
    0.89,
    0.58,
    0.99,
    0.9,
    1,
    2.5,
    1.024,
  );
  const rootX = track(t, 0.15, 258, 0.183, 314, 0.55, 415);
  const rootY = track(
    t,
    0.15,
    232,
    0.72,
    224,
    0.883,
    191,
    1.08,
    173,
    1.62,
    155,
    1.95,
    136,
    2.32,
    95,
    2.5,
    88,
  );
  const pieX = track(t, 1.06, 370, 1.42, 365, 1.617, 249, 1.78, 214, 2.5, 210);
  const pieY = track(t, 1, 390, 1.3, 354, 1.82, 348, 2.5, 307);
  const pieIn = ease(t, 0.95, 1.077);
  const amountX = track(t, 1.54, 575, 1.78, 534, 2.5, 526);
  const amountY = track(t, 1.54, 329, 2.5, 270);
  const amountIn = ease(t, 1.51, 1.715);
  const leftY = track(t, 1.99, rootY + 88, 2.35, 291, 2.5, 312);
  const lowerL = ease(t, 2.17, 2.365);
  const lowerR = ease(t, 2.34, 2.47);
  const split = rootY + 92;
  return (
    <Stage background="#0c3025">
      <div style={gridScale}>
        <GreenLight t={t} />
        {t < 0.11 ? (
          <KnowledgeWipe t={t} />
        ) : (
          <>
            <svg width={840} height={473} style={box(0, 0)}>
              <Wire
                points={[
                  [80, leftY],
                  [100, leftY],
                  [100, rootY + 58],
                  [225, rootY + 58],
                  [225, rootY - 5],
                  [rootX - 135, rootY - 5],
                ]}
                p={ramp(t, 0.15, 0.47)}
              />
              <Wire
                points={[
                  [398, rootY + 69],
                  [398, split],
                  [pieX, split],
                  [pieX, pieY - 88],
                ]}
                p={ramp(t, 1.26, 1.65)}
              />
              <Wire
                points={[
                  [443, rootY + 68],
                  [443, split],
                  [551, split],
                  [551, amountY - 61],
                ]}
                p={ramp(t, 1.31, 1.67)}
              />
              <Wire
                points={[
                  [554, rootY - 39],
                  [614, rootY - 39],
                  [614, rootY + 76],
                  [687, rootY + 76],
                  [687, 216],
                ]}
                p={ramp(t, 2, 2.34)}
              />
            </svg>
            {[lowerL, lowerR].map((p, i) => (
              <div
                key={i}
                style={{
                  ...box(
                    i ? 542 : 51,
                    (i ? 293 : 330) + 34 * (1 - p),
                    i ? 293 : 250,
                    124,
                  ),
                  filter: "blur(1.22px)",
                  opacity: p,
                  transform: `scale(${0.59 + 0.41 * p})`,
                }}
              >
                <Pane x={0} y={0} w={i ? 293 : 250} h={126}>
                  <AreaPlot
                    side={i}
                    p={i ? ramp(t, 2.36, 2.548) : ramp(t, 2.18, 2.405)}
                  />
                </Pane>
                <Person x={i ? 283 : 249} y={i ? 8 : 116} size={35 * p} />
              </div>
            ))}
            {t < 0.17 && (
              <div
                style={{
                  ...box(171 + 1168 * (t - 0.11), 189, 104, 87),
                  borderRadius: 16,
                  background: "#2b7c5c99",
                }}
              />
            )}
            <Pane
              x={rootX - 129}
              y={rootY - 62}
              w={258}
              h={124}
              opacity={ramp(t, 0.13, 0.172)}
              scale={enter}
            >
              <Metric title="Net revenue" value={Math.round(75064 + 312 * t)} />
            </Pane>
            <Pane
              x={pieX - 69}
              y={pieY - 83}
              w={138}
              h={166}
              scale={0.44 + 0.56 * pieIn}
              opacity={pieIn}
            >
              <MixChart p={ease(t, 1.054, 1.342)} />
            </Pane>
            <Person
              x={pieX - 64}
              y={pieY - 78}
              size={35 * ease(t, 0.954, 1.26)}
            />
            <Pane
              x={amountX - 110}
              y={amountY - 54}
              w={220}
              h={108}
              scale={0.46 + 0.54 * amountIn}
              opacity={amountIn}
            >
              <Metric
                title="Orders"
                value={Math.round(69773 + 216 * t)}
                small
              />
            </Pane>
            <Person
              x={amountX - 115}
              y={amountY - 21}
              size={35 * ease(t, 1.54, 1.78)}
            />
          </>
        )}
      </div>
    </Stage>
  );
}

// Corner positions of the chart plane, sampled in a 448 × 252 guide.
// TL, TR, BR, BL stay in reading order as the panel passes edge-on.
const chartPoses = [
  [0, 215, 108, 253, 51, 250, 149, 210, 191],
  [2, 191, 94, 289, 21, 282, 171, 179, 217],
  [4, 165, 75, 342, -8, 334, 200, 132, 242],
  [8, 137, 53, 387, -18, 380, 236, 86, 254],
  [15, 117, 38, 413, -14, 411, 257, 51, 255],
  [25, 108, 30, 421, -10, 420, 263, 39, 254],
  [35, 103, 25, 425, -8, 425, 270, 31, 252],
  [48, 99, 18, 432, -3, 433, 280, 22, 249],
  [56, 96, 7, 434, 6, 440, 280, 8, 248],
  [59, 87, -12, 428, 25, 430, 294, -5, 248],
  [62, 80, -48, 395, 64, 395, 318, -8, 223],
  [63, 86, -68, 372, 74, 370, 324, 9, 209],
  [64, 112, -81, 336, 84, 331, 322, 47, 199],
  [65, 175, -98, 286, 91, 275, 311, 130, 196],
  [66, 228, 80, 251, -97, 243, 192, 217, 299],
  [67, 175, 76, 317, -57, 330, 208, 165, 277],
  [68, 137, 63, 351, -32, 371, 222, 132, 265],
  [69, 115, 53, 362, -17, 387, 225, 110, 258],
  [70, 104, 43, 363, -4, 390, 229, 99, 254],
  [72, 95, 29, 357, 16, 383, 231, 93, 246],
  [75, 93, 19, 347, 29, 370, 232, 94, 240],
  [82, 97, 13, 337, 35, 358, 232, 100, 237],
  [90, 101, 15, 333, 36, 353, 229, 105, 235],
  [98, 105, 17, 329, 37, 348, 226, 111, 231],
  [112, 104, 24, 309, 42, 327, 218, 111, 225],
];
// Project a flat, live SVG onto the interpolated quadrilateral.
function chartTransform(frame: number) {
  const next = chartPoses.findIndex((p) => p[0] >= frame);
  const b = chartPoses[next < 0 ? chartPoses.length - 1 : Math.max(1, next)];
  const a = next < 0 ? b : chartPoses[Math.max(0, next - 1)];
  const p = a === b ? 1 : ramp(frame, a[0], b[0]);
  const [x0, y0, x1, y1, x2, y2, x3, y3] = a
    .slice(1)
    .map((v, i) => (mix(v, b[i + 1], p) * 1280) / 448);
  const dx = x1 - x2,
    dy = y1 - y2,
    ex = x3 - x2,
    ey = y3 - y2;
  const sx = x0 - x1 + x2 - x3,
    sy = y0 - y1 + y2 - y3;
  const det = dx * ey - ex * dy;
  const g = (sx * ey - sy * ex) / det;
  const h = (dx * sy - dy * sx) / det;
  const matrix = [
    (x1 * (1 + g) - x0) / 720,
    (y1 * (1 + g) - y0) / 720,
    0,
    g / 720,
    (x3 * (1 + h) - x0) / 600,
    (y3 * (1 + h) - y0) / 600,
    0,
    h / 600,
    0,
    0,
    1,
    0,
    x0,
    y0,
    0,
    1,
  ];
  return `matrix3d(${matrix.join(",")})`;
}
const curves = [
  {
    name: "Organic",
    ink: "#00a982",
    end: 584,
    rise: 252,
    speed: 2.3,
    stop: 0.773,
  },
  {
    name: "Search",
    ink: "#059dd7",
    end: 545,
    rise: 153,
    speed: 2.7,
    stop: 0.736,
  },
  {
    name: "Direct",
    ink: "#5c5be5",
    end: 539,
    rise: 110,
    speed: 3,
    stop: 0.679,
  },
  {
    name: "Email",
    ink: "#ca27ce",
    end: 485,
    rise: 80,
    speed: 3.1,
    stop: 0.184,
  },
  {
    name: "Referral",
    ink: "#de770d",
    end: 553,
    rise: 168,
    speed: 4.7,
    stop: 0.25,
  },
];
function CurvePlot({ t }: { t: number }) {
  const progress = track(
    t,
    0,
    0,
    0.12,
    0.046,
    0.267,
    0.195,
    0.5,
    0.48,
    0.8,
    0.67,
    1.167,
    0.824,
    1.867,
    0.945,
    2.5,
    1,
  );
  return (
    <svg
      width={678}
      height={558}
      viewBox="0 0 678 558"
      style={{
        ...box(20, 20),
        borderRadius: 33,
        background: "#fff",
        color: "#090e18",
        fontSize: 22,
      }}
    >
      <text x="42" y="63" fontSize="26" fontWeight="500" letterSpacing="-.55">
        Channel performance
      </text>
      {[195, 130, 65, 0].map((v, i) => (
        <text key={v} x={98} y={126 + i * 94} textAnchor="end">
          {v ? `${v}K` : "0"}
        </text>
      ))}
      {range(6).map((i) => (
        <g key={i}>
          <line
            x1={151 + 92 * i}
            y1={103}
            x2={151 + 92 * i}
            y2={414}
            stroke="#c1c9d3"
            strokeWidth={1.15}
            strokeDasharray="3 7"
          />
          <text x={151 + 92 * i} y={463} fontSize={26} textAnchor="middle">
            ${2 + 2 * i}K
          </text>
        </g>
      ))}
      {curves.map(({ name, ink, end, rise, speed, stop }, index) => {
        const point = (n: number): Point => [
          151 + (end - 151) * n,
          416 - rise * (1 - Math.exp(-speed * n ** 0.8)),
        ];
        const points = (fraction: number) =>
          range(81)
            .map((i) => point((fraction * i) / 80).join(","))
            .join(" ");
        const [x, y] = point(progress * stop);
        const legendX = [77, 205, 324, 433, 521][index];
        return (
          <g key={name}>
            <polyline
              points={points(1)}
              stroke={ink}
              strokeWidth={2}
              fill="none"
              strokeDasharray="2 8"
              strokeLinecap="round"
              opacity={0.78}
            />
            <polyline
              points={points(progress * stop)}
              fill="none"
              stroke={ink}
              strokeWidth={3.7}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {progress > 0.05 && (
              <circle
                cx={x}
                cy={y}
                r="6"
                fill={ink}
                stroke="white"
                strokeWidth="4"
              />
            )}
            <circle cx={legendX} cy={516} r="6" fill={ink} />
            <text x={legendX + 14} y={523} fontSize={21}>
              {name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
function ChartTurn() {
  const t = useTime();
  return (
    <Stage
      background={`radial-gradient(ellipse 54% 66% at ${18 + 6 * Math.sin(t * 2)}% 2%,#91d9ff,#73b3ef99 39%,transparent 82%),radial-gradient(ellipse 39% 54% at ${84 + 7 * Math.cos(t)}% 93%,#74baf1,transparent),linear-gradient(107deg,#3076ee,#1a5ae2 61%,#1243c8)`}
    >
      <div
        style={{
          ...full,
          opacity: 0.18,
          backgroundImage: "radial-gradient(#c6eafc 1px,transparent 1px)",
          backgroundSize: "32px 30px",
          maskImage: "linear-gradient(120deg, transparent 40%, black)",
        }}
      />
      <div style={{ ...full, filter: `blur(${4 * (1 - ease(t, 0, 0.27))}px)` }}>
        <div
          style={{
            ...box(0, 0, 720, 600),
            borderRadius: 49,
            transformOrigin: "0 0",
            transform: chartTransform(t * 30),
            background:
              "linear-gradient(125deg,#eaffff67,#ffffff36 46%,#d9edff65)",
            border: "2px solid #e1ffffc9",
            boxShadow: "0 0 7px #ffffff5f, inset 1px 0 6px #cbeaff9e",
          }}
        >
          <CurvePlot t={t} />
        </div>
      </div>
    </Stage>
  );
}

export const scenes = {
  "sol-b-prompt-handoff": PromptHandoff,
  "sol-b-preview-assembly": PreviewAssembly,
  "sol-b-tool-trace": ToolTrace,
  "sol-b-order-slider": OrderSlider,
  "sol-b-board-glide": BoardGlide,
  "sol-b-linked-metrics": LinkedMetrics,
  "sol-b-chart-turn": ChartTurn,
};
