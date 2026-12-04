import { describe, expect, it } from "vitest";
import { allTools, getTool, sections, type ToolStatus } from "@/lib/tools/registry";

const ALLOWED: ToolStatus[] = ["live", "soon"];

describe("tools registry", () => {
  it("slugs are unique", () => {
    const slugs = allTools().map((t) => t.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("every tool has en/ru title and blurb", () => {
    for (const tool of allTools()) {
      expect(tool.title.en.trim().length).toBeGreaterThan(0);
      expect(tool.title.ru.trim().length).toBeGreaterThan(0);
      expect(tool.blurb.en.trim().length).toBeGreaterThan(0);
      expect(tool.blurb.ru.trim().length).toBeGreaterThan(0);
    }
  });

  it("priceCents is an integer ≥ 0", () => {
    for (const tool of allTools()) {
      expect(Number.isInteger(tool.priceCents)).toBe(true);
      expect(tool.priceCents).toBeGreaterThanOrEqual(0);
    }
  });

  it("getTool finds existing slugs and returns null for missing ones", () => {
    expect(getTool("invoice")?.tool.slug).toBe("invoice");
    expect(getTool("this-slug-does-not-exist-ever")).toBeNull();
  });

  it("all statuses are from the allowed set", () => {
    for (const tool of allTools()) {
      expect(ALLOWED).toContain(tool.status);
    }
    expect(sections.length).toBeGreaterThan(0);
  });
});
