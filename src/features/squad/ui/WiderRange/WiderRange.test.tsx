import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/test/render";

import WiderRange from "./WiderRange";

describe("WiderRange", () => {
  it("widens an empty range to the most matches", async () => {
    window.history.replaceState(null, "", "/en?range=7d");
    const user = userEvent.setup();
    renderWithI18n(<WiderRange />);
    await user.click(screen.getByRole("button", { name: "Show the last 100 matches" }));
    expect(window.location.search).toBe("?range=100");
  });

  it("offers nothing when the widest range is shown already", () => {
    window.history.replaceState(null, "", "/en?range=100");
    const { container } = renderWithI18n(<WiderRange />);
    expect(container).toBeEmptyDOMElement();
  });
});
