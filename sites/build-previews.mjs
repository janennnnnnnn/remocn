import { build } from "esbuild";

await build({
  entryPoints: ["sites/orbit-node-pill/app.jsx"],
  bundle: true,
  outfile: "published/orbit-node-pill/app.js",
  tsconfig: "tsconfig.json",
  jsx: "automatic",
  format: "esm",
  minify: true,
  define: { "process.env.NODE_ENV": '"production"' },
});
