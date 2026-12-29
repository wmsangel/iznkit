import { describe, expect, it } from "vitest";
import { GUIDES, getGuideForTool, getRelatedGuides } from "@/lib/guides";
import { DOC_GUIDES } from "@/lib/guides-docs";
import { getTool } from "@/lib/tools/registry";

describe("document guides", () => {
  it("cover the ten PDF tools, with EN and RU bodies and working links", () => {
    for (const slug of ["receipt", "delivery-note", "timesheet", "gift-certificate", "statement-of-work", "progress-invoice", "schet-faktura", "upd", "torg12", "akt-sverki"]) {
      expect(getTool(slug), slug).toBeTruthy();
      expect(getGuideForTool(slug), slug).toBeTruthy();
    }
    for (const g of DOC_GUIDES) {
      for (const l of ["en", "ru"] as const) {
        const b = g.content[l];
        expect(b.sections.length, g.slug).toBeGreaterThanOrEqual(4);
        expect(b.faq.length, g.slug).toBeGreaterThanOrEqual(4);
        expect(b.description.length, `${g.slug} ${l}`).toBeLessThanOrEqual(165);
        expect(getRelatedGuides(g.slug, l).length, g.slug).toBeGreaterThanOrEqual(2);
      }
    }
    expect(new Set(GUIDES.map((g) => g.slug)).size).toBe(GUIDES.length);
  });
});
