import type { Match } from "./types";

// FACEIT returns at most this many matches of a player
export const MAX_MATCHES = 100;
// The longest day range there is
export const MAX_DAYS = 365;

export const DAY_RANGES = ["1d", "7d", "30d", "90d"] as const;
export const MATCH_RANGES = ["10", "20", "50", "100"] as const;
// The ranges the range panel lists
export const RANGES = [...DAY_RANGES, ...MATCH_RANGES] as const;

// The last N days, such as 14d, or the last N matches, such as 37
export type Range = `${number}d` | `${number}`;

export const DEFAULT_RANGE: Range = "20";

const DAY = 86_400_000;
const PATTERN = /^([1-9]\d{0,2})(d?)$/;

export type RangeUnit = "days" | "matches";

export interface RangeSpec {
  unit: RangeUnit;
  count: number;
}

// The largest count of a unit
export const maxCount = (unit: RangeUnit): number => (unit === "days" ? MAX_DAYS : MAX_MATCHES);

// A unit and a count as a range, the count held between 1 and the largest
export const rangeOf = (unit: RangeUnit, count: number): Range => {
  const whole = Math.min(Math.max(Math.round(count), 1), maxCount(unit));
  return unit === "days" ? `${whole}d` : `${whole}`;
};

// Whether a value is a range of 1 to 365 days or 1 to 100 matches
export const isRange = (value: unknown): value is Range => {
  if (typeof value !== "string") return false;
  const match = PATTERN.exec(value);
  if (!match) return false;
  return Number(match[1]) <= (match[2] ? MAX_DAYS : MAX_MATCHES);
};

// The range from the address, or null
export const parseRange = (value: string | null | undefined): Range | null => (isRange(value) ? value : null);

// A range as a unit and a count
export const rangeSpec = (range: Range): RangeSpec =>
  range.endsWith("d")
    ? { unit: "days", count: Number.parseInt(range, 10) }
    : { unit: "matches", count: Number.parseInt(range, 10) };

// Whether a range is one of those the range panel lists
export const isPreset = (range: Range): boolean => (RANGES as readonly string[]).includes(range);

// The matches of a player that fall into a range
export const selectMatches = (matches: readonly Match[], range: Range, reference: number): Match[] => {
  const { unit, count } = rangeSpec(range);
  if (unit === "matches") return matches.slice(0, count);
  const since = reference - count * DAY;
  return matches.filter((match) => match.finishedAt >= since);
};
