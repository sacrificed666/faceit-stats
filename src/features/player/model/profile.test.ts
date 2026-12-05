import { describe, expect, it } from "vitest";

import type { Range } from "@/features/squad/model/range";
import { active, squadAverage, viewPlayers } from "@/features/squad/model/squad";
import { sampleSquad } from "@/test/squad";

import { averagesFor, profileData, squadAverages, teammatesIn, withoutDetails, withoutMaps } from "./profile";

const players = sampleSquad();
const [anna, bohdan] = players;
const UPDATED_AT = Date.UTC(2026, 8, 20, 12);
const data = profileData(players, anna!, UPDATED_AT);

describe("profileData", () => {
  it("keeps only what the profile shows about the rest of the squad", () => {
    expect(data.squad[1]).toEqual({
      id: bohdan!.id,
      nickname: "bohdan",
      avatar: null,
      country: "ua",
      elo: 1800,
      level: 8,
    });
  });

  it("finds the squad mates of every match played together, whatever the range", () => {
    expect(data.mates.toSorted((a, b) => a[0].localeCompare(b[0]))).toEqual([
      ["shared-loss", [bohdan!.id]],
      ["shared-win", [bohdan!.id]],
    ]);
  });

  it("has the squad averages of any range, the same as the overview works them out", () => {
    for (const range of ["1", "3", "20", "100", "1d", "7d", "12d", "365d"] satisfies Range[]) {
      const views = viewPlayers(players, range, UPDATED_AT);
      const averages = averagesFor(data, range);
      expect(averages?.kd).toBeCloseTo(active(views).length > 0 ? squadAverage(views, "kd") : 0, 2);
      expect(averages?.winRate).toBeCloseTo(active(views).length > 0 ? squadAverage(views, "winRate") : 0, 1);
    }
  });

  it("keeps only the counts where the averages change", () => {
    const counts = data.averages.days.map(([from]) => from);
    expect(counts[0]).toBe(1);
    expect(counts.length).toBeLessThan(365);
    expect(counts).toEqual(counts.toSorted((a, b) => a - b));
  });

  it("works the averages out once per snapshot", () => {
    expect(squadAverages(players, UPDATED_AT)).toBe(data.averages);
  });
});

describe("teammatesIn", () => {
  it("counts the matches and wins with each mate among the matches of a range", () => {
    const mates = new Map(data.mates);
    expect(teammatesIn(anna!.matches, mates)).toEqual([{ id: bohdan!.id, matches: 2, wins: 1, winRate: 50 }]);
    expect(teammatesIn(anna!.matches.slice(0, 1), mates)).toEqual([]);
  });
});

describe("slimmer players for the browser", () => {
  it("drops the lifetime and map details without touching the player", () => {
    expect(withoutDetails(anna!)).toMatchObject({ nickname: "anna", lifetime: null, maps: [] });
    expect(anna!.maps).toHaveLength(1);
  });

  it("keeps the lifetime numbers for the comparison", () => {
    expect(withoutMaps(anna!)).toMatchObject({ lifetime: { matches: 1838 }, maps: [] });
  });
});
