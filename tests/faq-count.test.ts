import { describe, expect, it } from "vitest";
import { getToolContent } from "@/lib/seo/tool-content";
import { sections } from "@/lib/tools/registry";

/** SEO standard from the 04.12.2026 audit: every live tool landing has FAQ ≥5, meta ≤165. */
describe("tool landing standard", () => {
  const live = sections.flatMap((s) => s.tools).filter((t) => t.status === "live" && getToolContent(t.slug, "en"));

  it("every tool with content has at least 5 FAQ items in EN and RU", () => {
    const thin = live.flatMap((t) =>
      (["en", "ru"] as const).filter((l) => getToolContent(t.slug, l)!.faq.length < 5).map((l) => `${t.slug}:${l}`),
    );
    expect(thin).toEqual([]);
  });

  it("no duplicate FAQ questions on a page", () => {
    for (const t of live)
      for (const l of ["en", "ru"] as const) {
        const q = getToolContent(t.slug, l)!.faq.map((f) => f.q);
        expect(new Set(q).size, `${t.slug}:${l}`).toBe(q.length);
      }
  });
});
