/**
 * Thin wrapper over gtag for custom GA4 events. Safe to call anywhere: it no-ops
 * on the server and when the tag hasn't loaded (ad-blocked, etc.). GA4 attaches
 * page_location automatically, so events are attributable to the current page.
 *
 * Call sites keep their readable local names (track("tool_use", { tool, action })).
 * `normalize()` maps them onto the NETWORK-WIDE event convention before they hit
 * GA4, so every custom event carries a mandatory `item` (what exactly happened)
 * plus optional `placement` / `action` / `platform` / `value`. Register those five
 * as event-scoped custom dimensions in GA4 to see the breakdown in reports.
 *
 * Wire events (what GA4 receives): tool_used · copy_click · download · share_click
 * · search · affiliate_click · cta_click · outbound_click.
 */
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

type Params = Record<string, unknown>;

function str(v: unknown): string | undefined {
  return v == null || v === "" ? undefined : String(v);
}

/** Map a call site's event+params onto the network convention. */
function normalize(event: string, p: Params): { event: string; params: Params } {
  const out: Params = {};
  const set = (k: string, v: unknown) => {
    const s = str(v);
    if (s !== undefined) out[k] = s;
  };

  switch (event) {
    case "tool_use": {
      set("item", p.tool);
      const action = str(p.action);
      if (action === "copy") return { event: "copy_click", params: out };
      if (action === "download") return { event: "download", params: out };
      if (action === "share") return { event: "share_click", params: out };
      if (action) out.action = action; // calculate, etc.
      return { event: "tool_used", params: out };
    }
    case "affiliate_click":
      set("item", p.partner ?? p.item);
      set("placement", p.slot ?? p.placement);
      set("platform", p.platform);
      set("network", p.network);
      return { event: "affiliate_click", params: out };
    case "amazon_click":
      set("item", p.book);
      set("placement", p.guide ? `guide:${str(p.guide)}` : undefined);
      out.platform = "amazon";
      return { event: "affiliate_click", params: out };
    case "site_search":
      // No query text (network standard): length, results, kind only.
      if (p.len != null) out.len = p.len;
      if (p.results != null) out.results = p.results;
      set("kind", p.kind);
      return { event: "search", params: out };
    case "outbound_click":
      set("item", p.to);
      set("placement", p.where);
      return { event: "outbound_click", params: out };
    case "guide_click":
      set("item", `guide:${str(p.to)}`);
      set("placement", p.from);
      return { event: "cta_click", params: out };
    case "related_click":
      set("item", `related:${str(p.to)}`);
      set("placement", p.from);
      return { event: "cta_click", params: out };
    case "featured_click":
      set("item", `featured:${str(p.href)}`);
      return { event: "cta_click", params: out };
    case "fab_action":
      set("item", `fab:${str(p.action)}`);
      return { event: "cta_click", params: out };
    case "donate_share":
      set("item", p.where ? `donate:${str(p.where)}` : "donate");
      return { event: "share_click", params: out };
    case "copy_password":
      out.item = "password";
      if (p.length != null) out.value = p.length;
      return { event: "copy_click", params: out };
    case "copy_donate_address":
      set("item", `donate:${str(p.network)}`);
      return { event: "copy_click", params: out };
    case "download_pdf":
      // Click on the shared "Download PDF" button = intent, NOT a finished download
      // (each tool reports its own `download` on success). Sent as cta_click so it
      // is not double-counted as a download, and attributed to the tool page.
      set("item", p.tool ?? "pdf");
      out.placement = `download_button_${str(p.mode) ?? "free"}`;
      return { event: "cta_click", params: out };
    default:
      // Already a convention event — pass through. GA4 has `item` registered as
      // the dimension, not `tool`, so copy it or reports show "(not set)".
      return { event, params: p.tool && !p.item ? { ...p, item: p.tool } : p };
  }
}

export function track(event: string, params?: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  const n = normalize(event, params ?? {});
  window.gtag?.("event", n.event, n.params);
  // Cookieless network beacon (izn-beacon) — same event in both places. The queue
  // branch is required: tool_opened fires at hydration, before b.js loads, and
  // without the queue it is lost (README, izntools 17.11).
  const w = window as unknown as {
    iznTrack?: (event: string, params?: Record<string, unknown>) => void;
    iznTrackQ?: unknown[][];
  };
  if (w.iznTrack) w.iznTrack(n.event, n.params);
  else (w.iznTrackQ = w.iznTrackQ || []).push([n.event, n.params]);
}
