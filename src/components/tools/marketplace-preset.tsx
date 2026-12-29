"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import { track } from "@/lib/analytics";
import { COMMISSION_PRESETS, OZON_TARIFF_URL, type PresetId } from "@/lib/tools/marketplace-math";

const TEXT = {
  en: {
    label: "Commission rate",
    manual: "My own rate (from the seller account)",
    "ozon-100": "Ozon, Russia: goods up to 100 ₽ — 17%",
    "ozon-300": "Ozon, Russia: goods 101–300 ₽ — 23%",
    source: "Ozon seller help, FBO and FBS, most categories, in force from 16 December 2026, checked 29 December 2026",
    out: "The sell price is outside this rate's price band.",
    other: "Other Ozon category rates are in downloadable tables and Wildberries rates need a seller sign-in, so enter yours by hand.",
  },
  ru: {
    label: "Ставка комиссии",
    manual: "Своя ставка (из кабинета продавца)",
    "ozon-100": "Ozon, Россия: товар до 100 ₽ — 17%",
    "ozon-300": "Ozon, Россия: товар 101–300 ₽ — 23%",
    source: "Справка продавца Ozon, FBO и FBS, большинство категорий, действует с 16.12.2026, проверено 29.12.2026",
    out: "Цена продажи вне диапазона этой ставки.",
    other: "Остальные ставки Ozon по категориям лежат в скачиваемых таблицах, а ставки Wildberries — за входом в кабинет: введите свою вручную.",
  },
} as const;

export function MarketplacePreset({
  locale,
  tool,
  price,
  commissionPct,
  onPick,
}: {
  locale: Locale;
  tool: string;
  price: number;
  commissionPct: number;
  onPick: (pct: number) => void;
}) {
  const t = TEXT[locale];
  const [picked, setPicked] = useState<PresetId | null>(null);
  // Only an explicit choice counts, and editing the number turns it back into the seller's own rate.
  const preset = COMMISSION_PRESETS.find((p) => p.id === picked && p.pct === commissionPct);
  const outside = preset && Number.isFinite(price) && (price < preset.min || price > preset.max);

  return (
    <div>
      <label className="block text-xs font-medium text-[var(--muted)] mb-1">{t.label}</label>
      <select
        className="w-full rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]"
        value={preset?.id ?? "manual"}
        onChange={(e) => {
          const p = COMMISSION_PRESETS.find((x) => x.id === (e.target.value as PresetId));
          setPicked(p?.id ?? null);
          if (!p) return;
          onPick(p.pct);
          track("tool_use", { tool, action: "preset" });
        }}
      >
        <option value="manual">{t.manual}</option>
        {COMMISSION_PRESETS.map((p) => (
          <option key={p.id} value={p.id}>
            {t[p.id]}
          </option>
        ))}
      </select>
      <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">
        {preset ? (
          <a href={OZON_TARIFF_URL} target="_blank" rel="noopener nofollow" className="underline">
            {t.source}
          </a>
        ) : (
          t.other
        )}
      </p>
      {outside ? <p className="mt-1 text-xs text-red-500">{t.out}</p> : null}
    </div>
  );
}
