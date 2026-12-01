import type { ReactNode } from "react";

import { cx } from "@/shared/lib/cx";

import Icon from "../Icon/Icon";
import type { IconName } from "../Icon/icons";

import styles from "./EmptyState.module.scss";

interface EmptyStateProps {
  icon?: IconName;
  title: string;
  children?: ReactNode;
  // A way forward, such as a wider range or a reset of the filters
  action?: ReactNode;
  className?: string;
}

// A note for a section with nothing to show, with a way forward if any
const EmptyState = ({ icon = "info", title, children, action, className }: EmptyStateProps) => (
  <div className={cx(styles.empty, className)}>
    <span className={styles.icon}>
      <Icon name={icon} size={20} />
    </span>
    <div className={styles.text}>
      <p className={styles.title}>{title}</p>
      {children ? <div className={styles.hint}>{children}</div> : null}
    </div>
    {action ? <div className={styles.action}>{action}</div> : null}
  </div>
);

export default EmptyState;
