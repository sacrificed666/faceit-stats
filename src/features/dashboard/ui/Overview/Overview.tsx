"use client";

import { active, squadAverage, type PlayerView } from "@/features/squad/model/squad";
import type { Lineup } from "@/features/squad/model/together";
import MetricValue from "@/features/squad/ui/MetricValue/MetricValue";
import { useI18n } from "@/shared/i18n/useI18n";
import CountText from "@/shared/ui/CountText/CountText";
import StatBand, { BandMarks, BandSplit, type BandItem } from "@/shared/ui/StatBand/StatBand";

interface OverviewProps {
  views: readonly PlayerView[];
  lineups: readonly Lineup[];
}

// The view with the highest value, or null for an empty list
const best = (views: readonly PlayerView[], value: (view: PlayerView) => number): PlayerView | null =>
  views.reduce<PlayerView | null>((top, view) => (!top || value(view) > value(top) ? view : top), null);

// Four headline numbers of the squad in one band, each with its split
const Overview = ({ views, lineups }: OverviewProps) => {
  const { t, format } = useI18n();
  const playing = active(views);
  const kd = squadAverage(views, "kd");
  const winRate = squadAverage(views, "winRate");
  const topKd = best(playing, (view) => view.summary.kd);
  const topWin = best(playing, (view) => view.summary.winRate);
  const together = lineups.filter((lineup) => lineup.playerIds.length > 1);
  const togetherWins = together.filter((lineup) => lineup.won).length;
  const hot = best(
    playing.filter((view) => view.streak?.won),
    (view) => view.streak?.length ?? 0,
  );

  const items: BandItem[] = [
    {
      key: "kd",
      label: t("overview.squadKd"),
      value: <MetricValue metric="kd" value={kd} />,
      picture: <BandSplit good={kd} bad={1} />,
      note: topKd
        ? t("overview.best", { name: topKd.player.nickname, value: format.decimal(topKd.summary.kd, 2) })
        : "-",
    },
    {
      key: "winRate",
      label: t("overview.squadWinRate"),
      value: <MetricValue metric="winRate" value={winRate} />,
      picture: <BandSplit good={winRate} bad={100 - winRate} />,
      note: topWin
        ? t("overview.best", { name: topWin.player.nickname, value: format.percent(topWin.summary.winRate) })
        : "-",
    },
    {
      key: "together",
      label: t("overview.together"),
      value: <CountText value={format.integer(together.length)} />,
      picture: <BandSplit good={togetherWins} bad={together.length - togetherWins} />,
      note:
        together.length > 0
          ? t("overview.togetherDetail", {
              count: togetherWins,
              rate: format.percent((togetherWins / together.length) * 100),
            })
          : t("overview.noShared"),
    },
    {
      key: "streak",
      label: t("overview.streak"),
      value: hot?.streak ? <CountText value={format.integer(hot.streak.length)} /> : "-",
      unit: hot?.streak ? t("overview.streakWins", { count: hot.streak.length }) : undefined,
      picture: <BandMarks count={hot?.streak?.length ?? 0} />,
      note: hot ? hot.player.nickname : t("overview.noStreak"),
    },
  ];

  return (
    <section aria-labelledby="overview-title">
      <h2 id="overview-title" className="visually-hidden">
        {t("overview.title")}
      </h2>
      <StatBand items={items} />
    </section>
  );
};

export default Overview;
