"use client";
import type { CSSProperties, ReactNode } from "react";
import { Img } from "remotion";
import { useSceneConfig } from "@/lib/remocn/frame-rate";
import { appIcon, merchupMark, processorEmpty, trendCurve } from "./assets";
export const MERCHUP_PAGES = [
  "dashboard",
  "apps",
  "terminal",
  "devices",
  "report",
  "reseller",
] as const;
export type MerchUpPageId = (typeof MERCHUP_PAGES)[number];
const TITLES: Record<MerchUpPageId, string> = {
  dashboard: "Dashboard",
  apps: "App Management",
  terminal: "Terminal Detail",
  devices: "Merchant Management",
  report: "Transaction Report",
  reseller: "Dashboard",
};
const surface: CSSProperties = {
  background: "#fff",
  borderRadius: 4,
  padding: 30,
};
function Redacted({
  width = 110,
  light = false,
}: {
  width?: number;
  light?: boolean;
}) {
  return (
    <span
      data-merchup-redacted
      style={{
        display: "inline-block",
        height: 12,
        width,
        borderRadius: 3,
        background: light ? "rgba(255,255,255,.58)" : "#c6ccd3",
        filter: "blur(4px)",
        flexShrink: 0,
      }}
    />
  );
}
function Panel({
  title,
  children,
  style,
}: {
  title?: string;
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <section style={{ ...surface, ...style }}>
      {title && (
        <h3 style={{ fontSize: 16, fontWeight: 600, margin: "0 0 24px" }}>
          {title}
        </h3>
      )}
      {children}
    </section>
  );
}
function Button({
  children,
  secondary = false,
}: {
  children: ReactNode;
  secondary?: boolean;
}) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        height: 36,
        padding: "0 18px",
        borderRadius: 4,
        border: secondary ? "1px solid #d9d9d9" : "none",
        background: secondary ? "#fff" : "#63af57",
        color: secondary ? "#333" : "#fff",
        fontSize: 14,
      }}
    >
      {children}
    </div>
  );
}
function Pagination() {
  return (
    <div
      style={{
        display: "flex",
        gap: 7,
        justifyContent: "flex-end",
        alignItems: "center",
        padding: "18px 0",
        fontSize: 13,
        color: "#8c8c8c",
      }}
    >
      Total 38 items
      {["‹", "1", "2", "3", "4", "5", "›"].map((n) => (
        <span
          key={n}
          style={{
            padding: "3px 8px",
            background: n === "1" ? "#63af57" : "#f3f3f4",
            borderRadius: 4,
            color: n === "1" ? "white" : undefined,
          }}
        >
          {n}
        </span>
      ))}
      <span style={{ padding: "3px 10px", background: "#f3f3f4" }}>
        10/page
      </span>
    </div>
  );
}
function Table({
  headers,
  kind = "devices",
  rows = 7,
}: {
  headers: string[];
  kind?: "devices" | "apps" | "report";
  rows?: number;
}) {
  return (
    <>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          tableLayout: "fixed",
          fontSize: 12,
        }}
      >
        <thead>
          <tr>
            {headers.map((h) => (
              <th
                key={h}
                style={{
                  fontWeight: 400,
                  color: "#8c8c8c",
                  textAlign: "left",
                  padding: "18px 9px",
                  borderTop: "1px solid #999",
                  borderBottom: "1px solid #e5e7eb",
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }, (_, i) => (
            <tr key={i}>
              {headers.map((h, j) => {
                let cell: ReactNode = i + 1;
                if (/Status/.test(h))
                  cell = (
                    <span
                      style={{
                        background: i === 2 ? "#ffedcf" : "#e0efdb",
                        color: i === 2 ? "#ff9800" : "#63af57",
                        padding: "5px 10px",
                        borderRadius: 3,
                      }}
                    >
                      {i === 2 ? "Disable" : "Active"}
                    </span>
                  );
                else if (/Action/.test(h))
                  cell = <span style={{ color: "#8c8c8c" }}>↗　⋮</span>;
                else if (
                  /Terminal|Access|Register|Reseller|Merchant|Updated|Start|End|Created|User|TID/.test(
                    h,
                  )
                )
                  cell = (
                    <Redacted width={Math.min(68, 800 / headers.length)} />
                  );
                else if (h === "Model") cell = "PAX - A800";
                else if (/Platform/.test(h)) cell = "Android";
                else if (/Version/.test(h)) cell = "V1.01.0";
                else if (/Type/.test(h))
                  cell =
                    kind === "report" ? (i % 2 ? "CASH" : "CREDIT") : "No need";
                else if (/Total|Amount|Sales/.test(h))
                  cell = i % 2 ? "$13,454.00" : "$21,441.76";
                else if (/Count/.test(h)) cell = i % 2 ? "4" : "13";
                else if (j > 0) cell = kind === "devices" ? "1.00.00" : "—";
                return (
                  <td
                    key={h}
                    style={{
                      padding: "18px 9px",
                      borderBottom: "1px solid #e6e8ea",
                      color: "#444",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                    }}
                  >
                    {cell}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <Pagination />
    </>
  );
}
function Trend({ title, wide = false }: { title: string; wide?: boolean }) {
  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 16,
          fontWeight: 500,
          marginBottom: 24,
        }}
      >
        {title}
        <div
          style={{
            fontSize: 12,
            fontWeight: 400,
            padding: "6px 10px",
            background: "#f5f5f5",
            borderRadius: 4,
          }}
        >
          Week　 Month　 Year
        </div>
      </div>
      <div style={{ position: "relative", height: 225 }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 32,
            width: 30,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            fontSize: 12,
            color: "#8c8c8c",
            textAlign: "right",
          }}
        >
          {["400", "300", "200", "100", "0"].map((n) => (
            <span key={n}>{n}</span>
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            left: 48,
            right: 8,
            top: 8,
            height: 180,
            backgroundImage:
              "linear-gradient(#e6e8ea 1px,transparent 1px),linear-gradient(90deg,#e6e8ea 1px,transparent 1px)",
            backgroundSize: wide ? "16.66% 45px" : "16.66% 45px",
            borderBottom: "1px solid #e6e8ea",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 48,
            right: 8,
            top: 22,
            overflow: "hidden",
          }}
        >
          <Img
            src={trendCurve}
            alt="MerchUp trend"
            style={{
              width: 428,
              height: 64.5,
              transform: wide ? "scaleX(2.2)" : "none",
              transformOrigin: "left top",
            }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            left: 48,
            right: 0,
            bottom: 0,
            display: "flex",
            justifyContent: "space-between",
            fontSize: 11,
            color: "#8c8c8c",
          }}
        >
          {["03", "04", "05", "06", "07", "08", "09"].map((n) => (
            <span key={n}>2026-08-{n}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
function Metric({
  label,
  value,
  subtitle,
}: {
  label: string;
  value: string;
  subtitle?: string;
}) {
  return (
    <div
      style={{
        flex: 1,
        padding: 18,
        border: "1px solid #e6e8ea",
        borderRadius: 4,
        minWidth: 0,
      }}
    >
      <div style={{ fontSize: 12, marginBottom: 11 }}>{label}</div>
      <div
        style={{
          fontSize: 25,
          fontWeight: 600,
          color: "#292929",
          whiteSpace: "nowrap",
        }}
      >
        {value}
      </div>
      {subtitle && (
        <div style={{ fontSize: 12, color: "#8c8c8c", marginTop: 6 }}>
          {subtitle}
        </div>
      )}
    </div>
  );
}
function Dashboard({ reseller = false }: { reseller?: boolean }) {
  return (
    <>
      <Panel title="Organization Overview">
        <div style={{ display: "flex", gap: 16 }}>
          {(reseller
            ? [
                ["Sub-Resellers", "1,521"],
                ["Merchants", "121 / 163"],
                ["Transacting Merchants", "45.62 % / 31.48 %"],
                ["Terminals", "1,852 / 4,260"],
              ]
            : [
                ["Resellers", "121"],
                ["Merchants", "1,121"],
                ["Transacting Merchants", "45.62 %"],
                ["Transaction Daily Count", "4,260"],
                ["User Count", "4,260"],
              ]
          ).map(([label, value]) => (
            <Metric key={label} label={label} value={value} />
          ))}
        </div>
        {!reseller && (
          <div style={{ display: "flex", gap: 32, marginTop: 24 }}>
            <Trend title="New Reseller Trend" />
            <Trend title="New Merchant Trend" />
          </div>
        )}
      </Panel>
      {reseller && (
        <Panel title="Transaction Overview" style={{ marginTop: 20 }}>
          <div style={{ display: "flex", gap: 20, marginBottom: 26 }}>
            <Metric
              label="Transaction Amount"
              value="$ 126,560.00"
              subtitle="Compared to Previous Period"
            />
            <Metric
              label="Transaction Count"
              value="1,431.00"
              subtitle="Compared to Previous Period"
            />
          </div>
          <Trend title="Transaction" wide />
        </Panel>
      )}
    </>
  );
}
function Apps() {
  return (
    <div style={{ display: "flex", gap: 20 }}>
      <div style={{ width: 355, flexShrink: 0 }}>
        <h3 style={{ fontSize: 16, fontWeight: 400, margin: "0 0 22px" }}>
          │ App List
        </h3>
        {Array.from({ length: 5 }, (_, i) => (
          <div
            key={i}
            style={{
              padding: "14px 20px",
              display: "flex",
              alignItems: "center",
              gap: 14,
              background: i === 4 ? "#008bf8" : "#fff",
              color: i === 4 ? "#fff" : "#333",
              borderRadius: 4,
              marginBottom: 10,
            }}
          >
            <Img
              src={appIcon}
              alt="App icon"
              style={{ width: 40, height: 40, borderRadius: 4 }}
            />
            <div>
              <div style={{ fontSize: 14 }}>Demo</div>
              <div style={{ marginTop: 6 }}>
                <Redacted width={135} light={i === 4} />
              </div>
            </div>
          </div>
        ))}
      </div>
      <Panel style={{ flex: 1, padding: 20 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 20,
            fontSize: 16,
          }}
        >
          │ Version List<Button>＋ VERSION</Button>
        </div>
        <Table
          kind="apps"
          headers={[
            "#",
            "Version",
            "Platform",
            "Update Type",
            "Start Time",
            "End Time",
            "Status",
            "Updated Time",
            "Action",
          ]}
          rows={4}
        />
      </Panel>
    </div>
  );
}
function Terminal() {
  return (
    <>
      <Panel style={{ padding: "20px 30px", marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div>
            <Redacted width={155} />
            <div style={{ marginTop: 10 }}>
              <Redacted width={430} />
            </div>
          </div>
          <span
            style={{
              background: "#e0efdb",
              color: "#63af57",
              padding: "6px 12px",
              fontSize: 12,
              height: 25,
            }}
          >
            Registered　 Active
          </span>
        </div>
      </Panel>
      <div
        style={{ display: "grid", gridTemplateColumns: "1.9fr 1fr", gap: 20 }}
      >
        <div>
          <Panel title="PayUp Version">
            <div
              style={{
                background: "#f4f4f4",
                padding: 18,
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <Img
                src={appIcon}
                alt="PayUp app"
                style={{ width: 40, height: 40, borderRadius: 4 }}
              />
              <div style={{ fontSize: 14 }}>
                JAXPOS
                <div style={{ fontSize: 12, color: "#8c8c8c", marginTop: 4 }}>
                  V1.0.1
                </div>
              </div>
            </div>
          </Panel>
          <Panel title="Processor" style={{ marginTop: 20, paddingBottom: 20 }}>
            <div style={{ textAlign: "center", fontSize: 12 }}>
              <Img
                src={processorEmpty}
                alt="No processor assigned"
                style={{
                  width: 69.5955,
                  height: 65.3231,
                  margin: "0 auto 12px",
                }}
              />
              No Processor Assigned
            </div>
          </Panel>
          <Panel title="Settings" style={{ marginTop: 20 }}>
            <div style={{ background: "#f4f4f4", padding: 18, fontSize: 13 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 18,
                }}
              >
                PAXSTORE Sync Setting
                <span
                  style={{
                    width: 32,
                    height: 18,
                    background: "#63af57",
                    borderRadius: 18,
                  }}
                />
              </div>
              {["Sync By", "PAXSTORE ID"].map((v) => (
                <div
                  key={v}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "12px 16px",
                    marginTop: 8,
                    background: "#fff",
                    borderRadius: 4,
                  }}
                >
                  {v}
                  <Redacted width={80} />
                </div>
              ))}
            </div>
          </Panel>
        </div>
        <Panel title="Basic Information" style={{ alignSelf: "start" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "26px 22px",
            }}
          >
            {[
              "Terminal SN",
              "Register Number",
              "Manufacturer",
              "Model",
              "Created By",
              "Created Time",
              "Updated By",
              "Updated Time",
            ].map((l) => (
              <div key={l}>
                <div
                  style={{ fontSize: 12, color: "#8c8c8c", marginBottom: 9 }}
                >
                  {l}
                </div>
                <Redacted width={75} />
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </>
  );
}
function Devices() {
  return (
    <Panel>
      <div style={{ display: "flex", gap: 30 }}>
        <div style={{ width: 230, flexShrink: 0, padding: 12 }}>
          {Array.from({ length: 8 }, (_, i) => (
            <div
              key={i}
              style={{
                padding: "17px 10px",
                background: i === 0 ? "#e7f3ff" : undefined,
              }}
            >
              <Redacted width={110 + (i % 3) * 15} />
            </div>
          ))}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <Redacted width={130} />
          <div style={{ margin: "10px 0 22px" }}>
            <Redacted width={330} />
          </div>
          <div
            style={{
              display: "flex",
              gap: 25,
              fontSize: 14,
              paddingBottom: 20,
              borderBottom: "1px solid #e6e8ea",
            }}
          >
            {[
              "Detail",
              "Setting",
              "Processor",
              "Devices",
              "User",
              "Privilege",
            ].map((v) => (
              <span
                key={v}
                style={{ color: v === "Devices" ? "#008bf8" : undefined }}
              >
                {v}
              </span>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              margin: "20px 0",
            }}
          >
            <div
              style={{
                border: "1px solid #e6e8ea",
                background: "#f5f5f5",
                padding: "10px 15px",
                width: 180,
                fontSize: 14,
                color: "#8c8c8c",
              }}
            >
              Access Key
            </div>
            <Button>＋ TERMINAL</Button>
          </div>
          <Table
            headers={[
              "#",
              "Access Key",
              "Terminal SN",
              "Model",
              "Version",
              "PAXSTORE",
              "Status",
              "Action",
            ]}
            rows={6}
          />
        </div>
      </div>
    </Panel>
  );
}
function Report() {
  return (
    <>
      <Panel
        style={{
          display: "flex",
          gap: 12,
          alignItems: "center",
          marginBottom: 16,
          padding: 20,
        }}
      >
        <div
          style={{
            padding: "10px 14px",
            border: "1px solid #e6e8ea",
            borderRadius: 4,
            fontSize: 13,
          }}
        >
          2026-07-08　→　2026-07-10
        </div>
        <Button secondary>RESET</Button>
        <Button>SEARCH</Button>
        <div style={{ marginLeft: "auto" }}>
          <Button>DOWNLOAD REPORT⌄</Button>
        </div>
      </Panel>
      <Panel>
        <div
          style={{ display: "grid", gridTemplateColumns: "1.7fr 1fr", gap: 50 }}
        >
          <div>
            <h3 style={{ fontSize: 16, margin: "0 0 24px" }}>
              Transaction Amount
            </h3>
            <svg
              width="620"
              height="240"
              viewBox="0 0 620 240"
              aria-label="Transaction amounts"
            >
              <title>Transaction amounts</title>
              {[0, 1, 2, 3, 4].map((i) => (
                <line
                  key={i}
                  x1="45"
                  x2="615"
                  y1={20 + i * 45}
                  y2={20 + i * 45}
                  stroke="#e6e8ea"
                />
              ))}
              {[0, 1, 2].map((i) => (
                <g key={i}>
                  {["#4b4dff", "#ffb224", "#ff5362"].map((c, j) => (
                    <rect
                      key={c}
                      x={110 + i * 180 + j * 18}
                      y={
                        200 -
                        [135, 83, 101, 58, 110, 57, 52, 77, 155][i * 3 + j]
                      }
                      width="10"
                      height={
                        [135, 83, 101, 58, 110, 57, 52, 77, 155][i * 3 + j]
                      }
                      fill={c}
                      rx="5"
                    />
                  ))}
                  <text x={110 + i * 180} y="225" fontSize="12" fill="#888">
                    {["CREDIT", "DEBIT", "CASH"][i]}
                  </text>
                </g>
              ))}
            </svg>
          </div>
          <div>
            <h3 style={{ fontSize: 16, margin: "0 0 24px" }}>
              Transaction Count
            </h3>
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <div
                style={{
                  position: "relative",
                  width: 170,
                  height: 170,
                  borderRadius: "50%",
                  background:
                    "conic-gradient(#50c795 0 25%,#ff9b6c 25% 50%,#ff4360 50% 75%,#4c4dff 75% 100%)",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 9,
                    borderRadius: "50%",
                    background: "#fff",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 26,
                    fontWeight: 600,
                  }}
                >
                  1,000
                  <span
                    style={{
                      fontSize: 12,
                      color: "#888",
                      fontWeight: 400,
                      marginTop: 8,
                    }}
                  >
                    Total Count
                  </span>
                </div>
              </div>
              <div style={{ fontSize: 12, lineHeight: 3 }}>
                Credit Card　250
                <br />
                Debit Card　250
                <br />
                Cash　　　 250
                <br />
                Other　　　250
              </div>
            </div>
          </div>
        </div>
      </Panel>
      <Panel style={{ marginTop: 16, padding: "20px 30px" }}>
        <Table
          kind="report"
          headers={[
            "#",
            "Tender Type",
            "Transaction Count",
            "Sales Count",
            "Sales Total",
            "Returns Total",
            "Amount Collected",
            "Tax Total",
          ]}
          rows={2}
        />
      </Panel>
    </>
  );
}
export function MerchUpPage({ page }: { page: MerchUpPageId }) {
  const { width, height } = useSceneConfig();
  const scale = Math.min(width / 1440, height / 810);
  return (
    <div
      data-merchup-page={page}
      style={{
        position: "absolute",
        left: (width - 1440 * scale) / 2,
        top: (height - 810 * scale) / 2,
        width: 1440,
        height: 810,
        transform: `scale(${scale})`,
        transformOrigin: "0 0",
        background: "#f3f4f5",
        color: "rgba(0,0,0,.85)",
        fontFamily: "Arial, sans-serif",
        overflow: "hidden",
      }}
    >
      <aside
        data-redacted-navigation
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 256,
          background: "#008bf8",
        }}
      >
        <div
          style={{
            height: 64,
            padding: "0 16px",
            display: "flex",
            alignItems: "center",
            gap: 10,
            borderBottom: "1px solid #0002",
            color: "#fff",
          }}
        >
          <Img
            src={merchupMark}
            alt="MerchUp"
            style={{ width: 34, height: 28, objectFit: "contain" }}
          />
          <span style={{ fontSize: 19 }}>
            Merch<b>Up</b>
          </span>
        </div>
        {Array.from({ length: 12 }, (_, i) => (
          <div
            key={i}
            style={{
              padding: "20px 28px",
              background: i === 1 ? "#ffffff25" : undefined,
            }}
          >
            <Redacted width={90 + (i % 4) * 22} light />
          </div>
        ))}
      </aside>
      <header
        style={{
          position: "absolute",
          left: 256,
          top: 0,
          right: 0,
          height: 64,
          background: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 30px",
          fontSize: 16,
          borderBottom: "1px solid #e6e8ea",
        }}
      >
        {TITLES[page]}
        <div data-redacted-user>
          <Redacted width={165} />
        </div>
      </header>
      <main
        style={{
          position: "absolute",
          left: 286,
          right: 30,
          top: 94,
          bottom: 30,
          overflow: "hidden",
        }}
      >
        {page === "dashboard" ? (
          <Dashboard />
        ) : page === "reseller" ? (
          <Dashboard reseller />
        ) : page === "apps" ? (
          <Apps />
        ) : page === "terminal" ? (
          <Terminal />
        ) : page === "devices" ? (
          <Devices />
        ) : (
          <Report />
        )}
      </main>
    </div>
  );
}
