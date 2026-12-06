import { describe, expect, it } from "vitest";
import { computeLlcCost } from "@/lib/llc/cost";
import { LLC_STATES, getLlcState, stateCoverage, checkedOn } from "@/lib/llc/states";

describe("llc cost + states", () => {
  it("Delaware: filing + annual tax (partial first year)", () => {
    const r = computeLlcCost({ stateCode: "DE" })!;
    expect(r.firstYear).toBe(110);
    expect(r.yearlyAfter).toBe(400);
    expect(r.maybeFirstYear).toBe(400);
    expect(r.missing.length).toBeGreaterThan(0);
  });

  it("Florida: formation + annual report maybe in year one", () => {
    const r = computeLlcCost({ stateCode: "FL" })!;
    expect(r.firstYear).toBe(125);
    expect(r.yearlyAfter).toBe(138.75);
    expect(r.maybeFirstYear).toBe(138.75);
  });

  it("New York with publication cost", () => {
    const r = computeLlcCost({ stateCode: "NY", publicationCost: 500 })!;
    expect(r.firstYear).toBe(700); // 200 filing + 500 publication
    expect(r.yearlyAfter).toBe(4.5); // biennial $9 / 2
    expect(r.missing.some((m) => /tax|fee/i.test(m))).toBe(true);
  });

  it("California includes $800 franchise tax in year one", () => {
    const r = computeLlcCost({ stateCode: "CA" })!;
    expect(r.firstYearLines.some((l) => l.amount === 800)).toBe(true);
    expect(r.firstYear).toBe(70 + 20 + 800); // filing + first SOI + tax
    expect(r.yearlyAfter).toBe(10 + 800); // biennial averaged + tax
  });

  it("Texas formation fee and missing publication rule", () => {
    const r = computeLlcCost({ stateCode: "TX" })!;
    expect(r.firstYear).toBe(300);
    expect(r.missing).toContain("newspaper publication rule");
  });

  it("returns null / missing for unknown or pending-heavy states", () => {
    expect(computeLlcCost({ stateCode: "ZZ" })).toBeNull();
    const ak = computeLlcCost({ stateCode: "AK" })!;
    expect(ak.complete).toBe(false);
    expect(ak.missing.length).toBeGreaterThan(0);
  });

  it("stateCoverage counts sum to LLC_STATES length", () => {
    const counts = { verified: 0, partial: 0, pending: 0 };
    for (const s of LLC_STATES) counts[stateCoverage(s)]++;
    expect(counts.verified + counts.partial + counts.pending).toBe(LLC_STATES.length);
    expect(counts.verified).toBeGreaterThan(0);
    expect(counts.pending).toBeGreaterThan(0);
  });

  it("numeric fee fields that are set carry a source and YYYY-MM-DD checked", () => {
    const dateRe = /^\d{4}-\d{2}-\d{2}$/;
    for (const s of LLC_STATES) {
      expect(dateRe.test(checkedOn(s)), s.code).toBe(true);
      if (s.formation !== null) {
        expect(s.sources.formation, s.code + " formation source").toBeTruthy();
      }
      if (s.periodic.amount !== null) {
        expect(s.sources.periodic || s.sources.formation, s.code + " periodic source").toBeTruthy();
      }
      if (s.fixedTax?.amount != null && s.fixedTax.amount > 0) {
        expect(s.sources.fixedTax || s.sources.periodic, s.code + " fixedTax source").toBeTruthy();
      }
    }
    expect(getLlcState("de")?.code).toBe("DE");
  });
});
