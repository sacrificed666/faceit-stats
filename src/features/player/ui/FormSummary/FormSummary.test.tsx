import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { viewPlayer } from "@/features/squad/model/squad";
import { makeMatch, makePlayer } from "@/test/factories";
import { renderWithI18n } from "@/test/render";

import FormSummary from "./FormSummary";

const NOW = Date.UTC(2026, 9, 3, 10);

const AVERAGES = { rating: 1, kd: 1, kr: 0.7, adr: 80, hsPercent: 45, survival: 30, winRate: 50 };

describe("FormSummary", () => {
  it("offers the last 100 matches when the range holds none", async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, "", "/en/players/anna?range=1d");
    const player = makePlayer({ nickname: "anna", matches: [makeMatch({ finishedAt: NOW - 5 * 86_400_000 })] });
    renderWithI18n(<FormSummary view={viewPlayer(player, "1d", NOW)} averages={AVERAGES} />);
    expect(screen.getByText("No CS2 5v5 matches in this range")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Show the last 100 matches" }));
    expect(window.location.search).toBe("?range=100");
  });
});
