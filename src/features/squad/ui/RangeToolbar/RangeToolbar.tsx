"use client";

import { useEffect, useId, useState } from "react";

import { useRange } from "@/features/squad/model/useRange";
import { useI18n } from "@/shared/i18n/useI18n";
import Icon from "@/shared/ui/Icon/Icon";

import RangePicker from "./RangePicker";

import styles from "./RangeToolbar.module.scss";

type ToolbarSections = ReadonlyArray<{ id: string; label: string }>;

const NO_SECTIONS: ToolbarSections = [];

// How far under the top a section counts as the one being read, in px
const READING_LINE = 120;

// Renders every section for a moment, so a smooth jump aims at their real heights
const renderSections = (): void => {
  const root = document.documentElement;
  root.dataset.jumping = "";
  // Reading a box lays the page out with every section in it
  root.getBoundingClientRect();
  // Back to skipping what is off screen once the scroll has ended
  const done = () => {
    delete root.dataset.jumping;
  };
  window.addEventListener("scrollend", done, { once: true });
  window.setTimeout(done, 1500);
};

// The section being read: the last one whose top has passed under the bar
const useActiveSection = (ids: string): string | null => {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const list = ids ? ids.split(",") : [];
    if (list.length === 0) return;
    let frame = 0;
    // Finds the section under the reading line
    const update = () => {
      frame = 0;
      let current: string | null = null;
      // At the foot of the page the last section is the one being read, however short
      const { scrollHeight } = document.documentElement;
      const bottom = scrollHeight > window.innerHeight && window.innerHeight + window.scrollY >= scrollHeight - 2;
      for (const id of list) {
        const element = document.getElementById(id);
        if (!element) continue;
        const top = element.getBoundingClientRect().top;
        if (top <= READING_LINE || (bottom && top < window.innerHeight)) current = id;
      }
      setActive(current);
    };
    // Looks again once per frame while the page scrolls
    const schedule = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ids]);
  return active;
};

interface RangeToolbarProps {
  sections?: ToolbarSections;
}

// Floating bar: the range on the left, the sections and the one being read
const RangeToolbar = ({ sections = NO_SECTIONS }: RangeToolbarProps) => {
  const { t } = useI18n();
  const range = useRange();
  const menuId = `sections-${useId().replaceAll(":", "")}`;
  const active = useActiveSection(sections.map((section) => section.id).join(","));
  const reading = sections.find((section) => section.id === active);

  return (
    <div className={styles.toolbar}>
      <div className={styles.bar}>
        <RangePicker range={range} />
        {sections.length > 0 ? (
          <nav aria-label={t("nav.sections")} className={styles.sections}>
            <ul className={styles.sectionList}>
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={section.id === active ? "location" : undefined}
                    onClick={renderSections}
                    className={styles.sectionLink}
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
        {sections.length > 0 ? (
          <div className={styles.menu}>
            <button type="button" popoverTarget={menuId} className={styles.menuButton}>
              <Icon name="list" size={16} className={styles.menuIcon} />
              {reading ? (
                <span className={styles.menuLabel}>
                  <span className="visually-hidden">{`${t("nav.sections")}: `}</span>
                  {reading.label}
                </span>
              ) : (
                <span className={styles.menuLabel}>{t("nav.sections")}</span>
              )}
              <Icon name="chevronDown" size={14} className={styles.menuChevron} />
            </button>
            <nav id={menuId} popover="auto" aria-label={t("nav.sections")} className={styles.panel}>
              <ul className={styles.panelList}>
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      aria-current={section.id === active ? "location" : undefined}
                      onClick={() => {
                        renderSections();
                        document.getElementById(menuId)?.hidePopover();
                      }}
                      className={styles.panelLink}
                    >
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default RangeToolbar;
