/**
 * The seller's own details, entered once and shared by the document generators.
 * Kept in this browser's localStorage only; there is no server copy.
 */
export interface BusinessProfile {
  name: string;
  details: string;
  logo: string | null;
}

export const BUSINESS_PROFILE_KEY = "izn.tools:business";

type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;

const str = (v: unknown) => (typeof v === "string" ? v : "");

export function readProfile(store: Store): BusinessProfile | null {
  try {
    const p = JSON.parse(store.getItem(BUSINESS_PROFILE_KEY) ?? "null");
    if (!p || !str(p.name).trim()) return null;
    return { name: str(p.name), details: str(p.details), logo: str(p.logo) || null };
  } catch {
    return null;
  }
}

/** Returns false when the browser refuses to store (private mode, quota). */
export function writeProfile(store: Store, p: BusinessProfile): boolean {
  try {
    store.setItem(BUSINESS_PROFILE_KEY, JSON.stringify(p));
    return true;
  } catch {
    return false;
  }
}

export function clearProfile(store: Store): void {
  try {
    store.removeItem(BUSINESS_PROFILE_KEY);
  } catch {
    /* ignore */
  }
}

export const isBlank = (p: BusinessProfile) => !p.name.trim() && !p.details.trim() && !p.logo;

/** Tools without a logo field must not wipe the logo saved elsewhere. */
export function mergeProfile(prev: BusinessProfile | null, next: { name: string; details: string; logo?: string | null }): BusinessProfile {
  return { name: next.name, details: next.details, logo: next.logo === undefined ? (prev?.logo ?? null) : next.logo };
}
