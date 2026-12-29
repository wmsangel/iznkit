import { describe, expect, it } from "vitest";
import { getToolContent } from "@/lib/seo/tool-content";
import { GUIDES } from "@/lib/guides";
import { sections } from "@/lib/tools/registry";

// Bing Webmaster Tools flags short descriptions; search results cut long ones.
const MIN = 120;
const MAX = 165;

describe("meta descriptions", () => {
  it("tool landings are long enough, not truncated and unique", () => {
    const seen: string[] = [];
    for (const tool of sections.flatMap((s) => s.tools)) {
      for (const l of ["en", "ru"] as const) {
        const c = getToolContent(tool.slug, l);
        if (!c) continue;
        expect(c.metaExtra.length, `${tool.slug} ${l}`).toBeGreaterThanOrEqual(MIN);
        expect(c.metaExtra.length, `${tool.slug} ${l}`).toBeLessThanOrEqual(MAX);
        seen.push(c.metaExtra);
      }
    }
    expect(seen.length).toBeGreaterThan(100);
    expect(new Set(seen).size).toBe(seen.length);
  });

  it("guides are long enough", () => {
    for (const g of GUIDES) {
      for (const l of ["en", "ru"] as const) {
        expect(g.content[l].description.length, `${g.slug} ${l}`).toBeGreaterThanOrEqual(MIN);
      }
    }
  });
});
