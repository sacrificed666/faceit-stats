"use client";

import { rangeSpec } from "@/features/squad/model/range";
import { members, viewPlayers } from "@/features/squad/model/squad";
import { lineups } from "@/features/squad/model/together";
import type { FailedPlayer, Player } from "@/features/squad/model/types";
import { useRange } from "@/features/squad/model/useRange";
import EloLadder from "@/features/squad/ui/EloLadder/EloLadder";
import { useI18n } from "@/shared/i18n/useI18n";

import Overview from "../Overview/Overview";
import Podium from "../Podium/Podium";
import Rankings from "../Rankings/Rankings";
import SquadPage from "../SquadPage/SquadPage";
import Standings from "../Standings/Standings";
import Trends from "../Trends/Trends";

import styles from "./Dashboard.module.scss";

interface DashboardProps {
  players: Player[];
  failed: FailedPlayer[];
  updatedAt: number;
  mapImages: Readonly<Record<string, string>>;
}

// The squad page: podium and ladder, figures, standings, rankings and trends
const Dashboard = ({ players, failed, updatedAt, mapImages }: DashboardProps) => {
  const { t } = useI18n();
  const range = useRange();
  const spec = rangeSpec(range);
  const views = viewPlayers(players, range, updatedAt);
  const sections = [
    { id: "standings", label: t("section.standings") },
    { id: "rankings", label: t("section.rankings") },
    { id: "trends", label: t("section.trends") },
  ];
  const lead = t(spec.unit === "days" ? "dashboard.subtitle.days" : "dashboard.subtitle.matches", {
    count: spec.count,
    players: t("count.players", { count: players.length }),
  });

  return (
    <SquadPage
      title={t("dashboard.title")}
      lead={lead}
      sections={sections}
      failed={failed}
      updatedAt={updatedAt}
      mapImages={mapImages}
    >
      <div className={styles.summary}>
        <div className={styles.top}>
          <Podium views={views} />
          <EloLadder players={players} />
        </div>
        <Overview views={views} lineups={lineups(members(views))} />
      </div>
      <Standings views={views} />
      <Rankings views={views} />
      <Trends views={views} />
    </SquadPage>
  );
};

export default Dashboard;
