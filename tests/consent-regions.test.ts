import { describe, expect, it } from "vitest";
import { REGULATED_REGIONS, consentDefaultScript } from "@/lib/consent-regions";

describe("consent regions", () => {
  it("lists 32 regulated regions: 27 EU + IS LI NO + GB + CH", () => {
    expect(REGULATED_REGIONS.length).toBe(32);
    expect(new Set(REGULATED_REGIONS).size).toBe(32);
    for (const c of ["DE", "FR", "IS", "LI", "NO", "GB", "CH"]) expect(REGULATED_REGIONS).toContain(c);
    for (const c of ["US", "CA", "AU", "RU", "KG", "UA"]) expect(REGULATED_REGIONS).not.toContain(c);
  });

  it("emits a region-less default before the regional one, and respects GPC", () => {
    const js = consentDefaultScript();
    const first = js.indexOf("gtag('consent','default'");
    const regional = js.indexOf("region:");
    expect(first).toBeGreaterThan(-1);
    expect(regional).toBeGreaterThan(first);
    expect(js).toContain("navigator.globalPrivacyControl===true");
    expect(js).toContain("wait_for_update:500");
  });
});
