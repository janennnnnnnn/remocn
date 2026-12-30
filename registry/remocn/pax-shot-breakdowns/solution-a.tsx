"use client";

import {
  ArrowRight,
  ArrowUp,
  BookOpen,
  CalendarDays,
  ChartPie,
  ChevronDown,
  ChevronsUpDown,
  CircleDot,
  Columns2,
  FileText,
  FolderClosed,
  Grid2X2,
  Layers3,
  ListFilter,
  MessageSquare,
  Mic,
  Monitor,
  Palette,
  Plus,
  Search,
  Settings2,
  Shapes,
  Smartphone,
  SquarePen,
  Terminal,
} from "lucide-react";
import {
  type CSSProperties,
  type ReactNode,
  useId,
  useLayoutEffect,
  useRef,
} from "react";
import { AbsoluteFill } from "remotion";
import { useSceneConfig, useSceneFrame } from "@/lib/remocn/frame-rate";

// All keys below use local frames on a 30 fps timeline. Shapes, copy and
// sample data are drawn here, without loading any footage, fonts or audio.
function useFrame() {
  const frame = useSceneFrame();
  const { fps } = useSceneConfig();
  return (frame * 30) / fps;
}
const clip = (n: number) => Math.min(1, Math.max(0, n));
const ramp = (f: number, a: number, b: number) => clip((f - a) / (b - a));
const ease = (f: number, a: number, b: number) => {
  const t = ramp(f, a, b);
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
type Stop = [number, number];
function track(f: number, ...stops: Stop[]) {
  if (f <= stops[0][0]) return stops[0][1];
  for (let i = 1; i < stops.length; i++) {
    const [x, y] = stops[i - 1];
    const [end, value] = stops[i];
    if (f <= end) return mix(y, value, ramp(f, x, end));
  }
  return stops[stops.length - 1][1];
}

const box = (
  left: number,
  top: number,
  width?: number,
  height?: number,
): CSSProperties => ({ position: "absolute", left, top, width, height });
const row: CSSProperties = { display: "flex", alignItems: "center" };
const center: CSSProperties = { ...row, justifyContent: "center" };
const fill: CSSProperties = { position: "absolute", inset: 0 };
const font = '"Helvetica Neue", Arial, sans-serif';

function Frame({ color, children }: { color: string; children: ReactNode }) {
  return (
    <AbsoluteFill
      className="sol-a-scene"
      style={{
        background: color,
        color: "#101418",
        fontFamily: font,
        overflow: "hidden",
        lineHeight: 1.16,
        whiteSpace: "nowrap",
        isolation: "isolate",
      }}
    >
      <style>
        {".sol-a-scene, .sol-a-scene * { box-sizing: border-box; }"}
      </style>
      {children}
    </AbsoluteFill>
  );
}

function Arrow({
  x,
  y,
  size,
  blur = 0,
  stroke = 7,
  ink = "#030303",
  tilt = 0,
  shadow = 0,
}: {
  x: number;
  y: number;
  size: number;
  blur?: number;
  stroke?: number;
  ink?: string;
  tilt?: number;
  shadow?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 132"
      width={size}
      height={size * 1.32}
      style={{
        ...box(x, y),
        overflow: "visible",
        transformOrigin: "0 0",
        transform: `rotate(${tilt}deg)`,
        filter: `blur(${blur}px) drop-shadow(3px 7px ${shadow}px rgba(30,18,12,${shadow ? 0.21 : 0}))`,
      }}
    >
      <path
        d="M0 0 L94 76 L60 79 L78 113 A11 11 0 0 1 58 124 L39 88 L16 115 Z"
        fill={ink}
        stroke="#fff"
        strokeWidth={stroke}
        strokeLinejoin={stroke >= 8 ? "miter" : "round"}
      />
    </svg>
  );
}

// The eight output frames only contain the approach. Keep the button still
// under the pointer apart from the slight camera move.
function AddApproach() {
  const f = useFrame();
  const u = track(f, [0, 0], [2, 0.41], [4, 0.73], [7, 1]);
  const x = mix(671, 660, u);
  const d = mix(399, 410, u);
  return (
    <Frame color="#faf7f0">
      <div
        style={{
          ...box(x - d / 2, 356 - d / 2, d, d),
          ...center,
          background: "#ed3105",
          borderRadius: "50%",
        }}
      >
        <Plus size={d * 0.552} stroke="#fff" strokeWidth={2.32} />
      </div>
      <Arrow
        x={mix(696, 670, u)}
        y={mix(444, 398, u)}
        size={205}
        stroke={8.5}
        shadow={16}
        tilt={u * 2.5}
      />
    </Frame>
  );
}

const badgeText = "Labs";
const menuText = "Themes";
function MenuWide({ f }: { f: number }) {
  const drift = ramp(f, 0, 24);
  const items = [
    [Monitor, "Web layouts"],
    [Smartphone, "Mobile layouts"],
    [Palette, menuText],
  ] as const;
  return (
    <div
      style={{
        ...fill,
        transformOrigin: "224px 302px",
        transform: `translateY(${-3 * drift}px) scale(${1 + 0.105 * drift})`,
      }}
    >
      <div style={{ ...box(192, 52, 404), fontSize: 26, letterSpacing: -0.7 }}>
        <div
          style={{
            ...row,
            height: 65,
            paddingLeft: 19,
            gap: 16,
            color: "#fff",
            background: "#101417",
            borderRadius: 17,
          }}
        >
          <Plus size={37} />
          New collection
        </div>
        {items.map(([Icon, title]) => (
          <div
            key={title}
            style={{ ...row, height: 74, paddingLeft: 20, gap: 15 }}
          >
            <Icon size={37} strokeWidth={1.75} />
            {title}
            {title === menuText && (
              <span
                style={{
                  border: "1.8px solid",
                  fontSize: 20,
                  borderRadius: 6,
                  padding: "3px 8px",
                }}
              >
                {badgeText}
              </span>
            )}
          </div>
        ))}
      </div>
      <div
        style={{
          ...box(1050, 120),
          fontSize: 90,
          letterSpacing: -6,
          fontFamily: "Georgia, serif",
          filter: "blur(5px)",
          opacity: 0.49,
        }}
      >
        Explore ideas
      </div>
      <div
        style={{
          ...box(975, 449, 700, 200),
          borderRadius: 40,
          background: "#f1f4f7",
          color: "#85919b",
          fontSize: 24,
          filter: "blur(7px)",
          opacity: 0.55,
          padding: "28px 48px",
        }}
      >
        Search your collection
        <div style={{ ...row, marginTop: 55, gap: 18 }}>
          <Plus />
          <div style={{ background: "white", padding: 17, borderRadius: 40 }}>
            Shared projects
          </div>
        </div>
      </div>
    </div>
  );
}

function MenuClose({ f }: { f: number }) {
  const pan = ramp(f, 24, 48);
  const sweep = mix(750, 1082, ease(f, 34, 42));
  const contents = (
    <>
      <div
        style={{
          ...box(293, 43),
          ...row,
          gap: 53,
          fontSize: 79,
          filter: "blur(5.6px)",
          opacity: 0.51,
        }}
      >
        <Smartphone size={109} strokeWidth={1.55} />
        Mobile layouts
      </div>
      <div
        style={{
          ...box(282, 362, 1000, 130),
          ...row,
          gap: 45,
          fontSize: 84,
          letterSpacing: -4,
          transform: "translateY(-50%)",
        }}
      >
        <Palette size={128} strokeWidth={1.6} />
        {menuText}
        <div
          style={{
            ...center,
            border: "5px solid",
            borderRadius: 20,
            width: 195,
            height: 98,
            fontSize: 61,
            letterSpacing: -2.9,
          }}
        >
          {badgeText}
        </div>
      </div>
    </>
  );
  return (
    <div
      style={{
        ...fill,
        transformOrigin: "530px 360px",
        transform: `translateX(${-208 * pan}px) scale(${1 + 0.11 * pan})`,
      }}
    >
      <div
        style={{
          ...fill,
          filter: "blur(6px)",
          maskImage: `linear-gradient(to right,#000 ${sweep - 384}px,transparent ${sweep - 298}px,transparent ${sweep - 16}px,#000 ${sweep + 46}px)`,
        }}
      >
        {contents}
      </div>
      <div
        style={{
          ...fill,
          maskImage: `linear-gradient(to right,transparent ${sweep - 384}px,#000 ${sweep - 298}px,#000 ${sweep - 16}px,transparent ${sweep + 46}px)`,
        }}
      >
        {contents}
      </div>
    </div>
  );
}

// Read only our locally drawn label. Advect each ink sample from its own
// original position so seeking to a frame produces the same particles.
function drawBadge() {
  const label = document.createElement("canvas");
  label.width = 740;
  label.height = 402;
  const pen = label.getContext("2d", { willReadFrequently: true });
  if (!pen) return null;
  pen.fillStyle = pen.strokeStyle = "#111719";
  pen.lineWidth = 18;
  pen.beginPath();
  pen.roundRect(17, 17, 706, 368, 69);
  pen.stroke();
  pen.font = "228px Arial, sans-serif";
  pen.letterSpacing = "-10px";
  pen.textAlign = "center";
  pen.fillText(badgeText, 366, 276, 507);

  return { label, rgba: pen.getImageData(0, 0, 740, 402).data };
}

function DustBadge({ f }: { f: number }) {
  const mask = useRef<ReturnType<typeof drawBadge>>(null);
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;
    mask.current ??= drawBadge();
    if (!mask.current) return;
    const { label, rgba } = mask.current;
    ctx.clearRect(0, 0, 1280, 720);
    const p = ramp(f, 76, 120);
    const edge = Math.min(740, 771 - 670 * p ** 1.42);
    ctx.save();
    const sx = mix(0.913, 1.033, 1 - (1 - ramp(f, 48, 120)) ** 2);
    ctx.translate(644, 362);
    ctx.scale(sx, sx);
    ctx.translate(-370, -201);
    if (edge > 0) ctx.drawImage(label, 0, 0, edge, 402, 0, 0, edge, 402);
    if (edge < 740) {
      ctx.fillStyle = "#111719";
      for (let y = 0; y < 402; y++) {
        for (let x = Math.floor(edge); x < 740; x++) {
          const index = y * 740 + x;
          const ink = rgba[4 * index + 3];
          if (!ink) continue;
          const a = clip((x - edge) / 482);
          const twist = Math.sin(y * 0.031 + x * 0.014 + p * 2.5);
          const wave = Math.sin(x * 0.034 + y * 0.017 - p * 4);
          const nx = hash(index) - 0.5;
          const ny = hash(index + 309392) - 0.5;
          const dx = a * (266 + 54 * twist + 32 * wave) + a ** 1.33 * nx * 206;
          const dy = a * (-122 + 78 * wave + 32 * twist) + a ** 1.46 * ny * 246;
          ctx.globalAlpha = (ink / 255) * (1 - 0.55 * a);
          ctx.fillRect(x + dx, y + dy, 1.41, 1.41);
        }
      }
    }
    ctx.restore();
  }, [f]);
  return <canvas ref={ref} width={1280} height={720} style={fill} />;
}

function hash(n: number) {
  const m = Math.imul(n ^ (n >>> 16), 0x7feb352d);
  const h = Math.imul(m ^ (m >>> 15), 0x846ca68b);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function BadgeDissolve() {
  const f = useFrame();
  return (
    <Frame color="#fafffa">
      {f < 24 ? (
        <MenuWide f={f} />
      ) : f < 48 ? (
        <MenuClose f={f} />
      ) : (
        <>
          <div
            style={{
              ...box(0, 360),
              fontSize: 277,
              filter: "blur(3px)",
              letterSpacing: -16,
              transform: `translate(${-741 - ramp(f, 48, 120) * 53}px,-50%)`,
            }}
          >
            {menuText}
          </div>
          <DustBadge f={f} />
        </>
      )}
    </Frame>
  );
}
const blue = "#1462eb";
const taskData = [
  ["Draft schedule", "Partner portal", "Oct 08–15", "Planning, UX"],
  ["Prepare layouts", "Mobile release", "Nov 02–09", "Design"],
  ["Review modules", "Report builder", "Nov 10–15", "Engineering"],
] as const;
const projectIcons = [Layers3, Columns2, Grid2X2];

function Members({ index, count }: { index: number; count: number }) {
  return (
    <div style={row}>
      {Array.from({ length: count }, (_, n) => {
        const c = (index * 3 + n) % 7;
        const skin = [
          "#a56344",
          "#deb693",
          "#ffc896",
          "#e8a878",
          "#b66e43",
          "#f5cbab",
          "#8c4d36",
        ][c];
        const hair = [
          "#332226",
          "#341f1c",
          "#80442b",
          "#352823",
          "#201816",
          "#553a35",
          "#26191a",
        ][c];
        return (
          <div
            key={c}
            style={{
              ...center,
              position: "relative",
              width: 44,
              height: 44,
              background: [
                "#ab7ec0",
                "#42c2ab",
                "#edc364",
                "#fd8798",
                "#9ec6ea",
                "#b59cef",
                "#fcb255",
              ][c],
              borderRadius: "50%",
              overflow: "hidden",
              marginLeft: n ? -9 : 0,
              border: "3px solid white",
            }}
          >
            <div
              style={{
                ...box(8, 5, 28, c % 2 === 1 ? 37 : 23),
                background: hair,
                borderRadius: "48%",
              }}
            />
            <div
              style={{
                ...box(5, 31, 34, 23),
                background: c % 2 ? "#244258" : "#4c3271",
                borderRadius: "50%",
              }}
            />
            <div
              style={{
                ...box(12, 11, 20, 22),
                background: skin,
                borderRadius: "38% 38% 47% 47%",
                transform: `rotate(${(c - 3) * 4}deg)`,
              }}
            >
              <div
                style={{
                  ...box(4, 8, 2, 2),
                  background: "#251715",
                  boxShadow: "9px 0 #251715",
                  borderRadius: 4,
                }}
              />
              <div
                style={{
                  ...box(7, 12, 6, 3),
                  borderBottom: "1.5px solid #6b372b",
                  borderRadius: "50%",
                }}
              />
            </div>
          </div>
        );
      })}
      <div
        style={{
          ...center,
          position: "relative",
          width: 24,
          height: 24,
          borderRadius: 30,
          background: "#141312",
          color: "white",
          marginLeft: -8,
        }}
      >
        <Plus size={13} />
      </div>
    </div>
  );
}

function TasksOverview({ f }: { f: number }) {
  const move = ramp(f, 0, 24);
  const headers = ["Task", "Members", "Project", "Deadline"];
  const grid: CSSProperties = {
    display: "grid",
    alignItems: "center",
    gridTemplateColumns: "54px 258px 252px 342px 206px",
    borderBottom: "2px solid #d7d9da",
    paddingLeft: 34,
  };
  const check = (
    <div
      style={{
        width: 26,
        height: 26,
        border: "2px solid #d5d9da",
        borderRadius: 5,
      }}
    />
  );
  return (
    <>
      <div
        style={{
          ...box(170 - 19 * move, -100, 1730, 980),
          background: "#edf1f3",
          boxShadow: "0 0 37px #31171220",
        }}
      >
        <div
          style={{
            ...box(50, 66),
            fontSize: 64,
            fontWeight: 500,
            letterSpacing: -2,
          }}
        >
          Project assignments
        </div>
        <div
          style={{
            ...box(50, 151),
            fontSize: 24,
            color: "#5b6267",
            letterSpacing: -0.4,
          }}
        >
          Three tasks are ready for your team to review.
        </div>
        <div
          style={{
            ...box(64, 255, 904, 91),
            ...row,
            background: "#fff",
            borderRadius: 54,
            justifyContent: "space-evenly",
            fontSize: 24,
          }}
        >
          {["All", "Assigned", "Ongoing", "Upcoming", "Finished"].map(
            (item, i) => (
              <div
                key={item}
                style={{
                  padding: i === 1 ? "18px 30px" : "18px 12px",
                  borderRadius: 42,
                  background: i === 1 ? blue : "transparent",
                  color: i === 1 ? "#fff" : "#232527",
                }}
              >
                {item}
              </div>
            ),
          )}
          <div
            style={{
              ...center,
              width: 62,
              height: 62,
              borderRadius: 36,
              background: "#edf1f4",
            }}
          >
            <Plus size={30} />
          </div>
        </div>
        <div
          style={{
            ...box(64, 377, 1520, 570),
            borderRadius: 49,
            background: "#fff",
            color: "#323638",
          }}
        >
          <div style={{ ...grid, height: 123, fontSize: 24, fontWeight: 500 }}>
            {check}
            {headers.map((item, i) => (
              <div
                key={item}
                style={{ ...row, gap: 17, paddingLeft: i === 2 ? 58 : 0 }}
              >
                {item}
                <ChevronsUpDown size={18} />
              </div>
            ))}
          </div>
          {taskData.map(([task, project, deadline], i) => {
            const Icon = projectIcons[i];
            return (
              <div
                key={task}
                style={{ ...grid, height: 101, color: "#646769", fontSize: 19 }}
              >
                {check}
                <span style={{ color: "#9a9d9f" }}>{task}</span>
                <div>
                  <Members index={i} count={!i && f < 16 ? 2 : 3} />
                </div>
                <div style={{ ...row, gap: 15 }}>
                  <div
                    style={{
                      ...center,
                      background: blue,
                      color: "white",
                      borderRadius: "50%",
                      width: 45,
                      height: 45,
                    }}
                  >
                    <Icon size={22} />
                  </div>
                  {project}
                </div>
                <span>{deadline}</span>
              </div>
            );
          })}
        </div>
      </div>
      <Arrow
        x={track(f, [0, 660], [5, 666], [15, 658], [20, 661], [23, 662])}
        y={mix(490, 449, ease(f, 0, 5))}
        size={26}
        stroke={0}
      />
    </>
  );
}

function TasksClose({ f }: { f: number }) {
  const press = track(
    f,
    [38, 1],
    [40, 0.88],
    [43, 0.916],
    [46, 0.97],
    [48, 1],
    [57, 1],
    [62, 1.13],
  );
  const live = f >= 41;
  const light = ease(f, 47, 59);
  const grid: CSSProperties = {
    display: "grid",
    gridTemplateColumns: "443px 425px",
    alignItems: "center",
    borderBottom: "3px solid #d3d3d3",
    height: 202,
  };
  return (
    <>
      <div
        style={{
          ...box(-190, -70, 1181, 900),
          background: "#edf1f3",
          boxShadow: "12px 0 48px #31171225",
        }}
      >
        <div
          style={{
            ...box(190, 95 - 16 * ramp(f, 24, 62), 864, 800),
            borderRadius: "0 91px 0 0",
            background: "#fff",
            fontSize: 40,
            letterSpacing: -1.1,
          }}
        >
          <div
            style={{
              ...grid,
              height: 247,
              fontWeight: 500,
              fontSize: 47,
              color: "#333",
            }}
          >
            <span style={{ paddingLeft: 138 }}>Type</span>
            <span style={{ paddingLeft: 124 }}>Status</span>
          </div>
          {taskData.map(([, , , label], i) => (
            <div key={label} style={grid}>
              <span style={{ paddingLeft: 64, color: "#696c6c" }}>{label}</span>
              <div
                style={{
                  ...center,
                  marginLeft: 84,
                  width: 221,
                  height: 90,
                  borderRadius: 50,
                  color: "white",
                  background:
                    !i && live
                      ? `rgb(6 ${73 + 96 * light} ${30 + 32 * light})`
                      : "#c8c8c8",
                  boxShadow:
                    !i && live
                      ? `0 3px 16px rgba(5,120,33,${0.17 * light})`
                      : "none",
                  transform: `scale(${!i ? press : 1})`,
                }}
              >
                {!i && live ? "Active" : "Draft"}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Arrow
        x={track(f, [24, 580], [30, 665], [34, 688], [53, 688], [62, 678])}
        y={track(f, [24, 529], [30, 425], [34, 400], [52, 395], [62, 401])}
        size={track(f, [24, 54], [38, 50], [40, 40], [43, 45], [48, 51])}
        stroke={0}
      />
    </>
  );
}

const teamNames = ["Avery", "Jamie", "Robin", "Ellis", "Sasha"];
const workColors = ["#1b66d2", "#ec971f", "#ac3aaf", "#ce5b32", "#2256c7"];
const glass: CSSProperties = {
  background: "linear-gradient(140deg,#ffffff8f,#fff4)",
  borderRadius: 9,
  boxShadow: "0 0 10px #19282b0a, inset 0 0 1px white",
  overflow: "hidden",
  position: "relative",
};
function MiniDashboard() {
  return (
    <div
      style={{
        ...box(287, 43, 706, 565),
        background:
          "linear-gradient(125deg,#fbfaffda,#ccdae8ef 37%,#f6f8fbed 57%,#d8e2e9f5)",
        borderRadius: 12,
        color: "#21292c",
        boxShadow: "0 9px 37px #190d211d, inset 0 0 3px #fff",
        fontSize: 9,
      }}
    >
      <div style={{ ...box(18, 10, 666, 27), ...row, gap: 17 }}>
        <b style={{ ...row, gap: 4, fontSize: 14 }}>
          <Grid2X2 size={18} color={blue} />
          Workspace
        </b>
        {["Home", "People", "Calendar", "Tasks", "Reports"].map((label, i) => (
          <span
            key={label}
            style={{
              padding: i === 1 ? "4px 15px" : 0,
              borderRadius: 14,
              background: i === 1 ? blue : "",
              color: i === 1 ? "white" : "",
            }}
          >
            {label}
          </span>
        ))}
        <div
          style={{
            ...row,
            marginLeft: "auto",
            gap: 6,
            background: "#afbed355",
            width: 85,
            borderRadius: 15,
            padding: 4,
          }}
        >
          <Search size={11} />
          Find
        </div>
        <Settings2 size={13} />
        <CircleDot size={15} color={blue} />
      </div>
      <div
        style={{
          ...box(19, 64),
          fontSize: 23,
          fontWeight: 500,
          letterSpacing: -0.7,
        }}
      >
        Team activity
      </div>
      <div style={{ ...box(19, 98), fontSize: 8 }}>
        Updates from the last seven days across all departments
      </div>
      <div
        style={{
          ...box(560, 83, 123, 25),
          ...center,
          borderRadius: 18,
          background: "#1654b5",
          color: "#fff",
        }}
      >
        + Invite member
      </div>
      <div
        style={{
          ...box(16, 127, 674, 178),
          display: "grid",
          gap: 9,
          gridTemplateColumns: "133px 171px 172px auto",
        }}
      >
        {[
          "Team overview",
          "Weekly capacity",
          "Office attendance",
          "Recent updates",
        ].map((name, i) => (
          <div key={name} style={{ ...glass, padding: 10 }}>
            <div
              style={{
                ...row,
                justifyContent: "space-between",
                marginBottom: 10,
              }}
            >
              <b>{name}</b>
              <ArrowUp size={9} style={{ transform: "rotate(45deg)" }} />
            </div>
            {i === 0 &&
              [
                "All members",
                "Full time",
                "Remote",
                "New hires",
                "On leave",
                "Open roles",
                "Teams",
              ].map((label, n) => (
                <div
                  key={label}
                  style={{
                    ...row,
                    justifyContent: "space-between",
                    background: "#8093a21c",
                    fontSize: 7,
                    height: 18,
                    paddingInline: 5,
                    marginBottom: 1.5,
                  }}
                >
                  <span>{label}</span>
                  <span>{[214, 151, 95, 12, 3, 9, 23][n]}</span>
                </div>
              ))}
            {i === 1 && (
              <>
                <div style={{ ...box(0, 98, 171), textAlign: "center" }}>
                  Available
                  <br />
                  <b style={{ fontSize: 13 }}>1,450 h</b>
                </div>
                {Array.from({ length: 34 }, (_, j) => {
                  const a = ((j % 17) * Math.PI) / 16;
                  const r = j > 16 ? 52 : 39;
                  return (
                    <div
                      key={j}
                      style={{
                        ...box(
                          83 - Math.cos(a) * r,
                          96 - Math.sin(a) * r,
                          6,
                          6,
                        ),
                        background:
                          j % 17 < 13
                            ? j > 16
                              ? "#173184"
                              : "#3b79dd"
                            : "#adb7cb",
                        borderRadius: 6,
                      }}
                    />
                  );
                })}
                <div
                  style={{
                    ...box(16, 127, 136),
                    ...row,
                    justifyContent: "space-between",
                    fontSize: 8,
                  }}
                >
                  <span>● 825 h</span>
                  <span>● 625 h</span>
                </div>
              </>
            )}
            {i === 2 && (
              <>
                <div style={{ color: "#227b47", fontSize: 8, marginLeft: 15 }}>
                  ↗ 12% this week
                </div>
                <div
                  style={{
                    ...box(24, 56, 137),
                    display: "grid",
                    gridTemplateColumns: "repeat(7, 17px)",
                    gap: 2,
                  }}
                >
                  {Array.from({ length: 28 }, (_, j) => (
                    <div
                      key={j}
                      style={{
                        height: 17,
                        borderRadius: 20,
                        background: [
                          "#aab3ba",
                          "#a7c5ef",
                          "#4c88e8",
                          "#1758b6",
                        ][
                          j >= 14 && j <= 20 ? 3 : Math.floor(hash(j + 2) * 3.2)
                        ],
                      }}
                    />
                  ))}
                </div>
              </>
            )}
            {i === 3 &&
              teamNames.slice(0, 3).map((n, j) => (
                <div
                  key={n}
                  style={{
                    ...row,
                    gap: 6,
                    padding: 6,
                    height: 23,
                    fontSize: 7.5,
                    marginTop: 6,
                    borderRadius: 4,
                    background: j === 1 ? "#1d59b9" : "#edf0f4a1",
                    color: j === 1 ? "#fff" : "#334",
                  }}
                >
                  <div
                    style={{
                      background: workColors[j],
                      borderRadius: 10,
                      width: 12,
                      height: 12,
                    }}
                  />
                  <div>
                    <b>{n} updated a task</b>
                    <br />
                    {10 + j * 3} minutes ago
                  </div>
                </div>
              ))}
            {i > 0 && (
              <div
                style={{
                  ...box(11, 155, undefined, 14),
                  right: 11,
                  background: "#fff9",
                  textAlign: "center",
                  borderRadius: 6,
                  fontSize: 7,
                  paddingTop: 3,
                  width: "auto",
                }}
              >
                Open report
              </div>
            )}
          </div>
        ))}
      </div>
      <div
        style={{
          ...box(16, 314, 674, 240),
          display: "grid",
          gridTemplateColumns: "450px auto",
          gap: 10,
        }}
      >
        <div style={{ ...glass, padding: 16 }}>
          <div style={{ ...row, gap: 16 }}>
            <b>Work log</b>
            <span>Requests</span>
            <span>Time off</span>
            <span style={{ marginLeft: "auto" }}>All teams</span>
            <ListFilter size={11} />
          </div>
          <div
            style={{
              ...row,
              fontSize: 11,
              marginBlock: 17,
              justifyContent: "space-between",
            }}
          >
            173 active members
            <span style={{ fontSize: 8 }}>This week　 /　 All offices</span>
          </div>
          {["Member", ...teamNames].map((name, i) => (
            <div
              key={name}
              style={{
                display: "grid",
                gridTemplateColumns: "22px 80px 80px 70px 70px auto",
                alignItems: "center",
                height: 26,
                borderBottom: "1px solid #7e8a941f",
                paddingLeft: 12,
                background: "#f8fbfe50",
                fontSize: 7,
              }}
            >
              <span>□</span>
              <span>
                {i > 0 && "●　"}
                {name}
              </span>
              <span
                style={{
                  background: workColors[i - 1],
                  color: i ? "white" : "",
                  padding: "2px 0",
                  width: 48,
                  textAlign: "center",
                  borderRadius: 12,
                }}
              >
                {["Team", "Product", "Sales", "Design", "People", "Product"][i]}
              </span>
              <span>{i ? "09 : 05" : "Start"}</span>
              <span>{i ? "17 : 30" : "End"}</span>
              <span>{i ? "Full time" : "Schedule"}</span>
            </div>
          ))}
        </div>
        <div style={{ ...glass, padding: 12 }}>
          <b style={{ fontSize: 12 }}>Open positions</b>
          <div style={{ ...row, gap: 14, fontSize: 8, margin: "12px 0" }}>
            All
            <span
              style={{
                background: blue,
                borderRadius: 12,
                padding: "3px 10px",
                color: "#fff",
              }}
            >
              Active
            </span>
            Later
          </div>
          {["Project lead", "Data analyst", "UX researcher"].map((title, i) => (
            <div
              key={title}
              style={{
                background: "#ffffffad",
                borderRadius: 7,
                padding: 8,
                marginBottom: 9,
                fontSize: 8,
              }}
            >
              <div style={{ ...row, gap: 7, fontSize: 9 }}>
                <div
                  style={{
                    width: 16,
                    height: 16,
                    background: "#124aba",
                    borderRadius: 4,
                  }}
                />
                {title}
              </div>
              <div
                style={{
                  ...row,
                  marginTop: 10,
                  justifyContent: "space-between",
                }}
              >
                {8 + i * 6} applicants
                <span
                  style={{
                    background: "#2872df",
                    borderRadius: 10,
                    padding: "2px 8px",
                    color: "#fff",
                  }}
                >
                  Review
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const dockColors = [
  "#4384cd",
  "#2496ca",
  "#dc7c4e",
  "#353181",
  "#7665c9",
  "#213957",
  "#673717",
  "#327760",
  "#5b67be",
  "#225693",
  "#40a5d4",
  "#b6ae76",
];
const dockIcons = [
  FolderClosed,
  Search,
  Shapes,
  ChartPie,
  Grid2X2,
  Monitor,
  FileText,
  MessageSquare,
  CalendarDays,
  SquarePen,
  Layers3,
  Settings2,
];

function Desktop() {
  const gradient = useId();
  return (
    <div
      style={{
        ...box(0, 0, 1280, 720),
        overflow: "hidden",
        background:
          "radial-gradient(ellipse at 70% 6%, #ffdb98aa, transparent 53%),radial-gradient(ellipse at 25% 36%,#ffdaa3 0,transparent 50%),linear-gradient(#d8754f,#ebb680 28%,#d99f93 51%,#744256 78%)",
      }}
    >
      <svg width="1280" height="720" viewBox="0 0 1280 720" style={fill}>
        <defs>
          <linearGradient id={`${gradient}-cliff`} x2=".13" y2="1">
            <stop stopColor="#47182a" />
            <stop offset="1" stopColor="#200c1c" />
          </linearGradient>
          <linearGradient id={`${gradient}-sand`} x2="-.1" y2="1">
            <stop stopColor="#ef8445" />
            <stop offset=".13" stopColor="#a3351d" />
            <stop offset=".46" stopColor="#4a1520" />
            <stop offset="1" stopColor="#1d0d1b" />
          </linearGradient>
          <linearGradient id={`${gradient}-ridge`} x2=".9" y2=".1">
            <stop stopColor="#662126" />
            <stop offset="1" stopColor="#e26233" />
          </linearGradient>
        </defs>
        <path
          d="M0 506 Q98 455 131 435 Q152 421 233 399 L392 328 L530 357 L823 315 Q931 358 1050 288 Q1089 259 1117 280 L1280 362 V720 H0Z"
          fill={`url(#${gradient}-cliff)`}
        />
        <path
          d="M1082 273 Q1100 267 1117 280 L1280 360 L1280 399 Q1164 355 1082 273"
          fill={`url(#${gradient}-ridge)`}
        />
        <path d="M0 513 Q154 488 375 412 L322 548 L0 566Z" fill="#32101b" />
        <path
          d="M0 558 Q264 483 459 425 Q698 344 1280 549 V720 H0Z"
          fill={`url(#${gradient}-sand)`}
        />
        <path
          d="M0 569 Q440 582 688 623 Q1065 652 1280 584 V720 H0Z"
          fill={`url(#${gradient}-sand)`}
        />
      </svg>
      <MiniDashboard />
      <div
        style={{
          ...box(266, 631, 750, 69),
          ...center,
          gap: 13,
          background: "#ffffff45",
          borderRadius: 14,
          boxShadow: "inset 1px 1px 3px #ffffff54",
        }}
      >
        {dockIcons.map((Icon, i) => (
          <div
            key={i}
            style={{
              ...center,
              width: 48,
              height: 48,
              borderRadius: 11,
              color: "#e3edf9",
              background: `linear-gradient(145deg,#ffffff3d,transparent),${dockColors[i]}`,
              boxShadow: "0 2px 3px #140b2933",
            }}
          >
            <Icon size={30} />
          </div>
        ))}
      </div>
    </div>
  );
}

function Study() {
  return (
    <div
      style={{
        ...box(-200, -125, 1680, 970),
        overflow: "hidden",
        background:
          "linear-gradient(5deg, #201416 4%, transparent 65%),radial-gradient(ellipse at 79% 45%, #e3b299, #8e6f62 36%, #574646 60%, #201d24 100%)",
      }}
    >
      <div
        style={{
          ...fill,
          opacity: 0.59,
          background:
            "repeating-linear-gradient(18deg, transparent 0 49px, #ffd5a943 61px 96px,transparent 100px 120px)",
          filter: "blur(10px)",
          maskImage: "linear-gradient(34deg,transparent 49%,#000 76%)",
        }}
      />
      <div
        style={{
          ...box(0, 724, 1680, 84),
          background:
            "repeating-linear-gradient(179deg,#56180008 1px, transparent 3px 6px),linear-gradient(#32180747 0, transparent 38%,#ffedc9a6 51%,#4a281f6b 54%,transparent 57%,#25120b40),radial-gradient(ellipse at 62% 34%,#ffedcc,#b0896f 45%,#4e332e 85%)",
          boxShadow: "0 33px 62px #140907",
        }}
      />
      <div
        style={{
          ...box(0, 808, 1680, 170),
          background: "linear-gradient(#1a0e0df5,#221413c9)",
        }}
      />
      <div
        style={{
          ...box(814, 582, 44, 137),
          background:
            "linear-gradient(90deg,#2b2324,#a3948c 4%,#766963 84%,#c3b1a3 92%,#392623)",
          boxShadow: "inset 0 50px 46px #261d20",
        }}
      />
      <div
        style={{
          ...box(700, 714, 269, 39),
          borderRadius: 6,
          transform: "perspective(190px) rotateX(28deg)",
          background:
            "linear-gradient(#705d57,#d4c0b3 21%,#c9bbb8 90%,#59433b 96%)",
          boxShadow: "-12px 4px 9px #251516, -71px 2px 11px #270d1088",
        }}
      />
      <div
        style={{
          ...box(466, 241, 733, 366),
          background: "linear-gradient(180deg,#130c0f,#251517 92%,#311e20)",
          boxShadow: "0 3px 5px #1812157f,-64px 24px 86px #160e1840",
          borderRadius: 6,
        }}
      >
        <div
          style={{
            ...box(5, 5),
            transformOrigin: "0 0",
            transform: "scale(.565,.485)",
          }}
        >
          <Desktop />
        </div>
      </div>
      <div
        style={{
          ...box(1109, 722, 65, 37),
          background:
            "radial-gradient(circle at 75% 26%,#ffdfbc,#906b62 43%,#29171e 74%)",
          borderRadius: "70% 57% 34% 61%",
          boxShadow: "-27px 4px 9px #4c1e14a8",
        }}
      />
      {[0, 1].map((i) => (
        <div
          key={i}
          style={{
            ...box(1225 + i * 58, 690 - i * 14, 47, 57 + i * 14),
            borderRadius: "50% / 8%",
            background:
              "linear-gradient(90deg,#271818,#533932 30%,#201418 80%,#583c35)",
            boxShadow: "-28px 2px 7px #51291487",
          }}
        >
          {!!i &&
            [-15, -8, 10, 22, 30].map((a, j) => (
              <div
                key={a}
                style={{
                  ...box(9 + j * 6, -55 + j * 3, 4, 56 - j * 3),
                  background: "#352024",
                  transformOrigin: "bottom",
                  transform: `rotate(${a}deg)`,
                }}
              />
            ))}
        </div>
      ))}
      <div
        style={{
          ...box(357, 599, 80, 111),
          borderRadius: "36% 36% 27% 27%",
          background:
            "linear-gradient(100deg,#291e1e,#302825 47%,#5e4a42 71%,#271d1a)",
          boxShadow: "-13px 8px 24px #1a0f12a6",
        }}
      >
        <div
          style={{
            ...box(11, -32, 55, 40),
            background: "linear-gradient(90deg,#291815,#362c2c,#5d4b42)",
            borderRadius: "23% 23% 12% 12%",
            boxShadow: "inset 0 5px 2px #160b09",
          }}
        />
        {[-39, -14, 26, 45].map((angle, i) => (
          <div
            key={angle}
            style={{
              ...box(31, -30, 12, 20 + i * 7),
              transformOrigin: "top",
              transform: `rotate(${angle + 180}deg)`,
              borderRadius: "90% 2%",
              background: "linear-gradient(#231a10,#40432d)",
            }}
          />
        ))}
      </div>
      {[0, 1].map((i) => (
        <div
          key={i}
          style={{
            ...box(120 - i * 24, 700 - i * 35, 373, 51 - i * 24),
            transform: `rotate(${-2 + i * 4}deg)`,
            background:
              "repeating-linear-gradient(179deg,transparent 1px 3px,#49211424 3px 4px),linear-gradient(93deg,#231a19 48.5%,#97786b 49.6%,#d6b9a3 96%,#795e52)",
            borderBlock: `5px solid ${i ? "#302c30" : "#48291c"}`,
            borderRadius: 5,
            boxShadow: "-18px 6px 12px #1f1215",
          }}
        />
      ))}
      <div
        style={{
          ...box(1095, 320, 308, 417),
          background: "linear-gradient(135deg,#ffe9ae32,transparent 81%)",
          filter: "blur(18px)",
          clipPath: "polygon(79% 0, 97% 14%, 83% 100%,0 92%)",
          opacity: 0.43,
        }}
      />
      <div
        style={{
          ...box(1454, 169, 7, 564),
          background: "linear-gradient(90deg,#413231,#9c8473,#2c2629)",
        }}
      />
      <div
        style={{
          ...box(1401, 265, 74, 9),
          transform: "rotate(-39deg)",
          background: "linear-gradient(#bba496,#2f2123)",
        }}
      />
      <div
        style={{
          ...box(1355, 268, 82, 94),
          transform: "rotate(35deg)",
          background: "linear-gradient(90deg,#4c3831,#fff1d7 57%,#615250)",
          borderRadius: "48% 48% 22% 22%",
        }}
      >
        <div
          style={{
            ...box(-2, 68, 86, 33),
            borderRadius: "50%",
            background: "radial-gradient(#fffdda,#f7d488)",
            boxShadow: "0 22px 62px #ffe2a095",
          }}
        />
      </div>
      <div
        style={{
          ...box(1360, 610, 173, 143),
          background: "linear-gradient(90deg,#674137,#dbc6b7 54%,#aaa09e)",
          borderRadius: "8px 8px 28px 26px",
          boxShadow: "-23px 5px 12px #49201785",
        }}
      >
        {Array.from({ length: 63 }, (_, i) => (
          <div
            key={i}
            style={{
              ...box(
                17 + hash(i) * 124,
                0,
                3 + hash(i + 2) * 4,
                26 + hash(i + 5) * 83,
              ),
              transformOrigin: "50% 0",
              transform: `rotate(${154 + hash(i + 31) * 50}deg)`,
              background: `linear-gradient(#302415,hsl(${60 + hash(i) * 20} 32% ${24 + hash(i + 71) * 31}%))`,
              borderRadius: "0 0 85% 65%",
            }}
          />
        ))}
      </div>
    </div>
  );
}

function TaskStatus() {
  const f = useFrame();
  const room = f < 90;
  const zoom = room
    ? track(f, [63, 0.87], [66, 0.947], [76, 1], [88, 1.114], [89, 1.14])
    : track(f, [90, 0.973], [96, 0.993], [108, 1], [116, 1.075]);
  const blur = track(f, [87, 0], [89, 3.1], [90, 6.5], [91, 3.5], [93, 0]);
  return (
    <Frame
      color={
        f < 24
          ? "linear-gradient(180deg,#f3eff0 20%,#f3e4bd 79%)"
          : f < 63
            ? "linear-gradient(#f5e3b8,#f4eff0 66%)"
            : "#29181d"
      }
    >
      {f < 24 ? (
        <TasksOverview f={f} />
      ) : f < 63 ? (
        <TasksClose f={f} />
      ) : (
        <div
          style={{
            ...fill,
            transform: `scale(${zoom})`,
            filter: `blur(${blur}px)`,
          }}
        >
          {room ? <Study /> : <Desktop />}
        </div>
      )}
    </Frame>
  );
}
// The installation and composer views share a halftone backdrop and a
// geometric add-on tile, drawn at different scales for each cut.
function PrintBackdrop({ warm, shift }: { warm: number; shift: number }) {
  return (
    <div style={{ ...fill, background: "#a6dafa", overflow: "hidden" }}>
      <div
        style={{
          ...box(-196, -206, 1790, 1190),
          fontFamily: "Arial, sans-serif",
          fontWeight: 900,
          fontSize: 636,
          letterSpacing: -68,
          lineHeight: 0.69,
          transform: `translate(${shift}px,16px) scaleX(.89)`,
          color: "#000007",
          textShadow:
            "0 0 19px #000037, 2px 5px 42px #002eb0, 4px 7px 69px #00bdff",
          filter: "blur(6px)",
        }}
      >
        Ideas
        <br />
        search
        <br />
        Ideas
      </div>
      <div
        style={{
          ...fill,
          background:
            "linear-gradient(95deg,#56c3feea 2%,transparent 21%,transparent 80%,#78cfffcc),linear-gradient(8deg, transparent 40%,#69c6fe77 51%,transparent 65%)",
        }}
      />
      <div
        style={{
          ...fill,
          mixBlendMode: "screen",
          background:
            "radial-gradient(ellipse at 40% 10%,#ff8deb, transparent 60%),linear-gradient(162deg,#ff74ec,#f33407 39%,#ff6b07 57%,#00bdff 76%,#47109f)",
          opacity: warm,
        }}
      />
      <div
        style={{
          ...fill,
          background:
            "linear-gradient(160deg,#ffeff793,transparent 26%,#ffebf7d4 42%,transparent 58%,#bff9ffc2 72%,transparent 80%)",
          opacity: warm,
        }}
      />
      {warm > 0 && (
        <div style={{ ...fill, opacity: warm, filter: "blur(1.5px)" }}>
          <div
            style={{
              ...box(0, 407, 545, 212),
              ...row,
              alignItems: "end",
              paddingLeft: 44,
              gap: 6,
              maskImage:
                "linear-gradient(to right,transparent,black 38%,transparent 92%)",
            }}
          >
            {[41, 78, 93, 57, 147, 88, 189, 66, 92, 158, 74, 99, 81, 54].map(
              (height, i) => (
                <div
                  key={i}
                  style={{
                    height,
                    width: 24,
                    background:
                      "linear-gradient(90deg,#dd2359,#f7795c 17%,#f89ed6 34%,#cd2272 94%)",
                    boxShadow: "1px 0 18px #ee4331",
                  }}
                />
              ),
            )}
          </div>
          <div
            style={{
              ...box(0, 455, 1280, 265),
              clipPath:
                "polygon(0 76%,20% 66%,35% 53%,55% 39%,69% 18%,82% 31%,100% 14%,100% 100%,0 100%)",
              background:
                "radial-gradient(ellipse at 76% 54%, #8fdfff,transparent 38%),linear-gradient(160deg,#d6f9ff 44%,#21caf6 53%,#0479cb 67%,#002792 91%)",
            }}
          />
        </div>
      )}
      <div
        style={{
          ...fill,
          backgroundImage: "radial-gradient(#fff8 .85px, transparent 1.6px)",
          backgroundSize: "11px 11px",
          opacity: 0.65,
        }}
      />
    </div>
  );
}

function Exposure({ amount }: { amount: number }) {
  if (!amount) return null;
  return (
    <div
      style={{
        ...fill,
        background:
          "radial-gradient(ellipse at 41% 68%,#fff, transparent 53%),linear-gradient(33deg,#00ceff 12%,#f88a1a 42%,#ea65e1 73%,#fff)",
        mixBlendMode: "screen",
        opacity: amount,
      }}
    />
  );
}

function Tile({ side = 0, size }: { side?: number; size: number }) {
  const Icon = side < 0 ? Terminal : side > 0 ? Layers3 : Shapes;
  return (
    <div
      style={{
        ...center,
        width: size,
        height: size,
        borderRadius: 0.2 * size,
        background: side > 0 ? "white" : "#060609",
        color: side > 0 ? "#0c1014" : "#fff",
      }}
    >
      <Icon size={size * 0.78} strokeWidth={side === 0 ? 1.85 : 1.6} />
    </div>
  );
}

const suggestions = [
  "Collect examples of simple team directories for a new project.",
  "Explore different layouts for a small studio portfolio.",
  "Compare the navigation on these two product pages.",
];

function StorePanel({ f }: { f: number }) {
  const opacity = track(f, [40, 0], [42, 0.14], [48, 1]);
  const size = track(
    f,
    [0, 90],
    [7, 244],
    [12, 288],
    [17, 276],
    [35, 276],
    [37.5, 480],
    [42, 891],
    [47, 1081],
    [52, 1118],
    [70, 1118],
    [76, 1100],
  );
  const height = track(
    f,
    [0, 90],
    [7, 244],
    [12, 288],
    [17, 276],
    [35, 276],
    [37.5, 361],
    [42, 524],
    [47, 600],
    [52, 618],
    [76, 615],
  );
  const split = track(
    f,
    [4, 0],
    [8, 90],
    [12, 279],
    [17, 265],
    [34, 265],
    [37.5, 0],
  );
  const iconScale = track(
    f,
    [0, 0.21],
    [7, 0.9],
    [12, 1.05],
    [17, 1],
    [35, 1],
    [38, 1.36],
  );
  const cy = track(f, [0, 383], [35, 383], [48, 377], [75, 377]);
  return (
    <>
      {f < 38 &&
        [-1, 1].map((i) => (
          <div
            key={i}
            style={{
              ...box(640 + i * split - 103, cy - 103, 206, 206),
              ...center,
              background: "white",
              borderRadius: 35,
              transform: `scale(${iconScale})`,
              boxShadow: "0 12px 30px #0001",
            }}
          >
            <Tile size={136} side={i} />
          </div>
        ))}
      <div
        style={{
          ...box(640 - size / 2, cy - height / 2, size, height),
          ...center,
          overflow: "hidden",
          borderRadius: 46,
          background: "#fcfcfd",
          boxShadow: "0 12px 55px #0012441c",
        }}
      >
        {f < 40 && (
          <div
            style={{
              filter: `blur(${ease(f, 35, 39) * 8}px)`,
              opacity: 1 - ease(f, 36, 39),
              transform: `scale(${iconScale})`,
            }}
          >
            <Tile size={183} />
          </div>
        )}
        {f >= 40 && (
          <div style={{ ...box((size - 810) / 2, 50, 810), opacity }}>
            <Tile size={62} />
            <div
              style={{ ...row, justifyContent: "space-between", marginTop: 40 }}
            >
              <div
                style={{ fontSize: 30, fontWeight: 500, letterSpacing: -0.9 }}
              >
                Library
                <div
                  style={{
                    color: "#6b6d70",
                    fontSize: 16,
                    marginTop: 10,
                    fontWeight: 400,
                    letterSpacing: 0,
                  }}
                >
                  Reference tools for creative teams
                </div>
              </div>
              <div
                style={{
                  ...center,
                  width: 131,
                  height: 37,
                  borderRadius: 22,
                  background: "#000",
                  color: "white",
                  fontSize: 15,
                }}
              >
                Install add-on
              </div>
            </div>
            <div
              style={{
                ...center,
                marginTop: 35,
                borderRadius: 23,
                height: 400,
                flexDirection: "column",
                gap: 17,
                background:
                  "radial-gradient(ellipse at 30% 47%,#edf6ffbb,transparent 60%),radial-gradient(ellipse at 95% 100%,#75c69e,transparent 46%),linear-gradient(110deg,#b0d9ed,#c0e5fc 43%,#6ab9e6)",
              }}
            >
              {suggestions.map((label) => (
                <div
                  key={label}
                  style={{
                    ...row,
                    gap: 24,
                    background: "#ffffffce",
                    borderRadius: 34,
                    padding: "10px 14px 10px 18px",
                    fontSize: 16,
                    boxShadow: "0 8px 25px #3a79931a",
                  }}
                >
                  {label}
                  <span
                    style={{
                      ...center,
                      width: 30,
                      height: 30,
                      background: "white",
                      borderRadius: 17,
                    }}
                  >
                    <ArrowRight size={18} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

function ColorFolds({ f }: { f: number }) {
  const vivid = ease(f, 117, 130);
  const cool = ease(f, 125, 135);
  const dark = ease(f, 133, 140);
  const opening = track(
    f,
    [116, 0],
    [120, 6],
    [123, 13],
    [129, 56],
    [132, 104],
  );
  const ripple = track(f, [120, 0], [133, 1], [140, 1.7]);
  return (
    <div
      style={{
        ...fill,
        opacity: vivid,
        maskImage: `radial-gradient(ellipse at 48% 52%,black ${opening}%,transparent ${opening + 6}%),radial-gradient(ellipse at 23% 77%,black ${opening * 0.72}%,transparent ${opening * 0.86 + 6}%)`,
      }}
    >
      <div
        style={{
          ...box(-75, -60, 1450, 915),
          background:
            "radial-gradient(ellipse at 9% 18%,#ff8604,#da2600 7%,#fa85f1 16%,#fff 38%),white",
          transform: `translateY(${-40 * ripple}px)`,
        }}
      >
        <div
          style={{
            ...fill,
            background:
              "conic-gradient(from 171deg at 50% 73%,#14043d,#009ddd,#ffeee5,#ff7814,#ed4113,#ffcc69,#fcffff,#88d9fd,#fff7e2,#ec5926,#240734)",
            opacity: cool,
          }}
        />
        <div
          style={{
            ...fill,
            background:
              "radial-gradient(ellipse at 87% 88%, #173dd2, #01359c 16%,#00adfc 34%,transparent 54%),linear-gradient(105deg,#fe5217,#80d7ff 39%,#0b0734)",
            mixBlendMode: "multiply",
            opacity: cool,
          }}
        />
        <div
          style={{
            ...fill,
            clipPath:
              "path('M0 0 H866 Q831 178 756 274 Q655 417 706 590 Q509 659 0 597 Z')",
            background:
              "radial-gradient(ellipse at 44% 65%,#e33700,#ffb849 16%,#dc4b54 23%,#efa6fd 36%,#fff 58%)",
          }}
        >
          <div
            style={{
              ...fill,
              background:
                "radial-gradient(ellipse 24% 68% at 37% 72%,#010316 1%,#091a52 32%,transparent 70%),linear-gradient(103deg,#62dfff,#0855b1 22%,#22ceff 34%,#001646 46%,#001022 48%,#0dcfff 52%,#012073)",
              opacity: cool,
            }}
          />
        </div>
        <div
          style={{
            ...fill,
            clipPath:
              "path('M710 601 C659 410 765 172 876 0 H1450 V915 H1152 Q852 749 710 601 Z')",
            background:
              "linear-gradient(113deg,#ffc4ff 23%,#fff 51%,#f898f0 59%,#fff 87%)",
          }}
        >
          <div
            style={{
              ...fill,
              background:
                "radial-gradient(ellipse at 100% 69%,#0c8fdd,#79d9ff 21%,#f5e8ff6b 41%,transparent 48%),linear-gradient(132deg,#073cb6 25%,#da3612 46%,#ffd978 55%,#e6fbff 60%,#ffee83 74%,#0bace8)",
              opacity: cool,
            }}
          />
        </div>
        <div
          style={{
            ...fill,
            background:
              "linear-gradient(130deg,#00123c,#001581 38%,#008ee2 55%,#001958 76%,#00206a)",
            mixBlendMode: "multiply",
            opacity: dark,
          }}
        />
        <div
          style={{
            ...fill,
            background:
              "radial-gradient(ellipse at 32% 47%,black 8%, transparent 35%),linear-gradient(105deg,#064695 11%,transparent 29%,#000628 79%,#102b79)",
            opacity: dark * 0.79,
          }}
        />
      </div>
    </div>
  );
}

function InstallButton({ f }: { f: number }) {
  const w = track(
    f,
    [77, 362],
    [91, 366],
    [102, 443],
    [110, 505],
    [113, 500],
    [117, 445],
    [120, 560],
    [123, 605],
    [131, 609],
    [137, 613],
    [140, 660],
  );
  const y = track(
    f,
    [76, 605],
    [79, 476],
    [82, 392],
    [85, 358],
    [90, 371],
    [123, 372],
    [133, 422],
    [136, 416],
    [138, 348],
    [139, -48],
  );
  const x = track(
    f,
    [94, 1283],
    [98, 1132],
    [103, 952],
    [106, 880],
    [109, 824],
    [113, 810],
  );
  const tip = track(
    f,
    [94, 552],
    [98, 482],
    [103, 449],
    [109, 405],
    [113, 393],
  );
  const tint = track(
    f,
    [76, -106],
    [85, -73],
    [91, -34],
    [98, 6],
    [107, 52],
    [111, 84],
  );
  return (
    <>
      <ColorFolds f={f} />
      <div
        style={{
          ...box(644 - w / 2, y - w * 0.146, w, w * 0.292),
          ...center,
          borderRadius: w,
          color: "white",
          fontSize: w * 0.119,
          letterSpacing: -0.03 * w * 0.119,
          opacity: track(f, [76, 0.17], [83, 1], [137, 1], [139, 0]),
          filter: `blur(${ease(f, 137, 140) * 6}px)`,
          background: `linear-gradient(107deg,#000 ${tint + 19}%,#080a50 ${tint + 39}%,#00b9fb ${tint + 57}%,#fac353 ${tint + 82}%,#e24437 ${tint + 111}%,#f392f2 ${tint + 123}%,white ${tint + 163}%)`,
          maskImage: `linear-gradient(100deg,black ${mix(21, 100, ease(f, 79, 90))}%, transparent ${mix(37, 120, ease(f, 79, 90))}%)`,
        }}
      >
        Install add-on
      </div>
      {f >= 94 && (
        <Arrow
          x={x}
          y={tip}
          size={track(f, [94, 164], [99, 91], [105, 71], [109, 76])}
          tilt={-5}
          ink={f < 100 ? "#156ba2" : f < 104 ? "#0b1340" : "#020203"}
          blur={7 * (1 - ease(f, 94, 105))}
        />
      )}
    </>
  );
}
function ExtensionInstall() {
  const f = useFrame();
  const warm = track(f, [0, 1], [4, 0.75], [9, 0], [61, 0], [73, 1]);
  return (
    <Frame color="white">
      {f < 77 ? (
        <>
          <PrintBackdrop warm={warm} shift={-49 + f * 0.62} />
          <StorePanel f={f} />
          <Exposure
            amount={track(
              f,
              [0, 0.36],
              [7, 0.025],
              [14, 0],
              [61, 0],
              [68, 0.7],
              [72, 0.86],
              [76, 0.61],
            )}
          />
        </>
      ) : (
        <InstallButton f={f} />
      )}
    </Frame>
  );
}

const queryText =
  "find useful sign-up flows and help me simplify the first guided tour";
const sendBlue = "#416ed7";
function Composer({ f }: { f: number }) {
  const empty = f < 56;
  const length = Math.floor(
    track(
      f,
      [56, 4],
      [65, 10],
      [81, 20],
      [102, 35],
      [121, 46],
      [138, 58],
      [151, queryText.length],
    ),
  );
  return (
    <div style={{ ...box(0, 0, 1535), letterSpacing: -0.65 }}>
      <div
        style={{
          ...box(0, -132, 1535),
          visibility: f >= 180 ? "hidden" : "visible",
          textAlign: "center",
          fontSize: 50,
          letterSpacing: -1.1,
        }}
      >
        What are you exploring?
      </div>
      <div
        style={{
          ...box(33, 234, 1466, 126),
          ...row,
          padding: "32px 48px 0",
          boxSizing: "border-box",
          borderRadius: 38,
          background: "#f2f2f2",
          color: "#4f5356",
          fontSize: 28,
          gap: 53,
        }}
      >
        <div style={{ ...row, gap: 14 }}>
          <FolderClosed size={33} />
          Workspace
        </div>
        <div style={{ ...row, gap: 14 }}>
          <BookOpen size={33} />
          Docs
        </div>
        <div style={{ ...row, gap: 20 }}>
          <div style={row}>
            {[0, 1, -1].map((side, i) => (
              <div
                key={side}
                style={{
                  marginLeft: i ? -16 : 0,
                  zIndex: 3 - i,
                  borderRadius: 13,
                  border: "3px solid white",
                  background: "white",
                }}
              >
                <Tile size={42} side={side} />
              </div>
            ))}
          </div>
          Tools
        </div>
        <div style={{ ...row, gap: 12, marginLeft: "auto" }}>
          <Monitor size={28} />
          Desktop view
        </div>
      </div>
      <div
        style={{
          ...box(0, 0, 1535, 271),
          borderRadius: 50,
          background: "#fff",
          boxShadow: "0 8px 50px #131d2f0f,0 0 3px #1717311d",
        }}
      >
        <div
          style={{
            ...box(36, 37),
            ...row,
            fontSize: 34,
            letterSpacing: 0,
            visibility: f >= 180 ? "hidden" : "visible",
          }}
        >
          {empty ? (
            <span style={{ color: "#959899" }}>Start a new draft</span>
          ) : (
            <>
              Hi
              <span style={{ margin: "0 10px 0 16px" }}>
                <Tile size={42} />
              </span>
              <span style={{ color: "#5885c8", marginRight: 10 }}>Library</span>
              {queryText.slice(0, length)}
              <span
                style={{
                  width: 2,
                  height: 39,
                  marginLeft: 3,
                  background: "#181820",
                  opacity: f < 151 || Math.floor(f / 9) % 2 === 1 ? 0.68 : 0,
                }}
              />
            </>
          )}
        </div>
        <Plus size={46} strokeWidth={1.7} style={box(34, 194)} />
        <div
          style={{
            ...row,
            position: "absolute",
            right: 19,
            bottom: 18,
            fontSize: 32,
            letterSpacing: -0.8,
            gap: 12,
          }}
        >
          <span>
            Assistant <span style={{ color: "#84868a" }}>Standard</span>
          </span>
          <ChevronDown size={24} color="#858585" />
          <Mic size={39} style={{ marginInline: 22 }} />
          <div
            style={{
              ...center,
              width: 72,
              height: 72,
              background: sendBlue,
              color: "white",
              borderRadius: "50%",
              opacity: empty ? 0.31 : 1,
            }}
          >
            <ArrowUp size={38} strokeWidth={2.3} />
          </div>
        </div>
      </div>
    </div>
  );
}

const railIcons = [
  Grid2X2,
  SquarePen,
  Layers3,
  Search,
  FolderClosed,
  MessageSquare,
];
function PromptCompose() {
  const f = useFrame();
  const windowY = track(f, [0, 438], [3, 223], [6, 116], [9, 107], [16, 111]);
  const x = track(f, [56, 84], [89, 39], [132, -18], [179, -83]);
  const buttonX = track(
    f,
    [180, 500],
    [185, 539],
    [193, 581],
    [204, 627],
    [212, 644],
  );
  return (
    <Frame color="#fbfbfb">
      {f < 56 ? (
        <>
          <PrintBackdrop warm={ease(f, 41, 53)} shift={-165 + f * 1.2} />
          <div
            style={{
              ...box(151, windowY, 984, 519),
              borderRadius: 24,
              boxShadow: "0 16px 35px #0001",
              background: "#fbfbfb",
            }}
          >
            <div
              style={{
                ...box(0, 0, 48, 519),
                ...row,
                flexDirection: "column",
                paddingTop: 13,
                borderRight: "1px solid #eaeaea",
                gap: 18,
              }}
            >
              {railIcons.map((Icon, i) => (
                <Icon key={i} size={i ? 18 : 22} strokeWidth={1.7} />
              ))}
            </div>
            <div
              style={{
                ...box(391, 13, 205, 33),
                ...center,
                gap: 28,
                background: "#f6f6f6",
                borderRadius: 25,
                fontSize: 12,
              }}
            >
              Chat
              <div
                style={{
                  background: "white",
                  padding: "7px 38px",
                  borderRadius: 21,
                  boxShadow: "0 1px 7px #1217270d",
                }}
              >
                Draft
              </div>
            </div>
            <div
              style={{
                ...box(184, 234),
                transformOrigin: "0 0",
                transform: "scale(.405)",
              }}
            >
              <Composer f={f} />
            </div>
          </div>
        </>
      ) : f < 180 ? (
        <div style={box(x, 311)}>
          <Composer f={f} />
        </div>
      ) : (
        <>
          <div
            style={{
              ...box(buttonX - 1480 * 1.129, 131),
              transformOrigin: "0 0",
              transform: "scale(1.129)",
            }}
          >
            <Composer f={f} />
          </div>
          <Arrow
            x={track(
              f,
              [180, 1077],
              [185, 984],
              [194, 851],
              [204, 724],
              [209, 683],
              [212, 674],
            )}
            y={track(
              f,
              [180, 546],
              [185, 505],
              [194, 451],
              [204, 402],
              [212, 390],
            )}
            tilt={-4}
            size={track(f, [180, 153], [185, 134], [194, 54], [204, 52])}
            blur={15 * (1 - ease(f, 181, 196))}
          />
        </>
      )}
      <Exposure
        amount={track(
          f,
          [0, 0.32],
          [6, 0.13],
          [12, 0],
          [41, 0],
          [49, 0.88],
          [58, 0.84],
          [62, 0.7],
          [69, 0],
        )}
      />
    </Frame>
  );
}
const darkCard: CSSProperties = {
  border: "1px solid #171a1a",
  borderRadius: 14,
  boxSizing: "border-box",
  background: "#010303",
  color: "#e0e5e4",
  fontSize: 15,
};
const chartColors = ["#99adff", "#be4d38", "#3cb77a"];
const channels = [
  ["Bookmarks", 893],
  ["Search results", 502],
  ["Partner links", 306],
  ["Community", 210],
] as const;
const locations = [
  ["Sweden", 118],
  ["Netherlands", 116],
  ["Spain", 110],
  ["Japan", 97],
  ["Other regions", 376],
] as const;
function Bars({
  data,
  max,
  compact = false,
}: {
  data: readonly (readonly [string, number])[];
  max: number;
  compact?: boolean;
}) {
  return (
    <div>
      {data.map(([label, value]) => (
        <div key={label} style={{ height: compact ? 43 : 45 }}>
          <div
            style={{
              ...row,
              justifyContent: "space-between",
              fontSize: compact ? 14 : 15,
              marginBottom: 7,
              color: "#cacece",
            }}
          >
            {label}
            <span style={{ color: "#86888b" }}>{value}</span>
          </div>
          <div style={{ background: "#2a2c2d", height: 4, borderRadius: 4 }}>
            <div
              style={{
                width: `${(100 * value) / max}%`,
                height: 4,
                borderRadius: 3,
                background: chartColors[0],
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function Regions() {
  const pattern = useId();
  const land =
    "M2 28 L23 13 60 16 72 4 119 10 127 24 160 34 137 48 153 59 119 76 113 98 93 114 76 114 94 137 63 123 44 92 33 55 4 59 Z M102 127 L132 128 160 152 142 182 128 192 112 223 105 186 95 157Z M123 4 L179 1 149 29Z M185 69 L197 51 208 54 215 36 223 30 234 38 217 55 244 48 246 34 279 16 307 17 318 26 351 19 390 24 424 39 415 55 396 53 375 76 356 87 341 112 327 106 334 129 309 106 298 126 290 128 274 100 248 92 235 76 212 71 203 79Z M189 86 L215 84 243 99 252 125 235 152 221 190 207 171 197 142 175 135 170 106 Z M253 153 L247 181 241 173 Z M341 161 L367 146 378 147 396 159 397 183 387 193 367 185 346 190 Z M335 130 L361 141 365 148 328 141 Z M380 84 L376 102 369 106 Z M411 192 L418 199 402 211Z";
  return (
    <div style={{ ...darkCard, ...box(-427, -341, 837, 319) }}>
      <svg width={540} height={273} viewBox="0 0 440 230" style={box(10, -39)}>
        <defs>
          <pattern
            id={pattern}
            width={3.6}
            height={3.6}
            patternUnits="userSpaceOnUse"
          >
            <circle cx={1.8} cy={1.8} r={1.4} fill="#a6b5fd" />
          </pattern>
        </defs>
        <path fill={`url(#${pattern})`} opacity={0.55} d={land} />
        <path
          fill={`url(#${pattern})`}
          d="M40 76 L106 81 118 93 93 114 76 114 94 137 63 123Z M103 128 L132 128 158 151 140 176 123 164 119 146Z M339 160 L365 146 380 148 396 160 397 183 387 193 366 185 346 190Z M191 70 L205 52 234 61 219 78Z M274 100 310 105 296 126 290 128 Z"
        />
        <path
          fill={`url(#${pattern})`}
          d="M191 91 L207 94 207 110 194 108Z M340 116 L344 128 327 122Z M355 130 L366 146 351 143Z"
        />
      </svg>
      <div
        style={{
          ...box(23, 249),
          ...row,
          gap: 10,
          color: "#83888a",
          fontSize: 12,
        }}
      >
        Low
        <div
          style={{
            width: 81,
            height: 6,
            borderRadius: 3,
            background: "linear-gradient(90deg,#303448,#95aaff)",
          }}
        />
        High
      </div>
      <div style={box(582, 95, 233)}>
        <Bars data={locations} max={860} compact />
      </div>
    </div>
  );
}

function DeviceRing({ f }: { f: number }) {
  const total = track(
    f,
    [31, 0],
    [33, 72],
    [36, 331],
    [39, 679],
    [45, 1600],
    [49, 1890],
    [50, 1910],
    [56, 1911],
  );
  const arcs = [0.632, 0.294, 0.074];
  const chartIn = ease(f, 30, 39);
  const complete = track(
    f,
    [32, 0],
    [39, 0.108],
    [45, 0.576],
    [53, 0.886],
    [58, 1],
  );
  return (
    <div style={{ ...fill, opacity: chartIn }}>
      <div
        style={{ ...box(84, 78, 127, 127), ...center, flexDirection: "column" }}
      >
        <svg
          width={127}
          height={127}
          viewBox="0 0 130 130"
          style={{ ...fill, transform: "rotate(-90deg)" }}
        >
          {arcs.map((p, i) => {
            const start = arcs.slice(0, i).reduce((a, b) => a + b, 0);
            const length = clip((complete - start) / p) * (p - 0.006) * 100;
            return (
              <circle
                key={chartColors[i]}
                cx={65}
                cy={65}
                r={59}
                fill="none"
                stroke={chartColors[i]}
                strokeWidth={11}
                pathLength={100}
                strokeDasharray={`${length} 100`}
                strokeDashoffset={-100 * start}
              />
            );
          })}
        </svg>
        <span
          style={{
            fontSize: 21,
            fontWeight: 500,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {Math.round(total).toLocaleString("en-US")}
        </span>
        <span style={{ fontSize: 12, color: "#9da2a1", marginTop: 5 }}>
          sessions
        </span>
      </div>
      <div style={box(250, 98)}>
        {["Computer", "Phone", "Tablet"].map((name, i) => (
          <div
            key={name}
            style={{
              ...row,
              gap: 10,
              height: 36,
              fontSize: 14,
              opacity: ease(f, 32 + i * 2, 42 + i * 2),
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 6,
                background: chartColors[i],
              }}
            />
            {name}
          </div>
        ))}
      </div>
    </div>
  );
}

function DeviceCard({ f }: { f: number }) {
  const y = track(
    f,
    [2, 489],
    [3, 370],
    [6, 216],
    [11, 111],
    [16, 58],
    [21, 22],
    [26, 5],
    [30, 0],
  );
  const tilt = track(f, [2, -10], [8, -5], [15, -2], [23, -0.4], [30, 0]);
  const polar = track(
    f,
    [30, 0],
    [41, 32],
    [46, 64],
    [52, 108],
    [58, 162],
    [65, 222],
    [73, 260],
    [81, 287],
    [97, 350],
    [104, 380],
    [110, 412],
    [120, 475],
  );
  const color = ease(f, 30, 42);
  const spectrum = `conic-gradient(from ${polar - 73}deg,transparent 0deg,#dc1923 36deg,#ffdf07 55deg,#49de6c 80deg,#04abff 106deg,transparent 139deg)`;
  const sheen =
    "radial-gradient(ellipse 54% 16% at 47% 0%, #d4c9ff,transparent)";
  return (
    <div
      style={{
        ...box(0, y, 410, 260),
        transform: `translateX(${y * 0.22}px) rotate(${tilt}deg)`,
      }}
    >
      <div style={{ ...fill, opacity: 1 - color }}>
        <div
          style={{
            ...fill,
            background: sheen,
            filter: "blur(18px)",
            transform: "translateY(-5px)",
          }}
        />
        <div style={{ ...fill, background: sheen, borderRadius: 13 }} />
      </div>
      <div style={{ ...fill, opacity: color }}>
        <div
          style={{
            ...fill,
            background: spectrum,
            filter: "blur(26px)",
            opacity: 0.37,
            borderRadius: 14,
          }}
        />
        <div
          style={{
            ...fill,
            background: spectrum,
            filter: "blur(5px)",
            opacity: 0.68,
            borderRadius: 14,
          }}
        />
        <div style={{ ...fill, background: spectrum, borderRadius: 14 }} />
      </div>
      <div style={{ ...darkCard, position: "absolute", inset: 1.5 }}>
        <div
          style={{
            ...box(22, 28, 361),
            ...row,
            justifyContent: "space-between",
          }}
        >
          Device mix
          <span style={{ fontSize: 12, color: "#8f9494" }}>Sessions</span>
        </div>
        <DeviceRing f={f} />
      </div>
    </div>
  );
}
function DeviceMix() {
  const f = useFrame();
  const scale = track(
    f,
    [0, 0.993],
    [27, 1],
    [49, 1.074],
    [58, 1.13],
    [64, 1.26],
    [72, 1.48],
    [83, 1.77],
    [95, 1.921],
    [115, 1.936],
  );
  const x = track(
    f,
    [0, 659],
    [43, 654],
    [52, 633],
    [58, 601],
    [65, 505],
    [72, 422],
    [84, 318],
    [98, 251],
    [105, 191],
    [110, 128],
    [114, 24],
    [117, -300],
    [120, -680],
    [121, -850],
  );
  const y = track(
    f,
    [0, 292],
    [10, 270],
    [30, 251],
    [49, 248],
    [58, 237],
    [70, 200],
    [84, 142],
    [96, 123],
    [120, 122],
  );
  const progress = ease(f, 121, 140);
  return (
    <Frame color="#000">
      {f <= 121 && (
        <div
          style={{
            ...box(x, y),
            transformOrigin: "0 0",
            transform: `scale(${scale})`,
          }}
        >
          <Regions />
          <div
            style={{
              ...box(-427, 0, 407, 260),
              ...darkCard,
              padding: "28px 22px",
            }}
          >
            <div
              style={{
                ...row,
                justifyContent: "space-between",
                marginBottom: 24,
              }}
            >
              Session sources
              <span style={{ color: "#8f9494", fontSize: 12 }}>Sessions</span>
            </div>
            <Bars data={channels} max={channels[0][1]} />
          </div>
          <DeviceCard f={f} />
        </div>
      )}
      {f >= 7 && f <= 67 && (
        <svg
          viewBox="0 0 100 100"
          width={87}
          height={87}
          style={{
            ...box(
              track(
                f,
                [7, 1096],
                [12, 1070],
                [26, 994],
                [46, 990],
                [52, 927],
                [58, 824],
                [66, 649],
              ),
              track(
                f,
                [7, 685],
                [13, 559],
                [23, 481],
                [42, 473],
                [51, 458],
                [57, 477],
                [62, 578],
                [66, 742],
              ),
            ),
            transform: `rotate(${track(f, [38, 0], [49, -23], [54, -54], [60, -91], [66, -125])}deg)`,
            filter: "drop-shadow(0 0 5px #808bff80)",
          }}
        >
          <path
            d="M6 13Q3 2 14 6L91 37Q103 42 91 49L60 61 48 92Q42 103 37 91Z"
            fill="white"
            stroke="#6396dc"
            strokeWidth={5}
          />
        </svg>
      )}
      {f >= 122 && (
        <div
          style={{
            ...fill,
            ...center,
            transform: `translateX(${mix(289, 0, 1 - (1 - progress) ** 2)}px)`,
            fontSize: 154,
            fontWeight: 500,
            color: "#fff",
            letterSpacing: -8,
          }}
        >
          {"Make".split("").map((ch, i) => {
            const p = ease(f, 121 + i * 2, 128 + i * 2);
            return (
              <span
                key={i}
                style={{
                  opacity: p,
                  filter: `blur(${(1 - p) * 9}px)`,
                  color: `rgb(${124 + 131 * p} 255 ${173 + 82 * p})`,
                }}
              >
                {ch}
              </span>
            );
          })}
        </div>
      )}
    </Frame>
  );
}
const berry = "linear-gradient(108deg,#ec546a,#b616a7)";
const lilac = "#f5e3f9";
const hairline = "1.5px solid #e5e2e5";
function Spark({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 36 36" width={size} height={size}>
      <path
        d="M13 8 C15 0 21 0 23 8 Q24 12 28 13 C36 15 36 21 28 23 Q24 24 23 28 C21 36 15 36 13 28 Q12 24 8 23 C0 21 0 15 8 13 Q12 12 13 8Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
      />
    </svg>
  );
}
function PointerHand({ f }: { f: number }) {
  const x = track(
    f,
    [4, 1112],
    [12, 974],
    [22, 892],
    [34, 899],
    [45, 900],
    [54, 929],
    [67, 975],
    [78, 967],
    [91, 959],
    [111, 969],
    [128, 1001],
  );
  const y = track(
    f,
    [4, 730],
    [12, 515],
    [22, 437],
    [46, 442],
    [55, 473],
    [68, 549],
    [76, 535],
    [90, 496],
    [110, 490],
    [127, 504],
  );
  const press = track(
    f,
    [38, 1],
    [42, 0.8],
    [46, 1],
    [103, 1],
    [108, 0.78],
    [114, 1],
  );
  const turn = track(f, [4, -44], [7, 83], [11, -18], [16, 0], [115, 0]);
  return (
    <svg
      viewBox="0 0 100 95"
      width={93}
      height={90}
      style={{
        ...box(x - 20, y - 6),
        overflow: "visible",
        opacity: 1 - ease(f, 122, 130),
        transformOrigin: "20px 6px",
        transform: `perspective(300px) rotateY(${turn}deg) scale(${press})`,
        filter:
          "drop-shadow(0 6px 1px #670582) drop-shadow(0 2px 7px #ad39de66)",
      }}
    >
      <g
        fill="white"
        stroke="#9115b8"
        strokeWidth={3.2}
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d="M55 85 L48 78 Q36 75 26 66 L5 52 C-3 45 2 36 12 39 L30 48 L15 14 C10 2 21-2 27 8 L40 31 Q42 22 52 27 Q58 21 66 26 Q74 23 79 30 Q98 54 91 66 L96 77Z" />
        <path d="M43 40 L49 50 M56 38 L62 48 M69 37 L75 47" fill="none" />
      </g>
    </svg>
  );
}

const traits = [
  ["Clarity", "56%"],
  ["Tone", "Positive"],
  ["Intent", "Praise"],
  ["Next steps", "5%"],
];
function ScoreHeader({ f }: { f: number }) {
  const score = Math.round(mix(38, 42, ease(f, 2, 25)));
  return (
    <>
      <div
        style={{
          ...box(0, 0, 830, 94),
          borderBottom: hairline,
          background: "#fbfbfb",
          ...row,
          paddingInline: 37,
          boxSizing: "border-box",
          fontSize: 29,
          letterSpacing: -0.65,
          fontWeight: 600,
          gap: 10,
        }}
      >
        Review summary
        <div
          style={{
            background: "#ccffb7",
            borderRadius: 17,
            padding: "3px 11px",
            fontSize: 13,
            fontWeight: 500,
            letterSpacing: -0.2,
          }}
        >
          Open
        </div>
        <span
          style={{
            marginLeft: "auto",
            fontWeight: 400,
            fontSize: 16,
            color: "#7b7a80",
            background: "white",
            padding: "8px 14px",
            borderRadius: 24,
            border: "1px solid #d0d0d0",
            letterSpacing: -0.3,
          }}
        >
          Full report
        </span>
      </div>
      <div
        style={{
          ...box(37, 122, 756, 42),
          ...row,
          gap: 13,
          fontSize: 26,
          fontWeight: 600,
          letterSpacing: -0.9,
        }}
      >
        <div
          style={{
            ...center,
            width: 41,
            height: 41,
            background: berry,
            borderRadius: "50%",
            color: "#fff",
          }}
        >
          <Spark size={25} />
        </div>
        Feedback quality
        <span style={{ marginLeft: "auto", fontSize: 31, color: "#d43b82" }}>
          {score}
          <span style={{ color: "#d9d9db" }}>/100</span>
        </span>
        <div
          style={{
            height: 10,
            width: 10,
            background: "#bc1cac",
            borderRadius: 6,
          }}
        />
      </div>
      <div
        style={{
          ...box(37, 201, 756),
          display: "grid",
          gridTemplateColumns: "1.14fr 1fr 1fr 1.14fr",
          gap: 7,
        }}
      >
        {traits.map(([label, value], i) => {
          const selected = i === 3 && f >= 42;
          return (
            <div
              key={label}
              style={{
                ...row,
                boxSizing: "border-box",
                gap: 9,
                paddingInline: 17,
                height: 36,
                borderRadius: 31,
                fontSize: 17,
                letterSpacing: -0.4,
                color: selected ? "#fff" : "#140f1b",
                background: selected ? berry : lilac,
                transform: `scale(${selected ? track(f, [42, 0.94], [46, 1]) : 1})`,
              }}
            >
              <span
                style={{
                  height: 7,
                  width: 7,
                  background: i === 0 || i === 3 ? "#f2b445" : "#28b484",
                  borderRadius: "50%",
                }}
              />
              {label}
              <span style={{ marginLeft: "auto", fontSize: 15 }}>{value}</span>
            </div>
          );
        })}
      </div>
    </>
  );
}

const summary =
  "Project reviews often describe the outcome without suggesting a next step. Add a concrete action to each note.";
function ScoreDetail({ f }: { f: number }) {
  const reveal = ease(f, 49, 60);
  const detail = ease(f, 121, 131);
  const tag = (label: string, percent: string, active: boolean): ReactNode => (
    <div
      style={{
        ...row,
        width: 180,
        height: 33,
        boxSizing: "border-box",
        paddingInline: 16,
        borderRadius: 25,
        fontSize: 16,
        letterSpacing: -0.3,
        justifyContent: "space-between",
        background: active ? berry : lilac,
        color: active ? "white" : "#161319",
      }}
    >
      {label}
      <span>{percent}</span>
    </div>
  );
  return (
    <div
      style={{
        ...box(
          34,
          260 + mix(38, 0, reveal) + detail * 14,
          762,
          mix(84, 268, detail),
        ),
        opacity: reveal,
        border: hairline,
        borderRadius: 30,
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          ...box(17, 9, 35, 35),
          ...center,
          color: "#b32c8c",
          transform: `rotate(${f * 3}deg)`,
        }}
      >
        <Spark size={35} />
      </div>
      <div
        style={{
          ...box(64, 16),
          fontSize: 19,
          letterSpacing: -0.6,
          opacity: 1 - ease(f, 115, 122),
        }}
      >
        Two teams need clearer next steps
      </div>
      <div
        style={{
          ...box(64, 16),
          fontSize: 18,
          letterSpacing: -0.6,
          opacity: ease(f, 122, 128),
        }}
      >
        Review themes
      </div>
      <div style={{ ...box(568, 6), opacity: 1 - ease(f, 115, 121) }}>
        {tag("Support", "2%", false)}
      </div>
      <div
        style={{
          ...box(568 - 152 * detail, 41 - 35 * detail),
          transform: `scale(${track(f, [105, 1], [108, 0.92], [112, 1])})`,
        }}
      >
        {tag(f >= 128 ? "Studio team" : "Studio", "3%", f >= 108 && f < 127)}
      </div>
      <div
        style={{
          ...box(416, 42, 335, 33),
          ...row,
          justifyContent: "space-around",
          fontSize: 16,
          letterSpacing: -0.5,
          color: "#fff",
          background: berry,
          opacity: ease(f, 127, 138),
          borderRadius: 21,
        }}
      >
        Next steps<span>Missing recommendations</span>
      </div>
      <div
        style={{
          ...box(52, 92, 698, 162),
          border: hairline,
          borderRadius: 29,
          boxSizing: "border-box",
          padding: "22px 16px",
          opacity: ease(f, 129, 139),
          fontSize: 18,
          letterSpacing: -0.1,
        }}
      >
        <div
          style={{
            whiteSpace: "normal",
            height: 52,
            width: 654,
            lineHeight: 1.28,
          }}
        >
          {summary.slice(0, Math.floor(summary.length * ease(f, 141, 159)))}
        </div>
        <div
          style={{ fontWeight: 500, marginTop: 5, opacity: ease(f, 157, 164) }}
        >
          Examples from recent reviews
        </div>
        <div style={{ ...row, gap: 10, marginTop: 8 }}>
          {[
            "“The latest draft looks great.”",
            "“Keep working on the details.”",
          ].map((item, i) => (
            <span
              key={item}
              style={{
                padding: "5px 16px",
                borderRadius: 23,
                background: lilac,
                color: "#9f367f",
                fontSize: 16,
                opacity: ease(f, 161 + i * 6, 169 + i * 6),
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
function ScoreDrilldown() {
  const f = useFrame();
  const reveal = ease(f, 49, 60);
  const level = ease(f, 121, 131);
  const push = ease(f, 199, 205);
  const scale = track(
    f,
    [2, 0.817],
    [43, 0.85],
    [49, 0.863],
    [60, 0.978],
    [112, 1],
    [130, 1.054],
    [159, 1.14],
    [198, 1.175],
    [200, 1.195],
    [203, 1.343],
  );
  const top = track(f, [2, 56], [5, 29], [10, -9], [16, 1], [25, 0]);
  const height = 260 + reveal * 128;
  return (
    <Frame color="#080a14">
      <div
        style={{
          ...fill,
          background: `radial-gradient(ellipse at ${mix(28, 47, ease(f, 2, 190))}% ${mix(61, 48, ramp(f, 2, 190))}%,#400f5d 0%,#230d37 29%,#0c0b19 52%,transparent 75%)`,
        }}
      />
      {f < 2 ? (
        <div
          style={{
            ...box(169, -188 - f * 49, 1190, 246),
            borderRadius: 46,
            background: "#fff",
            fontSize: 27,
            paddingLeft: 58,
          }}
        >
          <span style={box(52, 197)}>
            Review insights　　　　　43/100　　　 56%
          </span>
        </div>
      ) : (
        <>
          <div
            style={{
              ...box(225, 360 - height / 2 + top, 830, height),
              background: "white",
              borderRadius: 39,
              overflow: "hidden",
              boxShadow: "0 30px 90px #27092720",
              transform: `scale(${scale})`,
              color: "#14121a",
              opacity: 1 - push * 0.25,
            }}
          >
            <div
              style={{ ...fill, transform: `translateY(${-214 * level}px)` }}
            >
              <div
                style={{
                  ...fill,
                  transform: `translateY(${-56 * level}px)`,
                  opacity: 1 - ease(f, 127, 131),
                }}
              >
                <ScoreHeader f={f} />
              </div>
              <ScoreDetail f={f} />
            </div>
          </div>
          {f >= 5 && f < 131 && <PointerHand f={f} />}
          <div
            style={{
              ...box(640 - 51 * push, 354, 102 * push, 14),
              borderRadius: 10,
              background: berry,
              opacity: push,
            }}
          />
        </>
      )}
    </Frame>
  );
}

export const scenes = {
  "sol-a-task-status": TaskStatus,
  "sol-a-badge-dissolve": BadgeDissolve,
  "sol-a-extension-install": ExtensionInstall,
  "sol-a-prompt-compose": PromptCompose,
  "sol-a-device-mix": DeviceMix,
  "sol-a-score-drilldown": ScoreDrilldown,
  "sol-a-add-approach": AddApproach,
};
