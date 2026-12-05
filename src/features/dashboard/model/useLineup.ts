"use client";

import type { PlayerView } from "@/features/squad/model/squad";
import { setSearchParams, useSearchParam } from "@/shared/hooks/useQuery";

import { parseLineup } from "./veto";

// The lineup in the address, its players, and ways to change it
export const useLineup = (views: readonly PlayerView[]) => {
  const nicknames = views.map((view) => view.player.nickname);
  const lineup = parseLineup(useSearchParam("lineup"), nicknames);
  const shown = lineup.length > 0 ? views.filter((view) => lineup.includes(view.player.nickname)) : views;
  // Puts a lineup into the address, in squad order, so a link shares it
  const save = (next: readonly string[]): void => {
    setSearchParams({ lineup: next.length > 0 ? nicknames.filter((name) => next.includes(name)).join(",") : null });
  };
  // Adds a player to the lineup or takes them out
  const toggle = (nickname: string): void => {
    save(lineup.includes(nickname) ? lineup.filter((name) => name !== nickname) : [...lineup, nickname]);
  };
  return { lineup, shown, toggle, clear: () => save([]) };
};
