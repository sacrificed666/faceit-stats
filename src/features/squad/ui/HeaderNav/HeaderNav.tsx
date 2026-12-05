"use client";

import { usePathname } from "next/navigation";

import { useRange, withRange } from "@/features/squad/model/useRange";
import { useI18n } from "@/shared/i18n/useI18n";
import { comparePath, homePath, mapsPath, matchesPath } from "@/shared/lib/urls";
import Icon from "@/shared/ui/Icon/Icon";
import type { IconName } from "@/shared/ui/Icon/icons";
import IntentLink from "@/shared/ui/IntentLink/IntentLink";

import styles from "./HeaderNav.module.scss";

interface HeaderNavProps {
  className?: string;
}

// The pages as links that keep the range, loaded once a pointer or focus nears
const HeaderNav = ({ className }: HeaderNavProps) => {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const range = useRange();
  const pages = [
    { path: mapsPath(locale), label: t("nav.maps"), icon: "map" as IconName },
    { path: matchesPath(locale), label: t("nav.matches"), icon: "crosshair" as IconName },
    { path: comparePath(locale), label: t("nav.compare"), icon: "swap" as IconName },
  ];
  const other = pages.find((page) => pathname.startsWith(page.path));
  // Stats is the page itself at home, and the section a player page belongs to
  const home: "page" | "true" | undefined = pathname === homePath(locale) ? "page" : other ? undefined : "true";
  const links = [
    { href: withRange(homePath(locale), range), label: t("nav.squad"), icon: "chart" as IconName, current: home },
    ...pages.map((page) => ({
      href: withRange(page.path, range),
      label: page.label,
      icon: page.icon,
      current: page === other ? ("page" as const) : undefined,
    })),
  ];
  return (
    <nav aria-label={t("nav.label")} className={className}>
      <ul className={styles.list}>
        {links.map((link) => (
          <li key={link.label} className={styles.item}>
            <IntentLink href={link.href} aria-current={link.current} className={styles.link}>
              <Icon name={link.icon} size={20} className={styles.icon} />
              <span className={styles.label}>{link.label}</span>
            </IntentLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default HeaderNav;
