"use client";

import { playerById, type PlayerView } from "@/features/squad/model/squad";
import { duos, partySizes, type Lineup } from "@/features/squad/model/together";
import MetricValue from "@/features/squad/ui/MetricValue/MetricValue";
import PlayerName from "@/features/squad/ui/PlayerName/PlayerName";
import WiderRange from "@/features/squad/ui/WiderRange/WiderRange";
import type { MessageKey } from "@/shared/i18n/translate";
import { useI18n } from "@/shared/i18n/useI18n";
import { fitGrid } from "@/shared/lib/fitGrid";
import Avatar from "@/shared/ui/Avatar/Avatar";
import EmptyState from "@/shared/ui/EmptyState/EmptyState";
import RelativeTime from "@/shared/ui/RelativeTime/RelativeTime";
import Section from "@/shared/ui/Section/Section";
import StatBand, { BandSplit, type BandItem } from "@/shared/ui/StatBand/StatBand";

import styles from "./Together.module.scss";

const DUO_LIMIT = 8;

const LINEUPS: Partial<Record<number, MessageKey>> = {
  1: "together.lineup.1",
  2: "together.lineup.2",
  3: "together.lineup.3",
  4: "together.lineup.4",
  5: "together.lineup.5",
};

interface TogetherProps {
  views: readonly PlayerView[];
  lineups: readonly Lineup[];
}

// Win rate by party size in one band, and the most frequent duos as cards
const Together = ({ views, lineups }: TogetherProps) => {
  const { t } = useI18n();
  const players = playerById(views);
  const sizes = partySizes(lineups);
  const pairs = duos(lineups).slice(0, DUO_LIMIT);
  // Duo, trio and so on, or the number of squad members
  const lineupLabel = (size: number) => {
    const key = LINEUPS[size];
    return key ? t(key) : t("together.lineup.other", { count: size });
  };

  const grid = fitGrid(pairs.length, { base: [2], lg: [3, 4] }, { lone: true });
  const bands: BandItem[] = sizes.map((size) => ({
    key: String(size.size),
    label: lineupLabel(size.size),
    value: <MetricValue metric="winRate" value={size.winRate} digits={0} />,
    picture: <BandSplit good={size.wins} bad={size.matches - size.wins} />,
    note: `${t("count.matches", { count: size.matches })} · ${size.wins}-${size.matches - size.wins}`,
  }));

  return (
    <Section id="together" title={t("together.title")} description={t("together.description")}>
      <div className={styles.stack}>
        <div className={styles.part}>
          <h3 className={styles.title}>{t("together.lineups")}</h3>
          {bands.length > 0 ? (
            <StatBand items={bands} columns={Math.max(bands.length, 2)} />
          ) : (
            <div className={styles.panel}>
              <EmptyState icon="users" title={t("empty.range")} action={<WiderRange />} />
            </div>
          )}
        </div>
        <div className={styles.part}>
          <h3 className={styles.title}>{t("together.duos")}</h3>
          {pairs.length > 0 ? (
            <ol className={styles.duos} style={grid.list}>
              {pairs.map((pair, index) => {
                const first = players.get(pair.ids[0]);
                const second = players.get(pair.ids[1]);
                if (!first || !second) return null;
                return (
                  <li key={pair.ids.join(":")} className={styles.duo} style={grid.item(index)}>
                    <span aria-hidden="true" className={styles.faces}>
                      <Avatar src={first.avatar} name={first.nickname} size={40} ring="surface" />
                      <Avatar src={second.avatar} name={second.nickname} size={40} ring="surface" />
                    </span>
                    <p className={styles.names}>
                      <PlayerName player={first} avatar={false} className={styles.name} />
                      <span className={styles.and}>&amp;</span>
                      <PlayerName player={second} avatar={false} className={styles.name} />
                    </p>
                    <p className={styles.figures}>
                      <span className={styles.rate}>
                        <MetricValue metric="winRate" value={pair.winRate} digits={0} />
                      </span>
                      <span className={styles.record}>
                        {t("count.matches", { count: pair.matches })} · {pair.wins}-{pair.matches - pair.wins}
                      </span>
                    </p>
                    <BandSplit good={pair.wins} bad={pair.matches - pair.wins} />
                    <p className={styles.last}>
                      <RelativeTime timestamp={pair.lastPlayedAt} />
                    </p>
                  </li>
                );
              })}
            </ol>
          ) : (
            <div className={styles.panel}>
              <EmptyState icon="users" title={t("together.noDuos")}>
                {t("together.noDuosHint")}
              </EmptyState>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
};

export default Together;
