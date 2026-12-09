import { Player } from "@remotion/player";
import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { OrbitNodePill } from "../../registry/remocn/orbit-node-pill";
import { orbitPillTiming } from "../../registry/remocn/orbit-node-pill/timing";

function App() {
  const [props, setProps] = useState({
      nodeCount: 3,
      roleLabels: ["Reseller", "Merchant", "Manager"],
      showRoles: true,
      leftText: "keep everyone",
      rightText: "aligned",
      showBrand: true,
      showPlus: true,
      showOrbit: true,
      accentColor: "#6728f4",
      bottomColor: "#eee7ff",
      holdFrames: 30,
      speed: 1,
      fontSize: 52,
    }),
    [frame, setFrame] = useState(0),
    [playing, setPlaying] = useState(false);
  const player = useRef(null),
    total = Math.ceil(orbitPillTiming(props).end);
  useEffect(() => {
    const p = player.current;
    if (!p) return;
    const update = (e) => setFrame(e.detail.frame),
      play = () => setPlaying(true),
      pause = () => setPlaying(false);
    p.addEventListener("frameupdate", update);
    p.addEventListener("play", play);
    p.addEventListener("pause", pause);
    return () => {
      p.removeEventListener("frameupdate", update);
      p.removeEventListener("play", play);
      p.removeEventListener("pause", pause);
    };
  }, []);
  const set = (key, value) => {
    if (key === "holdFrames") {
      player.current?.pause();
      player.current?.seekTo(0);
    }
    setProps((p) => ({ ...p, [key]: value }));
  };
  return (
    <main>
      <header>
        <div className="brand">
          Motion Library<span>MerchUp</span>
        </div>
        <h1>Orbit Node Pill</h1>
        <p>轨道节点聚合 · 角色协作 · 胶囊文案</p>
      </header>
      <section className="preview" aria-label="Orbit Node Pill preview">
        <Player
          ref={player}
          component={OrbitNodePill}
          inputProps={props}
          durationInFrames={total}
          fps={30}
          compositionWidth={1280}
          compositionHeight={720}
          style={{
            width: "100%",
            aspectRatio: "16/9",
            borderRadius: 16,
            overflow: "hidden",
          }}
          loop
          clickToPlay={false}
        />
        <div className="transport">
          <button
            type="button"
            aria-label={playing ? "Pause" : "Play"}
            onClick={() => player.current?.toggle()}
          >
            {playing ? "暂停" : "播放"}
          </button>
          <button
            type="button"
            className="secondary"
            onClick={() => player.current?.seekTo(0)}
          >
            重播
          </button>
          <span className="time">
            {frame}f / {total}f
          </span>
          <input
            aria-label="Seek animation frame"
            type="range"
            min="0"
            max={total - 1}
            value={frame}
            onChange={(e) => {
              player.current?.pause();
              player.current?.seekTo(+e.target.value);
            }}
          />
          <button
            type="button"
            className="secondary"
            onClick={() => player.current?.requestFullscreen()}
          >
            全屏
          </button>
        </div>
        <div className="ticks">
          <span>0f</span>
          <span>30f</span>
          <span>60f</span>
          <span>90f</span>
          <span>{total}f</span>
        </div>
      </section>
      <details open>
        <summary>Customize</summary>
        <div className="settings">
          <label>
            左侧文案
            <input
              value={props.leftText}
              onChange={(e) => set("leftText", e.target.value)}
            />
          </label>
          <label>
            右侧文案
            <input
              value={props.rightText}
              onChange={(e) => set("rightText", e.target.value)}
            />
          </label>
          <label>
            节点数量 <span>{props.nodeCount}</span>
            <input
              type="range"
              min="1"
              max="3"
              value={props.nodeCount}
              onChange={(e) => set("nodeCount", +e.target.value)}
            />
          </label>
          <label>
            终态停留 <span>{props.holdFrames}f</span>
            <input
              type="range"
              min="0"
              max="300"
              value={props.holdFrames}
              onChange={(e) => set("holdFrames", +e.target.value)}
            />
          </label>
          {props.roleLabels.map((role, i) => (
            <label key={i}>
              角色 {i + 1}
              <input
                value={role}
                onChange={(e) =>
                  set(
                    "roleLabels",
                    props.roleLabels.map((v, n) =>
                      n === i ? e.target.value : v,
                    ),
                  )
                }
              />
            </label>
          ))}
          <label>
            主色
            <input
              type="color"
              value={props.accentColor}
              onChange={(e) => set("accentColor", e.target.value)}
            />
          </label>
          <div className="checks">
            {[
              ["showRoles", "角色标签"],
              ["showOrbit", "轨道"],
              ["showBrand", "品牌标识"],
              ["showPlus", "加号"],
            ].map(([k, l]) => (
              <label key={k}>
                <input
                  type="checkbox"
                  checked={props[k]}
                  onChange={(e) => set(k, e.target.checked)}
                />
                {l}
              </label>
            ))}
          </div>
        </div>
      </details>
      <footer>
        30 FPS · <a href="../search-composer-zoom/">Search Composer Zoom</a> ·{" "}
        <a href="https://github.com/janennnnnnnn/remocn">GitHub</a>
      </footer>
    </main>
  );
}
createRoot(document.getElementById("root")).render(<App />);
