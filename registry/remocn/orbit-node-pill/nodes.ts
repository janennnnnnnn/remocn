export type OrbitNode = {
  id: string;
  label: string;
  src: string;
  fit?: "cover" | "contain";
  crop?: { x: number; y: number; size: number };
  background?: string;
  roleColor?: string;
};
/** Count never invents repeated portraits; extra items require real image data. */
export function resolveOrbitNodes(
  defaults: OrbitNode[],
  options: {
    nodeImages?: string[];
    roleLabels?: string[];
    nodeCount?: number;
    imageMode?: "portrait" | "logo";
  } = {},
) {
  const {
    nodeImages = [],
    roleLabels = [],
    nodeCount,
    imageMode = "portrait",
  } = options;
  const length = Math.min(8, Math.max(defaults.length, nodeImages.length));
  const seen = new Set<string>();
  const result: OrbitNode[] = [];
  for (let i = 0; i < length; i++) {
    const base = defaults[i],
      image = nodeImages[i]?.trim();
    if (!base && !image) continue;
    const node: OrbitNode = base
      ? { ...base }
      : {
          id: `node-${i + 1}`,
          label: `Role ${i + 1}`,
          src: image ?? "",
          roleColor: "#7275da",
        };
    if (seen.has(node.id)) continue;
    seen.add(node.id);
    if (image && image !== node.src) {
      node.src = image;
      node.crop = undefined;
      node.fit = imageMode === "logo" ? "contain" : "cover";
    }
    node.label = roleLabels[i]?.trim() || node.label;
    result.push(node);
  }
  const count = Number.isFinite(nodeCount)
    ? Math.max(1, Math.min(8, Math.floor(nodeCount ?? result.length)))
    : result.length;
  return result.slice(0, count);
}
export function orbitNodePosition(index: number, count: number) {
  if (count === 1) return [0, -245];
  if (count === 2) return index === 0 ? [-290, -100] : [290, -100];
  if (count === 3)
    return [
      [230, 200],
      [-290, 30],
      [265, -180],
    ][index];
  const angle = ((-145 + (index * 360) / Math.max(1, count)) * Math.PI) / 180;
  return [Math.cos(angle) * 335, Math.sin(angle) * 245];
}
