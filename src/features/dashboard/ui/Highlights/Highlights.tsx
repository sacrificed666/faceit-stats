"use client";

import type { ReactNode } from "react";

import { longestWinStreak, matchRecord, mostAces, type MatchRecordKind } from "@/features/dashboard/model/records";
import { mapName } from "@/features/squad/model/maps";
import { members, playerById, type PlayerView } from "@/features/squad/model/squad";
import type { Match, Player } from "@/features/squad/model/types";
import MapThumb from "@/features/squad/ui/MapThumb/MapThumb";
import PlayerName from "@/features/squad/ui/PlayerName/PlayerName";
import ResultBadge from "@/features/squad/ui/ResultBadge/ResultBadge";
import type { MessageKey } from "@/shared/i18n/translate";
import { useI18n } from "@/shared/i18n/useI18n";
import type { Formatter } from "@/shared/lib/format";
import { faceitMatchUrl } from "@/shared/lib/urls";
import EmptyState from "@/shared/ui/EmptyState/EmptyState";
import ExternalLink from "@/shared/ui/ExternalLink/ExternalLink";
import Icon from "@/shared/ui/Icon/Icon";
import type { IconName } from "@/shared/ui/Icon/icons";
import LocalDate from "@/shared/ui/LocalDate/LocalDate";
import Section from "@/shared/ui/Section/Section";

import styles from "./Highlights.module.scss";

const MATCH_RECORDS: ReadonlyArray<{
  kind: MatchRecordKind;
  title: MessageKey;
  icon: IconName;
  format: (format: Formatter, value: number) => string;
}> = [
  { kind: "rating", title: "records.rating", icon: "chart", format: (format, value) => format.decimal(value, 2) },
  { kind: "kills", title: "records.kills", icon: "crosshair", format: (format, value) => format.integer(value) },
  { kind: "adr", title: "records.adr", icon: "bolt", format: (format, value) => format.decimal(value, 1) },
  { kind: "kd", title: "records.kd", icon: "target", format: (format, value) => format.decimal(value, 2) },
  { kind: "headshots", title: "records.headshots", icon: "skull", format: (format, value) => format.percent(value, 0) },
  { kind: "mvps", title: "records.mvps", icon: "star", format: (format, value) => format.integer(value) },
];

interface RecordRowProps {
  title: string;
  icon: IconName;
  value: string;
  // A word under the figure, such as wins, so the figure stays short
  unit?: string;
  player: Player;
  match?: Match;
  children?: ReactNode;
}

// One record: what, who and where, the value and the match room
const RecordRow = ({ title, icon, value, unit, player, match, children }: RecordRowProps) => {
  const { t } = useI18n();
  return (
    <li className={styles.row}>
      <span className={styles.icon}>
        <Icon name={icon} size={15} />
      </span>
      <div className={styles.what}>
        <p className={styles.title}>{title}</p>
        <PlayerName player={player} size={22} />
        {children ? <div className={styles.context}>{children}</div> : null}
      </div>
      <p className={styles.figure}>
        <span className={styles.value}>{value}</span>
        {unit ? <span className={styles.unit}>{` ${unit}`}</span> : null}
      </p>
      {match ? (
        <ExternalLink
          href={faceitMatchUrl(match.id)}
          label={t("activity.roomFor", { map: mapName(match.map) })}
          variant="icon"
          className={styles.room}
        />
      ) : (
        <span aria-hidden="true" />
      )}
    </li>
  );
};

// The result, map and date of the match that set a record
const MatchContext = ({ match }: { match: Match }) => (
  <>
    <ResultBadge won={match.won} score={`${match.teamScore}:${match.opponentScore}`} size="sm" />
    <MapThumb map={match.map} size="xs" />
    <span translate="no">{mapName(match.map)}</span>
    <span aria-hidden="true">·</span>
    <LocalDate timestamp={match.finishedAt} format="short" />
  </>
);

interface HighlightsProps {
  views: readonly PlayerView[];
}

// The best single matches and streaks of the squad in the range, as one list
const Highlights = ({ views }: HighlightsProps) => {
  const { t, format } = useI18n();
  const players = playerById(views);
  const squad = members(views);
  const records = MATCH_RECORDS.flatMap((definition) => {
    const record = matchRecord(definition.kind, squad);
    const player = record ? players.get(record.playerId) : undefined;
    return record && player ? [{ definition, record, player }] : [];
  });
  const streak = longestWinStreak(squad);
  const streakPlayer = streak ? players.get(streak.playerId) : undefined;
  const aces = mostAces(squad);
  const acePlayer = aces ? players.get(aces.playerId) : undefined;
  const empty = records.length === 0 && !streakPlayer && !acePlayer;

  return (
    <Section id="records" title={t("records.title")} description={t("records.description")}>
      {empty ? (
        <div className={styles.panel}>
          <EmptyState icon="trophy" title={t("records.empty")} />
        </div>
      ) : (
        <ul className={styles.list}>
          {records.map(({ definition, record, player }) => (
            <RecordRow
              key={definition.kind}
              title={t(definition.title)}
              icon={definition.icon}
              value={definition.format(format, record.value)}
              player={player}
              match={record.match}
            >
              <MatchContext match={record.match} />
            </RecordRow>
          ))}
          {streak && streakPlayer ? (
            <RecordRow
              title={t("records.streak")}
              icon="flame"
              value={format.integer(streak.value)}
              unit={t("unit.wins", { count: streak.value })}
              player={streakPlayer}
            >
              <span>{t("records.streakHint")}</span>
            </RecordRow>
          ) : null}
          {aces && acePlayer ? (
            <RecordRow
              title={t("records.aces")}
              icon="medal"
              value={format.integer(aces.value)}
              unit={t("unit.aces", { count: aces.value })}
              player={acePlayer}
            >
              <span>{t("records.acesHint")}</span>
            </RecordRow>
          ) : null}
        </ul>
      )}
    </Section>
  );
};

export default Highlights;
