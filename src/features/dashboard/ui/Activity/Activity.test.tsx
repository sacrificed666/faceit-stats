import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { viewPlayers } from "@/features/squad/model/squad";
import { pick } from "@/test/picker";
import { renderWithI18n } from "@/test/render";
import { sampleSquad } from "@/test/squad";

import Activity from "./Activity";

const UPDATED_AT = Date.UTC(2026, 9, 3, 10);

// Renders the recent matches of the sample squad
const renderActivity = () => renderWithI18n(<Activity views={viewPlayers(sampleSquad(), "20", UPDATED_AT)} />);

describe("Activity", () => {
  it("narrows the feed to a player, a map or the matches played together", async () => {
    const user = userEvent.setup();
    renderActivity();
    await pick(user, "Player", "chris");
    expect(screen.getByText("Showing 2 of 2")).toBeInTheDocument();

    await pick(user, "Player", "Everyone");
    await user.click(screen.getByRole("radio", { name: "Together" }));
    expect(screen.getByText("Showing 2 of 2")).toBeInTheDocument();

    await pick(user, "Map", "Nuke");
    expect(screen.getByText("Showing 1 of 1")).toBeInTheDocument();
  });

  it("offers a reset when the filters leave nothing", async () => {
    const user = userEvent.setup();
    renderActivity();
    await pick(user, "Map", "Anubis");
    await user.click(screen.getByRole("radio", { name: "Together" }));
    expect(screen.getByText("No matches match these filters")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Reset filters" }));
    expect(screen.getByText("Showing 8 of 9")).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "All" })).toBeChecked();
  });
});
