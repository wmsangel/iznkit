import { describe, expect, it, vi, afterEach } from "vitest";
import { GO_TOKEN_TTL_S, goSig, goTokenValid, goUrl } from "@/lib/affiliates/gotoken";

describe("gotoken", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("goSig is deterministic for the same inputs", () => {
    expect(goSig("nordpass", "invoice", "abc", "q")).toBe(goSig("nordpass", "invoice", "abc", "q"));
  });

  it("goSig changes when id, slug, query, or time changes", () => {
    const base = goSig("nordpass", "invoice", "abc", "");
    expect(goSig("adguard", "invoice", "abc", "")).not.toBe(base);
    expect(goSig("nordpass", "quote", "abc", "")).not.toBe(base);
    expect(goSig("nordpass", "invoice", "abd", "")).not.toBe(base);
    expect(goSig("nordpass", "invoice", "abc", "books")).not.toBe(base);
  });

  it("goTokenValid accepts a freshly minted token", () => {
    const now = 1_700_000_000_000;
    const url = goUrl("nordpass", "invoice", undefined, now);
    const u = new URL(url, "https://iznkit.com");
    expect(
      goTokenValid("nordpass", "invoice", "", u.searchParams.get("t"), u.searchParams.get("k"), now),
    ).toBe(true);
  });

  it("goTokenValid rejects an expired token (past TTL)", () => {
    const now = 1_700_000_000_000;
    const url = goUrl("nordpass", "invoice", undefined, now);
    const u = new URL(url, "https://iznkit.com");
    const later = now + (GO_TOKEN_TTL_S + 1) * 1000;
    expect(
      goTokenValid("nordpass", "invoice", "", u.searchParams.get("t"), u.searchParams.get("k"), later),
    ).toBe(false);
  });

  it("goTokenValid rejects forged, empty, and malformed tokens", () => {
    const now = 1_700_000_000_000;
    const t = Math.floor(now / 1000).toString(36);
    expect(goTokenValid("nordpass", "invoice", "", t, "deadbeef", now)).toBe(false);
    expect(goTokenValid("nordpass", "invoice", "", null, null, now)).toBe(false);
    expect(goTokenValid("nordpass", "invoice", "", "", "", now)).toBe(false);
    expect(goTokenValid("nordpass", "invoice", "", "!!!", "abc", now)).toBe(false);
    expect(goTokenValid("nordpass", "invoice", "", t + "ZZ", goSig("nordpass", "invoice", t + "ZZ", ""), now)).toBe(
      false,
    );
  });

  it("goTokenValid works with fake timers at click time", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-04T12:00:00Z"));
    const url = goUrl("envato", "color-palette");
    const u = new URL(url, "https://iznkit.com");
    expect(goTokenValid("envato", "color-palette", "", u.searchParams.get("t"), u.searchParams.get("k"))).toBe(
      true,
    );
  });
});
