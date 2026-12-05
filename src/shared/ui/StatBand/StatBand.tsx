import type { ReactNode } from "react";

import { cx } from "@/shared/lib/cx";

import styles from "./StatBand.module.scss";

export interface BandItem {
  key: string;
  label: string;
  value: ReactNode;
  unit?: ReactNode;
  // A small picture under the figure, such as a split of wins and losses
  picture?: ReactNode;
  note?: ReactNode;
}

interface StatBandProps {
  items: readonly BandItem[];
  // How many figures share a row on wide screens; phones show two
  columns?: number;
  className?: string;
}

// Figures side by side in one band with an accent stripe, two by two on phones
const StatBand = ({ items, columns = items.length, className }: StatBandProps) => (
  <dl className={cx(styles.band, className)} style={{ "--band-columns": columns }}>
    {items.map((item) => (
      <div key={item.key} className={styles.item}>
        <dt className={styles.label}>{item.label}</dt>
        <dd className={styles.value}>
          {item.value}
          {item.unit ? <span className={styles.unit}>{item.unit}</span> : null}
        </dd>
        {item.picture ? <dd className={styles.picture}>{item.picture}</dd> : null}
        {item.note ? <dd className={styles.note}>{item.note}</dd> : null}
      </div>
    ))}
  </dl>
);

// A slanted bar split into the good and the bad share
export const BandSplit = ({ good, bad }: { good: number; bad: number }) => (
  <span aria-hidden="true" className={styles.split}>
    <span className={styles.good} style={{ flexGrow: good }} />
    <span className={styles.bad} style={{ flexGrow: bad }} />
  </span>
);

// One slanted mark per win of a streak, ten at most
export const BandMarks = ({ count }: { count: number }) => (
  <span aria-hidden="true" className={styles.split}>
    {Array.from({ length: Math.min(count, 10) }, (_, index) => (
      <span key={index} className={styles.mark} />
    ))}
  </span>
);

export default StatBand;
