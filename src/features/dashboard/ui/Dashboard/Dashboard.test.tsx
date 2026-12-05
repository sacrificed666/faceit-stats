import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import type { Locale } from "@/shared/i18n/locales";
import { makePlayer } from "@/test/factories";
import { pick } from "@/test/picker";
import { renderWithI18n } from "@/test/render";
import { sampleSquad } from "@/test/squad";

import Dashboard from "./Dashboard";

const UPDATED_AT = Date.UTC(2026, 9, 3, 10);

// Renders the dashboard for the sample squad
const renderDashboard = (
  failed = [] as Array<{ nickname: string; reason: "not-found" | "error" }>,
  locale: Locale = "en",
) => {
  const players = sampleSquad();
  renderWithI18n(<Dashboard players={players} failed={failed} updatedAt={UPDATED_AT} mapImages={{}} />, locale);
  return players;
};

// The player names of the leaderboard rows
const leaderboardRows = (): string[] => {
  const table = screen.getByRole("table", { name: /Squad leaderboard/ });
  return within(table)
    .getAllByRole("row")
    .slice(1, -1)
    .map((row) => within(row).getByRole("link").textContent);
};

describe("Dashboard", () => {
  it("shows every section of the squad page and leaves maps and matches to their pages", () => {
    renderDashboard();
    expect(screen.getByRole("heading", { level: 1, name: "Stats" })).toBeInTheDocument();
    for (const name of ["Top three by ELO", "ELO ladder", "Standings", "Rankings", "Trends"]) {
      expect(screen.getByRole("heading", { level: 2, name })).toBeInTheDocument();
    }
    for (const name of ["Veto", "Records", "Recent matches", "Map pool", "Playing together"]) {
      expect(screen.queryByRole("heading", { level: 2, name })).not.toBeInTheDocument();
    }
    for (const link of screen.getAllByRole("link", { name: "anna" })) {
      expect(link).toHaveAttribute("href", "/en/players/anna");
    }
    expect(screen.getByRole("link", { name: "Compare two players" })).toHaveAttribute("href", "/en/compare");
    expect(screen.getByRole("link", { name: "Place 1, anna" })).toHaveAttribute("href", "/en/players/anna");
    expect(screen.getByRole("link", { name: "chris, 1,500 ELO" })).toHaveAttribute("href", "/en/players/chris");
  });

  it("shows the standings as cards in the order of the chosen column", async () => {
    const user = userEvent.setup();
    renderDashboard();
    const standings = screen.getByRole("region", { name: "Standings" });
    await pick(user, "Sort by", "Kills per death", standings);
    await user.click(within(standings).getByRole("radio", { name: "Cards" }));
    expect(within(standings).queryByRole("table")).not.toBeInTheDocument();
    expect(
      within(standings)
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual([expect.stringContaining("chris"), expect.stringContaining("anna"), expect.stringContaining("bohdan")]);
  });

  it("shows the hottest streak as a number with its word", () => {
    renderDashboard();
    const tile = screen.getByText("Hottest streak").closest("div");
    if (!tile) throw new Error("The streak tile is missing");
    expect(within(tile).getAllByRole("definition")[0]).toHaveTextContent(/^\d+(win|wins)$/u);
  });

  it("sorts the leaderboard by the selected column", async () => {
    const user = userEvent.setup();
    renderDashboard();
    expect(leaderboardRows()).toEqual(["anna", "bohdan", "chris"]);

    const table = screen.getByRole("table", { name: /Squad leaderboard/ });
    await user.click(within(table).getByRole("button", { name: /^K\/D/ }));
    expect(leaderboardRows()).toEqual(["chris", "anna", "bohdan"]);
    expect(within(table).getByRole("columnheader", { name: /^K\/D/ })).toHaveAttribute("aria-sort", "descending");

    await user.click(within(table).getByRole("button", { name: /^K\/D/ }));
    expect(leaderboardRows()).toEqual(["bohdan", "anna", "chris"]);
  });

  it("keeps players without matches in the range at the bottom and still ranks their ELO", async () => {
    const user = userEvent.setup();
    const players = [...sampleSquad(), makePlayer({ nickname: "dana", elo: 2600, matches: [] })];
    renderWithI18n(<Dashboard players={players} failed={[]} updatedAt={UPDATED_AT} mapImages={{}} />);
    const table = screen.getByRole("table", { name: /Squad leaderboard/ });
    expect(leaderboardRows()).toEqual(["dana", "anna", "bohdan", "chris"]);
    expect(within(within(table).getByRole("row", { name: /dana/ })).getByText("1st place")).toBeInTheDocument();

    await user.click(within(table).getByRole("button", { name: /^K\/D/ }));
    await user.click(within(table).getByRole("button", { name: /^K\/D/ }));
    expect(leaderboardRows()).toEqual(["bohdan", "anna", "chris", "dana"]);
  });

  it("switches between a number of matches and a number of days and keeps it in the address", async () => {
    const user = userEvent.setup();
    renderDashboard();
    const panel = screen.getByRole("dialog", { name: "Range" });

    await user.click(within(panel).getByRole("button", { name: "30 days" }));
    expect(window.location.search).toBe("?range=30d");
    expect(screen.getByText(/compared over the last 30 days/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^Range:\s?Last 30 days/u })).toBeInTheDocument();
    for (const link of screen.getAllByRole("link", { name: "anna" })) {
      expect(link).toHaveAttribute("href", "/en/players/anna?range=30d");
    }

    await user.click(within(panel).getByRole("button", { name: "7 days" }));
    expect(screen.getByRole("region", { name: "Rankings" })).toHaveTextContent("No matches in this range");

    await user.click(within(panel).getByRole("button", { name: "20 matches" }));
    expect(window.location.search).toBe("");
  });

  it("warns about players that could not be loaded", () => {
    renderDashboard([
      { nickname: "ghost", reason: "not-found" },
      { nickname: "flaky", reason: "error" },
    ]);
    expect(screen.getByRole("status")).toHaveTextContent("2 players could not be loaded");
    expect(screen.getByRole("status")).toHaveTextContent("ghost (not found on FACEIT)");
    expect(screen.getByRole("status")).toHaveTextContent(/flaky/u);
  });

  it("links to the same language", () => {
    renderDashboard([], "uk");
    for (const link of screen.getAllByRole("link", { name: "anna" })) {
      expect(link.getAttribute("href")).toMatch(/^\/uk\/players\/anna/);
    }
  });
});
