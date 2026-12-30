import type { ComponentConfig } from "@/lib/customizer-config";
import { WORKFLOW_BUILDER_DURATION } from "./timeline";

export const config: ComponentConfig = {
  componentName: "PaxSolutionWorkflowBuilder",
  importPath: "@/registry/remocn/pax-solution/workflow-builder",
  controls: {
    showCursor: { type: "boolean", default: true, description: "显示光标" },
    accent: { type: "color", default: "#4c70e8", description: "界面强调色" },
  },
  fps: 30,
  durationInFrames: WORKFLOW_BUILDER_DURATION,
  compositionWidth: 1280,
  compositionHeight: 720,
};
