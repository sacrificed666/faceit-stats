"use client";

import { isRanked, orderStandings, sortValue, type StandingsKey } from "@/features/dashboard/model/standings";
import { formatMetric, METRICS, METRIC_KEYS, type MetricKey } from "@/features/squad/model/metrics";
import { active, averageElo, metricRanks, squadAverage, type PlayerView } from "@/features/squad/model/squad";
import { rank } from "@/features/squad/model/stats";
import LevelBadge from "@/features/squad/ui/LevelBadge/LevelBadge";
import MetricValue from "@/features/squad/ui/MetricValue/MetricValue";
import PlayerName from "@/features/squad/ui/PlayerName/PlayerName";
import { FormGuide } from "@/features/squad/ui/ResultBadge/ResultBadge";
import type { SortState } from "@/shared/hooks/useSort";
import { useI18n } from "@/shared/i18n/useI18n";
import { cx } from "@/shared/lib/cx";
import RankMedal from "@/shared/ui/RankMedal/RankMedal";
import SortHeader from "@/shared/ui/SortHeader/SortHeader";

import styles from "./Leaderboard.module.scss";

type SortKey = StandingsKey;

interface LeaderboardProps {
  views: readonly PlayerView[];
  sort: SortState<SortKey>;
  onSort: (key: SortKey) => void;
}

// Every player and metric in one sortable table with medals; phones fold it
const Leaderboard = ({ views, sort, onSort: toggle }: LeaderboardProps) => {
  const { t, format } = useI18n();
  const ranks = new Map((["elo", ...METRIC_KEYS] as const).map((key) => [key, metricRanks(views, key)] as const));
  const positions = rank(
    views
      .filter((view) => isRanked(view, sort.key))
      .map((view) => ({ id: view.player.id, value: sortValue(view, sort.key) })),
  );
  const rows = orderStandings(views, sort);
  const column =
    sort.key === "elo" ? t("metric.elo") : sort.key === "matches" ? t("metric.matches") : t(METRICS[sort.key].label);
  const playing = active(views);
  // The metric phones show under the name: the sorted one, else the rating
  const folded: MetricKey = sort.key === "elo" || sort.key === "matches" ? "rating" : sort.key;

  return (
    <div className={styles.scroller}>
      <table className={styles.table}>
        <caption className="visually-hidden">
          {t("leaderboard.caption", {
            column,
            order: t(sort.direction === "desc" ? "leaderboard.highestFirst" : "leaderboard.lowestFirst"),
          })}
        </caption>
        <thead className={styles.head}>
          <tr>
            <th scope="col" className={cx(styles.th, styles.position)}>
              {t("leaderboard.position")}
            </th>
            <th scope="col" className={cx(styles.th, styles.sticky)}>
              {t("leaderboard.player")}
            </th>
            <SortHeader
              label={t("metric.elo")}
              active={sort.key === "elo"}
              direction={sort.direction}
              onSort={() => toggle("elo")}
            />
            <th scope="col" className={cx(styles.th, styles.wide)}>
              {t("leaderboard.form")}
            </th>
            <SortHeader
              label={t("metric.matches")}
              active={sort.key === "matches"}
              direction={sort.direction}
              onSort={() => toggle("matches")}
              className={styles.wide}
            />
            {METRIC_KEYS.map((key) => (
              <SortHeader
                key={key}
                label={t(METRICS[key].label)}
                title={t(METRICS[key].name)}
                active={sort.key === key}
                direction={sort.direction}
                onSort={() => toggle(key)}
                className={styles.wide}
              />
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((view) => {
            const { player, summary, matches } = view;
            const played = summary.matches > 0;
            return (
              <tr key={player.id} className={styles.row}>
                <td className={cx(styles.cell, styles.rank)}>{positions.get(player.id) ?? "-"}</td>
                <th scope="row" className={cx(styles.cell, styles.player)}>
                  <PlayerName player={player} flag truncate={false} />
                  <span className={styles.folded}>
                    <FormGuide matches={matches.slice(0, 5)} />
                    {played ? (
                      <span className={styles.foldedMetric}>
                        {t(METRICS[folded].label)}{" "}
                        <span className={styles.strong}>
                          <MetricValue metric={folded} value={summary[folded]} />
                        </span>
                      </span>
                    ) : null}
                  </span>
                </th>
                <td className={styles.cell}>
                  <span className={cx(styles.values, styles.eloValues)}>
                    <RankMedal rank={ranks.get("elo")?.get(player.id) ?? 0} />
                    <span className={styles.elo}>{format.integer(player.elo)}</span>
                    <LevelBadge level={player.level} size={22} />
                  </span>
                </td>
                <td className={cx(styles.cell, styles.wide)}>
                  <FormGuide matches={matches.slice(0, 5)} />
                </td>
                <td className={cx(styles.cell, styles.matches, styles.wide)}>
                  {played ? (
                    <span>
                      <span className={styles.count}>{format.integer(summary.matches)}</span>
                      <span aria-hidden="true" className={styles.muted}>{` · ${summary.wins}-${summary.losses}`}</span>
                      <span className="visually-hidden">
                        {`, ${t("record.spoken", { wins: summary.wins, losses: summary.losses })}`}
                      </span>
                    </span>
                  ) : (
                    "-"
                  )}
                </td>
                {METRIC_KEYS.map((key) => (
                  <td key={key} className={cx(styles.cell, styles.wide)}>
                    <span className={cx(styles.values, styles.metricValues)}>
                      <RankMedal rank={played ? (ranks.get(key)?.get(player.id) ?? 0) : 0} />
                      <span className={cx(styles.metric, sort.key === key && styles.sorted)}>
                        {!played ? (
                          "-"
                        ) : key === "rating" || sort.key === key ? (
                          <MetricValue metric={key} value={summary[key]} />
                        ) : (
                          formatMetric(format, key, summary[key])
                        )}
                      </span>
                    </span>
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
        <tfoot className={styles.foot}>
          <tr>
            <th scope="row" colSpan={2} className={cx(styles.cell, styles.averageLabel)}>
              {t("leaderboard.average")}
            </th>
            <td className={cx(styles.cell, styles.average)}>{format.integer(averageElo(views))}</td>
            <td colSpan={2} className={cx(styles.cell, styles.average, styles.wide)}>
              {format.decimal(
                views.reduce((sum, view) => sum + view.summary.matches, 0) / Math.max(views.length, 1),
                1,
              )}
            </td>
            {METRIC_KEYS.map((key) => (
              <td key={key} className={cx(styles.cell, styles.average, styles.wide)}>
                {playing.length > 0 ? formatMetric(format, key, squadAverage(views, key)) : "-"}
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default Leaderboard;
