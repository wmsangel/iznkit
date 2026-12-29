import { describe, expect, it } from "vitest";
import { getToolContent } from "@/lib/seo/tool-content";
import { emptySf } from "@/lib/tools/schet-faktura/model";

/** Owner decision 28.12.2026: RF documents and tariffs show country, check date and official source. */
describe("Russia-specific tools show their source", () => {
  it.each(["schet-faktura", "upd", "torg12", "marketplace-commissions", "marketplace-payout", "marketplace-price"])("%s has a dated source block", (slug) => {
    for (const l of ["en", "ru"] as const) {
      const s = getToolContent(slug, l)!.sources!;
      expect(s.country).toMatch(/Russia|Россия/);
      expect(s.checked).toMatch(/2026|2027/);
      expect(s.links.length).toBeGreaterThan(0);
      for (const x of s.links) expect(x.url).toMatch(/^https?:\/\//);
    }
  });

  it("invoice data carries the lines added on 1 April 2026", () => {
    expect(emptySf()).toMatchObject({ shipDoc: "", advanceDoc: "" });
  });
});
