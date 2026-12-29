import { describe, expect, it } from "vitest";
import { parseFood, perServing, searchFoods, sumRecipe, type RawFood, per100gOfRecipe } from "@/lib/nutrition/fdc";

// Test fixtures: hand-written shapes of the FDC search response, not real foods.
const a: RawFood = {
  fdcId: 1,
  description: "fixture A",
  dataType: "Foundation",
  foodNutrients: [
    { nutrientId: 2047, value: 100 },
    { nutrientId: 1003, value: 10 },
    { nutrientId: 1093, value: 0 },
  ],
};
const b: RawFood = {
  fdcId: 2,
  description: "fixture B",
  dataType: "SR Legacy",
  foodNutrients: [{ nutrientId: 1008, value: 200 }, { nutrientId: 1003, value: 4 }],
};

describe("FDC data layer", () => {
  it("maps nutrient ids and keeps absent values null", () => {
    const f = parseFood(a);
    expect(f.per100g.energy).toBe(100);
    expect(f.per100g.sodium).toBe(0);
    expect(f.per100g.addedSugars).toBeNull();
  });

  it("sums by grams, reports gaps and divides into servings", () => {
    const t = sumRecipe([
      { food: parseFood(a), grams: 50 },
      { food: parseFood(b), grams: 200 },
    ]);
    expect(t.grams).toBe(250);
    expect(t.values.energy).toBe(450);
    expect(t.values.protein).toBe(13);
    expect(t.values.sodium).toBe(0);
    expect(t.missing.sodium).toEqual(["fixture B"]);
    expect(t.values.iron).toBeNull();
    expect(perServing(t, 5).energy).toBe(90);
    expect(() => perServing(t, 0)).toThrow();
  });

  it("sends the key in a header, not in the URL", async () => {
    let seenUrl = "";
    let seenKey: string | null = null;
    const fake = (async (u: URL, init: RequestInit) => {
      seenUrl = u.toString();
      seenKey = (init.headers as Record<string, string>)["X-Api-Key"];
      return new Response(JSON.stringify({ foods: [a] }));
    }) as unknown as typeof fetch;
    const r = await searchFoods("oats", "k123", fake);
    expect(r[0].fdcId).toBe(1);
    expect(seenKey).toBe("k123");
    expect(seenUrl).not.toContain("k123");
    await expect(searchFoods("oats", "", fake)).rejects.toThrow();
  });
});

describe("per 100 g of a recipe", () => {
  it("rescales totals and keeps unknown nutrients unknown", () => {
    const food = parseFood({ fdcId: 1, description: "x", dataType: "SR Legacy", foodNutrients: [{ nutrientId: 1003, value: 10 }] });
    const r = per100gOfRecipe(sumRecipe([{ food, grams: 250 }]));
    expect(r.protein).toBeCloseTo(10);
    expect(r.fat).toBeNull();
    expect(() => per100gOfRecipe(sumRecipe([]))).toThrow();
  });
});
