import { afterEach, describe, expect, it, vi } from "vitest";
import { track } from "@/lib/analytics";

describe("analytics normalize via track", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  function stubClient() {
    const gtag = vi.fn();
    const iznTrack = vi.fn();
    vi.stubGlobal("window", { gtag, iznTrack });
    return { gtag, iznTrack };
  }

  it("maps tool_use copy/download/share to wire events", () => {
    const { gtag } = stubClient();
    track("tool_use", { tool: "invoice", action: "copy" });
    track("tool_use", { tool: "invoice", action: "download" });
    track("tool_use", { tool: "invoice", action: "share" });
    expect(gtag).toHaveBeenNthCalledWith(1, "event", "copy_click", { item: "invoice" });
    expect(gtag).toHaveBeenNthCalledWith(2, "event", "download", { item: "invoice" });
    expect(gtag).toHaveBeenNthCalledWith(3, "event", "share_click", { item: "invoice" });
  });

  it("affiliate_click keeps item, placement, network", () => {
    const { gtag, iznTrack } = stubClient();
    track("affiliate_click", { item: "nordpass", placement: "invoice", network: "admitad" });
    expect(gtag).toHaveBeenCalledWith("event", "affiliate_click", {
      item: "nordpass",
      placement: "invoice",
      network: "admitad",
    });
    expect(iznTrack).toHaveBeenCalledWith("affiliate_click", expect.objectContaining({ item: "nordpass" }));
  });

  it("site_search becomes search with only len/results/kind (no query text)", () => {
    const { gtag } = stubClient();
    track("site_search", {
      len: 4,
      results: 2,
      kind: "tool",
      query: "secret-user-query",
      q: "also-secret",
      term: "nope",
    });
    const [, event, params] = gtag.mock.calls[0];
    expect(event).toBe("search");
    expect(params).toEqual({ len: 4, results: 2, kind: "tool" });
    expect(JSON.stringify(params)).not.toMatch(/secret|query|nope/i);
  });

  it("track is a no-op on the server (no window)", () => {
    // vitest node env: window undefined
    expect(() => track("tool_use", { tool: "x", action: "download" })).not.toThrow();
  });

  it("copies tool into item for events sent under their wire names", () => {
    const { gtag } = stubClient();
    track("tool_opened", { tool: "invoice" });
    expect(gtag).toHaveBeenCalledWith("event", "tool_opened", { tool: "invoice", item: "invoice" });
  });
});
