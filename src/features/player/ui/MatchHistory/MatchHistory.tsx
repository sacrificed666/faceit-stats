"use client";

import { useState } from "react";

import type { SquadMate } from "@/features/player/model/profile";
import { mapName } from "@/features/squad/model/maps";
import { formatMetric, type MatchMetricKey } from "@/features/squad/model/metrics";
import type { PlayerView } from "@/features/squad/model/squad";
import type { Match } from "@/features/squad/model/types";
import MapThumb from "@/features/squad/ui/MapThumb/MapThumb";
import MetricValue from "@/features/squad/ui/MetricValue/MetricValue";
import ResultBadge from "@/features/squad/ui/ResultBadge/ResultBadge";
import WiderRange from "@/features/squad/ui/WiderRange/WiderRange";
import { compareBy, useSort } from "@/shared/hooks/useSort";
import type { MessageKey, Translate } from "@/shared/i18n/translate";
import { useI18n } from "@/shared/i18n/useI18n";
import { cx } from "@/shared/lib/cx";
import { faceitMatchUrl } from "@/shared/lib/urls";
import Avatar from "@/shared/ui/Avatar/Avatar";
import EmptyState from "@/shared/ui/EmptyState/EmptyState";
import ExternalLink from "@/shared/ui/ExternalLink/ExternalLink";
import Icon from "@/shared/ui/Icon/Icon";
import LocalDate from "@/shared/ui/LocalDate/LocalDate";
import Picker, { PickerGlyph } from "@/shared/ui/Picker/Picker";
import Section from "@/shared/ui/Section/Section";
import SegmentedControl from "@/shared/ui/SegmentedControl/SegmentedControl";
import SortHeader from "@/shared/ui/SortHeader/SortHeader";

import styles from "./MatchHistory.module.scss";

type ResultFilter = "all" | "wins" | "losses";
type KindFilter = "all" | "squad" | "solo" | "close" | "overtime" | "multi" | "carried";

// A rating from which a match counts among one's best
const BEST_RATING = 1.2;
// The most rounds a match ends in without overtime
const REGULATION_ROUNDS = 24;
// The widest score gap of a close match
const CLOSE_GAP = 3;

// How many matches show at first and with every press of Show more
const PAGE = 20;

const KINDS: readonly KindFilter[] = ["all", "squad", "solo", "close", "overtime", "multi", "carried"];

// Whether a match is of the kind picked, given who of the squad played in it
const isKind = (match: Match, kind: KindFilter, together: boolean): boolean => {
  if (kind === "squad") return together;
  if (kind === "solo") return !together;
  if (kind === "close") return Math.abs(match.teamScore - match.opponentScore) <= CLOSE_GAP;
  if (kind === "overtime") return match.rounds > REGULATION_ROUNDS;
  if (kind === "multi") return match.tripleKills + match.quadroKills + match.pentaKills > 0;
  if (kind === "carried") return match.rating >= BEST_RATING;
  return true;
};
type SortKey = "date" | "kills" | MatchMetricKey;

const RESULTS: ReadonlyArray<{ value: ResultFilter; label: MessageKey }> = [
  { value: "all", label: "history.all" },
  { value: "wins", label: "history.wins" },
  { value: "losses", label: "history.losses" },
];

const COLUMNS: ReadonlyArray<{
  key: Exclude<SortKey, "date">;
  label: MessageKey;
  title: MessageKey;
  digits?: number;
}> = [
  { key: "rating", label: "metric.rating", title: "metric.rating.name" },
  { key: "kills", label: "metric.kills", title: "metric.kills.name" },
  { key: "kd", label: "metric.kd", title: "metric.kd.name" },
  { key: "kr", label: "metric.kr", title: "metric.kr.name" },
  { key: "adr", label: "metric.adr", title: "metric.adr.name" },
  { key: "hsPercent", label: "metric.hsPercent", title: "metric.hsPercent.name", digits: 0 },
];

// The number a column sorts by
const sortValue = (match: Match, key: SortKey): number => (key === "date" ? match.finishedAt : match[key]);

// Badges for the aces, 4K and 3K rounds of one match
const multiKills = (match: Match, t: Translate): string[] => {
  const badges: string[] = [];
  if (match.pentaKills > 0) {
    badges.push(match.pentaKills > 1 ? t("history.aces", { count: match.pentaKills }) : t("history.ace"));
  }
  if (match.quadroKills > 0) badges.push(t("history.quadra", { count: match.quadroKills }));
  if (match.tripleKills > 0) badges.push(t("history.triple", { count: match.tripleKills }));
  return badges;
};

interface MatchHistoryProps {
  view: PlayerView;
  squad: ReadonlyMap<string, SquadMate>;
  mates: ReadonlyMap<string, readonly string[]>;
}

// Every match in the range as a sortable table, filtered by map, kind and result
const MatchHistory = ({ view, squad, mates }: MatchHistoryProps) => {
  const { t, format } = useI18n();
  const [result, setResult] = useState<ResultFilter>("all");
  const [map, setMap] = useState("all");
  const [kind, setKind] = useState<KindFilter>("all");
  const [limit, setLimit] = useState(PAGE);
  // A filter starts the list from its first page again
  const filter =
    <T,>(set: (value: T) => void) =>
    (value: T) => {
      set(value);
      setLimit(PAGE);
    };
  // Shows every match of the range again
  const reset = () => {
    setResult("all");
    setMap("all");
    setKind("all");
    setLimit(PAGE);
  };
  const { sort, toggle, choose } = useSort<SortKey>("date");
  // The one metric column phones keep: the sorted one, else the rating
  const phoneColumn: Exclude<SortKey, "date"> = sort.key === "date" ? "rating" : sort.key;
  const maps = [...new Set(view.matches.map((match) => match.map))].toSorted((a, b) =>
    mapName(a).localeCompare(mapName(b)),
  );
  const selectedMap = maps.includes(map) ? map : "all";
  const rows = view.matches
    .filter((match) => (result === "all" ? true : result === "wins" ? match.won : !match.won))
    .filter((match) => selectedMap === "all" || match.map === selectedMap)
    .filter((match) => isKind(match, kind, (mates.get(match.id)?.length ?? 0) > 0))
    .toSorted(compareBy((match) => sortValue(match, sort.key), sort.direction));
  const shown = rows.slice(0, limit);
  const options = RESULTS.map((entry) => ({ value: entry.value, label: t(entry.label) }));

  return (
    <Section
      id="matches"
      title={t("history.title")}
      description={t("history.description")}
      actions={
        <>
          <Picker
            label={t("history.map")}
            value={selectedMap}
            onChange={filter(setMap)}
            className={styles.select}
            options={[
              { value: "all", label: t("history.allMaps"), leading: <PickerGlyph icon="map" /> },
              ...maps.map((entry) => ({
                value: entry,
                label: mapName(entry),
                leading: <MapThumb map={entry} size="xs" />,
              })),
            ]}
          />
          <Picker
            label={t("history.kind")}
            value={kind}
            onChange={filter(setKind)}
            className={styles.kind}
            options={KINDS.map((entry) => ({
              value: entry,
              label: t(`history.kind.${entry}`, { rating: format.decimal(BEST_RATING, 2) }),
              leading: <PickerGlyph icon="filter" />,
            }))}
          />
          <SegmentedControl
            hideLabel
            label={t("history.result")}
            options={options}
            value={result}
            onChange={filter(setResult)}
          />
          <Picker
            label={t("standings.sort")}
            value={sort.key}
            onChange={choose}
            className={cx(styles.sort, styles.phoneOnly)}
            options={[
              { value: "date" as const, label: t("history.date"), leading: <PickerGlyph icon="clock" /> },
              ...COLUMNS.map((column) => ({
                value: column.key,
                label: t(column.title),
                leading: <PickerGlyph icon="filter" />,
              })),
            ]}
          />
        </>
      }
    >
      <div className={styles.scroller}>
        {view.matches.length === 0 ? (
          <EmptyState icon="list" title={t("empty.range")} action={<WiderRange />} />
        ) : rows.length === 0 ? (
          <EmptyState
            icon="list"
            title={t("history.empty")}
            action={
              <button type="button" className={styles.reset} onClick={reset}>
                {t("history.reset")}
              </button>
            }
          />
        ) : (
          <table className={styles.table}>
            <caption className="visually-hidden">
              {t("history.caption", {
                player: view.player.nickname,
                matches: t("count.matches", { count: rows.length }),
              })}
            </caption>
            <thead className={styles.head}>
              <tr>
                <SortHeader
                  label={t("history.date")}
                  align="left"
                  active={sort.key === "date"}
                  direction={sort.direction}
                  onSort={() => toggle("date")}
                  className={styles.sticky}
                />
                <th scope="col" className={cx(styles.th, styles.start)}>
                  <span className={styles.phoneHidden}>{t("history.result")}</span>
                </th>
                <th scope="col" className={cx(styles.th, styles.end, styles.wide)}>
                  <abbr title={t("history.kdaName")} className={styles.abbr}>
                    {t("history.kda")}
                  </abbr>
                </th>
                {COLUMNS.map((column) => (
                  <SortHeader
                    key={column.key}
                    label={t(column.label)}
                    title={t(column.title)}
                    active={sort.key === column.key}
                    direction={sort.direction}
                    onSort={() => toggle(column.key)}
                    className={column.key === phoneColumn ? undefined : styles.wide}
                  />
                ))}
                <th scope="col" className={cx(styles.th, styles.start, styles.wide)}>
                  {t("history.highlights")}
                </th>
                <th scope="col" className={cx(styles.th, styles.end)}>
                  <span className="visually-hidden">{t("history.links")}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {shown.map((match) => {
                const team = (mates.get(match.id) ?? []).flatMap((id) => {
                  const mate = squad.get(id);
                  return mate ? [mate] : [];
                });
                const together =
                  team.length > 0 ? t("history.with", { names: format.list(team.map((mate) => mate.nickname)) }) : "";
                const badges = multiKills(match, t);
                const kda = `${match.kills}-${match.deaths}-${match.assists}`;
                return (
                  <tr key={match.id} className={styles.row}>
                    <th scope="row" className={cx(styles.cell, styles.date)}>
                      <span className={styles.match}>
                        <MapThumb map={match.map} className={styles.thumb} />
                        <span className={styles.mapName}>
                          <span className={styles.name} translate="no">
                            {mapName(match.map)}
                          </span>
                          <LocalDate
                            timestamp={match.finishedAt}
                            format="datetime"
                            className={cx(styles.time, styles.wide)}
                          />
                          <LocalDate
                            timestamp={match.finishedAt}
                            format="dayTime"
                            className={cx(styles.time, styles.phoneOnly)}
                          />
                          {badges.length > 0 ? (
                            <span className={styles.folded}>
                              {badges.map((badge) => (
                                <span key={badge} className={styles.multiKill}>
                                  {badge}
                                </span>
                              ))}
                            </span>
                          ) : null}
                        </span>
                      </span>
                    </th>
                    <td className={styles.cell}>
                      <span className={styles.result}>
                        <ResultBadge won={match.won} score={`${match.teamScore}:${match.opponentScore}`} />
                        <span className={styles.foldedKda}>{kda}</span>
                        {team.length > 0 ? (
                          <span className={styles.mates} title={together}>
                            {team.map((mate) => (
                              <Avatar key={mate.id} src={mate.avatar} name={mate.nickname} size={22} ring="surface" />
                            ))}
                            <span className="visually-hidden">{together}</span>
                          </span>
                        ) : null}
                      </span>
                    </td>
                    <td className={cx(styles.cell, styles.kda, styles.wide)}>{kda}</td>
                    {COLUMNS.map((column) => (
                      <td
                        key={column.key}
                        className={cx(
                          styles.cell,
                          styles.metric,
                          sort.key === column.key && styles.sorted,
                          column.key !== phoneColumn && styles.wide,
                        )}
                      >
                        {column.key === "kills" ? (
                          format.integer(match.kills)
                        ) : column.key === "rating" || column.key === sort.key ? (
                          <MetricValue metric={column.key} value={match[column.key]} digits={column.digits} />
                        ) : (
                          formatMetric(format, column.key, match[column.key], column.digits)
                        )}
                      </td>
                    ))}
                    <td className={cx(styles.cell, styles.wide)}>
                      <span className={styles.badges}>
                        {match.mvps > 0 ? (
                          <span className={styles.mvp}>{t("history.mvps", { count: match.mvps })}</span>
                        ) : null}
                        {badges.map((badge) => (
                          <span key={badge} className={styles.multiKill}>
                            {badge}
                          </span>
                        ))}
                      </span>
                    </td>
                    <td className={cx(styles.cell, styles.end, styles.link)}>
                      <ExternalLink
                        href={faceitMatchUrl(match.id)}
                        label={t("activity.roomFor", { map: mapName(match.map) })}
                        variant="icon"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
      {shown.length < view.matches.length && rows.length > 0 ? (
        <div className={styles.more}>
          <p aria-live="polite" className={styles.shown}>
            {t("history.shown", {
              shown: shown.length,
              total: shown.length < rows.length ? rows.length : view.matches.length,
            })}
          </p>
          {shown.length < rows.length ? (
            <button type="button" onClick={() => setLimit((current) => current + PAGE)} className={styles.button}>
              <Icon name="chevronDown" size={16} />
              {t("activity.more")}
            </button>
          ) : null}
        </div>
      ) : null}
    </Section>
  );
};

export default MatchHistory;
