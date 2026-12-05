"use client";

import { useLineup } from "@/features/dashboard/model/useLineup";
import { mapOutlook, vetoPlan } from "@/features/dashboard/model/veto";
import type { PlayerView } from "@/features/squad/model/squad";
import { useI18n } from "@/shared/i18n/useI18n";
import Section from "@/shared/ui/Section/Section";

import Veto from "../Veto/Veto";

import styles from "./VetoCard.module.scss";

interface VetoCardProps {
  views: readonly PlayerView[];
}

// The veto of the squad or of a picked lineup, which the map pool below follows
const VetoCard = ({ views }: VetoCardProps) => {
  const { t } = useI18n();
  const { lineup, shown, toggle, clear } = useLineup(views);
  return (
    <Section id="veto" title={t("veto.title")} description={t("veto.description")} className={styles.section}>
      <div className={styles.panel}>
        <Veto views={views} lineup={lineup} plan={vetoPlan(mapOutlook(shown))} onToggle={toggle} onClear={clear} />
      </div>
    </Section>
  );
};

export default VetoCard;
