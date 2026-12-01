import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, vi } from "vitest";

vi.mock("next/link", async () => {
  const { createElement } = await import("react");
  return {
    default: ({ href, children, ...props }: { href: string; children?: ReactNode } & Record<string, unknown>) =>
      createElement("a", { href, ...props }, children),
  };
});

vi.mock("next/image", async () => {
  const { createElement } = await import("react");
  return {
    default: ({
      src,
      alt,
      fill: _fill,
      unoptimized: _unoptimized,
      ...props
    }: { src: string; alt: string } & Record<string, unknown>) => createElement("img", { src, alt, ...props }),
  };
});

vi.mock("next/navigation", () => ({
  usePathname: () => window.location.pathname,
}));

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/en");
  localStorage.clear();
  delete document.documentElement.dataset.theme;
  delete document.documentElement.dataset.effects;
});

// jsdom has no media queries: every query answers no
if (typeof window !== "undefined" && !("matchMedia" in window)) {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}
