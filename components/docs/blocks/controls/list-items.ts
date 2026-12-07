/** Image and role lists may retain empty slots so indices remain stable. */
export function linesToItems(
  text: string,
  fallback: readonly string[],
  min = 0,
  max = Number.POSITIVE_INFINITY,
  preserveEmpty = false,
): string[] {
  const lines = text.split("\n").map((line) => line.trim());
  const items = (preserveEmpty ? lines : lines.filter(Boolean)).slice(0, max);
  for (let i = items.length; i < min; i++) items.push(fallback[i] ?? "");
  return items;
}
