import type { MetricKey } from "@/features/squad/model/metrics";
import { MAX_DAYS, MAX_MATCHES, rangeSpec, type Range } from "@/features/squad/model/range";
import { lineups, type Teammate } from "@/features/squad/model/together";
import type { Match, Player } from "@/features/squad/model/types";

export type SquadMate = Pick<Player, "id" | "nickname" | "avatar" | "country" | "elo" | "level">;

export type MetricAverages = Readonly<Record<MetricKey, number>>;

// From which count on the averages hold, as values in the order of KEYS
export type AverageSteps = Array<[count: number, values: number[]]>;

export interface ProfileData {
  player: Player;
  squad: SquadMate[];
  // Squad averages of the last 1 to 100 matches and 1 to 365 days, where they change
  averages: { matches: AverageSteps; days: AverageSteps };
  // The squad mates in the player's team for every match they shared
  mates: Array<[string, string[]]>;
  updatedAt: number;
}

const DAY = 86_400_000;
const FIELDS = ["rating", "kd", "kr", "adr", "hsPercent", "survival"] as const;
const KEYS: readonly MetricKey[] = [...FIELDS, "winRate"];

// A value for every metric
const perMetric = <T>(make: (key: MetricKey) => T): Record<MetricKey, T> => ({
  rating: make("rating"),
  kd: make("kd"),
  kr: make("kr"),
  adr: make("adr"),
  hsPercent: make("hsPercent"),
  survival: make("survival"),
  winRate: make("winRate"),
});

interface Prefixes {
  matches: readonly Match[];
  sums: Record<MetricKey, number[]>;
}

// Running totals of every metric over a player's matches, newest first
const prefixes = (matches: readonly Match[]): Prefixes => {
  const sums = perMetric((): number[] => [0]);
  matches.forEach((match, index) => {
    for (const field of FIELDS) sums[field].push((sums[field][index] ?? 0) + match[field]);
    sums.winRate.push((sums.winRate[index] ?? 0) + (match.won ? 100 : 0));
  });
  return { matches, sums };
};

// Digits each average keeps: one more than any page shows, which keeps it light
const DIGITS: Record<MetricKey, number> = perMetric((key) => (["rating", "kd", "kr"].includes(key) ? 3 : 2));

// A number cut to the digits it needs
const rounded = (value: number, digits: number): number => Number(value.toFixed(digits));

// The squad averages when every player keeps their newest few matches
const squadMeans = (squad: readonly Prefixes[], take: (player: Prefixes) => number): MetricAverages => {
  const totals = perMetric(() => 0);
  let active = 0;
  for (const player of squad) {
    const count = take(player);
    if (count === 0) continue;
    active += 1;
    for (const key of KEYS) totals[key] += (player.sums[key][count] ?? 0) / count;
  }
  return perMetric((key) => (active === 0 ? 0 : rounded(totals[key] / active, DIGITS[key])));
};

// How many of the newest matches finished within the last days
const withinDays = (matches: readonly Match[], days: number, reference: number): number => {
  const since = reference - days * DAY;
  const index = matches.findIndex((match) => match.finishedAt < since);
  return index === -1 ? matches.length : index;
};

// Averages by count as the counts where they change, since many days repeat
const steps = (list: readonly MetricAverages[]): AverageSteps => {
  const result: AverageSteps = [];
  let previous = "";
  list.forEach((averages, index) => {
    const values = KEYS.map((key) => averages[key]);
    const signature = values.join(",");
    if (signature !== previous) result.push([index + 1, values]);
    previous = signature;
  });
  return result;
};

let cached: { key: string; averages: ProfileData["averages"] } | null = null;

// Squad averages for every count of matches and days, worked out once per snapshot
export const squadAverages = (players: readonly Player[], updatedAt: number): ProfileData["averages"] => {
  const key = `${updatedAt}:${players.map((player) => `${player.id}/${player.matches.length}`).join(",")}`;
  if (cached?.key === key) return cached.averages;
  const squad = players.map((player) => prefixes(player.matches));
  const averages = {
    matches: steps(
      Array.from({ length: MAX_MATCHES }, (_, index) =>
        squadMeans(squad, (player) => Math.min(index + 1, player.matches.length)),
      ),
    ),
    days: steps(
      Array.from({ length: MAX_DAYS }, (_, index) =>
        squadMeans(squad, (player) => withinDays(player.matches, index + 1, updatedAt)),
      ),
    ),
  };
  cached = { key, averages };
  return averages;
};

// Everything a player page needs, for any range the visitor picks
export const profileData = (players: readonly Player[], player: Player, updatedAt: number): ProfileData => ({
  player,
  squad: players.map(({ id, nickname, avatar, country, elo, level }) => ({
    id,
    nickname,
    avatar,
    country,
    elo,
    level,
  })),
  averages: squadAverages(players, updatedAt),
  mates: lineups(players.map(({ id, matches }) => ({ id, matches }))).flatMap((lineup) =>
    lineup.playerIds.includes(player.id) && lineup.playerIds.length > 1
      ? [[lineup.matchId, lineup.playerIds.filter((id) => id !== player.id)] satisfies [string, string[]]]
      : [],
  ),
  updatedAt,
});

// The squad averages of one range, from the last change at or before its count
export const averagesFor = (data: ProfileData, range: Range): MetricAverages | undefined => {
  const { unit, count } = rangeSpec(range);
  const step = data.averages[unit].findLast(([from]) => from <= count);
  if (!step) return undefined;
  const [, values] = step;
  return perMetric((key) => values[KEYS.indexOf(key)] ?? 0);
};

// Matches and wins with each squad mate in the matches of a range, most first
export const teammatesIn = (matches: readonly Match[], mates: ReadonlyMap<string, readonly string[]>): Teammate[] => {
  const tally = new Map<string, { matches: number; wins: number }>();
  for (const match of matches) {
    for (const id of mates.get(match.id) ?? []) {
      const entry = tally.get(id) ?? { matches: 0, wins: 0 };
      entry.matches += 1;
      entry.wins += match.won ? 1 : 0;
      tally.set(id, entry);
    }
  }
  return [...tally.entries()]
    .map(([id, { matches: count, wins }]) => ({ id, matches: count, wins, winRate: (wins / count) * 100 }))
    .toSorted((a, b) => b.matches - a.matches || b.winRate - a.winRate);
};

// A player without lifetime and map details, for other pages
export const withoutDetails = (player: Player): Player => ({ ...player, lifetime: null, maps: [] });

// A player without map segments
export const withoutMaps = (player: Player): Player => ({ ...player, maps: [] });
