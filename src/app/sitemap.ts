import { NOINDEX_TOOLS } from "@/lib/seo/metadata";
import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { sections } from "@/lib/tools/registry";
import { absUrl, languageAlternates } from "@/lib/seo/site";
import { DONATE } from "@/lib/donate";
import { GUIDES } from "@/lib/guides";

// Stable content-baseline date for pages without their own `updated` (tools, hubs,
// static, home). Using a constant — not `new Date()` — keeps lastmod steady across
// deploys, so Google keeps trusting it. Bump it when you do a real content pass.
// Guides carry their own `updated` date and are unaffected.
const CONTENT_UPDATED = new Date("2026-10-16T00:00:00Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const lastModified = CONTENT_UPDATED;

  // Home page, one entry per locale, cross-linked with hreflang alternates.
  for (const locale of locales) {
    entries.push({
      url: absUrl(locale),
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: languageAlternates() },
    });
  }

  // Donate + static info/legal pages.
  const staticPaths = [DONATE.path, "about", "contact", "projects", "privacy", "terms", "disclosure", "guides", "tools"];
  for (const path of staticPaths) {
    for (const locale of locales) {
      entries.push({
        url: absUrl(locale, path),
        lastModified,
        changeFrequency: path === "tools" ? "weekly" : "yearly",
        priority: path === "tools" ? 0.8 : path === "projects" || path === "about" ? 0.5 : 0.3,
        alternates: { languages: languageAlternates(path) },
      });
    }
  }

  // Guides — use each guide's own `updated` date so lastmod reflects real
  // freshness (a re-crawl signal), not just the build time.
  for (const guide of GUIDES) {
    const path = `guides/${guide.slug}`;
    const updated = new Date(guide.updated);
    const guideModified = Number.isNaN(updated.getTime()) ? lastModified : updated;
    for (const locale of locales) {
      entries.push({
        url: absUrl(locale, path),
        lastModified: guideModified,
        changeFrequency: "monthly",
        priority: 0.6,
        alternates: { languages: languageAlternates(path) },
      });
    }
  }

  // Tool category hubs.
  for (const section of sections) {
    const path = `tools/${section.id}`;
    for (const locale of locales) {
      entries.push({
        url: absUrl(locale, path),
        lastModified,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: { languages: languageAlternates(path) },
      });
    }
  }

  // Live tools.
  for (const section of sections) {
    for (const tool of section.tools) {
      if (tool.status !== "live" || NOINDEX_TOOLS.has(tool.slug)) continue;
      const path = `tools/${tool.slug}`;
      for (const locale of locales) {
        entries.push({
          url: absUrl(locale, path),
          lastModified,
          changeFrequency: "monthly",
          priority: 0.8,
          alternates: { languages: languageAlternates(path) },
        });
      }
    }
  }

  return entries;
}
