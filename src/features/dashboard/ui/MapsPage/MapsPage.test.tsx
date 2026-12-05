import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/test/render";
import { sampleSquad } from "@/test/squad";

import MapsPage from "./MapsPage";

describe("MapsPage", () => {
  it("holds the veto over the map pool", () => {
    renderWithI18n(
      <MapsPage players={sampleSquad()} failed={[]} updatedAt={Date.UTC(2026, 9, 3, 10)} mapImages={{}} />,
    );
    expect(screen.getByRole("heading", { level: 1, name: "Maps" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Veto" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Map pool" })).toBeInTheDocument();
    // The section tabs and the menu below xl both lead to it
    for (const link of screen.getAllByRole("link", { name: "Map pool" })) {
      expect(link).toHaveAttribute("href", "#maps");
    }
  });
});
