import { describe, expect, it } from "vitest";

import { ladder, ladderDomain } from "./ladder";

describe("ladderDomain", () => {
  it("starts at the floor of the lowest level and ends at a round 250 above the top", () => {
    expect(ladderDomain([1420, 3412])).toEqual([1350, 3500]);
    expect(ladderDomain([2400])).toEqual([2000, 2500]);
  });
});

describe("ladder", () => {
  it("places players along the line and lifts those that would overlap", () => {
    const result = ladder([2802, 2787, 3412, 1420], (elo) => elo, 0.05);
    expect(result.spots.map((spot) => [spot.item, spot.lane])).toEqual([
      [1420, 0],
      [2787, 0],
      [2802, 1],
      [3412, 0],
    ]);
    expect(result.lanes).toBe(2);
    expect(result.spots[0]?.at).toBeCloseTo(70 / 2150, 5);
  });

  it("covers the line with the bands of the levels it crosses", () => {
    const result = ladder([1420, 3412], (elo) => elo, 0.05);
    expect(result.bands.map((band) => [band.level.level, band.from, band.to])).toEqual([
      [7, 1350, 1530],
      [8, 1530, 1750],
      [9, 1750, 2000],
      [10, 2000, 3500],
    ]);
  });
});
