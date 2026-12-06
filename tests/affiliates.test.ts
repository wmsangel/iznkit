import { describe, expect, it } from "vitest";
import { AFFILIATES, offersFor, subId, withSub, type Offer } from "@/lib/affiliates/index";

function allOffers(): Offer[] {
  return Object.values(AFFILIATES).flat();
}

describe("affiliates", () => {
  // Known bug: `wps-office` is listed under both creative-assets and pdf-tools;
  // OFFER_BY_ID keeps the last write. See docs/lib-tests-FINDINGS.md.
  it.fails("every offer id is unique across categories", () => {
    const ids = allOffers().map((o) => o.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("documents the wps-office id collision", () => {
    const ids = allOffers().map((o) => o.id);
    expect(ids.filter((id) => id === "wps-office").length).toBe(2);
  });

  it("offersFor / PublicOffer never expose url", () => {
    for (const category of Object.keys(AFFILIATES)) {
      for (const o of offersFor(category)) {
        expect(o).toEqual(
          expect.objectContaining({ id: expect.any(String), name: expect.any(String), net: expect.any(String) }),
        );
        expect(o).not.toHaveProperty("url");
        expect(JSON.stringify(o)).not.toMatch(/https?:\/\//);
      }
    }
  });

  it("withSub sets p1 for indoleads and subid for admitad as iznkit-<place>", () => {
    const base = "https://example.com/offer?x=1";
    const indo = withSub(base, "indoleads", "invoice");
    expect(indo).toContain("p1=iznkit-invoice");
    expect(indo).toContain("x=1");
    const adm = withSub(base, "admitad", "quote");
    expect(adm).toContain("subid=iznkit-quote");
    expect(adm).toContain("x=1");
  });

  it("withSub leaves none/net untouched and preserves existing query", () => {
    const url = "https://1password.com/path?ref=abc";
    expect(withSub(url, "none", "anywhere")).toBe(url);
  });

  it("subId sanitizes characters and prefixes iznkit-", () => {
    expect(subId("Hello World!")).toBe("iznkit-hello-world-");
    expect(subId("ok_place-1")).toBe("iznkit-ok_place-1");
    expect(subId("")).toBe("iznkit");
    expect(subId(undefined)).toBe("iznkit");
  });

  it("disabled Coursera offer is not served", () => {
    const blob = JSON.stringify(AFFILIATES);
    expect(blob.toLowerCase()).not.toContain("coursera");
    expect(allOffers().some((o) => /coursera/i.test(o.id) || /coursera/i.test(o.name))).toBe(false);
    expect(offersFor("education").some((o) => /coursera/i.test(o.name))).toBe(false);
  });
});
