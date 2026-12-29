"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import { track } from "@/lib/analytics";
import {
  commissionPct as rateFor,
  logisticsRub,
  searchTypes,
  type CommissionTable,
  type Logistics,
  type Scheme,
} from "@/lib/tools/ozon-tariffs";

const TEXT = {
  en: {
    open: "Fill in Ozon tariffs (Russia)",
    manual: "Or type your own rate and logistics below. Wildberries rates need a seller sign-in, so enter them by hand.",
    loading: "Loading Ozon tables…",
    failed: "Could not load the tables. Try again.",
    search: "Product type (in Russian, as Ozon names it)",
    searchPh: "e.g. чехол для смартфона",
    none: "Nothing found. Try one word.",
    pick: "Choose the type",
    scheme: "Scheme",
    litres: "Volume, litres",
    from: "Shipping cluster",
    to: "Delivery cluster",
    any: "Not known (universal tariff)",
    commission: "Commission",
    logistics: "Logistics up to",
    noTariff: "Ozon's table has no tariff for this pair.",
    apply: "Put into the calculation",
    applied: "In the calculation",
    note: "Sellers in Russia. Price band follows the sell price; if the price moves to another band, apply again. Logistics is the ceiling tariff before Ozon's reduction coefficient; return logistics is the same tariff. FBS shipment handling (10 ₽ at a partner point) goes into other costs. For rFBS only the commission is filled.",
    sourceC: "Ozon commission table, in force from 7 October 2026",
    sourceL: "Ozon logistics table, in force from 24 December 2026",
    checked: "checked 29 December 2026",
  },
  ru: {
    open: "Подставить тарифы Ozon (Россия)",
    manual: "Или впишите свою ставку и логистику ниже. Ставки Wildberries видны только после входа в кабинет — вводите вручную.",
    loading: "Загружаю таблицы Ozon…",
    failed: "Не удалось загрузить таблицы. Попробуйте ещё раз.",
    search: "Тип товара (как называет Ozon)",
    searchPh: "например, чехол для смартфона",
    none: "Ничего не найдено. Попробуйте одно слово.",
    pick: "Выберите тип",
    scheme: "Схема",
    litres: "Объём, литры",
    from: "Кластер отправки",
    to: "Кластер доставки",
    any: "Неизвестен (универсальный тариф)",
    commission: "Комиссия",
    logistics: "Логистика до",
    noTariff: "В таблице Ozon нет тарифа для этой пары.",
    apply: "Подставить в расчёт",
    applied: "Подставлено в расчёт",
    note: "Для продавцов из России. Ценовой диапазон берётся по цене продажи: если цена перешла в другой диапазон, подставьте ещё раз. Логистика — предельный тариф до коэффициента снижения Ozon; обратная логистика — тот же тариф. Обработку отправления FBS (10 ₽ в партнёрском пункте) впишите в прочие расходы. Для rFBS подставляется только комиссия.",
    sourceC: "Таблица комиссий Ozon, действует с 07.10.2026",
    sourceL: "Таблица логистики Ozon, действует с 24.12.2026",
    checked: "проверено 29.12.2026",
  },
} as const;

export interface OzonValues {
  commissionPct: number;
  logistics?: number;
  returnLogistics?: number;
}

export function OzonPicker({
  locale,
  tool,
  price,
  current,
  onApply,
}: {
  locale: Locale;
  tool: string;
  price: number;
  current: OzonValues;
  onApply: (v: OzonValues) => void;
}) {
  const t = TEXT[locale];
  const [data, setData] = useState<{ c: CommissionTable; l: Logistics } | null>(null);
  const [state, setState] = useState<"closed" | "loading" | "failed">("closed");
  const [query, setQuery] = useState("");
  const [type, setType] = useState<number | null>(null);
  const [scheme, setScheme] = useState<Scheme>("fbo");
  const [litres, setLitres] = useState(1);
  const [from, setFrom] = useState(-1);
  const [to, setTo] = useState(-1);

  async function open() {
    setState("loading");
    try {
      const get = async (name: string) => {
        const res = await fetch(`/data/ozon/${name}.json`);
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      };
      const [c, l] = await Promise.all([get("commission"), get("logistics")]);
      setData({ c, l });
    } catch {
      setState("failed");
    }
  }

  const cls =
    "w-full rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]";
  const label = "block text-xs font-medium text-[var(--muted)] mb-1";
  const btn = "rounded-md border border-[var(--border)] px-3 py-1.5 text-sm font-medium hover:border-[var(--accent)]";

  if (!data) {
    return (
      <div>
        <button type="button" className={btn} onClick={open} disabled={state === "loading"}>
          {state === "loading" ? t.loading : t.open}
        </button>
        {state === "failed" ? <p className="mt-1 text-xs text-red-500">{t.failed}</p> : null}
        <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">{t.manual}</p>
      </div>
    );
  }

  const found = searchTypes(data.c, query);
  const options = type !== null && !found.includes(type) ? [type, ...found] : found;
  const pct = type === null ? null : rateFor(data.c, type, scheme, Number.isFinite(price) ? price : 301);
  const rub = scheme === "rfbs" ? null : logisticsRub(data.l, litres, from, to, Number.isFinite(price) ? price : 301);
  const next: OzonValues | null =
    pct === null ? null : { commissionPct: pct, ...(rub === null ? {} : { logistics: rub, returnLogistics: rub }) };
  const same =
    !!next &&
    next.commissionPct === current.commissionPct &&
    (next.logistics === undefined || (next.logistics === current.logistics && next.returnLogistics === current.returnLogistics));

  const clusters = (value: number, set: (n: number) => void, names: string[]) => (
    <select className={cls} value={value} onChange={(e) => set(Number(e.target.value))}>
      <option value={-1}>{t.any}</option>
      {names.map((n, i) => (
        <option key={n} value={i}>
          {n}
        </option>
      ))}
    </select>
  );

  return (
    // Typing in the picker is not "using the calculator": keep it out of the tool-used event.
    <div onInput={(e) => e.stopPropagation()} className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 space-y-3">
      <div>
        <label className={label}>{t.search}</label>
        <input type="search" className={cls} placeholder={t.searchPh} value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      {options.length ? (
        <select className={cls} value={type ?? ""} onChange={(e) => setType(e.target.value === "" ? null : Number(e.target.value))}>
          <option value="">{t.pick}</option>
          {options.map((i) => (
            <option key={i} value={i}>
              {data.c.types[i][0]} — {data.c.groups[data.c.types[i][1]]}
            </option>
          ))}
        </select>
      ) : query.trim() ? (
        <p className="text-xs text-[var(--muted)]">{t.none}</p>
      ) : null}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={label}>{t.scheme}</label>
          <select className={cls} value={scheme} onChange={(e) => setScheme(e.target.value as Scheme)}>
            <option value="fbo">FBO</option>
            <option value="fbs">FBS</option>
            <option value="rfbs">rFBS</option>
          </select>
        </div>
        {scheme !== "rfbs" ? (
          <>
            <div>
              <label className={label}>{t.litres}</label>
              <input type="number" min="0.1" step="0.1" className={cls} value={litres} onChange={(e) => setLitres(Number(e.target.value) || 0)} />
            </div>
            <div>
              <label className={label}>{t.from}</label>
              {clusters(from, setFrom, data.l.from)}
            </div>
            <div>
              <label className={label}>{t.to}</label>
              {clusters(to, setTo, data.l.to)}
            </div>
          </>
        ) : null}
      </div>
      {next ? (
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="tabular-nums">
            {t.commission}: <b>{next.commissionPct}%</b>
            {next.logistics !== undefined ? (
              <>
                {" · "}
                {t.logistics}: <b>{next.logistics} ₽</b>
              </>
            ) : null}
          </span>
          {same ? (
            <span className="text-emerald-500">✓ {t.applied}</span>
          ) : (
            <button
              type="button"
              className={btn}
              onClick={() => {
                onApply(next);
                track("tool_use", { tool, action: "preset" });
              }}
            >
              {t.apply}
            </button>
          )}
        </div>
      ) : null}
      {scheme !== "rfbs" && type !== null && rub === null ? <p className="text-xs text-red-500">{t.noTariff}</p> : null}
      <p className="text-xs text-[var(--muted)] leading-relaxed">{t.note}</p>
      <p className="text-xs text-[var(--muted)]">
        <a href={data.c.source} target="_blank" rel="noopener nofollow" className="underline">
          {t.sourceC}; {t.sourceL}
        </a>
        , {t.checked}
      </p>
    </div>
  );
}
