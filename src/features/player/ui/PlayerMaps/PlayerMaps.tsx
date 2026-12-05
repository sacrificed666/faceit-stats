"use client";

import { mapName } from "@/features/squad/model/maps";
import { mapCells, type PlayerView } from "@/features/squad/model/squad";
import WiderRange from "@/features/squad/ui/WiderRange/WiderRange";
import { useI18n } from "@/shared/i18n/useI18n";
import { fitGrid } from "@/shared/lib/fitGrid";
import BackdropImage from "@/shared/ui/BackdropImage/BackdropImage";
import Delta from "@/shared/ui/Delta/Delta";
import EmptyState from "@/shared/ui/EmptyState/EmptyState";
import Section from "@/shared/ui/Section/Section";

import styles from "./PlayerMaps.module.scss";

interface PlayerMapsProps {
  view: PlayerView;
}

// A card per map in the range: big figures, the change to all time and all time
const PlayerMaps = ({ view }: PlayerMapsProps) => {
  const { t, format } = useI18n();
  const cells = [...mapCells(view).entries()].toSorted(
    ([aMap, a], [bMap, b]) => b.matches - a.matches || mapName(aMap).localeCompare(mapName(bMap)),
  );
  const segments = new Map(view.player.maps.map((segment) => [segment.map, segment]));
  const columns = [t("metric.winRate"), t("metric.kd"), t("metric.adr")];
  const grid = fitGrid(cells.length, { sm: [2], xl: [3] });

  return (
    <Section id="maps" title={t("playerMaps.title")} description={t("playerMaps.description")}>
      {cells.length === 0 ? (
        <div className={styles.panel}>
          <EmptyState icon="map" title={t("empty.range")} action={<WiderRange />} />
        </div>
      ) : (
        <ul className={styles.grid} style={grid.list}>
          {cells.map(([map, summary], index) => {
            const segment = segments.get(map);
            return (
              <li key={map} className={styles.card} style={grid.item(index)}>
                <div className={styles.cover}>
                  <BackdropImage
                    src={segment?.image ?? null}
                    sizes="(min-width: 1280px) 640px, (min-width: 640px) 50vw, 100vw"
                    className={styles.image}
                  />
                  <div aria-hidden="true" className={styles.fade} />
                  <h3 className={styles.title} translate="no">
                    {mapName(map)}
                  </h3>
                  <p className={styles.count}>{t("count.matches", { count: summary.matches })}</p>
                </div>
                <table className={styles.table}>
                  <caption className="visually-hidden">{t("playerMaps.caption", { map: mapName(map) })}</caption>
                  <thead>
                    <tr className={styles.columns}>
                      <td aria-hidden="true" className={styles.gutter} />
                      {columns.map((column) => (
                        <th key={column} scope="col" className={styles.column}>
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className={styles.range}>
                      <th scope="row" className={styles.label}>
                        {t("playerMaps.range")}
                      </th>
                      <td className={styles.value}>
                        <span className={styles.figure}>{format.percent(summary.winRate, 0)}</span>
                        {segment ? (
                          <Delta value={summary.winRate - segment.winRate} digits={0} points against="allTime" />
                        ) : null}
                      </td>
                      <td className={styles.value}>
                        <span className={styles.figure}>{format.decimal(summary.kd, 2)}</span>
                        {segment ? <Delta value={summary.kd - segment.kd} digits={2} against="allTime" /> : null}
                      </td>
                      <td className={styles.value}>
                        <span className={styles.figure}>{format.decimal(summary.adr, 1)}</span>
                        {segment?.adr === null || segment?.adr === undefined ? null : (
                          <Delta value={summary.adr - segment.adr} digits={1} against="allTime" />
                        )}
                      </td>
                    </tr>
                    <tr className={styles.allTime}>
                      <th scope="row" className={styles.label}>
                        {t("playerMaps.allTime")}
                        {segment ? (
                          <span className={styles.labelCount}>{t("count.matches", { count: segment.matches })}</span>
                        ) : null}
                      </th>
                      <td className={styles.value}>{segment ? format.percent(segment.winRate, 0) : "-"}</td>
                      <td className={styles.value}>{segment ? format.decimal(segment.kd, 2) : "-"}</td>
                      <td className={styles.value}>
                        {segment?.adr === null || segment?.adr === undefined ? "-" : format.decimal(segment.adr, 1)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </li>
            );
          })}
        </ul>
      )}
    </Section>
  );
};

export default PlayerMaps;
