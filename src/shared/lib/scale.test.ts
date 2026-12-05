import { describe, expect, it } from "vitest";

import { niceScale, position, robustScale, upperFence } from "./scale";

describe("niceScale", () => {
  it("rounds the domain to friendly ticks that start at zero", () => {
    expect(niceScale([0.43, 2.08], 3)).toEqual({ domain: [0, 3], ticks: [0, 1, 2, 3] });
    expect(niceScale([55.9, 119.8], 4)).toEqual({ domain: [0, 150], ticks: [0, 50, 100, 150] });
  });

  it("supports decimal steps", () => {
    expect(niceScale([0.19, 0.95], 4)).toEqual({ domain: [0, 1], ticks: [0, 0.25, 0.5, 0.75, 1] });
  });

  it("can leave zero out", () => {
    expect(niceScale([1400, 1700], 3, false)).toEqual({ domain: [1400, 1700], ticks: [1400, 1500, 1600, 1700] });
  });

  it("falls back to a unit domain without values", () => {
    expect(niceScale([])).toEqual({ domain: [0, 1], ticks: [0, 0.25, 0.5, 0.75, 1] });
  });
});

describe("position", () => {
  it("places a value inside the domain", () => {
    expect(position(5, [0, 10])).toBe(0.5);
    expect(position(3, [3, 3])).toBe(0.5);
  });
});

describe("upperFence", () => {
  it("lies one and a half spreads above the upper quartile", () => {
    expect(upperFence([1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5])).toBe(7);
  });

  it("stays at least twice the median when the values hardly spread", () => {
    expect(upperFence([1, 1, 1, 1, 1.4])).toBe(2);
  });

  it("takes the largest value of a short list", () => {
    expect(upperFence([0.4, 2.1])).toBe(2.1);
    expect(upperFence([])).toBe(0);
  });
});

describe("robustScale", () => {
  it("keeps a rare peak from stretching the scale", () => {
    const values = [0.8, 0.9, 1, 1.1, 1.2, 0.7, 1.3, 0.95, 1.05, 5];
    expect(niceScale(values, 3).domain).toEqual([0, 6]);
    expect(robustScale(values, [], 3).domain).toEqual([0, 3]);
  });

  it("always fits the kept values", () => {
    expect(robustScale([0.8, 0.9, 1, 1.1, 1.2, 6], [2.6], 3).domain).toEqual([0, 3]);
  });

  it("never reaches past the largest value", () => {
    expect(robustScale([1, 1, 1, 1, 1.4], [], 4)).toEqual(niceScale([1, 1, 1, 1, 1.4], 4));
  });
});
