import { describe, expect, it } from "vitest";
import { clearProfile, isBlank, mergeProfile, readProfile, writeProfile, BUSINESS_PROFILE_KEY } from "@/lib/tools/business-profile";

function store() {
  const m = new Map<string, string>();
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
  };
}

describe("business profile", () => {
  it("round-trips and forgets", () => {
    const s = store();
    expect(readProfile(s)).toBeNull();
    expect(writeProfile(s, { name: "Acme", details: "1 Main St", logo: null })).toBe(true);
    expect(readProfile(s)).toEqual({ name: "Acme", details: "1 Main St", logo: null });
    clearProfile(s);
    expect(readProfile(s)).toBeNull();
  });
  it("ignores broken or nameless data", () => {
    const s = store();
    s.setItem(BUSINESS_PROFILE_KEY, "{oops");
    expect(readProfile(s)).toBeNull();
    s.setItem(BUSINESS_PROFILE_KEY, JSON.stringify({ name: "  " }));
    expect(readProfile(s)).toBeNull();
  });
  it("keeps the saved logo when a tool has no logo field", () => {
    const prev = { name: "A", details: "", logo: "data:image/png;base64,x" };
    expect(mergeProfile(prev, { name: "B", details: "d" }).logo).toBe(prev.logo);
    expect(mergeProfile(prev, { name: "B", details: "d", logo: null }).logo).toBeNull();
    expect(isBlank({ name: " ", details: "", logo: null })).toBe(true);
  });
});
