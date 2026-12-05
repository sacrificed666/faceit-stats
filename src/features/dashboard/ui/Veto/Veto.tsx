"use client";

import { VETO_MIN_MATCHES, type MapOutlook, type VetoPlan } from "@/features/dashboard/model/veto";
import { mapName } from "@/features/squad/model/maps";
import type { PlayerView } from "@/features/squad/model/squad";
import MapThumb from "@/features/squad/ui/MapThumb/MapThumb";
import MetricValue from "@/features/squad/ui/MetricValue/MetricValue";
import { useI18n } from "@/shared/i18n/useI18n";
import { cx } from "@/shared/lib/cx";
import Avatar from "@/shared/ui/Avatar/Avatar";
import Icon from "@/shared/ui/Icon/Icon";

import styles from "./Veto.module.scss";

type Side = "play" | "ban";

// One side of the veto: the maps to play or to ban first
const VetoSide = ({ side, entries }: { side: Side; entries: readonly MapOutlook[] }) => {
  const { t } = useI18n();
  return (
    <div className={cx(styles.side, styles[side])}>
      <span className={styles.sideLabel}>
        <Icon name={side === "play" ? "check" : "ban"} size={14} />
        {t(side === "play" ? "maps.veto.play" : "maps.veto.ban")}
      </span>
      <ul className={styles.maps}>
        {entries.map((entry) => (
          <li key={entry.map} className={styles.map}>
            <MapThumb map={entry.map} size="xs" />
            <span className={styles.mapName} translate="no">
              {mapName(entry.map)}
            </span>
            <span className={styles.rate}>
              <MetricValue metric="winRate" value={entry.summary.winRate} digits={0} />
            </span>
            <span className={styles.count}>{t("count.matches", { count: entry.summary.matches })}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

interface VetoProps {
  views: readonly PlayerView[];
  lineup: readonly string[];
  plan: VetoPlan;
  onToggle: (nickname: string) => void;
  onClear: () => void;
}

// Who plays, and the maps that suit them: the best to play, the worst to ban
const Veto = ({ views, lineup, plan, onToggle, onClear }: VetoProps) => {
  const { t } = useI18n();
  const picking = lineup.length > 0;
  return (
    <div className={styles.veto}>
      <fieldset className={styles.lineup}>
        <legend className={styles.label}>{t("maps.lineup")}</legend>
        <ul className={styles.players}>
          {views.map(({ player }) => {
            const chosen = lineup.includes(player.nickname);
            return (
              <li key={player.id}>
                <button
                  type="button"
                  aria-pressed={chosen}
                  title={player.nickname}
                  onClick={() => onToggle(player.nickname)}
                  className={cx(styles.player, picking && !chosen && styles.out)}
                >
                  <Avatar src={player.avatar} name={player.nickname} size={32} />
                  {chosen ? (
                    <span aria-hidden="true" className={styles.tick}>
                      <Icon name="check" size={10} strokeWidth={3} />
                    </span>
                  ) : null}
                  <span className="visually-hidden" translate="no">
                    {player.nickname}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        {picking ? (
          <button type="button" onClick={onClear} className={styles.clear}>
            <Icon name="close" size={14} />
            {t("maps.lineup.clear")}
          </button>
        ) : (
          <span className={styles.hint}>{t("maps.lineup.hint")}</span>
        )}
      </fieldset>
      <div aria-live="polite" className={styles.plan}>
        {plan.play.length > 0 ? (
          <>
            <VetoSide side="play" entries={plan.play} />
            <VetoSide side="ban" entries={plan.ban} />
            <p className={styles.note}>{t("maps.veto.note")}</p>
          </>
        ) : (
          <p className={styles.note}>{t("maps.veto.none", { count: VETO_MIN_MATCHES })}</p>
        )}
      </div>
    </div>
  );
};

export default Veto;
