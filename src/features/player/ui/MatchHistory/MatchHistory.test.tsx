import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { viewPlayer } from "@/features/squad/model/squad";
import { makeMatch, makePlayer } from "@/test/factories";
import { pick } from "@/test/picker";
import { renderWithI18n } from "@/test/render";

import MatchHistory from "./MatchHistory";

const NOW = Date.UTC(2026, 9, 3, 10);

const player = makePlayer({
  nickname: "anna",
  matches: [
    makeMatch({ id: "ace", map: "de_nuke", won: true, kills: 31, rating: 1.6, pentaKills: 2, quadroKills: 1, mvps: 0 }),
    makeMatch({ id: "loss", map: "de_mirage", won: false, kills: 12, rating: 0.7, pentaKills: 1, tripleKills: 2 }),
    makeMatch({ id: "plain", map: "de_mirage", won: true, kills: 18, rating: 1.05, mvps: 0 }),
  ],
});

// The first cell of every row in the history table
const firstCells = () =>
  within(screen.getByRole("table"))
    .getAllByRole("row")
    .slice(1)
    .map((row) => within(row).getAllByRole("cell")[1]?.textContent);

// The kills of every row, the first part of its K-D-A
const kills = () => firstCells().map((cell) => cell?.split("-")[0]);

describe("MatchHistory", () => {
  it("shows aces, 4K and 3K rounds as badges", () => {
    renderWithI18n(<MatchHistory view={viewPlayer(player, "20", NOW)} squad={new Map()} mates={new Map()} />);
    // Phones show the badges under the date, wider screens in their own column
    for (const badge of ["2× Ace", "1× 4K", "Ace", "2× 3K"]) {
      expect(screen.getAllByText(badge)).toHaveLength(2);
    }
  });

  it("sorts by a column in both directions", async () => {
    const user = userEvent.setup();
    renderWithI18n(<MatchHistory view={viewPlayer(player, "20", NOW)} squad={new Map()} mates={new Map()} />);
    await user.click(screen.getByRole("button", { name: /^K ?, Kills$/u }));
    expect(firstCells()).toEqual(["31-15-4", "18-15-4", "12-15-4"]);
    await user.click(screen.getByRole("button", { name: /^K ?, Kills$/u }));
    expect(firstCells()).toEqual(["12-15-4", "18-15-4", "31-15-4"]);
  });

  it("filters losses and says when nothing matches", async () => {
    const user = userEvent.setup();
    renderWithI18n(<MatchHistory view={viewPlayer(player, "20", NOW)} squad={new Map()} mates={new Map()} />);
    await user.click(screen.getByRole("radio", { name: "Losses" }));
    expect(firstCells()).toEqual(["12-15-4"]);
    await pick(user, "Map", "Nuke");
    expect(screen.getByText("No matches match these filters")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Reset filters" }));
    expect(firstCells()).toHaveLength(3);
    expect(screen.getByRole("radio", { name: "All" })).toBeChecked();
  });

  it("says the range is empty instead of blaming the filters", () => {
    const empty = makePlayer({ nickname: "anna", matches: [] });
    renderWithI18n(<MatchHistory view={viewPlayer(empty, "20", NOW)} squad={new Map()} mates={new Map()} />);
    expect(screen.getByText("No matches in this range")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Show the last 100 matches" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Reset filters" })).not.toBeInTheDocument();
  });

  it("shows twenty matches at first and more on request", async () => {
    const user = userEvent.setup();
    const busy = makePlayer({
      nickname: "anna",
      matches: Array.from({ length: 45 }, (_, index) =>
        makeMatch({ id: `m${index}`, finishedAt: NOW - index * 3_600_000 }),
      ),
    });
    renderWithI18n(<MatchHistory view={viewPlayer(busy, "100", NOW)} squad={new Map()} mates={new Map()} />);
    expect(kills()).toHaveLength(20);
    expect(screen.getByText("20 of 45")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Show more matches" }));
    expect(kills()).toHaveLength(40);
    await user.click(screen.getByRole("button", { name: "Show more matches" }));
    expect(kills()).toHaveLength(45);
    expect(screen.queryByRole("button", { name: "Show more matches" })).not.toBeInTheDocument();
    await user.click(screen.getByRole("radio", { name: "Wins" }));
    expect(kills().length).toBeLessThanOrEqual(20);
  });

  it("narrows to the kind of match: with the squad, close, overtime, multi-kills and best games", async () => {
    const user = userEvent.setup();
    const busy = makePlayer({
      nickname: "anna",
      matches: [
        makeMatch({ id: "duo", kills: 20, rating: 1.3, teamScore: 13, opponentScore: 11, rounds: 24 }),
        makeMatch({ id: "long", kills: 25, rating: 1.0, teamScore: 16, opponentScore: 14, rounds: 30 }),
        makeMatch({ id: "stomp", kills: 9, rating: 0.8, teamScore: 13, opponentScore: 3, rounds: 16, tripleKills: 1 }),
      ],
    });
    renderWithI18n(
      <MatchHistory view={viewPlayer(busy, "20", NOW)} squad={new Map()} mates={new Map([["duo", ["bohdan"]]])} />,
    );
    await pick(user, "Matches", "With the squad");
    expect(kills()).toEqual(["20"]);
    expect(screen.getByText("1 of 3")).toBeInTheDocument();
    await pick(user, "Matches", "Without the squad");
    expect(kills()).toEqual(expect.arrayContaining(["25", "9"]));
    await pick(user, "Matches", "Close, 3 rounds or fewer");
    expect(kills()).toEqual(expect.arrayContaining(["20", "25"]));
    await pick(user, "Matches", "Overtime");
    expect(kills()).toEqual(["25"]);
    await pick(user, "Matches", "With a 3K or more");
    expect(kills()).toEqual(["9"]);
    await pick(user, "Matches", "Best games, rating 1.20+");
    expect(kills()).toEqual(["20"]);
    expect(screen.getByRole("combobox", { name: "Matches" })).toHaveTextContent("Best games, rating 1.20+");
  });
});
