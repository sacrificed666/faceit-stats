import type { Metadata } from "next";
import { notFound } from "next/navigation";

import MatchesPage from "@/features/dashboard/ui/MatchesPage/MatchesPage";
import { withoutDetails } from "@/features/player/model/profile";
import { alternates, pageSchema, social } from "@/features/seo/model/seo";
import JsonLd from "@/features/seo/ui/JsonLd/JsonLd";
import { getSquad } from "@/features/squad/api/loader";
import { mapImages } from "@/features/squad/model/maps";
import SquadStatus from "@/features/squad/ui/SquadStatus/SquadStatus";
import { isLocale } from "@/shared/i18n/locales";
import { getI18n } from "@/shared/i18n/server";
import { siteUrl } from "@/shared/lib/site";
import { matchesPath } from "@/shared/lib/urls";

// Title, description and links of the matches page
export const generateMetadata = async ({ params }: PageProps<"/[locale]/matches">): Promise<Metadata> => {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const i18n = await getI18n(locale);
  const { t } = i18n;
  const links = alternates(locale, "/matches");
  const title = `${t("matchesPage.title")} · ${t("app.name")}`;
  return {
    title: t("matchesPage.title"),
    description: t("matchesPage.lead"),
    alternates: links,
    ...social(i18n, { url: links.canonical, title, description: t("matchesPage.lead") }),
  };
};

// The matches page of the squad, or the setup help while the squad is unavailable
const MatchesPageRoute = async ({ params }: PageProps<"/[locale]/matches">) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [squad, i18n] = await Promise.all([getSquad(), getI18n(locale)]);

  if (squad.status === "unconfigured" || squad.status === "unavailable")
    return <SquadStatus problem={squad} i18n={i18n} />;
  if (squad.players.length === 0) {
    return <SquadStatus problem={{ status: "empty", failed: squad.failed }} i18n={i18n} />;
  }
  const { t } = i18n;
  return (
    <>
      <JsonLd
        data={pageSchema(siteUrl(), i18n, {
          path: matchesPath(locale),
          name: t("matchesPage.title"),
          description: t("matchesPage.lead"),
          crumb: t("nav.matches"),
        })}
      />
      <MatchesPage
        players={squad.players.map(withoutDetails)}
        failed={squad.failed}
        updatedAt={squad.updatedAt}
        mapImages={mapImages(squad.players)}
      />
    </>
  );
};

export default MatchesPageRoute;
