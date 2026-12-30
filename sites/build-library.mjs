import { createHash } from "node:crypto";
import fs from "node:fs";
import { build } from "esbuild";
import ts from "typescript";
import { addShotBreakdownsLink } from "./motion-library/shot-breakdowns-link.mjs";

const catalog = JSON.parse(
  fs.readFileSync("config/curated-components.json"),
).filter((c) => c.published);
const sf = ts.createSourceFile(
  "index.tsx",
  fs.readFileSync("registry/__index__.tsx", "utf8"),
  ts.ScriptTarget.Latest,
  true,
  ts.ScriptKind.TSX,
);
let props;
for (const st of sf.statements)
  if (ts.isVariableStatement(st))
    for (const d of st.declarationList.declarations)
      if (d.name.getText(sf) === "registry") props = d.initializer.properties;
const entries = new Map(props.map((p) => [p.name.text, p.getText(sf)]));
for (const c of catalog)
  if (!entries.has(c.name)) throw Error(`Missing registry entry ${c.name}`);
fs.writeFileSync(
  "sites/motion-library/registry.generated.ts",
  `// Generated public catalog registry.\nexport const registry={\n${catalog.map((c) => entries.get(c.name)).join(",\n")}\n};\n`,
);
fs.writeFileSync(
  "sites/motion-library/catalog.generated.json",
  JSON.stringify(catalog),
);
await build({
  entryPoints: ["sites/motion-library/app.jsx"],
  outdir: "published/library",
  bundle: true,
  splitting: true,
  format: "esm",
  jsx: "automatic",
  minify: true,
  tsconfig: "tsconfig.json",
  publicPath: "/remocn/library/",
  assetNames: "assets/[name]-[hash]",
  chunkNames: "chunks/[name]-[hash]",
  loader: {
    ".woff": "file",
    ".woff2": "file",
    ".ttf": "file",
    ".otf": "file",
    ".svg": "file",
    ".png": "file",
    ".jpg": "file",
    ".webp": "file",
    ".mp4": "file",
    ".glb": "file",
    ".wav": "file",
    ".mp3": "file",
  },
  define: { "process.env.NODE_ENV": '"production"' },
  logLevel: "warning",
});
const revision = createHash("sha256")
  .update(fs.readFileSync("published/library/app.js"))
  .digest("hex")
  .slice(0, 12);
const html =
  '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Motion Library</title><meta name="description" content="MerchUp Motion Library — reusable motion components and templates."><link rel="stylesheet" href="/remocn/library/style.css"></head><body><div id="root"></div><script>window.remotion_staticBase="/remocn";</script><script type="module" src="/remocn/library/app.js"></script></body></html>';
const versionedHtml = html
  .replace("/library/app.js", `/library/app.js?v=${revision}`)
  .replace("/library/style.css", `/library/style.css?v=${revision}`);
fs.writeFileSync("published/index.html", addShotBreakdownsLink(versionedHtml));
fs.writeFileSync("published/404.html", versionedHtml);
fs.copyFileSync(
  "sites/motion-library/style.css",
  "published/library/style.css",
);
if (fs.existsSync("published/library/app.css")) {
  const css = fs.readFileSync("published/library/app.css", "utf8");
  fs.appendFileSync("published/library/style.css", `\n${css}`);
}
for (const c of catalog) {
  const dir = `published${c.href}`;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(
    `${dir}/index.html`,
    c.name === "insight-orbit-network"
      ? addShotBreakdownsLink(versionedHtml)
      : versionedHtml,
  );
}
fs.cpSync("public/motion-library", "published/motion-library", {
  recursive: true,
});
console.log(
  "Public library built:",
  catalog.length,
  "components; deep-link pages generated.",
);
