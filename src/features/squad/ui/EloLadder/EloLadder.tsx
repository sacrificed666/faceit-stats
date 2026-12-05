"use client";

import { useEffect, useRef, useState } from "react";

import { ladder } from "@/features/squad/model/ladder";
import { levelForElo, levelOf } from "@/features/squad/model/levels";
import type { Player } from "@/features/squad/model/types";
import { useRange, withRange } from "@/features/squad/model/useRange";
import { useI18n } from "@/shared/i18n/useI18n";
import { cx } from "@/shared/lib/cx";
import { playerPath } from "@/shared/lib/urls";
import Avatar from "@/shared/ui/Avatar/Avatar";
import CountText from "@/shared/ui/CountText/CountText";
import IntentLink from "@/shared/ui/IntentLink/IntentLink";

import styles from "./EloLadder.module.scss";

// The room of a mark on the line in pixels, ring and gap included, and on phones
const MARK = 34;
const PHONE_MARK = 27;
// Below this width of the line the marks shrink to their phone size
const NARROW = 420;

export type LadderPlayer = Pick<Player, "id" | "nickname" | "avatar" | "elo" | "level">;

interface EloLadderProps {
  players: readonly LadderPlayer[];
  // The player of the page, raised and ringed in the accent, with their place
  highlight?: string;
}

// Every player's ELO on one line over the bands of the FACEIT levels
const EloLadder = ({ players, highlight }: EloLadderProps) => {
  const { locale, t, format } = useI18n();
  const range = useRange();
  const lineRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(640);

  // Follows the width of the line, so the lanes keep the marks apart
  useEffect(() => {
    const line = lineRef.current;
    if (!line || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(Math.max(entry.contentRect.width, 1));
    });
    observer.observe(line);
    return () => observer.disconnect();
  }, []);

  const mark = width < NARROW ? PHONE_MARK : MARK;
  const result = ladder(players, (player) => player.elo, mark / width);
  const average = players.reduce((sum, player) => sum + player.elo, 0) / Math.max(players.length, 1);
  const chosen = players.find((player) => player.id === highlight);
  const place = chosen ? players.filter((player) => player.elo > chosen.elo).length + 1 : null;
  const span = result.max - result.min;
  // Where an ELO sits on the line, in percent
  const at = (elo: number): string => `${(((elo - result.min) / span) * 100).toFixed(2)}%`;

  return (
    <section aria-labelledby="ladder-title" className={styles.ladder}>
      <div className={styles.head}>
        <div className={styles.heading}>
          <h2 id="ladder-title" className={styles.title}>
            {t("ladder.title")}
          </h2>
          {place === null ? (
            <p className={styles.average}>
              <span className={styles.figure}>
                <CountText value={format.integer(average)} />
              </span>
              <span className={styles.caption}>{t("ladder.average", { level: levelForElo(average).level })}</span>
            </p>
          ) : (
            <p className={styles.average}>
              <span className={styles.figure}>#{format.integer(place)}</span>
              <span className={styles.caption}>{t("ladder.place", { count: players.length })}</span>
            </p>
          )}
        </div>
        <p className={styles.hint}>{t("ladder.description")}</p>
      </div>
      <div ref={lineRef} className={styles.line} style={{ height: result.lanes * mark + 6 }}>
        <span aria-hidden="true" className={styles.mean} style={{ left: at(average) }} />
        <ol className={styles.marks}>
          {result.spots.map(({ item: player, at: share, lane }) => (
            <li
              key={player.id}
              className={cx(
                styles.mark,
                player.id === highlight && styles.chosen,
                share > 0.8 && styles.nearEnd,
                share < 0.2 && styles.nearStart,
              )}
              style={{
                left: `${(share * 100).toFixed(2)}%`,
                bottom: lane * mark + 4,
                "--ring": levelOf(player.level).color,
              }}
            >
              <IntentLink href={withRange(playerPath(locale, player.nickname), range)} className={styles.link}>
                <span aria-hidden="true" className={styles.tip}>
                  <span translate="no">{player.nickname}</span>
                  <span className={styles.tipElo}>{format.integer(player.elo)}</span>
                </span>
                <Avatar
                  src={player.avatar}
                  name={player.nickname}
                  size={width < NARROW ? 22 : 28}
                  className={styles.avatar}
                />
                <span className="visually-hidden">
                  {t("ladder.player", { player: player.nickname, elo: format.integer(player.elo) })}
                </span>
              </IntentLink>
            </li>
          ))}
        </ol>
      </div>
      <div aria-hidden="true" className={styles.bands}>
        {result.bands.map((band) => (
          <span
            key={band.level.level}
            className={styles.band}
            style={{ flexGrow: band.to - band.from, "--band": band.level.color }}
          >
            <span className={styles.bandLabel}>{band.level.level}</span>
          </span>
        ))}
      </div>
      <div aria-hidden="true" className={styles.axis}>
        <span>{format.integer(result.min)}</span>
        <span>{format.integer(result.max)}</span>
      </div>
    </section>
  );
};

export default EloLadder;
