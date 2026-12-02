"use client";

import { useMemo, useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import { track } from "@/lib/analytics";
import { useToolUsed } from "@/lib/tools/use-tool-used";
import { computeLlcCost } from "@/lib/llc/cost";
import {
  LLC_STATES,
  LLC_DATA_CHECKED,
  checkedOn,
  stateCoverage,
  type LlcState,
} from "@/lib/llc/states";

/**
 * LLC cost by state (F5). All fee data comes from src/lib/llc/states.ts (every
 * figure read on an official state site, with source URL and check date). This
 * component only does presentation + the user's own inputs. A figure that is not
 * verified yet is shown as such — never estimated.
 */
const T = {
  en: {
    state: "State",
    method: "Filing method",
    online: "Online",
    paper: "Paper / mail",
    expedite: "Processing speed",
    standard: "Standard",
    agent: "Registered agent, per year (your price)",
    agentHelp: "A market price, not a state fee. Leave 0 if you act as your own agent.",
    publication: "Newspaper publication (your local quote)",
    first: "First year",
    yearly: "Each year after",
    maybe: "may also fall in year one",
    breakdown: "Breakdown",
    firstLines: "First year",
    yearlyLines: "Recurring (per year)",
    notVerified: "Not verified yet — not included in the totals",
    sources: "Official sources",
    nameCheck: "Check that your LLC name is free on the state's official site",
    checked: "Checked",
    badge: { verified: "Verified", partial: "Partly verified", pending: "Checking" },
    compare: "Compare all states",
    sort: "Sort",
    sortName: "A–Z",
    sortCost: "Cheapest first year",
    colState: "State",
    colFiling: "Filing fee",
    colRecurring: "Recurring / year",
    colFirst: "First year",
    colStatus: "Data",
    export: "Download CSV",
    print: "Print",
    disclaimer:
      "Not legal or tax advice. Figures are state fees from official fee schedules, checked on the dates shown; state fees change every year — confirm on the official page before you file.",
    pendingState:
      "We have not verified this state's fees on its official site yet, so no total is shown. Use the official site below.",
    dash: "—",
    perYear: "/ yr",
    coverage: "States verified",
  },
  ru: {
    state: "Штат",
    method: "Способ подачи",
    online: "Онлайн",
    paper: "Бумажно / почтой",
    expedite: "Срочность",
    standard: "Обычная",
    agent: "Регистрируемый агент в год (ваша цена)",
    agentHelp: "Рыночная цена, а не сбор штата. Оставьте 0, если агентом будете сами.",
    publication: "Публикация в газете (ваша оценка)",
    first: "Первый год",
    yearly: "Каждый год дальше",
    maybe: "может также попасть в первый год",
    breakdown: "Разбивка",
    firstLines: "Первый год",
    yearlyLines: "Регулярные (в год)",
    notVerified: "Ещё не проверено — в итоги не входит",
    sources: "Официальные источники",
    nameCheck: "Проверьте, свободно ли название LLC, на официальном сайте штата",
    checked: "Проверено",
    badge: { verified: "Проверено", partial: "Проверено частично", pending: "Проверяем" },
    compare: "Сравнить все штаты",
    sort: "Сортировка",
    sortName: "А–Я",
    sortCost: "Дешевле первый год",
    colState: "Штат",
    colFiling: "Сбор за регистрацию",
    colRecurring: "Регулярно / год",
    colFirst: "Первый год",
    colStatus: "Данные",
    export: "Скачать CSV",
    print: "Печать",
    disclaimer:
      "Не юридическая и не налоговая консультация. Суммы — сборы штатов по официальным тарифам на указанные даты; сборы меняются каждый год — перед подачей сверьтесь с официальной страницей.",
    pendingState:
      "Сборы этого штата мы ещё не проверили на его официальном сайте, поэтому итога нет. Воспользуйтесь официальным сайтом ниже.",
    dash: "—",
    perYear: "/ год",
    coverage: "Штатов проверено",
  },
} as const;

const usd = (n: number) =>
  `$${n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;

const badgeCls: Record<"verified" | "partial" | "pending", string> = {
  verified: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  partial: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  pending: "bg-[var(--card-2)] text-[var(--muted)]",
};

function rowFor(s: LlcState) {
  const r = computeLlcCost({ stateCode: s.code })!;
  return { s, r, cov: stateCoverage(s) };
}

export function LlcTool({ locale }: { locale: Locale }) {
  const t = T[locale];
  const markUsed = useToolUsed("llc-cost");

  const [code, setCode] = useState("DE");
  const [paper, setPaper] = useState(false);
  const [expedite, setExpedite] = useState("");
  const [agent, setAgent] = useState("0");
  const [pub, setPub] = useState("0");
  const [sort, setSort] = useState<"name" | "cost">("name");

  const state = LLC_STATES.find((s) => s.code === code) ?? LLC_STATES[0];
  const cov = stateCoverage(state);
  const result = computeLlcCost({
    stateCode: state.code,
    paper: paper && state.formationPaper !== undefined,
    expedite: expedite || null,
    registeredAgentPerYear: Math.max(0, parseFloat(agent) || 0),
    publicationCost: Math.max(0, parseFloat(pub) || 0),
  })!;

  const table = useMemo(() => {
    const rows = LLC_STATES.map(rowFor);
    if (sort === "name") return rows.sort((a, b) => a.s.name.localeCompare(b.s.name));
    // verified first, cheapest first year first; unverified last
    return rows.sort((a, b) => {
      const av = a.cov === "pending" || a.s.formation === null;
      const bv = b.cov === "pending" || b.s.formation === null;
      if (av !== bv) return av ? 1 : -1;
      return a.r.firstYear - b.r.firstYear;
    });
  }, [sort]);

  const verifiedCount = LLC_STATES.filter((s) => stateCoverage(s) === "verified").length;

  const inputCls =
    "w-full rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]";
  const labelCls = "block text-xs font-medium text-[var(--muted)] mb-1";
  const badge = (c: "verified" | "partial" | "pending") => (
    <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${badgeCls[c]}`}>
      {t.badge[c]}
    </span>
  );

  const exportCsv = () => {
    const header = ["State", "Code", "Filing fee USD", "Filing fee paper USD", "Periodic fee USD", "Frequency", "Fixed tax USD", "First year USD", "Yearly after USD", "Data", "Checked", "Source"];
    const rows = LLC_STATES.map((s) => {
      const r = computeLlcCost({ stateCode: s.code })!;
      return [
        s.name, s.code, s.formation ?? "", s.formationPaper ?? "", s.periodic.amount ?? "", s.periodic.freq ?? "",
        s.fixedTax?.amount ?? "", s.formation === null ? "" : r.firstYear, s.formation === null ? "" : r.yearlyAfter,
        stateCoverage(s), checkedOn(s), s.sources.formation ?? s.homepage,
      ];
    });
    const csv = [header, ...rows]
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `llc-cost-by-state-${LLC_DATA_CHECKED}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
    track("download", { tool: "llc-cost", format: "csv" });
  };

  const sourceLinks = Object.entries(state.sources).filter(([, u]) => !!u) as [string, string][];
  const sourceLabel: Record<string, { en: string; ru: string }> = {
    formation: { en: "Filing fee", ru: "Сбор за регистрацию" },
    periodic: { en: "Annual / periodic report", ru: "Годовой / периодический отчёт" },
    fixedTax: { en: "State tax", ru: "Налог штата" },
    expedite: { en: "Expedited service", ru: "Срочная обработка" },
    publication: { en: "Publication", ru: "Публикация" },
  };

  return (
    <div onInput={markUsed} className="space-y-12">
      <div className="grid lg:grid-cols-2 gap-8">
        {/* inputs */}
        <div className="space-y-5 self-start">
          <div>
            <label className={labelCls} htmlFor="llc-state">{t.state}</label>
            <select
              id="llc-state"
              className={inputCls}
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                setExpedite("");
                setPaper(false);
                track("tool_use", { tool: "llc-cost", action: "state_select" });
              }}
            >
              {LLC_STATES.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.name}
                </option>
              ))}
            </select>
            <div className="mt-2 flex items-center gap-2 text-xs text-[var(--muted)]">
              {badge(cov)}
              <span>
                {t.checked}: {checkedOn(state)}
              </span>
            </div>
          </div>

          {state.formationPaper !== undefined ? (
            <div>
              <span className={labelCls}>{t.method}</span>
              <div className="flex gap-2">
                {[false, true].map((p) => (
                  <button
                    key={String(p)}
                    type="button"
                    onClick={() => setPaper(p)}
                    className={`rounded-md border px-3 py-1.5 text-sm ${
                      paper === p
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "border-[var(--border)] text-[var(--muted)]"
                    }`}
                  >
                    {p ? t.paper : t.online}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {state.expedite.length > 0 ? (
            <div>
              <label className={labelCls} htmlFor="llc-exp">{t.expedite}</label>
              <select id="llc-exp" className={inputCls} value={expedite} onChange={(e) => setExpedite(e.target.value)}>
                <option value="">{t.standard}</option>
                {state.expedite.map((e) => (
                  <option key={e.speed} value={e.speed}>
                    {e.speed} (+{usd(e.fee)})
                  </option>
                ))}
              </select>
            </div>
          ) : null}

          <div>
            <label className={labelCls} htmlFor="llc-agent">{t.agent}</label>
            <input id="llc-agent" className={inputCls} inputMode="decimal" value={agent} onChange={(e) => setAgent(e.target.value)} />
            <p className="mt-1 text-xs text-[var(--muted)]">{t.agentHelp}</p>
          </div>

          {state.publication.required === true ? (
            <div>
              <label className={labelCls} htmlFor="llc-pub">{t.publication}</label>
              <input id="llc-pub" className={inputCls} inputMode="decimal" value={pub} onChange={(e) => setPub(e.target.value)} />
              {state.publication.note ? (
                <p className="mt-1 text-xs text-[var(--muted)]">{state.publication.note}</p>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* result */}
        <div className="lg:sticky lg:top-20 self-start space-y-4">
          {cov === "pending" ? (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 text-sm">
              <p>{t.pendingState}</p>
              {state.note && state.note !== "Fees not yet verified from the official site." ? (
                <p className="mt-2 text-[var(--muted)]">{state.note}</p>
              ) : null}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 text-center">
                  <div className="text-[10px] uppercase tracking-wide text-[var(--muted)]">{t.first}</div>
                  <div className="mt-1 text-2xl font-bold tabular-nums text-[var(--accent)]">
                    {state.formation === null ? t.dash : usd(result.firstYear)}
                  </div>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 text-center">
                  <div className="text-[10px] uppercase tracking-wide text-[var(--muted)]">{t.yearly}</div>
                  <div className="mt-1 text-2xl font-bold tabular-nums">{usd(result.yearlyAfter)}</div>
                </div>
              </div>
              {result.maybeFirstYear > 0 ? (
                <p className="text-xs text-[var(--muted)]">
                  +{usd(result.maybeFirstYear)} {t.maybe}
                </p>
              ) : null}

              <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 text-sm">
                <div className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)] mb-2">{t.breakdown}</div>
                <ul className="space-y-1">
                  {result.firstYearLines.map((l) => (
                    <li key={"f" + l.label} className="flex justify-between gap-3">
                      <span>{t.firstLines}: {l.label}</span>
                      <span className="tabular-nums">{usd(l.amount)}</span>
                    </li>
                  ))}
                  {result.yearlyLines.map((l) => (
                    <li key={"y" + l.label} className="flex justify-between gap-3 text-[var(--muted)]">
                      <span>{t.yearlyLines}: {l.label}</span>
                      <span className="tabular-nums">{usd(l.amount)} {t.perYear}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {result.missing.length > 0 ? (
                <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm">
                  <div className="font-medium">{t.notVerified}</div>
                  <ul className="mt-1 list-disc pl-5 text-[var(--muted)]">
                    {result.missing.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </>
          )}

          {/* state notes (shown for every state that has any) */}
          {[
            state.periodic.due,
            state.fixedTax?.note,
            state.publication.note,
            cov !== "pending" ? state.note : undefined,
          ].filter(Boolean).length > 0 && cov !== "pending" ? (
            <ul className="list-disc pl-5 text-xs text-[var(--muted)] space-y-1">
              {[state.periodic.due, state.fixedTax?.note, state.publication.note, state.note]
                .filter((n): n is string => !!n)
                .map((n) => (
                  <li key={n}>{n}</li>
                ))}
            </ul>
          ) : null}

          <div className="text-xs">
            <div className="font-semibold uppercase tracking-wide text-[var(--muted)] mb-1">{t.sources}</div>
            <ul className="space-y-1">
              {sourceLinks.map(([k, u]) => (
                <li key={k}>
                  <a href={u} target="_blank" rel="noopener" className="text-[var(--accent)] hover:underline">
                    {sourceLabel[k]?.[locale] ?? k}
                  </a>
                </li>
              ))}
              <li>
                <a href={state.homepage} target="_blank" rel="noopener" className="text-[var(--accent)] hover:underline">
                  {t.nameCheck} ↗
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* compare table */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold">{t.compare}</h2>
            <p className="mt-1 text-xs text-[var(--muted)]">
              {t.coverage}: {verifiedCount} / {LLC_STATES.length} · {t.checked}: {LLC_DATA_CHECKED}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 print:hidden">
            <label className="text-xs text-[var(--muted)]" htmlFor="llc-sort">{t.sort}</label>
            <select id="llc-sort" className="rounded-md border border-[var(--border)] bg-[var(--background)] px-2 py-1.5 text-sm" value={sort} onChange={(e) => setSort(e.target.value as "name" | "cost")}>
              <option value="name">{t.sortName}</option>
              <option value="cost">{t.sortCost}</option>
            </select>
            <button type="button" onClick={exportCsv} className="btn-outline rounded-md px-3 py-1.5 text-sm">
              {t.export}
            </button>
            <button
              type="button"
              onClick={() => {
                track("print", { tool: "llc-cost" });
                window.print();
              }}
              className="btn-outline rounded-md px-3 py-1.5 text-sm"
            >
              {t.print}
            </button>
          </div>
        </div>
        <div className="mt-4 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-[var(--card)] text-left text-xs uppercase tracking-wide text-[var(--muted)]">
                <th className="px-3 py-2">{t.colState}</th>
                <th className="px-3 py-2">{t.colFiling}</th>
                <th className="px-3 py-2">{t.colRecurring}</th>
                <th className="px-3 py-2">{t.colFirst}</th>
                <th className="px-3 py-2">{t.colStatus}</th>
              </tr>
            </thead>
            <tbody>
              {table.map(({ s, r, cov: c }) => (
                <tr
                  key={s.code}
                  className="border-t border-[var(--border)] cursor-pointer hover:bg-[var(--card)] print:cursor-auto"
                  onClick={() => {
                    setCode(s.code);
                    setExpedite("");
                    setPaper(false);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  <td className="px-3 py-2 font-medium">{s.name}</td>
                  <td className="px-3 py-2 tabular-nums">{s.formation === null ? t.dash : usd(s.formation)}</td>
                  <td className="px-3 py-2 tabular-nums">
                    {s.periodic.amount === null
                      ? t.dash
                      : `${c === "verified" ? "" : "≥ "}${usd(r.yearlyAfter)}`}
                  </td>
                  <td className="px-3 py-2 tabular-nums">
                    {s.formation === null
                      ? t.dash
                      : `${c === "verified" ? "" : "≥ "}${usd(r.firstYear)}`}
                  </td>
                  <td className="px-3 py-2">{badge(c)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <p className="text-xs text-[var(--muted)] max-w-3xl">{t.disclaimer}</p>
    </div>
  );
}
