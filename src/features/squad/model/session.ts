import { summarize, type Summary } from "./stats";
import type { Match } from "./types";

// The longest break between two matches of one evening, in milliseconds
export const SESSION_GAP = 2 * 3_600_000;

export interface Session {
  matches: Match[];
  summary: Summary;
  start: number;
  end: number;
}

// The latest run of matches without a long break; matches come newest first
export const lastSession = (matches: readonly Match[]): Session | null => {
  const [latest] = matches;
  if (!latest) return null;
  const session = [latest];
  for (const match of matches.slice(1)) {
    const previous = session.at(-1) ?? latest;
    if (previous.finishedAt - match.finishedAt > SESSION_GAP) break;
    session.push(match);
  }
  const first = session.at(-1) ?? latest;
  return { matches: session, summary: summarize(session), start: first.finishedAt, end: latest.finishedAt };
};
