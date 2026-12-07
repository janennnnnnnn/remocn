import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { ListControl } from "./list-control";

describe("image list editing", () => {
  it("renders blank defaults without looping and preserves the fourth slot", async () => {
    const changed = vi.fn();
    function Harness() {
      const [value, setValue] = useState(["", "", ""]);
      return (
        <ListControl
          id="images"
          label="Images"
          value={value}
          fallback={["", "", ""]}
          min={1}
          max={8}
          preserveEmpty
          onChange={(items) => {
            changed(items);
            setValue(items);
          }}
        />
      );
    }
    render(<Harness />);
    const input = screen.getByRole("textbox");
    expect((input as HTMLTextAreaElement).value).toBe("\n\n");
    const user = userEvent.setup();
    await user.clear(input);
    await user.click(input);
    await user.paste("\n\n\nfourth.png");
    expect(changed).toHaveBeenLastCalledWith(["", "", "", "fourth.png"]);
  });
  it("accepts an external list outside its normal bounds without a render loop", () => {
    render(
      <ListControl
        id="items"
        label="Items"
        value={["", "", ""]}
        fallback={["", "", ""]}
        min={1}
        max={8}
        onChange={() => {}}
      />,
    );
    expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe(
      "\n\n",
    );
  });
});
