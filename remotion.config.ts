import path from "node:path";
import { Config } from "@remotion/cli/config";

// The Remotion bundler (webpack) doesn't read tsconfig `paths`, so teach it the
// `@/* → project root` alias that `@/registry/...` imports rely on.
Config.overrideWebpackConfig((config) => ({
  ...config,
  resolve: {
    ...config.resolve,
    alias: {
      ...(config.resolve?.alias ?? {}),
      "@/components/remocn/typed-split-wipe$": path.join(
        process.cwd(),
        "registry/remocn/typed-split-wipe/index.tsx",
      ),
      "@/components/remocn/caret$": path.join(
        process.cwd(),
        "registry/remocn-ui/caret/index.tsx",
      ),
      "@/components/remocn/shader-text-reveal$": path.join(
        process.cwd(),
        "registry/remocn/shader-text-reveal/index.tsx",
      ),
      "@/components/remocn/number-wheel$": path.join(
        process.cwd(),
        "registry/remocn/number-wheel/index.tsx",
      ),
      "@/components/remocn/word-push$": path.join(
        process.cwd(),
        "registry/remocn/word-push/index.tsx",
      ),
      "@/components/remocn/radial-burst$": path.join(
        process.cwd(),
        "registry/remocn/radial-burst/index.tsx",
      ),
      "@/lib/remocn/audit-core$": path.join(
        process.cwd(),
        "registry/remocn/audit-core/index.tsx",
      ),
      "@/components/remocn/centered-word-build$": path.join(
        process.cwd(),
        "registry/remocn/centered-word-build/index.tsx",
      ),
      "@/components/remocn/inline-pill-takeover$": path.join(
        process.cwd(),
        "registry/remocn/inline-pill-takeover/index.tsx",
      ),
      "@/lib/remocn/frame-rate$": path.join(
        process.cwd(),
        "registry/remocn/frame-rate/index.ts",
      ),
      "@/lib/remocn/glide$": path.join(
        process.cwd(),
        "registry/remocn/glide/index.ts",
      ),
      "@/lib/remocn/timeline$": path.join(
        process.cwd(),
        "registry/remocn/timeline/index.ts",
      ),
      "@/components/remocn/growth-line$": path.join(
        process.cwd(),
        "registry/remocn/growth-line/index.tsx",
      ),
      "@": process.cwd(),
    },
  },
}));

Config.setEntryPoint("src/remotion/index.ts");
