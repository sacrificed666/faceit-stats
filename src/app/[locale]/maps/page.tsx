import type { Metadata } from "next";
import { notFound } from "next/navigation";

import MapsPage from "@/features/dashboard/ui/MapsPage/MapsPage";
import { withoutDetails } from "@/features/player/model/profile";
import { alternates, pageSchema, social } from "@/features/seo/model/seo";
import JsonLd from "@/features/seo/ui/JsonLd/JsonLd";
import { getSquad } from "@/features/squad/api/loader";
import { mapImages } from "@/features/squad/model/maps";
import SquadStatus from "@/features/squad/ui/SquadStatus/SquadStatus";
import { isLocale } from "@/shared/i18n/locales";
import { getI18n } from "@/shared/i18n/server";
import { siteUrl } from "@/shared/lib/site";
import { mapsPath } from "@/shared/lib/urls";

// Title, description and links of the maps page
export const generateMetadata = async ({ params }: PageProps<"/[locale]/maps">): Promise<Metadata> => {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const i18n = await getI18n(locale);
  const { t } = i18n;
  const links = alternates(locale, "/maps");
  const title = `${t("mapsPage.title")} · ${t("app.name")}`;
  return {
    title: t("mapsPage.title"),
    description: t("mapsPage.lead"),
    alternates: links,
    ...social(i18n, { url: links.canonical, title, description: t("mapsPage.lead") }),
  };
};

// The maps page of the squad, or the setup help while the squad is unavailable
const MapsPageRoute = async ({ params }: PageProps<"/[locale]/maps">) => {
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
          path: mapsPath(locale),
          name: t("mapsPage.title"),
          description: t("mapsPage.lead"),
          crumb: t("nav.maps"),
        })}
      />
      <MapsPage
        players={squad.players.map(withoutDetails)}
        failed={squad.failed}
        updatedAt={squad.updatedAt}
        mapImages={mapImages(squad.players)}
      />
    </>
  );
};

export default MapsPageRoute;
