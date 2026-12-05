import { expect, test, type Page } from "@playwright/test";

import { pick } from "./helpers";

// The two players in the address of the compare page
const pair = (page: Page) => {
  const query = new URL(page.url()).searchParams;
  return [query.get("a"), query.get("b")];
};

test("compares two players and keeps them in the address", async ({ page }) => {
  await page.goto("/en/compare");
  const first = page.getByRole("combobox", { name: "First player" });
  const second = page.getByRole("combobox", { name: "Second player" });
  await expect(first).toHaveText(/anna/);
  await expect(second).toHaveText(/Bohdan/);

  await pick(page, "Second player", /^dana/);
  await expect(second).toHaveText(/dana/);
  expect(pair(page)).toEqual([null, "dana"]);

  await page.getByRole("button", { name: "Swap players" }).click();
  await expect(first).toHaveText(/dana/);
  expect(pair(page)).toEqual(["dana", "anna"]);

  await page.reload();
  await expect(first).toHaveText(/dana/);
  await expect(second).toHaveText(/anna/);
});

test("lists the matches both players played", async ({ page }) => {
  await page.goto("/en/compare?a=anna&b=Bohdan&range=100");
  const shared = page.getByRole("region", { name: "Shared matches" });
  await expect(shared.getByRole("table")).toBeVisible();
  await expect(shared.getByRole("link", { name: /Match room for/ }).first()).toHaveAttribute(
    "href",
    /^https:\/\/www\.faceit\.com\/en\/cs2\/room\/1-e2e-/,
  );
});
