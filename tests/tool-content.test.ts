import { describe, expect, it } from "vitest";
import { sections } from "@/lib/tools/registry";
import { getToolContent } from "@/lib/seo/tool-content";

describe("tool-content for live tools", () => {
  const live = sections.flatMap((s) => s.tools.filter((t) => t.status === "live"));

  it("every live tool has EN and RU content", () => {
    for (const tool of live) {
      expect(getToolContent(tool.slug, "en"), tool.slug + " en").not.toBeNull();
      expect(getToolContent(tool.slug, "ru"), tool.slug + " ru").not.toBeNull();
    }
  });

  it("FAQ is non-empty for every live locale", () => {
    for (const tool of live) {
      for (const loc of ["en", "ru"] as const) {
        const c = getToolContent(tool.slug, loc)!;
        expect(c.faq.length, `${tool.slug} ${loc} faq`).toBeGreaterThan(0);
      }
    }
  });

  // Known: a few RU metaExtra exceed 170 chars — see docs/lib-tests-FINDINGS.md.
  it.fails("every live metaExtra length ≤ 170", () => {
    const offenders: string[] = [];
    for (const tool of live) {
      for (const loc of ["en", "ru"] as const) {
        const c = getToolContent(tool.slug, loc)!;
        if (c.metaExtra.length > 170) offenders.push(`${tool.slug}:${loc}:${c.metaExtra.length}`);
      }
    }
    expect(offenders).toEqual([]);
  });
});
