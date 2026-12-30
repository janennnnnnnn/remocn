import { Player } from "@remotion/player";
import { Component, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import stages from "../../docs/STORYBOARD_CLASSIFICATION.json";
import {
  getDefaults,
  resolveConfig,
  toProps,
} from "../../lib/customizer-config";
import catalog from "./catalog.generated.json";
import { registry } from "./registry.generated";

const BASE = "/remocn";
const categories = [...new Set(catalog.map((c) => c.category))];
const stageNames = {
  hook: "Hook · 吸引注意",
  problem: "Problem · 说明问题",
  fix: "Fix · 产品解决",
  payoff: "Payoff · 展示结果",
  "logo-cta": "Logo + CTA · 品牌行动",
  shared: "通用工具",
  templates: "完整模板",
};
const info = Object.fromEntries(stages.map((x) => [x.name, x]));
const cache = new Map();
async function load(slug) {
  if (!cache.has(slug))
    cache.set(
      slug,
      Promise.all([registry[slug].load(), registry[slug].loadConfig()]).then(
        ([m, c]) => ({ View: m.default, config: resolveConfig(slug, c) }),
      ),
    );
  return cache.get(slug);
}
class ErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    return this.state.error ? (
      <div className="empty">
        预览遇到问题：{this.state.error.message}
        <button type="button" onClick={() => this.setState({ error: null })}>
          重试
        </button>
      </div>
    ) : (
      this.props.children
    );
  }
}
function LivePreview({ item, hover = false }) {
  const [data, setData] = useState(null),
    [error, setError] = useState(null),
    [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let live = true;
    setError(null);
    load(item.name)
      .then((d) => live && setData(d))
      .catch((e) => {
        cache.delete(item.name);
        if (live) setError(e);
      });
    return () => {
      live = false;
    };
  }, [item.name, attempt]);
  if (error)
    return (
      <div className="preview-error" role="alert">
        Preview could not load.
        <button type="button" onClick={() => setAttempt((n) => n + 1)}>
          Retry preview
        </button>
      </div>
    );
  if (!data) return <span className="loading">Loading preview…</span>;
  const c = data.config;
  const defaults = getDefaults(c.controls);
  const props = toProps(c.controls, defaults);
  const duration = c.getDurationInFrames?.(defaults) ?? c.durationInFrames;
  return (
    <Player
      component={data.View}
      inputProps={props}
      durationInFrames={Math.max(1, Math.round(duration))}
      fps={c.fps}
      compositionWidth={c.compositionWidth}
      compositionHeight={c.compositionHeight}
      autoPlay={hover}
      muted
      loop
      controls
      showVolumeControls={false}
      clickToPlay={false}
      initialFrame={Math.min(
        Math.floor(duration * 0.25),
        Math.max(0, Math.round(duration) - 1),
      )}
      numberOfSharedAudioTags={0}
      style={{
        width: "100%",
        height: "100%",
        background:
          c.previewBackdrop?.type === "color"
            ? c.previewBackdrop.value
            : "#f2f3f7",
      }}
    />
  );
}
function CardPreview({ item }) {
  const host = useRef(null),
    [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.02 },
    );
    if (host.current) observer.observe(host.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      className="tile"
      ref={host}
      data-card-preview={item.name}
      data-preview-visible={visible}
    >
      {visible ? (
        <ErrorBoundary key={item.name}>
          <LivePreview item={item} hover />
        </ErrorBoundary>
      ) : (
        <span className="loading">加载预览…</span>
      )}
    </div>
  );
}
function Preview({ item, data }) {
  const c = data.config,
    [values, setValues] = useState(() => getDefaults(c.controls)),
    [frame, setFrame] = useState(0),
    [playing, setPlaying] = useState(false),
    [tab, setTab] = useState("preview"),
    p = useRef(null);
  const defaults = getDefaults(c.controls),
    input = toProps(c.controls, values),
    duration = Math.max(
      1,
      Math.round(c.getDurationInFrames?.(values) ?? c.durationInFrames),
    );
  useEffect(() => {
    const player = p.current;
    if (!player) return;
    const f = (e) => setFrame(e.detail.frame),
      play = () => setPlaying(true),
      pause = () => setPlaying(false);
    player.addEventListener("frameupdate", f);
    player.addEventListener("play", play);
    player.addEventListener("pause", pause);
    return () => {
      player.removeEventListener("frameupdate", f);
      player.removeEventListener("play", play);
      player.removeEventListener("pause", pause);
    };
  }, [tab]);
  function change(k, v) {
    p.current?.pause();
    p.current?.seekTo(0);
    setValues((x) => ({ ...x, [k]: v }));
  }
  const code = JSON.stringify(input, null, 2);
  return (
    <>
      <div className="preview-box">
        <div className="tabs">
          <button
            type="button"
            className={tab === "preview" ? "active" : ""}
            onClick={() => setTab("preview")}
          >
            Preview
          </button>
          <button
            type="button"
            className={tab === "code" ? "active" : ""}
            onClick={() => setTab("code")}
          >
            Props
          </button>
        </div>
        {tab === "code" ? (
          <pre>{code}</pre>
        ) : (
          <ErrorBoundary key={item.name}>
            <Player
              ref={p}
              component={data.View}
              inputProps={input}
              durationInFrames={duration}
              fps={c.fps}
              compositionWidth={c.compositionWidth}
              compositionHeight={c.compositionHeight}
              loop
              muted
              autoPlay
              controls={false}
              clickToPlay={false}
              style={{
                width: "100%",
                aspectRatio: `${c.compositionWidth}/${c.compositionHeight}`,
                background:
                  c.previewBackdrop?.type === "color"
                    ? c.previewBackdrop.value
                    : "#f4f5f8",
                borderRadius: 12,
                overflow: "hidden",
              }}
            />
          </ErrorBoundary>
        )}
        <div className="transport">
          <button
            type="button"
            onClick={() => p.current?.toggle()}
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? "暂停" : "播放"}
          </button>
          <button type="button" onClick={() => p.current?.seekTo(0)}>
            重播
          </button>
          <span>
            {frame}f / {duration}f
          </span>
          <input
            type="range"
            aria-label="Seek component frame"
            min="0"
            max={duration - 1}
            value={Math.min(frame, duration - 1)}
            onChange={(e) => {
              p.current?.pause();
              p.current?.seekTo(+e.target.value);
            }}
          />
          <button type="button" onClick={() => p.current?.requestFullscreen()}>
            全屏
          </button>
        </div>
      </div>
      <details open className="customize">
        <summary>
          Customize <small>{Object.keys(c.controls).length} props</small>
        </summary>
        <div className="action-row">
          <button
            type="button"
            onClick={() => {
              p.current?.pause();
              p.current?.seekTo(0);
              setValues(defaults);
            }}
          >
            恢复默认
          </button>
          <button
            type="button"
            onClick={() => navigator.clipboard.writeText(code)}
          >
            复制参数
          </button>
          <button
            type="button"
            onClick={() => navigator.clipboard.writeText(location.href)}
          >
            复制链接
          </button>
        </div>
        <div className="control-grid">
          {Object.entries(c.controls).map(([key, v]) => (
            <label key={key} className={v.type === "boolean" ? "check" : ""}>
              <span>{v.label || key}</span>
              {v.type === "boolean" ? (
                <input
                  type="checkbox"
                  checked={!!values[key]}
                  onChange={(e) => change(key, e.target.checked)}
                />
              ) : v.type === "number" || v.type === "number-input" ? (
                <>
                  <output>{values[key]}</output>
                  <input
                    type="range"
                    min={v.min}
                    max={v.max}
                    step={v.step}
                    value={values[key]}
                    onChange={(e) => change(key, +e.target.value)}
                  />
                </>
              ) : v.type === "select" || v.type === "font" ? (
                <select
                  value={values[key]}
                  onChange={(e) => change(key, e.target.value)}
                >
                  {v.options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              ) : v.type === "list" ? (
                <textarea
                  rows="3"
                  value={(values[key] ?? []).join("\n")}
                  onChange={(e) => change(key, e.target.value.split("\n"))}
                />
              ) : v.type === "color" ? (
                <div className="color-field">
                  <input
                    type="color"
                    value={
                      /^#[0-9a-f]{6}$/i.test(values[key])
                        ? values[key]
                        : "#087cff"
                    }
                    onChange={(e) => change(key, e.target.value)}
                  />
                  <input
                    value={values[key]}
                    onChange={(e) => change(key, e.target.value)}
                  />
                </div>
              ) : (
                <input
                  value={values[key] ?? ""}
                  onChange={(e) => change(key, e.target.value)}
                />
              )}
            </label>
          ))}
        </div>
      </details>
      <section className="usage">
        <h2>Use this component</h2>
        <pre>
          npx shadcn@latest add https://janennnnnnnn.github.io/remocn/r/
          {item.name}.json
        </pre>
      </section>
    </>
  );
}
function Detail({ item }) {
  const [data, setData] = useState(null),
    [error, setError] = useState(null);
  useEffect(() => {
    setData(null);
    setError(null);
    load(item.name).then(setData).catch(setError);
  }, [item.name]);
  return (
    <>
      <div className="eyebrow">{item.category}</div>
      <h1>{item.title}</h1>
      <p className="description">{item.description}</p>
      {error ? (
        <div className="empty">{error.message}</div>
      ) : data ? (
        <Preview key={item.name} item={item} data={data} />
      ) : (
        <div className="empty">加载组件…</div>
      )}
    </>
  );
}
function App() {
  const [route, setRoute] = useState(location.pathname.replace(BASE, "")),
    [query, setQuery] = useState(""),
    [mode, setMode] = useState("type"),
    [filter, setFilter] = useState("All");
  const item = catalog.find((c) => c.href === route.replace(/\/$/, ""));
  useEffect(() => {
    const pop = () => setRoute(location.pathname.replace(BASE, ""));
    addEventListener("popstate", pop);
    return () => removeEventListener("popstate", pop);
  }, []);
  function go(href = "/") {
    history.pushState(null, "", BASE + href);
    setRoute(href);
    window.scrollTo(0, 0);
  }
  const labels =
    mode === "type"
      ? Object.fromEntries(categories.map((k) => [k, k]))
      : stageNames;
  const visible = catalog.filter(
    (c) =>
      (filter === "All" ||
        (mode === "type"
          ? c.category === filter
          : filter === "shared"
            ? info[c.name]?.role === "shared"
            : filter === "templates"
              ? info[c.name]?.role === "template"
              : info[c.name]?.suitableStages?.includes(filter))) &&
      `${c.title} ${c.description} ${c.category}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <>
      <header>
        <a
          href={BASE + "/"}
          onClick={(e) => {
            e.preventDefault();
            go("/");
          }}
          className="brand"
        >
          Motion Library
        </a>
        <nav>
          <button
            type="button"
            onClick={() => {
              go("/");
              setFilter("All");
            }}
          >
            Components
          </button>
          <button
            type="button"
            onClick={() => {
              go("/");
              setMode("type");
              setFilter("Templates");
            }}
          >
            Templates
          </button>
          <a
            className="shot-breakdowns-link"
            href={BASE + "/motion-library/pax-shot-breakdowns/"}
          >
            PAX 分镜拆解
          </a>
          <a href="https://github.com/janennnnnnnn/remocn">GitHub</a>
        </nav>
        <input
          aria-label="Search components"
          placeholder="搜索组件…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (item) go("/");
          }}
        />
      </header>
      <div className="layout">
        <aside>
          <div className="switch">
            <button
              type="button"
              className={mode === "type" ? "active" : ""}
              onClick={() => {
                setMode("type");
                setFilter("All");
              }}
            >
              组件类型
            </button>
            <button
              type="button"
              className={mode === "story" ? "active" : ""}
              onClick={() => {
                setMode("story");
                setFilter("All");
              }}
            >
              视频五阶段
            </button>
          </div>
          <button
            type="button"
            className={"category " + (filter === "All" ? "selected" : "")}
            onClick={() => {
              setFilter("All");
              go("/");
            }}
          >
            全部组件 <small>{catalog.length}</small>
          </button>
          {Object.entries(labels).map(([key, label]) => (
            <div key={key}>
              <button
                type="button"
                className={"category " + (filter === key ? "selected" : "")}
                onClick={() => {
                  setFilter(key);
                  go("/");
                }}
              >
                {label}
                <small>
                  {
                    catalog.filter((c) =>
                      mode === "type"
                        ? c.category === key
                        : key === "shared"
                          ? info[c.name]?.role === "shared"
                          : key === "templates"
                            ? info[c.name]?.role === "template"
                            : info[c.name]?.suitableStages?.includes(key),
                    ).length
                  }
                </small>
              </button>
              {item &&
                (mode === "type"
                  ? item.category === key
                  : info[item.name]?.suitableStages?.includes(key)) && (
                  <div className="subnav">
                    {catalog
                      .filter((c) =>
                        mode === "type"
                          ? c.category === key
                          : info[c.name]?.suitableStages?.includes(key),
                      )
                      .map((c) => (
                        <a
                          key={c.name}
                          href={BASE + c.href}
                          className={c.name === item.name ? "current" : ""}
                          onClick={(e) => {
                            e.preventDefault();
                            go(c.href);
                          }}
                        >
                          {c.title}
                        </a>
                      ))}
                  </div>
                )}
            </div>
          ))}
        </aside>
        <main>
          {item ? (
            <Detail item={item} />
          ) : (
            <>
              <div className="eyebrow">Reusable motion components</div>
              <h1>{filter === "All" ? "Motion Library" : labels[filter]}</h1>
              <p className="description">
                {visible.length} components · 浏览、预览并自定义你的动效组件
              </p>
              <div className="grid">
                {visible.map((c) => (
                  <a
                    key={c.name}
                    href={BASE + c.href}
                    className="card"
                    onClick={(e) => {
                      e.preventDefault();
                      if (e.target.closest(".tile")) return;
                      go(c.href);
                    }}
                  >
                    <CardPreview item={c} />
                    <div className="card-info">
                      <small>{c.category}</small>
                      <h2>{c.title}</h2>
                      <p>{c.description}</p>
                    </div>
                  </a>
                ))}
              </div>
              {visible.length === 0 && (
                <p className="empty">没有匹配的组件。</p>
              )}
            </>
          )}
        </main>
      </div>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
