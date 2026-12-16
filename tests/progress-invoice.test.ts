import { describe, expect, it } from "vitest";
import { computeProgress, emptyProgressInvoice } from "@/lib/tools/progress-invoice/model";

function inv() {
  const d = emptyProgressInvoice();
  d.lines = [
    { description: "Design", contractAmount: 10000, percentPrevious: 50, percentToDate: 100 },
    { description: "Build", contractAmount: 20000, percentPrevious: 0, percentToDate: 25 },
  ];
  return d;
}

describe("progress invoice math", () => {
  it("bills the difference between percent to date and percent previously billed", () => {
    const t = computeProgress(inv());
    expect(t.contractTotal).toBe(30000);
    expect(t.previouslyBilled).toBe(5000);
    expect(t.completedToDate).toBe(15000);
    expect(t.thisInvoice).toBe(10000);
    expect(t.balanceToFinish).toBe(15000);
  });

  it("applies retainage and tax to this invoice only", () => {
    const d = inv();
    d.retainageRate = 10;
    d.taxRate = 20;
    const t = computeProgress(d);
    expect(t.retainage).toBe(1000);
    expect(t.tax).toBe(2000);
    expect(t.totalDue).toBe(11000);
  });

  it("has no floating point drift", () => {
    const d = emptyProgressInvoice();
    d.lines = [{ description: "x", contractAmount: 0.1, percentPrevious: 0, percentToDate: 100 }, { description: "y", contractAmount: 0.2, percentPrevious: 0, percentToDate: 100 }];
    expect(computeProgress(d).thisInvoice).toBe(0.3);
  });

  it("flags a line whose percent to date is below what was billed", () => {
    const d = inv();
    d.lines[0].percentToDate = 30;
    const t = computeProgress(d);
    expect(t.lines[0].regress).toBe(true);
    expect(t.lines[0].thisInvoice).toBe(-2000);
  });

  it("clamps percentages to 0–100", () => {
    const d = inv();
    d.lines[1].percentToDate = 250;
    expect(computeProgress(d).lines[1].completedToDate).toBe(20000);
  });
});
