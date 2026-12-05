"use client";

import { members, viewPlayers } from "@/features/squad/model/squad";
import { lineups } from "@/features/squad/model/together";
import type { FailedPlayer, Player } from "@/features/squad/model/types";
import { useRange } from "@/features/squad/model/useRange";
import { useI18n } from "@/shared/i18n/useI18n";

import Activity from "../Activity/Activity";
import Highlights from "../Highlights/Highlights";
import SquadPage from "../SquadPage/SquadPage";
import Together from "../Together/Together";

interface MatchesPageProps {
  players: Player[];
  failed: FailedPlayer[];
  updatedAt: number;
  mapImages: Readonly<Record<string, string>>;
}

// The matches of the squad: the records, the latest matches and who plays together
const MatchesPage = ({ players, failed, updatedAt, mapImages }: MatchesPageProps) => {
  const { t } = useI18n();
  const views = viewPlayers(players, useRange(), updatedAt);
  const sections = [
    { id: "records", label: t("section.records") },
    { id: "activity", label: t("section.activity") },
    { id: "together", label: t("section.together") },
  ];
  return (
    <SquadPage
      title={t("matchesPage.title")}
      lead={t("matchesPage.lead")}
      sections={sections}
      failed={failed}
      updatedAt={updatedAt}
      mapImages={mapImages}
    >
      <Highlights views={views} />
      <Activity views={views} />
      <Together views={views} lineups={lineups(members(views))} />
    </SquadPage>
  );
};

export default MatchesPage;
