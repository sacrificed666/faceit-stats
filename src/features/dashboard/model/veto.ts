import { mapColumns, type PlayerView } from "@/features/squad/model/squad";
import { summarize, type Summary } from "@/features/squad/model/stats";

// Even matches that every map starts with, so a small sample stays near 50%
export const PRIOR_MATCHES = 5;
// The fewest matches a map needs before the veto names it
export const VETO_MIN_MATCHES = 3;
// How many maps to play and how many to ban at most
export const VETO_SIZE = 2;

export interface MapOutlook {
  map: string;
  summary: Summary;
  score: number;
}

export interface VetoPlan {
  play: MapOutlook[];
  ban: MapOutlook[];
}

// A win rate pulled towards 50% by a few even matches, in percent
export const steadyWinRate = (wins: number, matches: number): number =>
  ((wins + PRIOR_MATCHES / 2) / (matches + PRIOR_MATCHES)) * 100;

// Every map the players played, with their results added up
export const mapOutlook = (views: readonly PlayerView[]): MapOutlook[] =>
  mapColumns(views).map(({ map }) => {
    const summary = summarize(views.flatMap((view) => view.matches.filter((match) => match.map === map)));
    return { map, summary, score: steadyWinRate(summary.wins, summary.matches) };
  });

// The best maps to play and the worst to ban first, from maps with enough matches
export const vetoPlan = (outlook: readonly MapOutlook[]): VetoPlan => {
  const ranked = outlook
    .filter((entry) => entry.summary.matches >= VETO_MIN_MATCHES)
    .toSorted((a, b) => b.score - a.score || b.summary.matches - a.summary.matches);
  const size = Math.min(VETO_SIZE, Math.floor(ranked.length / 2));
  if (size === 0) return { play: [], ban: [] };
  return { play: ranked.slice(0, size), ban: ranked.slice(-size).toReversed() };
};

// The nicknames of a lineup in the address, those of the squad only
export const parseLineup = (value: string | null, nicknames: readonly string[]): string[] => {
  if (!value) return [];
  const wanted = new Set(value.split(","));
  return nicknames.filter((nickname) => wanted.has(nickname));
};
