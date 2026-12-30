import { Player } from "@remotion/player";
import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { entries, previews } from "./shot-breakdowns.generated";

const groups = {
  solution: "Solution · UI 交互",
  problem: "Problem · 问题铺垫",
};
const formatTime = (time) => Number(time.toFixed(3)).toString();

class PreviewBoundary extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <p role="alert">此镜头暂时无法播放，仍可查看关键动作与画面说明。</p>
    ) : (
      this.props.children
    );
  }
}

function Shot({ entry }) {
  const [View, setView] = useState(null);
  const [state, setState] = useState("idle");
  const player = useRef(null);
  const duration = Math.max(1, Math.round((entry.out - entry.in) * 30));
  const [frame, setFrame] = useState(0);
  const load = async (time) => {
    const next = Math.min(duration - 1, Math.round(time * 30));
    setFrame(next);
    if (View) {
      player.current?.pause();
      player.current?.seekTo(next);
      return;
    }
    setState("loading");
    try {
      const view = await previews[entry.id]();
      if (!view) throw new Error("Missing preview");
      setView(() => view);
      setState("ready");
    } catch {
      setState("error");
    }
  };
  const hasPreview = Boolean(previews[entry.id]);
  return (
    <article id={entry.id}>
      <h3>
        <a href={`#${entry.id}`}>{entry.title}</a>
      </h3>
      <p className="note">
        {entry.source} · {entry.shotId} · {formatTime(entry.in)}–
        {formatTime(entry.out)}s
      </p>
      <p>{entry.reuse}</p>
      {!hasPreview ? (
        <p className="note">逐镜拆解 · 无重建预览</p>
      ) : View ? (
        <PreviewBoundary>
          <Player
            ref={player}
            component={View}
            controls
            muted
            showVolumeControls={false}
            numberOfSharedAudioTags={0}
            compositionWidth={1280}
            compositionHeight={720}
            fps={30}
            durationInFrames={duration}
            initialFrame={frame}
            style={{
              width: "100%",
              aspectRatio: "16 / 9",
              background: "#f2f6fc",
            }}
          />
        </PreviewBoundary>
      ) : (
        <button
          type="button"
          disabled={state === "loading"}
          onClick={() => load(0)}
        >
          {state === "error"
            ? "预览加载失败，重试"
            : state === "loading"
              ? "加载中…"
              : "加载可播放预览"}
        </button>
      )}
      <details>
        <summary>查看关键动作与画面说明</summary>
        <ol>
          {entry.beats.map((beat, index) => (
            <li key={index}>
              {hasPreview ? (
                <button
                  className="timecode"
                  type="button"
                  disabled={state === "loading"}
                  aria-label={`跳到镜头内 ${formatTime(beat.t)} 秒`}
                  onClick={() => load(beat.t)}
                >
                  {formatTime(beat.t)}s
                </button>
              ) : (
                <time>{formatTime(beat.t)}s</time>
              )}{" "}
              {beat.action}
            </li>
          ))}
        </ol>
        <p>{entry.fidelity}</p>
      </details>
    </article>
  );
}

function App() {
  const [query, setQuery] = useState("");
  const count = Object.keys(previews).length;
  const filtered = entries.filter((entry) =>
    [entry.title, entry.source, entry.shotId, entry.reuse, entry.id]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  useEffect(() => {
    const id = location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <main>
      <nav aria-label="Motion Library 路径">
        <a href="/remocn/">Motion Library</a> / PAX 分镜拆解
      </nav>
      <h1>PAX 产品影片分镜拆解</h1>
      <p>
        {entries.length} 个源镜头 · {count}{" "}
        个可播放重建预览。条目内列出原片时码、镜头内关键动作和复用建议。
      </p>
      <p className="note">
        预览使用重绘画面。示例文案、源品牌和水印已按公开发布要求处理，逐条差异见画面说明。
      </p>
      <label htmlFor="search">搜索镜头</label>
      <input
        id="search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="例如：工作流、搜索、007"
      />
      {filtered.length === 0 && <p>没有匹配的镜头。</p>}
      {Object.entries(groups).map(([stage, label]) => {
        const shots = filtered.filter((entry) => entry.stage === stage);
        if (shots.length === 0) return null;
        return (
          <section key={stage} aria-labelledby={stage}>
            <h2 id={stage}>
              {label} <small>{shots.length} 镜</small>
            </h2>
            <div className="shots">
              {shots.map((entry) => (
                <Shot key={entry.id} entry={entry} />
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
