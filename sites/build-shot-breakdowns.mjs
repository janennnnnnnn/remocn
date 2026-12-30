import { readdir, readFile, unlink, writeFile } from "node:fs/promises";
import { build } from "esbuild";

const target = "published/motion-library/pax-shot-breakdowns";
const entryFile = "sites/motion-library/shot-breakdowns.jsx";
const sceneDir = "registry/remocn/pax-shot-breakdowns";
const groups = ["workflow", "solution-a", "solution-b", "problem"];
const rows = [];
const loaders = new Map();
const ids = new Set();
const sources = new Set();
const exactScenes = new Map([
  [
    "sol-workflow-glass",
    ["pax-solution/workflow-builder", "PaxSolutionWorkflowBuilder"],
  ],
]);

for (const group of groups) {
  const list = JSON.parse(await readFile(`${target}/${group}.json`, "utf8"));
  const expected = {
    workflow: 1,
    "solution-a": 7,
    "solution-b": 7,
    problem: 6,
  };
  if (list.length !== expected[group])
    throw new Error(`Wrong shot count in ${group}`);
  let sceneSource = "";
  if (group !== "workflow") {
    try {
      sceneSource = await readFile(`${sceneDir}/${group}.tsx`, "utf8");
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
  }
  for (const entry of list) {
    const { id, shotId, source, in: start, out: end, stage, beats } = entry;
    const key = `${source}/${shotId}`;
    if (
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) ||
      ids.has(id) ||
      sources.has(key) ||
      /AI审批/i.test(source) ||
      typeof source !== "string" ||
      typeof shotId !== "string" ||
      stage !== (group === "problem" ? "problem" : "solution") ||
      !Number.isFinite(start) ||
      !Number.isFinite(end) ||
      start < 0 ||
      end <= start ||
      ![entry.title, entry.reuse, entry.fidelity].every(
        (s) => typeof s === "string" && s.trim(),
      ) ||
      !Array.isArray(beats) ||
      beats.length < 2 ||
      beats.some(
        ({ t, action }, i) =>
          !Number.isFinite(t) ||
          t < 0 ||
          t > end - start + 0.001 ||
          (i > 0 && t < beats[i - 1].t) ||
          typeof action !== "string" ||
          !action.trim(),
      )
    ) {
      throw new Error(`Invalid or duplicate shot ${key} (${id})`);
    }
    ids.add(id);
    sources.add(key);
    rows.push(entry);
    if (exactScenes.has(id)) {
      const [module, symbol] = exactScenes.get(id);
      loaders.set(
        id,
        `() => import('./registry/remocn/${module}').then(m => m.${symbol})`,
      );
    } else if (
      sceneSource.includes(`"${id}"`) ||
      sceneSource.includes(`'${id}'`)
    ) {
      loaders.set(
        id,
        `() => import('./${sceneDir}/${group}').then(m => m.scenes[${JSON.stringify(id)}])`,
      );
    }
  }
}

const virtual = "pax-shot-breakdown-data";
const result = await build({
  entryPoints: [entryFile],
  outdir: target,
  entryNames: "app-[hash]",
  chunkNames: "chunks/[name]-[hash]",
  bundle: true,
  splitting: true,
  minify: true,
  format: "esm",
  jsx: "automatic",
  metafile: true,
  define: { "process.env.NODE_ENV": '"production"' },
  plugins: [
    {
      name: virtual,
      setup(api) {
        api.onResolve({ filter: /^\.\/shot-breakdowns\.generated$/ }, () => ({
          path: virtual,
          namespace: virtual,
        }));
        api.onLoad({ filter: /.*/, namespace: virtual }, () => ({
          resolveDir: process.cwd(),
          contents: `export const entries = ${JSON.stringify(rows)};\nexport const previews = {${Array.from(loaders, ([id, load]) => `${JSON.stringify(id)}:${load}`).join(",")}};`,
        }));
      },
    },
  ],
});
const path = Object.keys(result.metafile.outputs).find(
  (key) => result.metafile.outputs[key].entryPoint === entryFile,
);
if (!path) throw new Error("Missing published breakdown bundle");
await writeFile(
  `${target}/index.html`,
  `<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>PAX 产品影片分镜拆解 · Motion Library</title>
<link rel="stylesheet" href="./breakdowns.css">
<div id="root"></div>
<noscript>请启用 JavaScript 查看镜头和可播放预览。</noscript>
<script type="module" src="./${path.split("/").at(-1)}"></script>
</html>
`,
);
for (const dir of [target, `${target}/chunks`]) {
  const built = new Set(Object.keys(result.metafile.outputs));
  for (const name of await readdir(dir)) {
    if (
      (dir.endsWith("/chunks") || /^app-[A-Z0-9]+\.js$/.test(name)) &&
      name.endsWith(".js") &&
      !built.has(`${dir}/${name}`)
    )
      await unlink(`${dir}/${name}`);
  }
}
console.log(
  `PAX: built ${rows.length} distinct shots, ${loaders.size} editable previews`,
);
