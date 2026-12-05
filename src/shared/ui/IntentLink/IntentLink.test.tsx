import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import IntentLink from "./IntentLink";

const prefetch = vi.hoisted(() => vi.fn<(href: string) => void>());

vi.mock("next/navigation", () => ({ useRouter: () => ({ prefetch }) }));

describe("IntentLink", () => {
  it("loads its page once a pointer or the focus reaches it", () => {
    const onFocus = vi.fn<() => void>();
    render(
      <IntentLink href="/en/maps" onFocus={onFocus}>
        Maps
      </IntentLink>,
    );
    const link = screen.getByRole("link", { name: "Maps" });
    expect(link).toHaveAttribute("href", "/en/maps");
    expect(prefetch).not.toHaveBeenCalled();
    fireEvent.pointerEnter(link);
    expect(prefetch).toHaveBeenCalledWith("/en/maps");
    fireEvent.focus(link);
    expect(prefetch).toHaveBeenCalledTimes(2);
    expect(onFocus).toHaveBeenCalledOnce();
  });
});
