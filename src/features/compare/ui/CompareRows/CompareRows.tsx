"use client";

import type { ReactNode } from "react";

import { leader, type Leader } from "@/features/compare/model/compare";
import { useI18n } from "@/shared/i18n/useI18n";
import { cx } from "@/shared/lib/cx";

import styles from "./CompareRows.module.scss";

export interface CompareRow {
  key: string;
  label: ReactNode;
  first: number | null;
  second: number | null;
  display: (value: number) => string;
  // A small line under a value, such as the matches behind a win rate
  detail?: (side: "first" | "second") => string | null;
  ranked?: boolean;
}

interface CompareRowsProps {
  caption: string;
  firstName: string;
  secondName: string;
  rows: readonly CompareRow[];
}

// Each side's share of the two values as one bar, the leader's part in orange
const Split = ({ first, second, ahead }: { first: number | null; second: number | null; ahead: Leader }) => {
  const total = (first ?? 0) + (second ?? 0);
  if (first === null || second === null || total <= 0) {
    return <span aria-hidden="true" className={cx(styles.split, styles.bare)} />;
  }
  const share = (first / total) * 100;
  return (
    <span aria-hidden="true" className={styles.split}>
      <span
        className={cx(styles.part, styles.partFirst, ahead === "first" ? cx(styles.lead, "mark") : "mark-muted")}
        style={{ flexBasis: `${share.toFixed(1)}%` }}
      />
      <span
        className={cx(styles.part, styles.partSecond, ahead === "second" ? cx(styles.lead, "mark") : "mark-muted")}
        style={{ flexBasis: `${(100 - share).toFixed(1)}%` }}
      />
    </span>
  );
};

// A value with its small line, or a dash without one
const Value = ({ row, side, ahead }: { row: CompareRow; side: "first" | "second"; ahead: Leader }) => {
  const number = row[side];
  const detail = row.detail?.(side);
  return (
    <>
      <span className={cx(styles.value, ahead === side && styles.ahead)}>
        {number === null ? "-" : row.display(number)}
      </span>
      {detail ? <span className={styles.detail}>{detail}</span> : null}
    </>
  );
};

// Two players at the edges, each metric between them over a bar of their shares
const CompareRows = ({ caption, firstName, secondName, rows }: CompareRowsProps) => {
  const { t } = useI18n();

  return (
    <div className={styles.scroller}>
      <table className={styles.table}>
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>
            <th scope="col" className={cx(styles.name, styles.start)}>
              {firstName}
            </th>
            <th scope="col" className={styles.metricHead}>
              <span className="visually-hidden">{t("compare.metric")}</span>
            </th>
            <th scope="col" className={cx(styles.name, styles.end)}>
              {secondName}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const ahead = row.ranked === false ? null : leader(row.first, row.second);
            const note =
              ahead === null ? "" : t("compare.better", { player: ahead === "first" ? firstName : secondName });
            return (
              <tr key={row.key} className={styles.row}>
                <td className={cx(styles.cell, styles.start)}>
                  <Value row={row} side="first" ahead={ahead} />
                </td>
                <th scope="row" className={styles.metric}>
                  <span className={styles.label}>
                    {row.label}
                    {note ? <span className="visually-hidden">{`, ${note}`}</span> : null}
                  </span>
                  <Split first={row.first} second={row.second} ahead={ahead} />
                </th>
                <td className={cx(styles.cell, styles.end)}>
                  <Value row={row} side="second" ahead={ahead} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default CompareRows;
