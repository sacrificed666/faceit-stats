"use client";

import { useState } from "react";

import { orderStandings, type StandingsKey } from "@/features/dashboard/model/standings";
import { METRIC_KEYS, METRICS } from "@/features/squad/model/metrics";
import { rangeSpec } from "@/features/squad/model/range";
import type { PlayerView } from "@/features/squad/model/squad";
import { useRange } from "@/features/squad/model/useRange";
import { useSort } from "@/shared/hooks/useSort";
import { useI18n } from "@/shared/i18n/useI18n";
import { cx } from "@/shared/lib/cx";
import Picker, { PickerGlyph } from "@/shared/ui/Picker/Picker";
import Section from "@/shared/ui/Section/Section";
import SegmentedControl from "@/shared/ui/SegmentedControl/SegmentedControl";

import Leaderboard from "../Leaderboard/Leaderboard";
import Roster from "../Roster/Roster";

import styles from "./Standings.module.scss";

type StandingsView = "table" | "cards";

const KEYS: readonly StandingsKey[] = ["elo", "matches", ...METRIC_KEYS];

interface StandingsProps {
  views: readonly PlayerView[];
}

// Every player in one board, as a sortable table or as cards in the same order
const Standings = ({ views }: StandingsProps) => {
  const { t } = useI18n();
  const spec = rangeSpec(useRange());
  const [view, setView] = useState<StandingsView>("table");
  const { sort, toggle, choose } = useSort<StandingsKey>("elo");
  // The name of a column in the sort list
  const label = (key: StandingsKey): string =>
    key === "elo" ? t("metric.elo") : key === "matches" ? t("metric.matches") : t(METRICS[key].name);
  const options = [
    { value: "table" as const, label: t("standings.table"), icon: "table" as const },
    { value: "cards" as const, label: t("standings.cards"), icon: "users" as const },
  ];

  return (
    <Section
      id="standings"
      title={t("standings.title")}
      description={t(spec.unit === "days" ? "leaderboard.description.days" : "leaderboard.description.matches", {
        count: spec.count,
      })}
      actions={
        <>
          <Picker
            label={t("standings.sort")}
            value={sort.key}
            onChange={choose}
            className={cx(styles.sort, view === "table" && styles.phoneOnly)}
            options={KEYS.map((key) => ({ value: key, label: label(key), leading: <PickerGlyph icon="filter" /> }))}
          />
          <SegmentedControl hideLabel label={t("standings.view")} options={options} value={view} onChange={setView} />
        </>
      }
    >
      {view === "table" ? (
        <Leaderboard views={views} sort={sort} onSort={toggle} />
      ) : (
        <Roster views={orderStandings(views, sort)} />
      )}
    </Section>
  );
};

export default Standings;
