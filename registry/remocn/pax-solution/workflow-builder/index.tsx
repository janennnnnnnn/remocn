"use client";

import type { CSSProperties } from "react";
import { useSceneFrame } from "@/lib/remocn/frame-rate";
import { useGlide } from "@/lib/remocn/glide";
import {
  Cursor,
  easeInOut,
  FrameShell,
  lerp,
  ramp,
  sampleCamera,
} from "../shared";
import {
  WORKFLOW_BUILDER_DURATION,
  WORKFLOW_BUILDER_FPS,
  workflowBuilderTimeline,
} from "./timeline";

export type PaxSolutionWorkflowBuilderProps = {
  showCursor?: boolean;
  accent?: string;
};
export { WORKFLOW_BUILDER_DURATION, WORKFLOW_BUILDER_FPS };

const name = "Manufacturing: Production Status";
const description = "Check real-time production status";
const steps = [
  ["MESSAGE", "Hello! I can help you check production status."],
  ["INPUT", "Please enter the Job Order or Batch ID:"],
  ["MESSAGE", "Status: In Progress. Estimated completion: 4 hours."],
] as const;

const glassSurface = (opacity: number, blur = 13): CSSProperties => ({
  background: `linear-gradient(155deg, rgb(245 251 255 / ${Math.min(1, opacity + 0.13)}), rgb(222 239 255 / ${opacity}))`,
  backdropFilter: `blur(${blur}px) saturate(0.88)`,
  border: "1px solid rgb(239 249 255 / 38%)",
  boxShadow:
    "inset 0 1px 0 rgb(255 255 255 / 28%), inset 0 -1px 0 rgb(212 232 255 / 18%), 0 12px 32px rgb(23 83 172 / 9%)",
});

export function PaxSolutionWorkflowBuilder({
  showCursor = true,
  accent = "#087fdb",
}: PaxSolutionWorkflowBuilderProps) {
  const frame = useSceneFrame();
  const glide = useGlide();
  const tl = workflowBuilderTimeline;
  const view = sampleCamera(frame, tl.form);
  const entry = sampleCamera(frame, tl.rotation);
  const stepView = sampleCamera(frame, tl.steps);
  const entered = frame >= tl.rotation[tl.rotation.length - 1][0];
  const backForm = ramp(frame, 165, 190, easeInOut);
  const add = ramp(frame, tl.add.start, tl.add.end);
  const save = ramp(frame, tl.saveCamera.start, tl.saveCamera.end, easeInOut);
  const result = ramp(frame, tl.result.start, tl.result.end, easeInOut);
  const saveGlow = save * (1 - result);
  const press =
    ramp(frame, tl.click - 2, tl.click, easeInOut) *
    (1 - ramp(frame, tl.click, tl.click + 4));
  const type = (text: string, beat: { start: number; end: number }) =>
    text.slice(
      0,
      Math.floor(
        text.length *
          ramp(frame, beat.start, beat.end, (p) => Math.max(0, Math.min(1, p))),
      ),
    );

  return (
    <FrameShell>
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          background: `radial-gradient(ellipse 39% 67% at ${lerp(105, 72, saveGlow)}% ${lerp(105, 79, saveGlow)}%, #effaff 2%, #d1edff 25%, transparent 89%), radial-gradient(ellipse 45% 82% at -5% 106%, #ddf5ff 3%, #c9e3ff 22%, transparent 75%), radial-gradient(ellipse 26% 65% at 73% 80%, rgb(101 156 245 / 48%), transparent 93%), linear-gradient(168deg, #3879ed 0%, #508aef 22%, #79a0ef 55%, rgb(${lerp(171, 92, saveGlow)} ${lerp(211, 169, saveGlow)} ${lerp(252, 238, saveGlow)}) 100%)`,
          color: "#142942",
        }}
      >
        <div style={{ position: "absolute", inset: 0, opacity: 1 - result }}>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: 910,
              height: 310,
              transformOrigin: "0 0",
              opacity: (1 - 0.42 * backForm) * (1 - save),
              filter: `blur(${0.7 * backForm}px)`,
              transform: entered
                ? `translate(${view.x}px, ${view.y}px) scale(${view.scale})${glide(view.moving)}`
                : `translate(${entry.x - 455}px, ${view.y}px) perspective(1500px) rotateY(${entry.scale}deg) scaleY(${lerp(1.35, 1, ramp(frame, 0, 7))})`,
              ...(entered ? {} : { transformOrigin: "center" }),
              ...glassSurface(0.25),
              borderRadius: 16,
              padding: "18px 26px",
            }}
          >
            <div
              style={{
                fontWeight: 700,
                fontSize: 23,
                opacity: 1 - ramp(view.scale, 2, 4),
                lineHeight: "30px",
                marginBottom: 13,
              }}
            >
              Edit Workflow
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
                marginBottom: 10,
              }}
            >
              <Field
                label="Workflow Name (Button Label)"
                value={type(name, tl.name)}
              />
              <Field
                label="Icon (Lucide Name)"
                value={type("Factory", tl.icon)}
              />
            </div>
            <Field
              label="Description"
              value={type(description, tl.description)}
            />
            <div style={{ marginTop: 10 }}>
              <Field label="Sort Order" value={frame >= 134 ? "0" : ""} />
            </div>
          </div>

          {frame >= tl.steps[0][0] && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                transformOrigin: "0 0",
                transform: `translate(${stepView.x}px, ${stepView.y}px) scale(${stepView.scale})${glide(stepView.moving)}`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: -145,
                  top: -130,
                  width: 1665,
                  height: 950,
                  borderRadius: 25,
                  ...glassSurface(0.93, 18),
                  background:
                    "linear-gradient(160deg, rgb(249 254 253 / 99%), rgb(244 250 252 / 97%))",
                  boxShadow:
                    "0 0 0 34px rgb(213 233 255 / 14%), 0 0 0 36px rgb(243 250 255 / 22%), 0 0 0 78px rgb(213 233 255 / 7%), 0 0 0 80px rgb(221 240 255 / 17%), 0 0 0 122px rgb(222 241 255 / 6%), 0 0 0 124px rgb(226 243 255 / 12%)",
                  opacity: save,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 196,
                  top: -105,
                  width: 1310,
                  height: 77,
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: 29,
                  ...glassSurface(0.53),
                  borderRadius: 22,
                  fontSize: 29,
                  fontWeight: 500,
                }}
              >
                {name}
              </div>
              <div
                style={{
                  position: "absolute",
                  left: -50,
                  top: 60,
                  width: 2,
                  height: 388,
                  background: "rgb(231 248 255 / 55%)",
                  opacity: (1 - save) * ramp(frame, 206, 244),
                }}
              />
              {steps.map(([kind, text], i) => {
                const p = ramp(frame, tl.cards[i].start, tl.cards[i].end);
                const input = kind === "INPUT";
                return (
                  <div
                    key={text}
                    style={{
                      position: "absolute",
                      left: 0,
                      width: 1440,
                      height: 158,
                      top: i * 190,
                      opacity: p,
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        top: 35,
                        left: -80,
                        ...glassSurface(0.71, 7),
                        color: accent,
                        borderRadius: "50%",
                        width: 59,
                        height: 59,
                        display: "grid",
                        placeItems: "center",
                        fontSize: 23,
                        fontWeight: 700,
                      }}
                    >
                      {i + 1}
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        transform: `translateX(${lerp(670, 0, i === 2 ? ramp(frame, 274, 294, easeInOut) : p)}px)`,
                        ...glassSurface(lerp(0.38, 0.79, save)),
                        boxShadow:
                          save > 0.85 ? "none" : glassSurface(0.38).boxShadow,
                        borderRadius: 22,
                        display: "flex",
                        alignItems: "center",
                        padding: "0 27px",
                        gap: 21,
                        color: "#405671",
                        whiteSpace: "nowrap",
                        fontSize: 22,
                      }}
                    >
                      <span style={{ fontSize: 33, lineHeight: 1 }}>›</span>
                      <span
                        style={{
                          padding: "6px 11px",
                          borderRadius: 12,
                          background: input
                            ? "rgb(255 231 212 / 70%)"
                            : "rgb(193 222 255 / 75%)",
                          color: input ? "#a84807" : "#1f63b2",
                          fontSize: 18,
                          fontWeight: 700,
                        }}
                      >
                        {kind}
                      </span>
                      {(i !== 1 || frame >= 243) &&
                        (i !== 0 || frame >= 183) && (
                          <span
                            style={
                              i === 2
                                ? {
                                    transform: `translateX(${278 * save}px)`,
                                    position: "relative",
                                  }
                                : undefined
                            }
                          >
                            —{" "}
                            {i === 1
                              ? type(text, { start: 243, end: 269 })
                              : i === 0
                                ? type(text, { start: 183, end: 204 })
                                : text}
                          </span>
                        )}
                      <svg
                        aria-hidden="true"
                        width="23"
                        height="23"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        style={{ marginLeft: "auto", marginRight: 22 }}
                      >
                        <path d="M4 6h16m-10 0V3h4v3m-8 0 1 15h10l1-15" />
                      </svg>
                    </div>
                  </div>
                );
              })}
              <div
                style={{
                  position: "absolute",
                  left: -80,
                  top: 634,
                  width: 1518,
                  height: 49,
                  transform: `translateY(${lerp(12, 0, add)}px)`,
                  paddingLeft: 536,
                  display: "flex",
                  alignItems: "center",
                  background: "rgb(229 242 248 / 25%)",
                  border: `1px dashed rgb(101 143 175 / ${lerp(0.32, 0.58, save)})`,
                  borderRadius: 12,
                  fontSize: 19,
                  opacity: add,
                }}
              >
                <span style={{ transform: `translateX(${415 * save}px)` }}>
                  <span style={{ opacity: 1 - save }}>＋　</span>Add Step
                </span>
              </div>
              <div
                style={{
                  position: "absolute",
                  top: 733,
                  left: 1175,
                  display: "flex",
                  alignItems: "center",
                  gap: 25,
                  opacity: save,
                  fontSize: 20,
                  fontWeight: 500,
                }}
              >
                <span>Cancel</span>
                <span
                  style={{
                    width: 170,
                    height: 48,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: 13,
                    background:
                      accent === "#087fdb" && press > 0 ? "#159ffa" : accent,
                    color: "white",
                    transform: `scale(${1 - 0.04 * press})`,
                    filter: `brightness(${1 - 0.17 * press})`,
                  }}
                >
                  Save Workflow
                </span>
              </div>
            </div>
          )}
          {showCursor && save > 0 && (
            <Cursor
              x={lerp(935, 687, save)}
              y={lerp(646, 424, save)}
              opacity={save}
              scale={1.65 - 0.14 * press}
              fill="#17202b"
            />
          )}
        </div>

        {result > 0 && <WorkflowList accent={accent} progress={result} />}
      </div>
    </FrameShell>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ minWidth: 0 }}>
      <div
        style={{
          fontSize: 15,
          lineHeight: "18px",
          marginBottom: 12,
          fontWeight: 500,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </div>
      <div
        style={{
          height: 40,
          borderRadius: 10,
          background:
            "linear-gradient(165deg, rgb(236 247 255 / 60%), rgb(218 238 255 / 45%))",
          boxShadow: "inset 0 1px 0 rgb(247 252 255 / 22%)",
          display: "flex",
          alignItems: "center",
          padding: "0 14px",
          fontSize: 15,
          fontWeight: 500,
          whiteSpace: "nowrap",
        }}
      >
        {value}
      </div>
    </div>
  );
}

function WorkflowList({
  accent,
  progress,
}: {
  accent: string;
  progress: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: 211,
        top: 169,
        width: 1230,
        height: 615,
        display: "flex",
        borderRadius: 14,
        overflow: "hidden",
        ...glassSurface(0.82, 18),
        opacity: progress,
        transform: `translateX(${lerp(160, 0, progress)}px)`,
      }}
    >
      <div
        style={{
          width: 161,
          padding: 14,
          borderRight: "1px solid #e7edf2",
          color: "#56626c",
          fontSize: 12,
        }}
      >
        <div style={{ color: "#17202b", fontWeight: 700, marginBottom: 33 }}>
          Workspace
        </div>
        <div style={{ fontSize: 9, color: "#697680", letterSpacing: 1 }}>
          OPERATIONS
        </div>
        {[
          "Conversations",
          "Workflows",
          "Operational insights",
          "Phone",
          "Knowledge",
          "Settings",
        ].map((item) => (
          <div
            key={item}
            style={{
              padding: "7px 8px",
              marginTop: 4,
              borderRadius: 6,
              background: item === "Workflows" ? "#eaf3fa" : undefined,
              color: item === "Workflows" ? accent : undefined,
            }}
          >
            {item}
          </div>
        ))}
      </div>
      <div style={{ flex: 1, padding: "55px 24px" }}>
        <div style={{ fontSize: 21, fontWeight: 700 }}>
          Your Workflows{" "}
          <span
            style={{
              color: "#166a9f",
              fontSize: 12,
              background: "#e5f4fb",
              borderRadius: 10,
              padding: "2px 7px",
              verticalAlign: "middle",
            }}
          >
            5
          </span>
        </div>
        <div
          style={{
            position: "absolute",
            left: 902,
            top: 63,
            border: "1px solid #dee7ee",
            padding: "8px 11px",
            borderRadius: 7,
            fontSize: 12,
          }}
        >
          Use Template
        </div>
        <div style={{ color: "#59636c", fontSize: 12, marginTop: 7 }}>
          Automate customer interactions with repeatable workflows
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "25px 17px",
            marginTop: 31,
          }}
        >
          {[
            [name, description],
            ["Labs: Sample Tracking", "Track laboratory samples"],
            ["Banking: Audit Review", "Review service requests"],
            ["Loyalty: Rewards Program", "Promote loyalty rewards"],
            ["Support: Report an Issue", "Help users report problems"],
          ].map(([title, subtitle], i) => (
            <div
              key={title}
              style={{
                background: "#f5f8fb",
                borderRadius: 9,
                padding: "24px 15px",
                minHeight: 120,
                fontSize: 11,
                color: "#54626e",
              }}
            >
              <div style={{ color: "#17202b", fontSize: 12, fontWeight: 700 }}>
                <span style={{ color: accent, marginRight: 8 }}>▱</span>
                {title}
              </div>
              <div style={{ marginTop: 8 }}>{subtitle}</div>
              <div style={{ marginTop: 10 }}>{i < 2 ? 3 : 4} steps</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
