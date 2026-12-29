import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import verified from "./verified-sources.json";

/**
 * Every source link shown to readers must have been opened and compared with the
 * claim it supports (owner decision 28.12.2026). Adding or changing a link fails
 * here until it is checked by hand and added to tests/verified-sources.json.
 */
const FILES = ["src/lib/llc/states.ts", "src/lib/tools/marketplace-commissions.ts", "src/lib/seo/tool-content.ts"];
const PATTERN = /(?:formation|periodic|fixedTax|expedite|publication|officialUrl|sourceUrl|url):\s*"(https?:\/\/[^"]+)"/g;

describe("source links are on the verified list", () => {
  const used = FILES.flatMap((f) => [...readFileSync(f, "utf8").matchAll(PATTERN)].map((m) => m[1]));

  it("finds the source links", () => {
    expect(new Set(used).size).toBeGreaterThan(40);
  });

  it("has no unchecked link", () => {
    const list = verified as Record<string, string>;
    expect([...new Set(used)].filter((u) => !(u in list))).toEqual([]);
  });
});
