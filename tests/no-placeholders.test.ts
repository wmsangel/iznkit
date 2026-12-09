import { describe, expect, it } from "vitest";
import { allTools } from "@/lib/tools/registry";
import { getToolContent } from "@/lib/seo/tool-content";
import { GUIDES } from "@/lib/guides";
import { LLC_STATES, LLC_PUBLISHED, checkedOn } from "@/lib/llc/states";

// Words that must never reach visible text (owner rule 2026-12-08: no demo data or stubs).
const BANNED = /\b(todo|fixme|tbd|coming soon|placeholder|lorem ipsum|replace before launch)\b|до запуска заменить|скоро появится/i;

function strings(v: unknown, out: string[] = []): string[] {
  if (typeof v === "string") out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === "object") Object.values(v).forEach((x) => strings(x, out));
  return out;
}

describe("no placeholder text in visible content", () => {
  it("tool landing content", () => {
    const bad: string[] = [];
    for (const t of allTools()) {
      if (t.slug === "lorem-ipsum") continue; // the tool's own subject
      for (const loc of ["en", "ru"] as const) {
        const c = getToolContent(t.slug, loc);
        if (!c) continue;
        for (const s of strings(c)) if (BANNED.test(s)) bad.push(`${t.slug}/${loc}: ${s.slice(0, 60)}`);
      }
    }
    expect(bad).toEqual([]);
  });

  it("guides", () => {
    const bad: string[] = [];
    for (const g of GUIDES) for (const s of strings(g.content)) if (BANNED.test(s)) bad.push(`${g.slug}: ${s.slice(0, 60)}`);
    expect(bad).toEqual([]);
  });

  it("registry titles and blurbs", () => {
    const bad = allTools()
      .filter((t) => t.slug !== "lorem-ipsum")
      .flatMap((t) => strings([t.title, t.blurb]).filter((s) => BANNED.test(s)).map((s) => `${t.slug}: ${s}`));
    expect(bad).toEqual([]);
  });
});

describe("data pages carry a source and a check date", () => {
  it("every state with a published fee has a source link and a valid date", () => {
    expect(LLC_PUBLISHED).toBe(true);
    const bad: string[] = [];
    for (const s of LLC_STATES) {
      if (s.formation !== null && !/^https:\/\//.test(s.sources.formation ?? "")) bad.push(`${s.code}: formation without source`);
      if (s.periodic.amount !== null && !/^https:\/\//.test(s.sources.periodic ?? "")) bad.push(`${s.code}: periodic without source`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(checkedOn(s))) bad.push(`${s.code}: bad check date`);
    }
    expect(bad).toEqual([]);
  });
});

describe("free mode wording", () => {
  it("landing copy does not mention a paid unlock while downloads are free", async () => {
    const { FREE_MODE } = await import("@/lib/payments/mode");
    if (!FREE_MODE) return;
    const PAID = /one-time fee|small fee|unlock|разов(ая|ую) плат|за небольшую плату|разблокируйте/i;
    const bad: string[] = [];
    for (const t of allTools()) for (const loc of ["en", "ru"] as const) {
      const c = getToolContent(t.slug, loc);
      if (c) for (const s of strings(c)) if (PAID.test(s)) bad.push(`${t.slug}/${loc}: ${s.slice(0, 70)}`);
    }
    expect(bad).toEqual([]);
  });
});
