import type { MetricKey } from "@/features/squad/model/metrics";
import type { PlayerView } from "@/features/squad/model/squad";
import { compareBy, type SortState } from "@/shared/hooks/useSort";

export type StandingsKey = MetricKey | "elo" | "matches";

// The number a column sorts by
export const sortValue = (view: PlayerView, key: StandingsKey): number => {
  if (key === "elo") return view.player.elo;
  if (key === "matches") return view.summary.matches;
  return view.summary[key];
};

// Players without matches have no place, except for ELO
export const isRanked = (view: PlayerView, key: StandingsKey): boolean => key === "elo" || view.summary.matches > 0;

// Players by a column; those without matches stay last, except for ELO
export const orderStandings = (views: readonly PlayerView[], sort: SortState<StandingsKey>): PlayerView[] => {
  const byValue = compareBy((view: PlayerView) => sortValue(view, sort.key), sort.direction);
  return views.toSorted((a, b) => Number(isRanked(b, sort.key)) - Number(isRanked(a, sort.key)) || byValue(a, b));
};
