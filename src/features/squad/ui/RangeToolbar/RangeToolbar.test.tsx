import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/test/render";

import RangeToolbar from "./RangeToolbar";

// The range panel, which jsdom shows without opening it
const panel = () => screen.getByRole("dialog", { name: "Range" });

// A section on the page whose top sits at a height on the screen
const section = (id: string, top: number) => {
  const element = document.createElement("section");
  element.id = id;
  vi.spyOn(element, "getBoundingClientRect").mockReturnValue(new DOMRect(0, top, 100, 100));
  document.body.append(element);
  return element;
};

describe("RangeToolbar", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.querySelectorAll("section").forEach((element) => element.remove());
  });

  it("names the range on its button and takes a listed one", async () => {
    const user = userEvent.setup();
    renderWithI18n(<RangeToolbar />);
    expect(screen.getByRole("button", { name: /^Range:\s?Last 20 matches/u })).toBeInTheDocument();
    expect(within(panel()).getByRole("button", { name: "20 matches" })).toHaveAttribute("aria-pressed", "true");
    await user.click(within(panel()).getByRole("button", { name: "7 days" }));
    expect(window.location.search).toBe("?range=7d");
    expect(screen.getByRole("button", { name: /^Range:\s?Last 7 days/u })).toBeInTheDocument();
    await user.click(within(panel()).getByRole("button", { name: "24 hours" }));
    expect(window.location.search).toBe("?range=1d");
    expect(screen.getByRole("button", { name: /^Range:\s?Last 24 hours/u })).toBeInTheDocument();
  });

  it("counts days instead and keeps the count", async () => {
    const user = userEvent.setup();
    renderWithI18n(<RangeToolbar />);
    await user.click(within(panel()).getByRole("radio", { name: "Days" }));
    expect(window.location.search).toBe("?range=20d");
    expect(screen.getByRole("button", { name: /^Range:\s?Last 20 days/u })).toBeInTheDocument();
  });

  it("holds a typed count to the largest and takes it on Enter", async () => {
    const user = userEvent.setup();
    renderWithI18n(<RangeToolbar />);
    const field = within(panel()).getByRole("textbox", { name: "How many" });
    await user.clear(field);
    await user.type(field, "150");
    expect(field).toHaveValue("100");
    await user.clear(field);
    await user.type(field, "37{Enter}");
    expect(window.location.search).toBe("?range=37");
    expect(within(panel()).queryByRole("button", { pressed: true })).not.toBeInTheDocument();
  });

  it("keeps the range while the field is empty and ignores letters", async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, "", "/en?range=45");
    renderWithI18n(<RangeToolbar />);
    const field = within(panel()).getByRole("textbox", { name: "How many" });
    await user.clear(field);
    await user.type(field, "ab");
    expect(field).toHaveValue("");
    expect(within(panel()).getByText("Last 45 matches")).toBeInTheDocument();
    await user.tab();
    expect(field).toHaveValue("45");
  });

  it("steps one at a time once the steps settle and stops at the ends", async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, "", "/en?range=99");
    renderWithI18n(<RangeToolbar />);
    const more = within(panel()).getByRole("button", { name: "More" });
    await user.click(more);
    expect(more).toBeDisabled();
    await waitFor(() => expect(window.location.search).toBe("?range=100"));
    await user.click(within(panel()).getByRole("button", { name: "Fewer" }));
    await user.click(within(panel()).getByRole("button", { name: "Fewer" }));
    await waitFor(() => expect(window.location.search).toBe("?range=98"));
  });

  it("marks the section being read in the tabs and on the menu button", async () => {
    section("standings", -400);
    section("trends", 600);
    renderWithI18n(
      <RangeToolbar
        sections={[
          { id: "standings", label: "Standings" },
          { id: "trends", label: "Trends" },
        ]}
      />,
    );
    const [tab] = screen.getAllByRole("link", { name: "Standings" });
    expect(tab).toHaveAttribute("aria-current", "location");
    expect(screen.getByRole("button", { name: /^Sections:\s?Standings/u })).toBeInTheDocument();

    vi.spyOn(document.getElementById("trends") ?? document.body, "getBoundingClientRect").mockReturnValue(
      new DOMRect(0, 40, 100, 100),
    );
    act(() => {
      window.dispatchEvent(new Event("scroll"));
    });
    await waitFor(() =>
      expect(screen.getAllByRole("link", { name: "Trends" })[0]).toHaveAttribute("aria-current", "location"),
    );
  });

  it("marks the last section at the foot of the page, however short", async () => {
    section("standings", -900);
    section("trends", 500);
    vi.spyOn(document.documentElement, "scrollHeight", "get").mockReturnValue(2000);
    vi.spyOn(window, "scrollY", "get").mockReturnValue(2000 - window.innerHeight);
    renderWithI18n(
      <RangeToolbar
        sections={[
          { id: "standings", label: "Standings" },
          { id: "trends", label: "Trends" },
        ]}
      />,
    );
    await waitFor(() =>
      expect(screen.getAllByRole("link", { name: "Trends" })[0]).toHaveAttribute("aria-current", "location"),
    );
  });
});
