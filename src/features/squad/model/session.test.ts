import { describe, expect, it } from "vitest";

import { makeMatch, newestFirst } from "@/test/factories";

import { lastSession, SESSION_GAP } from "./session";

const HOUR = 3_600_000;
const NIGHT = Date.UTC(2026, 10, 30, 22);

describe("lastSession", () => {
  it("takes the latest matches up to the first long break", () => {
    const matches = newestFirst([
      makeMatch({ finishedAt: NIGHT, won: true, rating: 1.4 }),
      makeMatch({ finishedAt: NIGHT - HOUR, won: false, rating: 0.8 }),
      makeMatch({ finishedAt: NIGHT - 2 * HOUR, won: true, rating: 1.1 }),
      makeMatch({ finishedAt: NIGHT - 2 * HOUR - SESSION_GAP - 1, won: true }),
    ]);
    const session = lastSession(matches);
    expect(session?.matches).toHaveLength(3);
    expect(session?.summary.wins).toBe(2);
    expect(session?.summary.losses).toBe(1);
    expect(session?.summary.rating).toBeCloseTo(1.1, 5);
    expect(session?.start).toBe(NIGHT - 2 * HOUR);
    expect(session?.end).toBe(NIGHT);
  });

  it("is a single match after a long break and nothing without matches", () => {
    expect(lastSession([makeMatch({ finishedAt: NIGHT })])?.matches).toHaveLength(1);
    expect(lastSession([])).toBeNull();
  });
});
