"use client";

import { viewPlayers } from "@/features/squad/model/squad";
import type { FailedPlayer, Player } from "@/features/squad/model/types";
import { useRange } from "@/features/squad/model/useRange";
import { useI18n } from "@/shared/i18n/useI18n";

import MapPool from "../MapPool/MapPool";
import SquadPage from "../SquadPage/SquadPage";
import VetoCard from "../VetoCard/VetoCard";

interface MapsPageProps {
  players: Player[];
  failed: FailedPlayer[];
  updatedAt: number;
  mapImages: Readonly<Record<string, string>>;
}

// The maps of the squad: the veto for a lineup over the map pool it comes from
const MapsPage = ({ players, failed, updatedAt, mapImages }: MapsPageProps) => {
  const { t } = useI18n();
  const views = viewPlayers(players, useRange(), updatedAt);
  const sections = [
    { id: "veto", label: t("section.veto") },
    { id: "maps", label: t("maps.title") },
  ];
  return (
    <SquadPage
      title={t("mapsPage.title")}
      lead={t("mapsPage.lead")}
      sections={sections}
      failed={failed}
      updatedAt={updatedAt}
      mapImages={mapImages}
    >
      <VetoCard views={views} />
      <MapPool views={views} />
    </SquadPage>
  );
};

export default MapsPage;
