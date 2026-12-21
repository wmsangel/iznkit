import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Scanners hit paths like /.env/opengraph-image, which match [locale] with a junk
// value. Without dynamicParams = false the Worker renders them on demand and 500s.
const appDir = path.resolve(__dirname, "../src/app");
const files = (readdirSync(appDir, { recursive: true }) as string[]).filter(
  (f) => f.startsWith("[locale]") && f.endsWith("opengraph-image.tsx"),
);

describe("opengraph-image routes", () => {
  it("are found", () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it.each(files)("%s answers 404 for unknown segments", (file) => {
    const source = readFileSync(path.join(appDir, file), "utf8");
    expect(source).toMatch(/^export const dynamicParams = false;$/m);
    expect(source).toContain("generateStaticParams");
  });
});
