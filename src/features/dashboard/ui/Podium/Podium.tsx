"use client";

import type { PlayerView } from "@/features/squad/model/squad";
import { useRange, withRange } from "@/features/squad/model/useRange";
import LevelBadge from "@/features/squad/ui/LevelBadge/LevelBadge";
import MetricValue from "@/features/squad/ui/MetricValue/MetricValue";
import { FormGuide } from "@/features/squad/ui/ResultBadge/ResultBadge";
import { useI18n } from "@/shared/i18n/useI18n";
import { cx } from "@/shared/lib/cx";
import { playerPath } from "@/shared/lib/urls";
import Avatar from "@/shared/ui/Avatar/Avatar";
import IntentLink from "@/shared/ui/IntentLink/IntentLink";

import styles from "./Podium.module.scss";

const PLACES = [styles.first, styles.second, styles.third];

interface PodiumProps {
  views: readonly PlayerView[];
}

// The three highest ELOs of the squad, the first raised in the middle
const Podium = ({ views }: PodiumProps) => {
  const { locale, t, format } = useI18n();
  const range = useRange();
  const top = views.toSorted((a, b) => b.player.elo - a.player.elo).slice(0, 3);
  if (top.length === 0) return null;

  return (
    <section aria-labelledby="podium-title" className={styles.podium}>
      <h2 id="podium-title" className="visually-hidden">
        {t("podium.title")}
      </h2>
      <ol className={styles.steps}>
        {top.map(({ player, summary, matches }, index) => (
          <li key={player.id} className={cx(styles.step, PLACES[index])}>
            <span aria-hidden="true" className={styles.numeral}>
              {index + 1}
            </span>
            <Avatar src={player.avatar} name={player.nickname} size={48} phoneSize={38} className={styles.avatar} />
            <p className={styles.name}>
              <IntentLink href={withRange(playerPath(locale, player.nickname), range)} className={styles.link}>
                <span className="visually-hidden">{t("podium.place", { place: index + 1 })}</span>{" "}
                <span translate="no">{player.nickname}</span>
              </IntentLink>
            </p>
            <p className={styles.elo}>
              <span className={styles.figure}>{format.integer(player.elo)}</span>
              <LevelBadge level={player.level} size={22} />
            </p>
            {summary.matches > 0 ? (
              <p className={styles.rating}>
                <span className={styles.label}>{t("metric.rating")}</span>
                <MetricValue metric="rating" value={summary.rating} />
              </p>
            ) : null}
            <span className={styles.form}>
              <FormGuide matches={matches.slice(0, 5)} />
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Podium;
