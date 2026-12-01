import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import CompareScale from "./CompareScale";

// The dot and the tick of a scale
const marks = (container: HTMLElement) => {
  const spans = container.querySelectorAll<HTMLElement>("span > span");
  return { reference: spans[3], dot: spans[4] };
};

describe("CompareScale", () => {
  it("puts the value and its reference on a scale reaching past the bad and good marks", () => {
    const { container } = render(<CompareScale value={1.2} reference={1} bad={0.9} good={1.1} />);
    const { reference, dot } = marks(container);
    expect(reference?.style.insetInlineStart).toMatch(/^50(\.0)?%$/u);
    expect(dot?.style.insetInlineStart).toMatch(/^83\.3%$/u);
    expect(dot?.className).toMatch(/good/u);
  });

  it("colours a value below bad red, a plain one plain, and keeps far values on the scale", () => {
    const low = render(<CompareScale value={0.1} reference={1} bad={0.9} good={1.1} />);
    expect(marks(low.container).dot?.className).toMatch(/bad/u);
    expect(marks(low.container).dot?.style.insetInlineStart).toMatch(/^0(\.0)?%$/u);
    const even = render(<CompareScale value={1} reference={1} bad={0.9} good={1.1} />);
    expect(marks(even.container).dot?.className).toMatch(/even/u);
  });
});
