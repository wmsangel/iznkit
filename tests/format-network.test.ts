import { describe, expect, it } from "vitest";
import { CURRENCIES, asciiSlug, formatMoney, formatPercent, round2 } from "@/lib/format";
import { isNetworkUrl } from "@/lib/network";

describe("format", () => {
  it("round2 handles 0.1+0.2 and negatives", () => {
    expect(round2(0.1 + 0.2)).toBe(0.3);
    expect(round2(-1.005)).toBe(-1);
    expect(round2(0)).toBe(0);
  });

  it("formatMoney uses currency symbols and formats large values", () => {
    expect(formatMoney(12.5, "USD")).toBe("$12.50");
    expect(formatMoney(0, "EUR")).toBe("€0.00");
    expect(formatMoney(-3.2, "RUB")).toContain("3.20");
    expect(formatMoney(1_000_000.1, "USD")).toBe("$1,000,000.10");
    expect(formatMoney(10, "CAD")).toMatch(/10\.00/);
    expect(CURRENCIES).toContain("USD");
  });

  it("formatPercent and asciiSlug edge cases", () => {
    expect(formatPercent(0.156, 1)).toBe("15.6%");
    expect(asciiSlug("Hello World!!")).toBe("Hello-World");
    expect(asciiSlug("")).toBe("draft");
    expect(asciiSlug(null)).toBe("draft");
    expect(asciiSlug("я".repeat(100)).length).toBeLessThanOrEqual(40);
  });
});

describe("isNetworkUrl", () => {
  it("recognizes network hosts and subdomains policy (exact host match)", () => {
    expect(isNetworkUrl("https://costtrek.com/en")).toBe(true);
    expect(isNetworkUrl("https://www.izngames.com/")).toBe(true);
    expect(isNetworkUrl("https://izagorodnyi.dev")).toBe(true);
    expect(isNetworkUrl("https://bilimjol.com/x")).toBe(true);
  });

  it("rejects foreign hosts and non-URLs", () => {
    expect(isNetworkUrl("https://google.com")).toBe(false);
    expect(isNetworkUrl("https://evil-costtrek.com")).toBe(false);
    expect(isNetworkUrl("/relative")).toBe(false);
    expect(isNetworkUrl("not a url")).toBe(false);
  });
});
