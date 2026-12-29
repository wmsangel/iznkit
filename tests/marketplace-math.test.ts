import { describe, expect, it } from "vitest";
import { COMMISSION_PRESETS, logisticsPerSale, priceForMargin, unitResult } from "@/lib/tools/marketplace-math";

const c = { cost: 900, commissionPct: 17, acquiringPct: 0, logistics: 250, returnLogistics: 0, buyoutPct: 100, otherFees: 0 };

describe("marketplace unit maths", () => {
  it("adds return trips for orders that are not bought", () => {
    expect(logisticsPerSale(c)).toBe(250);
    expect(logisticsPerSale({ logistics: 100, returnLogistics: 100, buyoutPct: 50 })).toBe(300);
    expect(logisticsPerSale({ logistics: 100, returnLogistics: 100, buyoutPct: 0 })).toBeCloseTo(19900);
  });
  it("leaves zero profit at the break-even price and the asked margin at the target price", () => {
    const full = { ...c, acquiringPct: 1.5, returnLogistics: 80, buyoutPct: 80, otherFees: 40 };
    expect(unitResult(priceForMargin(0, full), full).profit).toBeCloseTo(0);
    expect(unitResult(priceForMargin(20, full), full).marginPct).toBeCloseTo(20);
  });
  it("is unreachable when percentages eat the whole price", () => {
    expect(priceForMargin(83, c)).toBeNaN();
  });
  it("keeps the preset rates as read on the Ozon page", () => {
    expect(COMMISSION_PRESETS.map((p) => [p.max, p.pct])).toEqual([[100, 17], [300, 23]]);
  });
});
