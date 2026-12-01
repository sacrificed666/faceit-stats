import { cx } from "@/shared/lib/cx";

import styles from "./CompareScale.module.scss";

interface CompareScaleProps {
  value: number;
  // What the value is set against, such as the squad's average
  reference: number;
  // Below bad a value is red, from good up green, between them plain
  bad: number;
  good: number;
}

// Where a value falls between 0 and 1 of the scale
const share = (value: number, low: number, high: number) => Math.min(1, Math.max(0, (value - low) / (high - low)));

// A value on a scale cut at its bad and good marks, beside a reference's tick
const CompareScale = ({ value, reference, bad, good }: CompareScaleProps) => {
  const span = good - bad;
  const low = bad - span;
  const high = good + span;
  const at = share(value, low, high);
  let tone = styles.even;
  if (value >= good) tone = styles.good;
  else if (value < bad) tone = styles.bad;
  return (
    <span aria-hidden="true" className={styles.scale}>
      <span className={cx(styles.zone, styles.bad)} style={{ flexGrow: 1 }} />
      <span className={cx(styles.zone, styles.even)} style={{ flexGrow: 1 }} />
      <span className={cx(styles.zone, styles.good)} style={{ flexGrow: 1 }} />
      <span
        className={styles.reference}
        style={{ insetInlineStart: `${(share(reference, low, high) * 100).toFixed(1)}%` }}
      />
      <span className={cx(styles.dot, tone)} style={{ insetInlineStart: `${(at * 100).toFixed(1)}%` }} />
    </span>
  );
};

export default CompareScale;
