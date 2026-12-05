import { currentLocale, getI18n } from "@/shared/i18n/server";
import { cx } from "@/shared/lib/cx";
import Skeleton from "@/shared/ui/Skeleton/Skeleton";

import styles from "./loading.module.scss";

// Placeholder for the squad page: podium and ladder, figures and the standings
const Loading = async () => {
  const { t } = await getI18n(await currentLocale());
  return (
    <Skeleton label={t("loading.squad")}>
      <div className={styles.heading}>
        <div className={cx(styles.line, styles.kicker)} />
        <div className={styles.title} />
        <div className={cx(styles.line, styles.lead)} />
      </div>
      <div className={cx(styles.panel, styles.bar)} />
      <div className={styles.summary}>
        <div className={styles.top}>
          <div className={styles.podium}>
            {["second", "first", "third"].map((step) => (
              <div key={step} className={cx(styles.panel, styles.step, styles[step])} />
            ))}
          </div>
          <div className={cx(styles.panel, styles.ladder)} />
        </div>
        <div className={cx(styles.panel, styles.band)} />
      </div>
      <div className={cx(styles.panel, styles.table)} />
    </Skeleton>
  );
};

export default Loading;
