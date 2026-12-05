import { currentLocale, getI18n } from "@/shared/i18n/server";
import { cx } from "@/shared/lib/cx";
import Skeleton from "@/shared/ui/Skeleton/Skeleton";

import styles from "../loading.module.scss";

// Placeholder for the maps page: the title, the bar, the veto and the map pool
const MapsLoading = async () => {
  const { t } = await getI18n(await currentLocale());
  return (
    <Skeleton label={t("loading.maps")}>
      <div className={styles.heading}>
        <div className={cx(styles.line, styles.kicker)} />
        <div className={styles.title} />
        <div className={cx(styles.line, styles.lead)} />
      </div>
      <div className={cx(styles.panel, styles.bar)} />
      <div className={cx(styles.panel, styles.block)} />
      <div className={cx(styles.panel, styles.table)} />
    </Skeleton>
  );
};

export default MapsLoading;
