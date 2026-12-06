import { describe, expect, it } from "vitest";
import { computeTotals, emptyInvoice } from "@/lib/tools/invoice/model";
import { emptyPo, poTotal } from "@/lib/tools/po/model";
import { emptyQuote, quoteTotal } from "@/lib/tools/quote/model";
import { computeTax, emptyTax } from "@/lib/tools/tax/model";
import { emptyTimesheet, timesheetTotals } from "@/lib/tools/timesheet/model";

describe("document models totals", () => {
  it("invoice: float trap, tax, empty lines, negatives", () => {
    const base = emptyInvoice();
    const floaty = computeTotals({
      ...base,
      taxRate: 0,
      items: [
        { description: "a", qty: 1, price: 0.1 },
        { description: "b", qty: 1, price: 0.2 },
      ],
    });
    expect(floaty.subtotal).toBe(0.3);
    expect(floaty.total).toBe(0.3);

    const taxed = computeTotals({
      ...base,
      taxRate: 10,
      items: [{ description: "x", qty: 2, price: 50 }],
    });
    expect(taxed.subtotal).toBe(100);
    expect(taxed.tax).toBe(10);
    expect(taxed.total).toBe(110);

    const empty = computeTotals({ ...base, items: [{ description: "", qty: 0, price: 0 }] });
    expect(empty.total).toBe(0);

    const neg = computeTotals({
      ...base,
      taxRate: 0,
      items: [{ description: "credit", qty: 1, price: -25 }],
    });
    expect(neg.total).toBe(-25);
  });

  it("po and quote totals match invoice-style math", () => {
    const po = poTotal({
      ...emptyPo(),
      taxRate: 20,
      items: [
        { description: "a", qty: 1, price: 0.1 },
        { description: "b", qty: 1, price: 0.2 },
      ],
    });
    expect(po.subtotal).toBe(0.3);
    expect(po.tax).toBe(0.06);
    expect(po.total).toBe(0.36);

    const q = quoteTotal({
      ...emptyQuote(),
      taxRate: 0,
      items: [{ description: "", qty: 3, price: 10 }],
    });
    expect(q.total).toBe(30);
  });

  it("tax: deduct vs gross, clamps rate, empty-ish inputs", () => {
    const gross = computeTax({ ...emptyTax(), income: 100000, expenses: 20000, taxRate: 6, deductExpenses: false });
    expect(gross.base).toBe(100000);
    expect(gross.tax).toBe(6000);

    const profit = computeTax({ ...emptyTax(), income: 100000, expenses: 20000, taxRate: 15, deductExpenses: true });
    expect(profit.base).toBe(80000);
    expect(profit.tax).toBe(12000);

    const clamped = computeTax({ ...emptyTax(), income: 1000, expenses: 0, taxRate: 150, deductExpenses: false });
    expect(clamped.tax).toBe(1000);

    const zero = computeTax({ ...emptyTax(), income: 0, expenses: 0, taxRate: 6, deductExpenses: true });
    expect(zero.tax).toBe(0);
    expect(zero.effectiveRate).toBe(0);
  });

  it("timesheet: hours × rate without float blow-ups", () => {
    const t = timesheetTotals({
      ...emptyTimesheet(),
      hourlyRate: 0.1,
      entries: [
        { date: "2026-01-01", hours: 0.2, note: "" },
        { date: "2026-01-02", hours: 0.1, note: "" },
      ],
    });
    expect(t.totalHours).toBe(0.3);
    expect(t.totalPay).toBe(0.03);

    const empty = timesheetTotals({ ...emptyTimesheet(), hourlyRate: 50, entries: [{ date: "", hours: 0, note: "" }] });
    expect(empty.totalPay).toBe(0);

    const neg = timesheetTotals({
      ...emptyTimesheet(),
      hourlyRate: 10,
      entries: [{ date: "2026-01-01", hours: -2, note: "adjust" }],
    });
    expect(neg.totalPay).toBe(-20);
  });
});
