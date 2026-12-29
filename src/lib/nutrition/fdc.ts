/**
 * USDA FoodData Central data layer (N1). Server-side only: the key comes from
 * FDC_API_KEY and must never reach the browser.
 *
 * FDC reports nutrient values per 100 g for Foundation and SR Legacy foods. A
 * nutrient that is absent stays `null` — it is never treated as zero, and the
 * totals say which ingredients lacked it.
 */

export const NUTRIENTS = {
  /** kcal; Foundation foods often carry only the Atwater variants. */
  energy: [1008, 2048, 2047],
  fat: [1004],
  saturatedFat: [1258],
  transFat: [1257],
  cholesterol: [1253],
  sodium: [1093],
  carbohydrate: [1005],
  fiber: [1079],
  totalSugars: [2000, 1063],
  addedSugars: [1235],
  protein: [1003],
  vitaminD: [1114],
  calcium: [1087],
  iron: [1089],
  potassium: [1092],
} as const;

export type NutrientKey = keyof typeof NUTRIENTS;
export type NutrientValues = Record<NutrientKey, number | null>;

export interface FdcFood {
  fdcId: number;
  description: string;
  dataType: string;
  per100g: NutrientValues;
}

interface RawNutrient {
  nutrientId?: number;
  value?: number;
}
export interface RawFood {
  fdcId: number;
  description: string;
  dataType: string;
  foodNutrients?: RawNutrient[];
}

const KEYS = Object.keys(NUTRIENTS) as NutrientKey[];

export function parseFood(raw: RawFood): FdcFood {
  const byId = new Map<number, number>();
  for (const n of raw.foodNutrients ?? []) {
    if (typeof n.nutrientId === "number" && typeof n.value === "number" && Number.isFinite(n.value)) {
      byId.set(n.nutrientId, n.value);
    }
  }
  const per100g = {} as NutrientValues;
  for (const k of KEYS) {
    const id = NUTRIENTS[k].find((i) => byId.has(i));
    per100g[k] = id === undefined ? null : byId.get(id)!;
  }
  return { fdcId: raw.fdcId, description: raw.description, dataType: raw.dataType, per100g };
}

export async function searchFoods(
  query: string,
  apiKey: string,
  fetchImpl: typeof fetch = fetch,
): Promise<FdcFood[]> {
  if (!apiKey) throw new Error("FDC_API_KEY is not set");
  const q = query.trim().slice(0, 100);
  if (!q) return [];
  const url = new URL("https://api.nal.usda.gov/fdc/v1/foods/search");
  url.searchParams.set("query", q);
  url.searchParams.set("dataType", "Foundation,SR Legacy");
  url.searchParams.set("pageSize", "10");
  // The key goes in a header so it never appears in logged URLs.
  const res = await fetchImpl(url, { headers: { "X-Api-Key": apiKey } });
  if (!res.ok) throw new Error(`FoodData Central error ${res.status}`);
  const data = (await res.json()) as { foods?: RawFood[] };
  return (data.foods ?? []).map(parseFood);
}

export interface Ingredient {
  food: FdcFood;
  grams: number;
}

export interface Totals {
  grams: number;
  values: NutrientValues;
  /** Nutrient -> descriptions of ingredients that have no value for it. */
  missing: Partial<Record<NutrientKey, string[]>>;
}

/** Recipe totals. A nutrient missing in any ingredient is reported; the sum is then a lower bound. */
export function sumRecipe(items: Ingredient[]): Totals {
  const values = {} as NutrientValues;
  const missing: Totals["missing"] = {};
  let grams = 0;
  for (const it of items) if (it.grams > 0) grams += it.grams;
  for (const k of KEYS) {
    let sum: number | null = null;
    for (const it of items) {
      if (!(it.grams > 0)) continue;
      const v = it.food.per100g[k];
      if (v === null) (missing[k] ??= []).push(it.food.description);
      else sum = (sum ?? 0) + (v * it.grams) / 100;
    }
    values[k] = sum;
  }
  return { grams, values, missing };
}

export function perServing(t: Totals, servings: number): NutrientValues {
  if (!(servings > 0)) throw new Error("servings must be positive");
  const out = {} as NutrientValues;
  for (const k of KEYS) out[k] = t.values[k] === null ? null : t.values[k]! / servings;
  return out;
}

/** The same totals per 100 g of the raw ingredients (cooking loss is not modelled). */
export function per100gOfRecipe(t: Totals): NutrientValues {
  if (!(t.grams > 0)) throw new Error("recipe has no weight");
  const out = {} as NutrientValues;
  for (const k of KEYS) out[k] = t.values[k] === null ? null : (t.values[k]! * 100) / t.grams;
  return out;
}
