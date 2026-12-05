"use client";

import type { SquadMate } from "@/features/player/model/profile";
import { useRange, withRange } from "@/features/squad/model/useRange";
import LevelBadge from "@/features/squad/ui/LevelBadge/LevelBadge";
import { useI18n } from "@/shared/i18n/useI18n";
import { homePath, playerPath } from "@/shared/lib/urls";
import Avatar from "@/shared/ui/Avatar/Avatar";
import Icon from "@/shared/ui/Icon/Icon";
import IntentLink from "@/shared/ui/IntentLink/IntentLink";

import styles from "./SquadLinks.module.scss";

interface SquadLinksProps {
  squad: readonly SquadMate[];
  current: string;
}

// The other players of the squad as one compact list by ELO, with their places
const SquadLinks = ({ squad, current }: SquadLinksProps) => {
  const { locale, t, format } = useI18n();
  const range = useRange();
  const ordered = squad.toSorted((a, b) => b.elo - a.elo);
  const others = ordered.flatMap((mate, index) => (mate.id === current ? [] : [{ mate, place: index + 1 }]));
  if (others.length === 0) return null;
  return (
    <nav aria-labelledby="squad-links-title" className={styles.squad}>
      <h2 id="squad-links-title" className={styles.title}>
        {t("squadLinks.title")}
      </h2>
      <ul className={styles.list}>
        {others.map(({ mate, place }) => (
          <li key={mate.id}>
            <IntentLink href={withRange(playerPath(locale, mate.nickname), range)} className={styles.link}>
              <Avatar src={mate.avatar} name={mate.nickname} size={32} />
              <span className={styles.names}>
                <span className={styles.name}>{mate.nickname}</span>
                <span className={styles.meta}>
                  <span className={styles.place}>
                    <span aria-hidden="true">#{place}</span>
                    <span className="visually-hidden">{`, #${place} ${t("ladder.place", { count: ordered.length })}`}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{`${format.integer(mate.elo)} ${t("metric.elo")}`}</span>
                </span>
              </span>
              <LevelBadge level={mate.level} size={24} className={styles.level} />
            </IntentLink>
          </li>
        ))}
      </ul>
      <IntentLink href={withRange(homePath(locale), range)} className={styles.back}>
        <Icon name="chevronLeft" size={16} />
        {t("squadLinks.back")}
      </IntentLink>
    </nav>
  );
};

export default SquadLinks;
