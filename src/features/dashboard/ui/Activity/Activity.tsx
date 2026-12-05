"use client";

import { useState } from "react";

import { activityFeed, filterFeed, type FeedEntry } from "@/features/dashboard/model/activity";
import { mapName } from "@/features/squad/model/maps";
import { formatMetric, METRICS } from "@/features/squad/model/metrics";
import { members, playerById, type PlayerView } from "@/features/squad/model/squad";
import type { Player } from "@/features/squad/model/types";
import MapThumb from "@/features/squad/ui/MapThumb/MapThumb";
import MetricValue from "@/features/squad/ui/MetricValue/MetricValue";
import PlayerName from "@/features/squad/ui/PlayerName/PlayerName";
import ResultBadge from "@/features/squad/ui/ResultBadge/ResultBadge";
import WiderRange from "@/features/squad/ui/WiderRange/WiderRange";
import { useI18n } from "@/shared/i18n/useI18n";
import { cx } from "@/shared/lib/cx";
import { faceitMatchUrl } from "@/shared/lib/urls";
import Avatar from "@/shared/ui/Avatar/Avatar";
import EmptyState from "@/shared/ui/EmptyState/EmptyState";
import ExternalLink from "@/shared/ui/ExternalLink/ExternalLink";
import Icon from "@/shared/ui/Icon/Icon";
import Picker, { PickerGlyph } from "@/shared/ui/Picker/Picker";
import RelativeTime from "@/shared/ui/RelativeTime/RelativeTime";
import Section from "@/shared/ui/Section/Section";
import SegmentedControl from "@/shared/ui/SegmentedControl/SegmentedControl";

import styles from "./Activity.module.scss";

const PAGE = 8;

const STATS = ["rating", "kd", "adr"] as const;

const ALL = "all";

interface MatchRowsProps {
  entry: FeedEntry;
  players: ReadonlyMap<string, Player>;
}

// A match as a group of rows, one per squad member, the match cells spanning them
const MatchRows = ({ entry, players }: MatchRowsProps) => {
  const { t, format } = useI18n();
  const lines = entry.sides.flatMap((side) =>
    side.players.map((feedPlayer, index) => ({ side, feedPlayer, opensSide: index === 0 })),
  );
  const rivals = entry.sides.length > 1;
  return (
    <tbody className={styles.match}>
      {lines.map(({ side, feedPlayer, opensSide }, index) => {
        const player = players.get(feedPlayer.playerId);
        const { match } = feedPlayer;
        const kda = { kills: match.kills, deaths: match.deaths, assists: match.assists };
        return (
          <tr key={`${feedPlayer.playerId}:${String(side.won)}`}>
            {index === 0 ? (
              <th scope="rowgroup" rowSpan={lines.length} className={cx(styles.cell, styles.mapCell, styles.start)}>
                <span className={styles.map}>
                  <MapThumb map={entry.map} size="md" className={styles.thumb} />
                  <span className={styles.mapName}>
                    {mapName(entry.map)}
                    <RelativeTime timestamp={entry.finishedAt} className={styles.time} />
                    {rivals || lines.length > 1 ? (
                      <span title={t(rivals ? "activity.squadVsSquad" : "activity.together")} className={styles.shared}>
                        <Icon name={rivals ? "swap" : "users"} size={11} />
                        <span className={styles.sharedLabel}>
                          {t(rivals ? "activity.squadVsSquad" : "activity.together")}
                        </span>
                      </span>
                    ) : null}
                  </span>
                </span>
              </th>
            ) : null}
            {opensSide ? (
              <td rowSpan={side.players.length} className={cx(styles.cell, styles.result)}>
                <ResultBadge won={side.won} score={`${side.teamScore}:${side.opponentScore}`} />
              </td>
            ) : null}
            <th scope="row" className={cx(styles.cell, styles.playerCell, styles.start)}>
              {player ? <PlayerName player={player} size={24} /> : null}
              <span className={styles.folded}>
                <span aria-hidden="true">{t("activity.kda", kda)}</span>
                <span className="visually-hidden">{t("activity.kdaSpoken", kda)}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {t("metric.rating")}{" "}
                  <span className={styles.strong}>
                    <MetricValue metric="rating" value={match.rating} />
                  </span>
                </span>
              </span>
            </th>
            <td className={cx(styles.cell, styles.kda, styles.end, styles.wide)}>
              <span aria-hidden="true">{t("activity.kda", kda)}</span>
              <span className="visually-hidden">{t("activity.kdaSpoken", kda)}</span>
            </td>
            {STATS.map((key) => (
              <td key={key} className={cx(styles.cell, styles.stat, styles.end, styles.wide)}>
                {key === "rating" ? (
                  <MetricValue metric={key} value={match[key]} />
                ) : (
                  formatMetric(format, key, match[key])
                )}
              </td>
            ))}
            {index === 0 ? (
              <td rowSpan={lines.length} className={cx(styles.cell, styles.end, styles.room)}>
                <ExternalLink
                  href={faceitMatchUrl(entry.matchId)}
                  label={t("activity.roomFor", { map: mapName(entry.map) })}
                  variant="icon"
                />
              </td>
            ) : null}
          </tr>
        );
      })}
    </tbody>
  );
};

interface ActivityProps {
  views: readonly PlayerView[];
}

// The latest matches of the whole squad, where a shared match appears once
const Activity = ({ views }: ActivityProps) => {
  const { t } = useI18n();
  const [limit, setLimit] = useState(PAGE);
  const [playerId, setPlayerId] = useState(ALL);
  const [map, setMap] = useState(ALL);
  const [together, setTogether] = useState(false);
  const players = playerById(views);
  const feed = activityFeed(members(views));
  const maps = [...new Set(feed.map((entry) => entry.map))].toSorted((a, b) => mapName(a).localeCompare(mapName(b)));
  const chosenPlayer = players.get(playerId);
  const chosenMap = maps.includes(map) ? map : ALL;
  const filtered = filterFeed(feed, {
    playerId: chosenPlayer ? playerId : null,
    map: chosenMap === ALL ? null : chosenMap,
    together,
  });
  const shown = filtered.slice(0, limit);
  // Starts the list from its first page after a filter changes
  const narrow = (apply: () => void) => {
    apply();
    setLimit(PAGE);
  };
  // Shows every match of the range again
  const reset = () =>
    narrow(() => {
      setPlayerId(ALL);
      setMap(ALL);
      setTogether(false);
    });
  const kinds = [
    { value: "all", label: t("history.all") },
    { value: "together", label: t("activity.together") },
  ] as const;

  return (
    <Section
      id="activity"
      title={t("activity.title")}
      description={t("activity.description")}
      actions={
        feed.length === 0 ? null : (
          <>
            <Picker
              label={t("leaderboard.player")}
              value={chosenPlayer ? playerId : ALL}
              onChange={(next) => narrow(() => setPlayerId(next))}
              className={styles.filter}
              options={[
                { value: ALL, label: t("activity.everyone"), leading: <PickerGlyph icon="users" /> },
                ...views.map(({ player }) => ({
                  value: player.id,
                  label: player.nickname,
                  leading: <Avatar src={player.avatar} name={player.nickname} size={22} />,
                })),
              ]}
            />
            <Picker
              label={t("history.map")}
              value={chosenMap}
              onChange={(next) => narrow(() => setMap(next))}
              className={styles.filter}
              options={[
                { value: ALL, label: t("history.allMaps"), leading: <PickerGlyph icon="map" /> },
                ...maps.map((entry) => ({
                  value: entry,
                  label: mapName(entry),
                  leading: <MapThumb map={entry} size="xs" />,
                })),
              ]}
            />

            <SegmentedControl
              hideLabel
              label={t("history.kind")}
              options={kinds}
              value={together ? "together" : "all"}
              onChange={(value) => narrow(() => setTogether(value === "together"))}
            />
          </>
        )
      }
    >
      {feed.length === 0 ? (
        <div className={styles.panel}>
          <EmptyState icon="list" title={t("empty.range")} action={<WiderRange />} />
        </div>
      ) : filtered.length === 0 ? (
        <div className={styles.panel}>
          <EmptyState
            icon="list"
            title={t("history.empty")}
            action={
              <button type="button" onClick={reset} className={styles.button}>
                {t("history.reset")}
              </button>
            }
          />
        </div>
      ) : (
        <div className={styles.feed}>
          <div className={styles.scroller}>
            <table className={styles.table}>
              <caption className="visually-hidden">{t("activity.title")}</caption>
              <thead className={styles.head}>
                <tr>
                  <th scope="col" className={cx(styles.th, styles.mapHeader, styles.start)}>
                    {t("history.map")}
                  </th>
                  <th scope="col" className={cx(styles.th, styles.start)}>
                    {t("history.result")}
                  </th>
                  <th scope="col" className={cx(styles.th, styles.start)}>
                    {t("leaderboard.player")}
                  </th>
                  <th scope="col" className={cx(styles.th, styles.end, styles.wide)}>
                    <abbr title={t("history.kdaName")} className={styles.abbr}>
                      {t("history.kda")}
                    </abbr>
                  </th>
                  {STATS.map((key) => (
                    <th key={key} scope="col" className={cx(styles.th, styles.end, styles.wide)}>
                      <abbr title={t(METRICS[key].name)} className={styles.abbr}>
                        {t(METRICS[key].label)}
                      </abbr>
                    </th>
                  ))}
                  <th scope="col" className={styles.th}>
                    <span className="visually-hidden">{t("history.links")}</span>
                  </th>
                </tr>
              </thead>
              {shown.map((entry) => (
                <MatchRows key={entry.matchId} entry={entry} players={players} />
              ))}
            </table>
          </div>
          <div className={styles.more}>
            <p aria-live="polite" className={styles.shown}>
              {t("activity.shown", { shown: shown.length, total: filtered.length })}
            </p>
            {shown.length < filtered.length ? (
              <button type="button" onClick={() => setLimit((current) => current + PAGE)} className={styles.button}>
                <Icon name="chevronDown" size={16} />
                {t("activity.more")}
              </button>
            ) : null}
          </div>
        </div>
      )}
    </Section>
  );
};

export default Activity;
