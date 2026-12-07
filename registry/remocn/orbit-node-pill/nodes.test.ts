import { describe, expect, it } from "bun:test";
import { type OrbitNode, orbitNodePosition, resolveOrbitNodes } from "./nodes";

const nodes: OrbitNode[] = [
  { id: "reseller", label: "Reseller", src: "r.png" },
  { id: "merchant", label: "Merchant", src: "m.png" },
  { id: "manager", label: "Manager", src: "p.png" },
];
describe("orbit role nodes", () => {
  it("controls real count without duplicating people to fill empty slots", () => {
    expect(resolveOrbitNodes(nodes, { nodeCount: 2 })).toHaveLength(2);
    expect(resolveOrbitNodes(nodes, { nodeCount: 8 })).toHaveLength(3);
    expect(
      resolveOrbitNodes(nodes, {
        nodeImages: ["", "", "", "", ""],
        nodeCount: 8,
      }),
    ).toHaveLength(3);
  });
  it("adds configured portraits with stable IDs and editable roles", () => {
    const result = resolveOrbitNodes(nodes, {
      nodeImages: ["", "", "", "a.png", "b.png"],
      nodeCount: 5,
      roleLabels: ["经销商", "商户", "经理", "Support", "Operator"],
    });
    expect(result).toHaveLength(5);
    expect(result.map((n) => n.id)).toEqual([
      "reseller",
      "merchant",
      "manager",
      "node-4",
      "node-5",
    ]);
    expect(result.map((n) => n.label)).toEqual([
      "经销商",
      "商户",
      "经理",
      "Support",
      "Operator",
    ]);
    expect(result[3].src).toBe("a.png");
  });
  it("does not mutate callers or retain source crops for a replacement image", () => {
    const original = [{ ...nodes[0], crop: { x: 0.3, y: 0.1, size: 0.4 } }];
    const [changed] = resolveOrbitNodes(original, {
      nodeImages: ["logo.svg"],
      imageMode: "logo",
    });
    expect(changed.crop).toBeUndefined();
    expect(changed.fit).toBe("contain");
    expect(original[0].src).toBe("r.png");
  });
  it("distributes 1 to 8 nodes inside the composition with distinct positions", () => {
    for (let count = 1; count <= 8; count++) {
      const points = Array.from({ length: count }, (_, i) =>
        orbitNodePosition(i, count),
      );
      expect(new Set(points.map((p) => JSON.stringify(p))).size).toBe(count);
      for (const [x, y] of points) {
        expect(Math.abs(x)).toBeLessThanOrEqual(335);
        expect(Math.abs(y)).toBeLessThanOrEqual(245);
      }
    }
  });
});
