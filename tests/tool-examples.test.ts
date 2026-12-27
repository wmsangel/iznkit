import { describe, expect, it } from "vitest";
import { computeHourly } from "@/lib/tools/hourly/model";
import { getToolExample, HOURLY_EXAMPLE_INPUT } from "@/lib/seo/tool-examples";

describe("tool landing worked examples", () => {
  it("hourly-rate example equals the calculator output (EN and RU)", () => {
    const r = computeHourly(HOURLY_EXAMPLE_INPUT);
    expect(r.hourlyRate).toBeCloseTo(78.26, 2);
    for (const l of ["en", "ru"] as const) {
      const e = getToolExample("hourly-rate", l)!;
      const digits = (s: string) => s.replace(/[^\d.,]/g, "");
      expect(digits(e.result.value)).toContain("78");
      expect(e.steps.map((s) => digits(s.value)).join("|")).toContain("75");
      expect(e.steps[2].value).toBe(String(r.billableHoursPerYear));
      expect(e.note).toContain("28");
    }
  });

  it("has no example for tools without one", () => {
    expect(getToolExample("json-formatter", "en")).toBeNull();
  });
});
