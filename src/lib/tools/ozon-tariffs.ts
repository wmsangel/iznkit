/**
 * Lookups over Ozon's published tariff tables (public/data/ozon, built by
 * scripts/ozon-tariffs.py). Sellers in Russia; VAT included; logistics figures are
 * the ceiling tariffs before Ozon's reduction coefficient.
 */
export type Scheme = "fbo" | "fbs" | "rfbs";

interface Meta {
  source: string;
  file: string;
  /** date the table is in force from, per Ozon's file link */
  since: string;
  checked: string;
}

export interface CommissionTable extends Meta {
  groups: string[];
  /** [FBO ≤100, FBO ≤300, FBO >300, FBS ≤100, FBS ≤300, FBS >300, rFBS], percent */
  rates: number[][];
  /** [type name, group index, rate index] */
  types: [string, number, number][];
}

export interface Logistics extends Meta {
  volumes: string[];
  upTo: (number | null)[];
  from: string[];
  to: string[];
  /** pairs[from][to][volume] = [price ≤300, price >300], ₽ */
  pairs: ([number, number] | null)[][][];
  default: [number, number][];
}

export function commissionPct(t: CommissionTable, type: number, scheme: Scheme, price: number): number {
  const r = t.rates[t.types[type][2]];
  if (scheme === "rfbs") return r[6];
  const band = price <= 100 ? 0 : price <= 300 ? 1 : 2;
  return r[(scheme === "fbo" ? 0 : 3) + band];
}

export function volumeIndex(t: Pick<Logistics, "upTo">, litres: number): number {
  const i = t.upTo.findIndex((u) => u !== null && litres <= u);
  return i === -1 ? t.upTo.length - 1 : i;
}

/** `from`/`to` -1 = Ozon's universal tariff, used when a cluster cannot be determined. */
export function logisticsRub(t: Logistics, litres: number, from: number, to: number, price: number): number | null {
  const v = volumeIndex(t, litres);
  const cell = from < 0 || to < 0 ? t.default[v] : t.pairs[from]?.[to]?.[v];
  return cell ? cell[price <= 300 ? 0 : 1] : null;
}

/** Types whose name (or group) contains every word of the query. */
export function searchTypes(t: CommissionTable, query: string, limit = 30): number[] {
  const words = query.toLowerCase().replace(/ё/g, "е").split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const byName: number[] = [];
  const byGroup: number[] = [];
  for (let i = 0; i < t.types.length; i++) {
    const name = t.types[i][0].toLowerCase().replace(/ё/g, "е");
    if (words.every((w) => name.includes(w))) byName.push(i);
    else {
      const all = `${name} ${t.groups[t.types[i][1]].toLowerCase().replace(/ё/g, "е")}`;
      if (words.every((w) => all.includes(w))) byGroup.push(i);
    }
    if (byName.length >= limit) break;
  }
  return [...byName, ...byGroup].slice(0, limit);
}
