import { LEVELS, levelForElo, type Level } from "@/features/squad/model/levels";

export interface LadderBand {
  level: Level;
  from: number;
  to: number;
}

export interface LadderSpot<T> {
  item: T;
  at: number;
  lane: number;
}

export interface Ladder<T> {
  min: number;
  max: number;
  bands: LadderBand[];
  spots: LadderSpot<T>[];
  lanes: number;
}

// The ELO line from the lowest level floor to a round 250 above the top
export const ladderDomain = (elos: readonly number[]): [number, number] => {
  if (elos.length === 0) return [0, 1];
  const min = levelForElo(Math.min(...elos)).min - 1;
  const max = Math.ceil((Math.max(...elos) + 50) / 250) * 250;
  return [min, Math.max(max, min + 500)];
};

// Players along the line, a lane up while a mark would cover another
export const ladder = <T>(items: readonly T[], elo: (item: T) => number, room: number): Ladder<T> => {
  const [min, max] = ladderDomain(items.map(elo));
  const lanes: number[] = [];
  const spots = items
    .toSorted((a, b) => elo(a) - elo(b))
    .map((item) => {
      const at = (elo(item) - min) / (max - min);
      let lane = lanes.findIndex((last) => at - last >= room);
      if (lane === -1) {
        lanes.push(at);
        lane = lanes.length - 1;
      } else {
        lanes[lane] = at;
      }
      return { item, at, lane };
    });
  const bands = LEVELS.flatMap((level) => {
    const from = Math.max(level.min - 1, min);
    const to = Math.min(level.max ?? max, max);
    return to > from ? [{ level, from, to }] : [];
  });
  return { min, max, bands, spots, lanes: Math.max(lanes.length, 1) };
};
