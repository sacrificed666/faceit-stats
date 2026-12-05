import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { viewPlayers } from "@/features/squad/model/squad";
import { makeMatch, makePlayer } from "@/test/factories";
import { renderWithI18n } from "@/test/render";

import VetoCard from "./VetoCard";

const NOW = Date.UTC(2026, 9, 3);

// Matches on one map with a number of wins
const played = (map: string, wins: number, losses: number) => [
  ...Array.from({ length: wins }, () => makeMatch({ map, won: true })),
  ...Array.from({ length: losses }, () => makeMatch({ map, won: false })),
];

// Renders the veto for two players
const renderVeto = () => {
  const anna = makePlayer({ nickname: "anna", matches: played("de_nuke", 4, 0) });
  const bohdan = makePlayer({
    nickname: "bohdan",
    matches: [...played("de_nuke", 0, 2), ...played("de_mirage", 1, 3), ...played("de_inferno", 3, 0)],
  });
  renderWithI18n(<VetoCard views={viewPlayers([anna, bohdan], "20", NOW)} />);
};

describe("VetoCard", () => {
  it("plans a veto for a lineup picked by avatar and keeps it in the address", async () => {
    const user = userEvent.setup();
    renderVeto();
    const lineup = screen.getByRole("group", { name: "Lineup" });
    expect(screen.getByText("Pick who plays to plan the veto")).toBeInTheDocument();

    await user.click(within(lineup).getByRole("button", { name: "bohdan" }));
    expect(within(lineup).getByRole("button", { name: "bohdan" })).toHaveAttribute("aria-pressed", "true");
    expect(within(lineup).getByRole("button", { name: "anna" })).toHaveAttribute("aria-pressed", "false");
    expect(window.location.search).toBe("?lineup=bohdan");
    expect(screen.getByText("Play").closest("div")).toHaveTextContent("Inferno100%3 matches");
    expect(screen.getByText("Ban first").closest("div")).toHaveTextContent("Mirage25%4 matches");

    await user.click(within(lineup).getByRole("button", { name: "anna" }));
    expect(window.location.search).toBe("?lineup=anna,bohdan");

    await user.click(screen.getByRole("button", { name: "Whole squad" }));
    expect(window.location.search).toBe("");
  });

  it("says when the matches are too few for a veto", () => {
    renderWithI18n(<VetoCard views={viewPlayers([makePlayer({ matches: played("de_nuke", 1, 0) })], "20", NOW)} />);
    expect(screen.getByText("A veto needs two maps with at least 3 matches each.")).toBeInTheDocument();
  });
});
