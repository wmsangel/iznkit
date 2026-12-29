/** Per-unit seller maths shared by the marketplace payout and price calculators. */
export interface SellerCosts {
  cost: number;
  commissionPct: number;
  acquiringPct: number;
  /** forward logistics per order */
  logistics: number;
  /** return logistics per order that was not bought */
  returnLogistics: number;
  /** share of orders the buyer keeps, 1–100 */
  buyoutPct: number;
  otherFees: number;
}

/**
 * Logistics carried by one sold unit: to sell one, 100/buyout orders are shipped,
 * and every order that is not bought is paid for both ways.
 */
export function logisticsPerSale(c: Pick<SellerCosts, "logistics" | "returnLogistics" | "buyoutPct">): number {
  const b = Math.min(Math.max(c.buyoutPct, 1), 100) / 100;
  return c.logistics + (1 / b - 1) * (c.logistics + c.returnLogistics);
}

export function unitResult(price: number, c: SellerCosts) {
  const commission = price * (c.commissionPct / 100);
  const acquiring = price * (c.acquiringPct / 100);
  const logistics = logisticsPerSale(c);
  const deductions = commission + acquiring + logistics + c.otherFees;
  const payout = price - deductions;
  const profit = payout - c.cost;
  return {
    commission,
    acquiring,
    logistics,
    deductions,
    payout,
    profit,
    takeRate: price ? (deductions / price) * 100 : NaN,
    marginPct: price ? (profit / price) * 100 : NaN,
  };
}

/** Sell price that leaves `marginPct` of the price as profit; NaN when unreachable. 0 = break-even. */
export function priceForMargin(marginPct: number, c: SellerCosts): number {
  const denom = 1 - (c.commissionPct + c.acquiringPct + marginPct) / 100;
  return denom > 1e-9 ? (c.cost + logisticsPerSale(c) + c.otherFees) / denom : NaN;
}

/**
 * Only rates read on the marketplace's own page. Ozon: special rates for cheap
 * goods, "most categories", FBO / FBO Fresh / FBS, in force from 16.12.2026,
 * read 29.12.2026. Sellers in Russia.
 */
export const COMMISSION_PRESETS = [
  { id: "ozon-100", pct: 17, min: 0, max: 100 },
  { id: "ozon-300", pct: 23, min: 101, max: 300 },
] as const;

export type PresetId = (typeof COMMISSION_PRESETS)[number]["id"];

export const OZON_TARIFF_URL =
  "https://seller-edu.ozon.ru/commissions-tariffs/legal-information/full-actual-commissions";
