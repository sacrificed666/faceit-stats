"use client";

import type { ReactNode } from "react";

import type { FailedPlayer } from "@/features/squad/model/types";
import { useRange, withRange } from "@/features/squad/model/useRange";
import { MapImagesProvider } from "@/features/squad/ui/MapThumb/MapThumb";
import RangeToolbar from "@/features/squad/ui/RangeToolbar/RangeToolbar";
import { rich } from "@/shared/i18n/rich";
import { useI18n } from "@/shared/i18n/useI18n";
import { comparePath } from "@/shared/lib/urls";
import Icon from "@/shared/ui/Icon/Icon";
import IntentLink from "@/shared/ui/IntentLink/IntentLink";
import Notice from "@/shared/ui/Notice/Notice";
import RelativeTime from "@/shared/ui/RelativeTime/RelativeTime";

import styles from "./SquadPage.module.scss";

interface SquadPageProps {
  title: string;
  lead: string;
  sections: ReadonlyArray<{ id: string; label: string }>;
  failed: readonly FailedPlayer[];
  updatedAt: number;
  mapImages: Readonly<Record<string, string>>;
  children: ReactNode;
}

// A page of the squad: title and lead, the range bar and sections, the content
const SquadPage = ({ title, lead, sections, failed, updatedAt, mapImages, children }: SquadPageProps) => {
  const { locale, t, format } = useI18n();
  const range = useRange();
  const compare = withRange(comparePath(locale), range);
  return (
    <MapImagesProvider images={mapImages}>
      <div className={styles.page} data-query-scope="">
        <header className={styles.header}>
          <div className={styles.intro}>
            <p className={styles.kicker}>{t("app.kicker")}</p>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.lead}>{lead}</p>
          </div>
          <div className={styles.meta}>
            <p className={styles.updated}>
              {rich(t("dashboard.updated"), { time: <RelativeTime timestamp={updatedAt} /> })}
            </p>
            <IntentLink href={compare} className={styles.compare}>
              <Icon name="swap" size={16} />
              {t("dashboard.compareCta")}
            </IntentLink>
          </div>
        </header>

        <RangeToolbar sections={sections} />

        {failed.length > 0 ? (
          <Notice tone="warning" title={t("dashboard.failed", { count: failed.length })}>
            {format.list(
              failed.map((entry) =>
                t(entry.reason === "not-found" ? "dashboard.failed.notFound" : "dashboard.failed.error", {
                  nickname: entry.nickname,
                }),
              ),
            )}
          </Notice>
        ) : null}

        {children}
      </div>
    </MapImagesProvider>
  );
};

export default SquadPage;
