"use client";

import { useState } from "react";

import type { SharedMatch } from "@/features/compare/model/compare";
import { mapName } from "@/features/squad/model/maps";
import { formatMetric, METRICS } from "@/features/squad/model/metrics";
import type { Match } from "@/features/squad/model/types";
import MapThumb from "@/features/squad/ui/MapThumb/MapThumb";
import MetricValue from "@/features/squad/ui/MetricValue/MetricValue";
import ResultBadge from "@/features/squad/ui/ResultBadge/ResultBadge";
import WiderRange from "@/features/squad/ui/WiderRange/WiderRange";
import { useI18n } from "@/shared/i18n/useI18n";
import { cx } from "@/shared/lib/cx";
import { faceitMatchUrl } from "@/shared/lib/urls";
import EmptyState from "@/shared/ui/EmptyState/EmptyState";
import ExternalLink from "@/shared/ui/ExternalLink/ExternalLink";
import Icon from "@/shared/ui/Icon/Icon";
import LocalDate from "@/shared/ui/LocalDate/LocalDate";
import Section from "@/shared/ui/Section/Section";

import styles from "./SharedMatches.module.scss";

interface SharedMatchesProps {
  shared: readonly SharedMatch[];
  firstName: string;
  secondName: string;
}

// How many shared matches show at first and with every press of Show more
const PAGE = 10;

// One player's K-D-A with the rating, K/D and ADR of a match, the rating in colour
const Line = ({ match }: { match: Match }) => {
  const { t, format } = useI18n();
  return (
    <span className={styles.line}>
      <span className={styles.kda}>{`${match.kills}-${match.deaths}-${match.assists}`}</span>
      <span className={styles.stats}>
        {(["rating", "kd", "adr"] as const).map((key) => (
          <span key={key}>
            <span className={styles.statLabel}>{`${t(METRICS[key].label)} `}</span>
            {key === "rating" ? (
              <MetricValue metric={key} value={match[key]} />
            ) : (
              <span className={styles.plain}>{formatMetric(format, key, match[key])}</span>
            )}
          </span>
        ))}
      </span>
    </span>
  );
};

// Every match both players played, together or against each other
const SharedMatches = ({ shared, firstName, secondName }: SharedMatchesProps) => {
  const { t } = useI18n();
  const [limit, setLimit] = useState(PAGE);
  return (
    <Section id="shared" title={t("compare.sharedTitle")} description={t("compare.sharedDescription")}>
      <div className={styles.scroller}>
        {shared.length === 0 ? (
          <EmptyState icon="users" title={t("compare.sharedEmpty")} action={<WiderRange />} />
        ) : (
          <table className={styles.table}>
            <caption className="visually-hidden">{t("compare.sharedTitle")}</caption>
            <thead className={styles.head}>
              <tr className={styles.columns}>
                <th scope="col" className={cx(styles.th, styles.start)}>
                  {t("history.date")}
                </th>
                <th scope="col" className={cx(styles.th, styles.start)}>
                  {t("history.result")}
                </th>
                <th scope="col" className={cx(styles.th, styles.end)}>
                  {firstName}
                </th>
                <th scope="col" className={cx(styles.th, styles.end)}>
                  {secondName}
                </th>
                <th scope="col" className={cx(styles.th, styles.end)}>
                  <span className="visually-hidden">{t("history.links")}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {shared.slice(0, limit).map((match) => (
                <tr key={match.id} className={styles.row}>
                  <th scope="row" className={cx(styles.cell, styles.matchCell)}>
                    <span className={styles.match}>
                      <MapThumb map={match.map} />
                      <span className={styles.mapName}>
                        <span className={styles.name} translate="no">
                          {mapName(match.map)}
                        </span>
                        <LocalDate timestamp={match.finishedAt} format="datetime" className={styles.time} />
                      </span>
                    </span>
                  </th>
                  <td className={styles.cell}>
                    <span className={styles.result}>
                      <span className={cx(styles.relation, match.together && styles.together)}>
                        {t(match.together ? "compare.sameTeam" : "compare.opponents")}
                      </span>
                      {match.together ? (
                        <ResultBadge
                          won={match.first.won}
                          score={`${match.first.teamScore}:${match.first.opponentScore}`}
                        />
                      ) : (
                        <span className={styles.winner}>
                          {t("compare.winner", { player: match.first.won ? firstName : secondName })}
                        </span>
                      )}
                    </span>
                  </td>
                  <td className={cx(styles.cell, styles.end)}>
                    <Line match={match.first} />
                  </td>
                  <td className={cx(styles.cell, styles.end)}>
                    <Line match={match.second} />
                  </td>
                  <td className={cx(styles.cell, styles.end)}>
                    <ExternalLink
                      href={faceitMatchUrl(match.id)}
                      label={t("activity.roomFor", { map: mapName(match.map) })}
                      variant="icon"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      {shared.length > limit ? (
        <div className={styles.more}>
          <p aria-live="polite" className={styles.shown}>
            {t("history.shown", { shown: limit, total: shared.length })}
          </p>
          <button type="button" onClick={() => setLimit((current) => current + PAGE)} className={styles.button}>
            <Icon name="chevronDown" size={16} />
            {t("activity.more")}
          </button>
        </div>
      ) : null}
    </Section>
  );
};

export default SharedMatches;
