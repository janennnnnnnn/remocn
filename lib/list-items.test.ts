import { describe, expect, it } from "bun:test";
import { linesToItems } from "@/components/docs/blocks/controls/list-items";

describe("list control parsing", () => {
  it("keeps existing text list behavior", () => {
    expect(linesToItems("one\n\n two ", [])).toEqual(["one", "two"]);
  });
  it("retains blank image slots and matching role slots", () => {
    expect(linesToItems("\n\n\nimage.png", [], 1, 8, true)).toEqual([
      "",
      "",
      "",
      "image.png",
    ]);
    expect(linesToItems("Reseller\n\nManager", [], 1, 8, true)).toEqual([
      "Reseller",
      "",
      "Manager",
    ]);
  });
  it("round-trips all-blank defaults instead of repeatedly resetting draft", () => {
    const values = ["", "", ""];
    expect(linesToItems(values.join("\n"), values, 1, 8, true)).toEqual(values);
  });
  it("still enforces min/max bounds", () => {
    expect(linesToItems("a", ["x", "y"], 2, 2)).toEqual(["a", "y"]);
    expect(linesToItems("a\nb\nc", [], 0, 2, true)).toEqual(["a", "b"]);
  });
});
