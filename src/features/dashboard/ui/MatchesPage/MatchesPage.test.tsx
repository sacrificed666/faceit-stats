import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/test/render";
import { sampleSquad } from "@/test/squad";

import MatchesPage from "./MatchesPage";

const UPDATED_AT = Date.UTC(2026, 9, 3, 10);

// Renders the matches page for the sample squad
const renderMatches = () =>
  renderWithI18n(<MatchesPage players={sampleSquad()} failed={[]} updatedAt={UPDATED_AT} mapImages={{}} />);

describe("MatchesPage", () => {
  it("holds the records, the latest matches and playing together", () => {
    renderMatches();
    expect(screen.getByRole("heading", { level: 1, name: "Matches" })).toBeInTheDocument();
    for (const name of ["Records", "Recent matches", "Playing together"]) {
      expect(screen.getByRole("heading", { level: 2, name })).toBeInTheDocument();
    }
  });

  it("lists recent matches once, with everyone who played them", async () => {
    const user = userEvent.setup();
    renderMatches();
    const feed = screen.getByRole("region", { name: "Recent matches" });
    expect(within(feed).getByText("Showing 8 of 9")).toBeInTheDocument();
    expect(within(within(feed).getByRole("table")).getAllByText("Together")).toHaveLength(2);
    await user.click(within(feed).getByRole("button", { name: "Show more matches" }));
    expect(within(feed).getByText("Showing 9 of 9")).toBeInTheDocument();
    expect(within(feed).queryByRole("button", { name: "Show more matches" })).not.toBeInTheDocument();
  });

  it("finds duos and records", () => {
    renderMatches();
    const together = screen.getByRole("region", { name: "Playing together" });
    expect(within(together).getAllByText(/^2 matches/)).not.toHaveLength(0);
    const records = screen.getByRole("region", { name: "Records" });
    // The figure and its word sit apart, so a long word never squeezes the name
    expect(within(records).getByText((_, node) => node?.tagName === "P" && node.textContent === "1 ace")).toBeVisible();
    expect(within(records).getAllByRole("link", { name: /^Match room for Anubis/ }).length).toBeGreaterThan(0);
  });

  it("says when the range has no matches", () => {
    window.history.replaceState(null, "", "/en/matches?range=7d");
    renderMatches();
    expect(screen.getByRole("region", { name: "Recent matches" })).toHaveTextContent("No matches in this range");
  });
});
