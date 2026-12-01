"use client";

import { MATCH_RANGES, rangeSpec } from "@/features/squad/model/range";
import { setRange, useRange } from "@/features/squad/model/useRange";
import { useI18n } from "@/shared/i18n/useI18n";

import styles from "./WiderRange.module.scss";

// The widest range there is: the most matches
const WIDEST = MATCH_RANGES.at(-1) ?? "100";

// A way out of an empty range: the widest one, unless it is shown already
const WiderRange = () => {
  const range = useRange();
  const { t } = useI18n();
  if (range === WIDEST) return null;
  return (
    <button type="button" className={styles.button} onClick={() => setRange(WIDEST)}>
      {t("empty.wider", { count: rangeSpec(WIDEST).count })}
    </button>
  );
};

export default WiderRange;
