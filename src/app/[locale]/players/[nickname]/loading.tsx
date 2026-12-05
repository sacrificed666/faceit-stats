import { currentLocale, getI18n } from "@/shared/i18n/server";
import { cx } from "@/shared/lib/cx";
import Skeleton from "@/shared/ui/Skeleton/Skeleton";

import styles from "../../loading.module.scss";

// Placeholder for a player page: the hero, the ladder, the bar and the form
const PlayerLoading = async () => {
  const { t } = await getI18n(await currentLocale());
  return (
    <Skeleton label={t("loading.player")}>
      <div className={cx(styles.line, styles.crumb)} />
      <div className={cx(styles.panel, styles.hero)} />
      <div className={cx(styles.panel, styles.ladder)} />
      <div className={cx(styles.panel, styles.bar)} />
      <div className={styles.form}>
        {["rating", "kd", "kr", "adr", "hs", "survival", "win", "record"].map((tile) => (
          <div key={tile} className={cx(styles.panel, styles.tile)} />
        ))}
      </div>
    </Skeleton>
  );
};

export default PlayerLoading;
