import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { commissionPct, logisticsRub, searchTypes, volumeIndex, type CommissionTable, type Logistics } from "@/lib/tools/ozon-tariffs";

const c: CommissionTable = JSON.parse(readFileSync("public/data/ozon/commission.json", "utf8"));
const l: Logistics = JSON.parse(readFileSync("public/data/ozon/logistics.json", "utf8"));

describe("Ozon tariff data", () => {
  it("carries its source and dates", () => {
    for (const d of [c, l]) {
      expect(d.source).toMatch(/^https:\/\/seller-edu\.ozon\.ru\//);
      expect(d.file).toMatch(/^https:\/\/cdn\.ozone\.ru\/.+\.xlsx$/);
      expect(d.since).toMatch(/^2026-\d\d-\d\d$/);
      expect(d.checked).toBe("2026-12-29");
    }
  });
  it("finds a type and picks the rate by price band", () => {
    const [i] = searchTypes(c, "мотобуксировщик");
    expect(c.types[i][0]).toMatch(/мотобуксировщик/i);
    const [bar] = searchTypes(c, "баранки");
    expect(commissionPct(c, bar, "fbo", 100)).toBe(17);
    expect(commissionPct(c, bar, "fbs", 300)).toBe(23);
    expect(commissionPct(c, bar, "fbo", 301)).toBe(40);
    expect(searchTypes(c, "  ")).toEqual([]);
  });
  it("picks the logistics tariff by volume, clusters and price", () => {
    const v = l.from.indexOf("Воронеж");
    expect(logisticsRub(l, 0.2, v, l.to.indexOf("Воронеж"), 300)).toBe(18);
    expect(logisticsRub(l, 0.3, v, l.to.indexOf("Воронеж"), 301)).toBe(66);
    expect(logisticsRub(l, 1, -1, -1, 500)).toBe(40);
    expect(volumeIndex(l, 5000)).toBe(l.volumes.length - 1);
  });
});
