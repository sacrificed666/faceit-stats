import { describe, expect, it } from "vitest";

import { viewPlayers } from "@/features/squad/model/squad";
import { makeMatch, makePlayer } from "@/test/factories";

import { mapOutlook, parseLineup, steadyWinRate, vetoPlan } from "./veto";

const NOW = Date.UTC(2026, 9, 3);

// Matches on one map with a number of wins
const played = (map: string, wins: number, losses: number) => [
  ...Array.from({ length: wins }, () => makeMatch({ map, won: true })),
  ...Array.from({ length: losses }, () => makeMatch({ map, won: false })),
];

describe("steadyWinRate", () => {
  it("pulls a small sample towards 50%", () => {
    expect(steadyWinRate(1, 1)).toBeCloseTo(58.33, 2);
    expect(steadyWinRate(0, 0)).toBe(50);
  });

  it("lets a long record keep most of its own rate", () => {
    expect(steadyWinRate(80, 100)).toBeCloseTo(78.57, 2);
  });
});

describe("mapOutlook", () => {
  it("adds up the matches of every player per map", () => {
    const views = viewPlayers(
      [
        makePlayer({ matches: played("de_nuke", 2, 1) }),
        makePlayer({ matches: [...played("de_nuke", 1, 0), ...played("de_mirage", 0, 1)] }),
      ],
      "20",
      NOW,
    );
    const outlook = mapOutlook(views);
    expect(outlook.map((entry) => [entry.map, entry.summary.matches, entry.summary.wins])).toEqual([
      ["de_nuke", 4, 3],
      ["de_mirage", 1, 0],
    ]);
  });
});

describe("vetoPlan", () => {
  it("plays the strongest maps and bans the weakest first", () => {
    const views = viewPlayers(
      [
        makePlayer({
          matches: [
            ...played("de_nuke", 8, 2),
            ...played("de_mirage", 6, 4),
            ...played("de_inferno", 4, 6),
            ...played("de_anubis", 1, 9),
            ...played("de_ancient", 2, 0),
          ],
        }),
      ],
      "100",
      NOW,
    );
    const plan = vetoPlan(mapOutlook(views));
    expect(plan.play.map((entry) => entry.map)).toEqual(["de_nuke", "de_mirage"]);
    expect(plan.ban.map((entry) => entry.map)).toEqual(["de_anubis", "de_inferno"]);
  });

  it("names fewer maps when few have enough matches", () => {
    const views = viewPlayers(
      [
        makePlayer({
          matches: [...played("de_nuke", 3, 0), ...played("de_mirage", 0, 3), ...played("de_dust2", 2, 1)],
        }),
      ],
      "20",
      NOW,
    );
    const plan = vetoPlan(mapOutlook(views));
    expect(plan.play.map((entry) => entry.map)).toEqual(["de_nuke"]);
    expect(plan.ban.map((entry) => entry.map)).toEqual(["de_mirage"]);
  });

  it("stays empty without two maps of enough matches", () => {
    const views = viewPlayers(
      [makePlayer({ matches: [...played("de_nuke", 3, 0), ...played("de_mirage", 1, 0)] })],
      "20",
      NOW,
    );
    expect(vetoPlan(mapOutlook(views))).toEqual({ play: [], ban: [] });
  });
});

describe("parseLineup", () => {
  it("keeps the squad's nicknames in squad order", () => {
    expect(parseLineup("chris,anna,stranger", ["anna", "Bohdan", "chris"])).toEqual(["anna", "chris"]);
  });

  it("is empty without a value", () => {
    expect(parseLineup(null, ["anna"])).toEqual([]);
    expect(parseLineup("", ["anna"])).toEqual([]);
  });
});
