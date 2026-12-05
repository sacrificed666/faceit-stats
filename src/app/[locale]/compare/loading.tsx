import { currentLocale, getI18n } from "@/shared/i18n/server";
import { cx } from "@/shared/lib/cx";
import Skeleton from "@/shared/ui/Skeleton/Skeleton";

import styles from "../loading.module.scss";

// Placeholder for the compare page: the title, the bar, the pickers and the rows
const CompareLoading = async () => {
  const { t } = await getI18n(await currentLocale());
  return (
    <Skeleton label={t("loading.compare")}>
      <div className={styles.heading}>
        <div className={cx(styles.line, styles.kicker)} />
        <div className={cx(styles.title, styles.titleWide)} />
      </div>
      <div className={cx(styles.panel, styles.bar)} />
      <div className={cx(styles.panel, styles.picker)} />
      <div className={styles.top}>
        <div className={cx(styles.panel, styles.table)} />
        <div className={cx(styles.panel, styles.table)} />
      </div>
    </Skeleton>
  );
};

export default CompareLoading;
