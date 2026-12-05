import type { CSSProperties } from "react";

export type FitBreakpoint = "base" | "sm" | "md" | "lg" | "xl" | "2xl";

export type FitPlan = Partial<Record<FitBreakpoint, readonly number[]>>;

const ORDER: readonly FitBreakpoint[] = ["base", "sm", "md", "lg", "xl", "2xl"];

// Empty cells of the last row; a row that splits the width evenly has none
const emptyCells = (count: number, columns: number): number => {
  const rest = count % columns;
  if (rest === 0 || (rest > 1 && columns % rest === 0)) return 0;
  return columns - rest;
};

// The column count with the fewest empty cells, the widest on a tie
export const fitColumns = (count: number, options: readonly number[]): number =>
  options.reduce((best, columns) => {
    const difference = emptyCells(count, columns) - emptyCells(count, best);
    return difference < 0 || (difference === 0 && columns > best) ? columns : best;
  });

// The greatest common divisor of two counts
const divisor = (a: number, b: number): number => (b === 0 ? a : divisor(b, a % b));

export interface FitOptions {
  // A lone card in the last row takes the whole row, such as a wide chart
  lone?: boolean;
}

// Columns per breakpoint, and wider cards in a short last row
export const fitGrid = (count: number, plan: FitPlan, { lone = false }: FitOptions = {}) => {
  const columns = ORDER.flatMap((breakpoint) => {
    const options = plan[breakpoint];
    if (!options) return [];
    const value = fitColumns(count, options);
    const rest = count % value;
    // A short last row of several cards shares the width on finer tracks
    const tracks = rest > 1 ? (value * rest) / divisor(value, rest) : value;
    return [{ breakpoint, value, rest, tracks }];
  });
  const list = Object.fromEntries(
    columns.map(({ breakpoint, tracks }) => [`--cols-${breakpoint}`, tracks]),
  ) as CSSProperties;

  // The span of one card where it differs from the narrower breakpoint it inherits
  const item = (index: number): CSSProperties | undefined => {
    let inherited = 1;
    const spans = columns.flatMap(({ breakpoint, value, rest, tracks }) => {
      const short = (rest > 1 || (lone && rest === 1)) && index >= count - rest;
      const span = tracks / (short ? rest : value);
      const changed = span !== inherited;
      inherited = span;
      return changed ? [[`--span-${breakpoint}`, span] as const] : [];
    });
    return spans.length > 0 ? Object.fromEntries(spans) : undefined;
  };

  return { list, item };
};
