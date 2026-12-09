import { describe, expect, it } from "vitest";
import { durationDays, emptySow, sowTotals } from "@/lib/tools/sow/model";

describe("sow model", () => {
  it("sums milestones in minor units without float drift", () => {
    const d = emptySow();
    d.milestones = [
      { name: "a", date: "", amount: 0.1 },
      { name: "b", date: "", amount: 0.2 },
    ];
    expect(sowTotals(d).total).toBe(0.3);
  });

  it("computes shares that follow the amounts", () => {
    const d = emptySow();
    d.milestones = [
      { name: "kickoff", date: "", amount: 300 },
      { name: "delivery", date: "", amount: 700 },
    ];
    expect(sowTotals(d).shares).toEqual([30, 70]);
  });

  it("returns zero shares when the total is zero", () => {
    expect(sowTotals(emptySow()).shares).toEqual([0]);
  });

  it("counts project days inclusively and rejects bad ranges", () => {
    expect(durationDays("2026-01-01", "2026-01-10")).toBe(10);
    expect(durationDays("2026-01-10", "2026-01-01")).toBeNull();
    expect(durationDays("", "2026-01-01")).toBeNull();
  });
});
