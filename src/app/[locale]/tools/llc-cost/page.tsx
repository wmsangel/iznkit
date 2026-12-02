import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { ToolBreadcrumbs } from "@/components/tool-breadcrumbs";
import { ToolContent } from "@/components/tool-content";
import { LlcTool } from "@/components/tools/llc-tool";
import { pageMetadata } from "@/lib/seo/metadata";
import { getToolContent } from "@/lib/seo/tool-content";
import { getTool } from "@/lib/tools/registry";
import { LLC_PUBLISHED } from "@/lib/llc/states";

const SLUG = "llc-cost";

const COPY: Record<Locale, { title: string; metaTitle: string; subtitle: string }> = {
  en: {
    title: "LLC cost by state",
    metaTitle: "LLC cost by state: filing fees, annual reports & taxes",
    subtitle:
      "What an LLC really costs in each US state — filing fee, annual report, state taxes — from official state sites, with the source and the date checked.",
  },
  ru: {
    title: "Стоимость LLC по штатам США",
    metaTitle: "Стоимость LLC по штатам США: сборы, отчёты и налоги",
    subtitle:
      "Сколько на самом деле стоит LLC в каждом штате — сбор за регистрацию, годовой отчёт, налоги штата — с официальных сайтов, с источником и датой проверки.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const seo = getToolContent(SLUG, locale);
  const base = pageMetadata({
    locale,
    path: `tools/${SLUG}`,
    title: COPY[locale].metaTitle,
    description: seo?.metaExtra ?? COPY[locale].subtitle,
  });
  // Built but not public until the data gate is passed (see LLC_PUBLISHED).
  return LLC_PUBLISHED ? base : { ...base, robots: { index: false, follow: false } };
}

export default async function LlcCostPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const entry = getTool(SLUG);
  const c = COPY[locale];

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <ToolBreadcrumbs locale={locale} slug={SLUG} />
      <h1 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight">{c.title}</h1>
      <p className="mt-2 text-lg text-[var(--muted)] max-w-2xl">{c.subtitle}</p>
      <div className="mt-10">
        <LlcTool locale={locale} />
      </div>
      {entry ? (
        <ToolContent
          locale={locale}
          slug={SLUG}
          toolTitle={c.title}
          toolBlurb={entry.tool.blurb[locale]}
          priceCents={entry.tool.priceCents}
        />
      ) : null}
    </div>
  );
}
