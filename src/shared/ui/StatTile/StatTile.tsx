import type { ReactNode } from "react";

import { cx } from "@/shared/lib/cx";

import CountText from "../CountText/CountText";

import styles from "./StatTile.module.scss";

interface StatTileProps {
  label: string;
  value: ReactNode;
  unit?: ReactNode;
  detail?: ReactNode;
  delta?: ReactNode;
  icon?: ReactNode;
  // A picture of the value under the words, such as where it sits on a scale
  scale?: ReactNode;
  className?: string;
}

// A label and a value with an optional unit, difference and detail
const StatTile = ({ label, value, unit, detail, delta, icon, scale, className }: StatTileProps) => (
  <div className={cx(styles.tile, className)}>
    <dt className={styles.label}>
      {icon ? (
        <span className={styles.mark} aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {label}
    </dt>
    <dd className={styles.values}>
      <span className={styles.value}>{typeof value === "string" ? <CountText value={value} /> : value}</span>
      {unit ? <span className={styles.unit}>{unit}</span> : null}
      {delta}
    </dd>
    {detail ? <dd className={styles.detail}>{detail}</dd> : null}
    {scale ? <dd className={styles.scale}>{scale}</dd> : null}
  </div>
);

export default StatTile;
