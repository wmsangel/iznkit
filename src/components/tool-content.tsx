import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getToolContent } from "@/lib/seo/tool-content";
import { absUrl, SITE_NAME } from "@/lib/seo/site";
import { sections, getTool } from "@/lib/tools/registry";
import { FREE_MODE } from "@/lib/payments/mode";
import { offersFor } from "@/lib/affiliates";
import { AffiliateSlot } from "@/components/affiliate-slot";
import { TrackedLink } from "@/components/tracked-link";
import { getGuideForTool } from "@/lib/guides";
import { isLocalTool } from "@/lib/tools/local";
import { getToolExample } from "@/lib/seo/tool-examples";

interface Props {
  locale: Locale;
  slug: string;
  toolTitle: string;
  toolBlurb: string;
  priceCents: number;
}

/**
 * Crawlable long-form content + structured data for a tool page, plus a
 * contextual "You may like" partner block. Renders if there's SEO content
 * and/or affiliate offers for the tool.
 */
export function ToolContent({
  locale,
  slug,
  toolTitle,
  toolBlurb,
  priceCents,
}: Props) {
  const content = getToolContent(slug, locale);
  const dict = getDictionary(locale);
  const category = getTool(slug)?.tool.affiliate;
  const hasAffiliate = offersFor(category).length > 0;
  const guide = getGuideForTool(slug);
  const showTrust = isLocalTool(slug);
  const example = getToolExample(slug, locale);
  if (!content && !hasAffiliate && !guide && !showTrust) return null;

  const url = absUrl(locale, `tools/${slug}`);

  const jsonLd = content
    ? [
        {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: toolTitle,
          description: toolBlurb,
          url,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          offers: {
            "@type": "Offer",
            price: FREE_MODE ? "0.00" : (priceCents / 100).toFixed(2),
            priceCurrency: "USD",
          },
          publisher: { "@type": "Organization", name: SITE_NAME },
        },
        {
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: toolTitle,
          step: content.steps.map((text, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            text,
          })),
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: content.faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      ]
    : null;

  return (
    <section className="mt-16">
      {showTrust ? (
        <p className="mb-10 flex items-center gap-2 text-sm text-[var(--muted)] max-w-3xl rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3">
          <span aria-hidden className="text-[var(--accent)]">🔒</span>
          <span>{dict.content.trustLine}</span>
        </p>
      ) : null}
      {guide ? (
        <TrackedLink
          href={`/${locale}/guides/${guide.slug}`}
          event="guide_click"
          params={{ from: slug, to: guide.slug }}
          className="card card-hover rounded-xl px-4 py-3 mb-10 flex items-center gap-3 max-w-3xl group"
        >
          <span className="text-lg">📖</span>
          <span className="flex-1 min-w-0">
            <span className="block text-xs uppercase tracking-wide text-[var(--muted)]">
              {dict.nav.guides}
            </span>
            <span className="block font-medium truncate group-hover:text-[var(--accent)] transition-colors">
              {guide.content[locale].title}
            </span>
          </span>
          <span className="text-[var(--accent)] shrink-0">→</span>
        </TrackedLink>
      ) : null}
      {content ? (
        <div className="max-w-3xl">
          {jsonLd ? (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
          ) : null}

          <p className="text-[var(--muted)] leading-relaxed">{content.intro}</p>

          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {content.benefits.map((b) => (
              <li key={b} className="flex gap-2 text-sm">
                <span className="text-[var(--accent)] mt-0.5">✓</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-12 text-xl font-semibold">{dict.content.useCases}</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {content.useCases.map((u) => (
              <li
                key={u}
                className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--muted)]"
              >
                {u}
              </li>
            ))}
          </ul>

          <h2 className="mt-12 text-xl font-semibold">{dict.content.howItWorks}</h2>
          <ol className="mt-4 space-y-3">
            {content.steps.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex-none w-6 h-6 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] text-xs font-bold grid place-items-center">
                  {i + 1}
                </span>
                <span className="text-[var(--muted)]">{step}</span>
              </li>
            ))}
          </ol>

          {content.guide ? (
            <div id="how-to" className="mt-12">
              <h2 className="text-xl font-semibold">{content.guide.title}</h2>
              <p className="mt-3 text-[var(--muted)] leading-relaxed">{content.guide.intro}</p>
              {content.guide.blocks.map((block) => (
                <div key={block.h} className="mt-5">
                  <h3 className="font-semibold">{block.h}</h3>
                  <ul className="mt-2 list-disc pl-5 space-y-1 text-sm text-[var(--muted)]">
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <TrackedLink
                href="#"
                event="cta_click"
                params={{ item: slug, placement: "gmail_howto" }}
                className="btn-primary mt-5 inline-flex rounded-lg px-5 py-2.5 text-sm font-medium"
              >
                {content.guide.cta} ↑
              </TrackedLink>
              <p className="mt-3 text-xs text-[var(--muted)]">
                <a href={content.guide.sourceUrl} target="_blank" rel="noopener" className="underline">
                  {content.guide.sourceNote}
                </a>
              </p>
            </div>
          ) : null}

          {example ? (
            <div id="example" className="mt-12">
              <h2 className="text-xl font-semibold">{example.title}</h2>
              <p className="mt-3 text-[var(--muted)] leading-relaxed">{example.intro}</p>
              <dl className="mt-4 grid gap-x-8 gap-y-1 sm:grid-cols-2 text-sm">
                {example.inputs.map((i) => (
                  <div key={i.label} className="flex justify-between gap-4 border-b border-[var(--border)] py-1.5">
                    <dt className="text-[var(--muted)]">{i.label}</dt>
                    <dd className="font-medium tabular-nums">{i.value}</dd>
                  </div>
                ))}
              </dl>
              <ol className="mt-5 space-y-2 text-sm">
                {example.steps.map((st, i) => (
                  <li key={st.label} className="flex justify-between gap-4 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2">
                    <span className="text-[var(--muted)]">{i + 1}. {st.label}</span>
                    <span className="font-medium tabular-nums">{st.value}</span>
                  </li>
                ))}
                <li className="flex justify-between gap-4 rounded-lg border border-[var(--accent)] px-3 py-2 font-semibold">
                  <span>{example.result.label}</span>
                  <span className="tabular-nums">{example.result.value}</span>
                </li>
              </ol>
              <p className="mt-3 text-sm text-[var(--muted)] leading-relaxed">{example.note}</p>
            </div>
          ) : null}

          {content.sources ? (
            <div id="sources" className="mt-12 rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 text-sm">
              <h2 className="text-base font-semibold">{content.sources.title}</h2>
              <p className="mt-1 text-[var(--muted)]">
                {content.sources.country} · {content.sources.checked}
              </p>
              <ul className="mt-2 list-disc pl-5 space-y-1">
                {content.sources.links.map((l) => (
                  <li key={l.url}>
                    <a href={l.url} target="_blank" rel="noopener nofollow" className="underline text-[var(--muted)]">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[var(--muted)]">{content.sources.note}</p>
            </div>
          ) : null}

          <h2 className="mt-12 text-xl font-semibold">{dict.content.faq}</h2>
          <div className="mt-4 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {content.faq.map((f) => (
              <details key={f.q} className="group py-3">
                <summary className="cursor-pointer font-medium list-none flex justify-between items-center">
                  {f.q}
                  <span className="text-[var(--muted)] group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      ) : null}

      <AffiliateSlot
        locale={locale}
        category={category}
        tool={slug}
        labels={{
          youMayLike: dict.content.youMayLike,
          partnerNote: dict.content.partnerNote,
          partnerLink: dict.content.partnerLink,
        }}
      />

      <RelatedTools locale={locale} currentSlug={slug} />
    </section>
  );
}

function RelatedTools({
  locale,
  currentSlug,
}: {
  locale: Locale;
  currentSlug: string;
}) {
  const dict = getDictionary(locale);
  // Prefer live tools from the SAME category first — contextual internal links
  // reinforce the topical cluster (e.g. marketplace tools link to each other),
  // then backfill with popular live tools from other categories to reach six.
  const currentSection = sections.find((s) =>
    s.tools.some((t) => t.slug === currentSlug),
  );
  const sameCategory = (currentSection?.tools ?? []).filter(
    (t) => t.slug !== currentSlug && t.status === "live",
  );
  const elsewhere = sections
    .filter((s) => s !== currentSection)
    .flatMap((s) => s.tools)
    .filter((t) => t.status === "live")
    .sort((a, b) => Number(Boolean(b.popular)) - Number(Boolean(a.popular)));
  const others = [...sameCategory, ...elsewhere].slice(0, 6);
  if (others.length === 0) return null;

  return (
    <div className="mt-12 max-w-3xl">
      <h2 className="text-xl font-semibold">{dict.content.related}</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {others.map((tool) => {
          const live = tool.status === "live";
          const card = (
            <div
              className={`h-full rounded-xl border border-[var(--border)] bg-[var(--card)] p-3 ${
                live ? "hover:border-[var(--accent)]" : "opacity-60"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-sm">{tool.title[locale]}</span>
                {!live ? (
                  <span className="text-[10px] uppercase rounded-full bg-[var(--border)] text-[var(--muted)] px-2 py-0.5">
                    {dict.home.soon}
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-xs text-[var(--muted)]">{tool.blurb[locale]}</p>
            </div>
          );
          return live ? (
            <TrackedLink
              key={tool.slug}
              href={`/${locale}/tools/${tool.slug}`}
              event="related_click"
              params={{ from: currentSlug, to: tool.slug }}
            >
              {card}
            </TrackedLink>
          ) : (
            <div key={tool.slug}>{card}</div>
          );
        })}
      </div>
    </div>
  );
}
