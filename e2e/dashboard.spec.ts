import { expect, test } from "@playwright/test";

import { chooseRange, openSettings, option, pick, rangeButton, rangePreset } from "./helpers";

const SQUAD = ["anna", "Bohdan", "chris", "dana"];

test("shows every player of the squad", async ({ page }) => {
  await page.goto("/en");
  await expect(page).toHaveTitle("Stats · FACEIT CS2 squad dashboard");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Stats");
  const roster = page.getByRole("region", { name: "Standings" });
  await Promise.all(
    SQUAD.map((nickname) => expect(roster.getByRole("link", { name: nickname, exact: true }).first()).toBeVisible()),
  );
});

test("filters by period and keeps the choice in the address", async ({ page }) => {
  await page.goto("/en");
  await chooseRange(page, "Last 7 days");
  await expect(page).toHaveURL(/\/en\?range=7d$/);
  await expect(page.getByText(/compared over the last 7 days/)).toBeVisible();

  await page.reload();
  await expect(rangePreset(page, "7 days")).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText(/compared over the last 7 days/)).toBeVisible();
  await expect(page.locator("html")).not.toHaveAttribute("data-pending");
});

test("takes any count of days or matches from the range panel", async ({ page }) => {
  await page.goto("/en");
  // The panel follows its button, so it opens once the page has stopped moving
  await page.waitForLoadState("networkidle");
  await rangeButton(page).click();
  const panel = page.getByRole("dialog", { name: "Range" });
  await expect(panel).toBeVisible();
  await panel.locator("label").filter({ hasText: "Days" }).click();
  await panel.getByRole("textbox", { name: "How many" }).fill("12");
  await panel.getByRole("textbox", { name: "How many" }).press("Enter");
  await expect(panel).toBeHidden();
  await expect(page).toHaveURL(/\/en\?range=12d$/);
  await expect(page.getByText(/compared over the last 12 days/)).toBeVisible();

  await page.reload();
  await expect(rangeButton(page)).toContainText("12");
  await expect(page.getByText(/compared over the last 12 days/)).toBeVisible();
});

test("switches the theme and remembers it", async ({ page }) => {
  await page.goto("/en");
  await openSettings(page);
  await option(page, "Dark").check();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator('meta[name="theme-color"]').first()).toHaveAttribute("content", "#0f1011");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("radio", { name: "Dark", includeHidden: true })).toBeChecked();
});

test("switches the language and keeps the filters", async ({ page }) => {
  await page.goto("/en?range=30d");
  await openSettings(page);
  await page.locator("summary", { hasText: "English" }).click();
  await page.getByRole("link", { name: "Deutsch" }).click();
  await expect(page).toHaveURL(/\/de\?range=30d$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  await expect(rangePreset(page, "30 Tage")).toHaveAttribute("aria-pressed", "true");
  const cookies = await page.context().cookies();
  expect(cookies.find((cookie) => cookie.name === "faceit-stats-locale")?.value).toBe("de");
});

test("shows more recent matches on demand", async ({ page }) => {
  await page.goto("/en/matches");
  const feed = page.getByRole("region", { name: "Recent matches" });
  await expect(feed.getByText(/^Showing 8 of \d+$/)).toBeVisible();
  await feed.getByRole("button", { name: "Show more matches" }).click();
  await expect(feed.getByText(/^Showing 16 of \d+$/)).toBeVisible();
});

test("opens a player from the standings", async ({ page }) => {
  await page.goto("/en?range=50");
  await page
    .getByRole("region", { name: "Standings" })
    .getByRole("link", { name: "chris", exact: true })
    .first()
    .click();
  await expect(page).toHaveURL(/\/en\/players\/chris\?range=50$/);
  await expect(page.getByRole("heading", { level: 1, name: "chris" })).toBeVisible();
});

test("plans a veto for a lineup and keeps it in the address", async ({ page }) => {
  await page.goto("/en/maps?range=100");
  await expect(page.locator("html")).not.toHaveAttribute("data-pending");
  const pool = page.getByRole("region", { name: "Map pool" });
  const lineup = page.getByRole("region", { name: "Veto" }).getByRole("group", { name: "Lineup" });
  await lineup.getByRole("button", { name: "anna", exact: true }).click();
  await lineup.getByRole("button", { name: "chris", exact: true }).click();
  await expect(page).toHaveURL(/\/en\/maps\?range=100&lineup=anna,chris$/);
  await expect(lineup.getByRole("button", { name: "anna", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(pool.getByRole("rowheader", { name: "Lineup of 2" })).toBeVisible();
  await expect(pool.getByRole("rowheader", { name: /Bohdan/ })).toHaveCount(0);
  const veto = page.getByRole("region", { name: "Veto" });
  await expect(veto.getByText("Play", { exact: true })).toBeVisible();
  await expect(veto.getByText("Ban first", { exact: true })).toBeVisible();

  await page.reload();
  await expect(page.locator("html")).not.toHaveAttribute("data-pending");
  await expect(pool.getByRole("rowheader", { name: "Lineup of 2" })).toBeVisible();
  await veto.getByRole("button", { name: "Whole squad" }).click();
  await expect(page).toHaveURL(/\/en\/maps\?range=100$/);
});

test("climbs the ELO ladder to a player", async ({ page }) => {
  await page.goto("/en");
  await page
    .getByRole("region", { name: "ELO ladder" })
    .getByRole("link", { name: /^chris, / })
    .click();
  await expect(page).toHaveURL(/\/en\/players\/chris$/);
});

test("filters the recent matches by player and map", async ({ page }) => {
  await page.goto("/en/matches?range=100");
  await expect(page.locator("html")).not.toHaveAttribute("data-pending");
  const feed = page.getByRole("region", { name: "Recent matches" });
  const shown = feed.getByText(/^Showing \d+ of \d+$/);
  const everyone = await shown.textContent();
  await pick(feed, "Player", "chris");
  await expect(shown).not.toHaveText(everyone ?? "");
  await expect(feed.locator("tbody").filter({ hasNotText: "chris" })).toHaveCount(0);

  await pick(feed, "Map", "Nuke");
  await expect(feed.locator("tbody").first()).toBeVisible();
  await expect(feed.locator("tbody").filter({ hasNotText: "Nuke" })).toHaveCount(0);
});
