import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (p: string) => readFileSync(p, "utf8");

/** Owner decision 27.12.2026: no sitewide list of the other network sites. */
describe("no sitewide cross-links to other network sites", () => {
  it("footer links out only to the studio (izagorodnyi.dev) and never lists PROJECTS", () => {
    const f = read("src/components/site-footer.tsx");
    expect(f).not.toMatch(/PROJECTS|\/projects/);
    const hosts = [...f.matchAll(/https?:\/\/([a-z0-9.-]+)/gi)].map((m) => m[1]);
    expect(new Set(hosts)).toEqual(new Set(["izagorodnyi.dev"]));
  });

  it("home and about do not render a network list", () => {
    for (const p of ["src/app/[locale]/page.tsx", "src/app/[locale]/about/page.tsx"]) {
      const s = read(p);
      expect(s).not.toMatch(/NetworkStrip|network-strip/);
      expect(s).not.toMatch(/PROJECTS\.map/);
    }
  });

  it("the layout and header do not map PROJECTS", () => {
    for (const p of ["src/app/[locale]/layout.tsx", "src/components/site-header.tsx"]) {
      expect(read(p)).not.toMatch(/PROJECTS/);
    }
  });
});
