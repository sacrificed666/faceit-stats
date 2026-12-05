import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/test/render";

import Picker from "./Picker";

const OPTIONS = [
  { value: "mirage", label: "Mirage" },
  { value: "nuke", label: "Nuke", hint: "12" },
  { value: "anubis", label: "Anubis" },
  { value: "ancient", label: "Ancient" },
] as const;

// A picker that keeps its own choice, as a page would
const Harness = () => {
  const [value, setValue] = useState<string>("mirage");
  return (
    <>
      <Picker label="Map" value={value} onChange={setValue} options={OPTIONS} />
      <output>{value}</output>
    </>
  );
};

describe("Picker", () => {
  it("opens a list of options and takes one with a click", async () => {
    const user = userEvent.setup();
    renderWithI18n(<Harness />);
    const combobox = screen.getByRole("combobox", { name: "Map" });
    expect(combobox).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

    await user.click(combobox);
    expect(combobox).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("option", { name: "Mirage" })).toHaveAttribute("aria-selected", "true");
    await user.click(screen.getByRole("option", { name: /^Nuke/ }));
    expect(screen.getByRole("status")).toHaveTextContent("nuke");
    expect(combobox).toHaveTextContent("Nuke12");
    expect(combobox).toHaveFocus();
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("moves through the options with the keys and points at the active one", async () => {
    const user = userEvent.setup();
    renderWithI18n(<Harness />);
    const combobox = screen.getByRole("combobox", { name: "Map" });
    combobox.focus();
    await user.keyboard("{ArrowDown}");
    expect(combobox).toHaveAttribute("aria-activedescendant", screen.getByRole("option", { name: "Mirage" }).id);
    await user.keyboard("{ArrowDown}{ArrowDown}");
    expect(combobox).toHaveAttribute("aria-activedescendant", screen.getByRole("option", { name: "Anubis" }).id);
    await user.keyboard("{End}{Enter}");
    expect(screen.getByRole("status")).toHaveTextContent("ancient");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("finds an option by its first letters and closes on Escape without a change", async () => {
    const user = userEvent.setup();
    renderWithI18n(<Harness />);
    const combobox = screen.getByRole("combobox", { name: "Map" });
    combobox.focus();
    await user.keyboard("an");
    expect(combobox).toHaveAttribute("aria-activedescendant", screen.getByRole("option", { name: "Anubis" }).id);
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("mirage");
  });
});
