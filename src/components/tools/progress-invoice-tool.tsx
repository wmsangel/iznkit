"use client";

import { track } from "@/lib/analytics";
import { useEffect, useMemo, useRef, useState } from "react";
import { Font, pdf } from "@react-pdf/renderer";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { CURRENCIES, formatMoney } from "@/lib/format";
import {
  computeProgress,
  emptyProgressInvoice,
  type ProgressInvoiceData,
} from "@/lib/tools/progress-invoice/model";
import { ProgressInvoiceDocument } from "@/lib/pdf/progress-invoice-document";
import { Actions } from "./hourly-tool";
import { DesignPicker } from "./design-picker";
import { getThemeAccent } from "@/lib/design/themes";
import { FREE_MODE } from "@/lib/payments/mode";

const SKU = "tool:progress-invoice";
const STORAGE_KEY = "izn.tools:progress-invoice:draft";
const MAX_LOGO_BYTES = 1024 * 1024;
type DownloadState = "idle" | "working" | "error" | "done";

let fontsReady = false;
function ensureClientFonts() {
  if (fontsReady) return;
  Font.register({
    family: "Doc",
    fonts: [
      { src: "/fonts/NotoSans-Regular.ttf", fontWeight: "normal" },
      { src: "/fonts/NotoSans-Bold.ttf", fontWeight: "bold" },
    ],
  });
  Font.registerHyphenationCallback((word) => [word]);
  fontsReady = true;
}

export function ProgressInvoiceTool({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.progInv;
  const tt = dict.tool;
  const [data, setData] = useState<ProgressInvoiceData>(emptyProgressInvoice);
  const [state, setState] = useState<DownloadState>("idle");
  const [hydrated, setHydrated] = useState(false);
  const logoInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) setData({ ...emptyProgressInvoice(), ...JSON.parse(raw) });
      } catch {
        /* ignore */
      }
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* ignore */
    }
  }, [data, hydrated]);

  const totals = useMemo(() => computeProgress(data), [data]);
  const accent = getThemeAccent(data.theme);

  function set<K extends keyof ProgressInvoiceData>(key: K, value: ProgressInvoiceData[K]) {
    setData((d) => ({ ...d, [key]: value }));
  }
  function setLine(i: number, patch: Partial<ProgressInvoiceData["lines"][number]>) {
    setData((d) => ({ ...d, lines: d.lines.map((x, idx) => (idx === i ? { ...x, ...patch } : x)) }));
  }
  function onLogo(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > MAX_LOGO_BYTES) {
      setState("error");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => set("logo", String(reader.result));
    reader.readAsDataURL(file);
  }
  function resetDraft() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setData(emptyProgressInvoice());
    setState("idle");
    if (logoInput.current) logoInput.current.value = "";
  }

  async function downloadPdf(unlocked: boolean) {
    ensureClientFonts();
    const blob = await pdf(
      <ProgressInvoiceDocument data={data} labels={t} brand={dict.brand.name} watermark={!unlocked} />,
    ).toBlob();
    track("tool_use", { tool: "progress-invoice", action: "download" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `progress-invoice-${data.number || "draft"}${unlocked ? "" : "-preview"}.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  async function onFreePreview() {
    setState("working");
    try {
      await downloadPdf(false);
      setState("idle");
    } catch {
      setState("error");
    }
  }

  async function onUnlock() {
    setState("working");
    try {
      // PDF is assembled in the browser; while payments are in FREE_MODE no checkout is needed.
      if (FREE_MODE) {
        await downloadPdf(true);
        setState("done");
        return;
      }
      const checkout = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sku: SKU }),
      }).then((r) => r.json());
      if (checkout.checkoutUrl) {
        window.location.href = checkout.checkoutUrl;
        return;
      }
      if (!checkout.unlockToken) throw new Error("No unlock token");
      await downloadPdf(true);
      setState("done");
    } catch {
      setState("error");
    }
  }

  const inputCls =
    "w-full rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]";
  const labelCls = "block text-xs font-medium text-[var(--muted)] mb-1";
  const hasRegress = totals.lines.some((l) => l.regress);

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3">
            {data.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={data.logo} alt={t.logo} className="h-10 max-w-[120px] object-contain rounded border border-[var(--border)] bg-white p-1" />
            ) : null}
            <label className="text-sm text-[var(--accent)] hover:underline cursor-pointer">
              {data.logo ? t.logo : `+ ${t.uploadLogo}`}
              <input ref={logoInput} type="file" accept="image/png,image/jpeg" className="hidden" onChange={onLogo} />
            </label>
            {data.logo ? (
              <button
                type="button"
                onClick={() => {
                  set("logo", null);
                  if (logoInput.current) logoInput.current.value = "";
                }}
                className="text-sm text-[var(--muted)] hover:text-red-500"
              >
                {t.removeLogo}
              </button>
            ) : null}
          </div>
          <button type="button" onClick={resetDraft} className="text-sm text-[var(--muted)] hover:text-[var(--foreground)]">
            ↺ {t.reset}
          </button>
        </div>

        <DesignPicker value={data.theme} onChange={(id) => set("theme", id)} locale={locale} label={tt.design} />

        <div className="grid sm:grid-cols-2 gap-4">
          <fieldset className="space-y-2">
            <legend className="font-semibold mb-1">{t.provider}</legend>
            <input className={inputCls} placeholder={t.providerName} value={data.providerName} onChange={(e) => set("providerName", e.target.value)} />
            <textarea className={inputCls} rows={2} placeholder={t.providerDetails} value={data.providerDetails} onChange={(e) => set("providerDetails", e.target.value)} />
          </fieldset>
          <fieldset className="space-y-2">
            <legend className="font-semibold mb-1">{t.client}</legend>
            <input className={inputCls} placeholder={t.clientName} value={data.clientName} onChange={(e) => set("clientName", e.target.value)} />
            <textarea className={inputCls} rows={2} placeholder={t.clientDetails} value={data.clientDetails} onChange={(e) => set("clientDetails", e.target.value)} />
          </fieldset>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className={labelCls}>{t.projectTitle}</label>
            <input className={inputCls} placeholder={t.projectTitlePh} value={data.projectTitle} onChange={(e) => set("projectTitle", e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>{t.contractRef}</label>
            <input className={inputCls} value={data.contractRef} onChange={(e) => set("contractRef", e.target.value)} />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <div>
            <label className={labelCls}>{t.number}</label>
            <input className={inputCls} value={data.number} onChange={(e) => set("number", e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>{t.date}</label>
            <input type="date" className={inputCls} value={data.date} onChange={(e) => set("date", e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>{t.dueDate}</label>
            <input type="date" className={inputCls} value={data.dueDate} onChange={(e) => set("dueDate", e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>{t.periodEnd}</label>
            <input type="date" className={inputCls} value={data.periodEnd} onChange={(e) => set("periodEnd", e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>{t.currency}</label>
            <select className={inputCls} value={data.currency} onChange={(e) => set("currency", e.target.value)}>
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <fieldset>
          <div className="flex items-center justify-between mb-2">
            <legend className="font-semibold">{t.lines}</legend>
            <button
              type="button"
              onClick={() => setData((d) => ({ ...d, lines: [...d.lines, { description: "", contractAmount: 0, percentPrevious: 0, percentToDate: 0 }] }))}
              className="text-sm text-[var(--accent)] hover:underline"
            >
              + {t.addLine}
            </button>
          </div>
          <div className="space-y-3">
            {data.lines.map((l, i) => (
              <div key={i} className="rounded-lg border border-[var(--border)] p-3 space-y-2">
                <div className="flex gap-2">
                  <input className={`${inputCls} flex-1`} placeholder={t.lineDescPh} aria-label={t.lineDesc} value={l.description} onChange={(e) => setLine(i, { description: e.target.value })} />
                  <button
                    type="button"
                    onClick={() => setData((x) => ({ ...x, lines: x.lines.length > 1 ? x.lines.filter((_, idx) => idx !== i) : x.lines }))}
                    className="px-2 py-2 text-[var(--muted)] hover:text-red-500"
                    aria-label={t.remove}
                  >
                    ✕
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className={labelCls}>{t.lineContract}</label>
                    <input type="number" step="0.01" min="0" className={inputCls} value={l.contractAmount} onChange={(e) => setLine(i, { contractAmount: Number(e.target.value) })} />
                  </div>
                  <div>
                    <label className={labelCls}>{t.linePrev}</label>
                    <input type="number" step="1" min="0" max="100" className={inputCls} value={l.percentPrevious} onChange={(e) => setLine(i, { percentPrevious: Number(e.target.value) })} />
                  </div>
                  <div>
                    <label className={labelCls}>{t.lineToDate}</label>
                    <input type="number" step="1" min="0" max="100" className={inputCls} value={l.percentToDate} onChange={(e) => setLine(i, { percentToDate: Number(e.target.value) })} />
                  </div>
                </div>
                <p className="text-xs text-[var(--muted)]">
                  {t.lineThis}: <strong>{formatMoney(totals.lines[i]?.thisInvoice ?? 0, data.currency)}</strong>
                </p>
              </div>
            ))}
          </div>
          {hasRegress ? <p className="mt-2 text-xs text-amber-600">{t.regressWarn}</p> : null}
        </fieldset>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelCls}>{t.retainageRate}</label>
            <input type="number" step="0.5" min="0" max="100" className={inputCls} value={data.retainageRate} onChange={(e) => set("retainageRate", Number(e.target.value))} />
          </div>
          <div>
            <label className={labelCls}>{t.taxRate}</label>
            <input type="number" step="0.5" min="0" max="100" className={inputCls} value={data.taxRate} onChange={(e) => set("taxRate", Number(e.target.value))} />
          </div>
        </div>

        <div>
          <label className={labelCls}>{t.paymentTerms}</label>
          <textarea className={inputCls} rows={3} placeholder={t.paymentTermsPh} value={data.paymentTerms} onChange={(e) => set("paymentTerms", e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>{t.notes}</label>
          <textarea className={inputCls} rows={2} placeholder={t.notesPh} value={data.notes} onChange={(e) => set("notes", e.target.value)} />
        </div>
      </div>

      <div className="lg:sticky lg:top-20 self-start space-y-4">
        <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">{t.previewTitle}</div>
        <div className="rounded-xl border border-[var(--border)] bg-white text-slate-900 p-6 shadow-sm text-sm max-h-[75vh] overflow-auto">
          <div className="flex justify-between items-start mb-3">
            <div>
              {data.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={data.logo} alt="" className="h-10 max-w-[140px] object-contain mb-2" />
              ) : null}
              <div className="text-lg font-bold tracking-wide" style={{ color: accent }}>
                {t.docTitle}
              </div>
            </div>
            <div className="text-right text-xs">
              <div className="text-slate-500">{t.number}</div>
              <div className="font-semibold mb-1">{data.number || "—"}</div>
              <div className="text-slate-500">{t.date}</div>
              <div className="font-semibold mb-1">{data.date || "—"}</div>
              <div className="text-slate-500">{t.dueDate}</div>
              <div className="font-semibold">{data.dueDate || "—"}</div>
            </div>
          </div>
          <div className="font-bold">{data.projectTitle || "—"}</div>
          <div className="text-xs text-slate-500 mb-3">
            {t.contractRef}: {data.contractRef || "—"} · {t.periodEnd}: {data.periodEnd || "—"}
          </div>
          <div className="flex justify-between gap-4 mb-3">
            <div className="w-1/2">
              <div className="text-[10px] uppercase text-slate-400">{t.provider}</div>
              <div className="font-semibold text-xs">{data.providerName || "—"}</div>
              <div className="text-slate-500 whitespace-pre-line text-xs">{data.providerDetails}</div>
            </div>
            <div className="w-1/2">
              <div className="text-[10px] uppercase text-slate-400">{t.client}</div>
              <div className="font-semibold text-xs">{data.clientName || "—"}</div>
              <div className="text-slate-500 whitespace-pre-line text-xs">{data.clientDetails}</div>
            </div>
          </div>
          <table className="w-full text-xs">
            <thead>
              <tr className="text-[10px] uppercase text-slate-400 text-right">
                <th className="text-left font-medium py-1">{t.lineDesc}</th>
                <th className="font-medium">{t.lineContract}</th>
                <th className="font-medium">{t.linePrev}</th>
                <th className="font-medium">{t.lineToDate}</th>
                <th className="font-medium">{t.lineThis}</th>
              </tr>
            </thead>
            <tbody>
              {data.lines.map((l, i) => (
                <tr key={i} className="border-b border-slate-100 text-right">
                  <td className="py-1 pr-2 text-left">{l.description || "—"}</td>
                  <td>{formatMoney(totals.lines[i]?.contract ?? 0, data.currency)}</td>
                  <td>{Number(l.percentPrevious) || 0}%</td>
                  <td>{Number(l.percentToDate) || 0}%</td>
                  <td>{formatMoney(totals.lines[i]?.thisInvoice ?? 0, data.currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-3 ml-auto w-full sm:w-3/4 text-xs space-y-1">
            <div className="flex justify-between"><span className="text-slate-500">{t.contractTotal}</span><span>{formatMoney(totals.contractTotal, data.currency)}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">{t.previouslyBilled}</span><span>{formatMoney(totals.previouslyBilled, data.currency)}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">{t.thisInvoice}</span><span>{formatMoney(totals.thisInvoice, data.currency)}</span></div>
            {data.taxRate ? <div className="flex justify-between"><span className="text-slate-500">{t.tax} ({data.taxRate}%)</span><span>{formatMoney(totals.tax, data.currency)}</span></div> : null}
            {data.retainageRate ? <div className="flex justify-between"><span className="text-slate-500">{t.retainage} ({data.retainageRate}%)</span><span>-{formatMoney(totals.retainage, data.currency)}</span></div> : null}
            <div className="flex justify-between font-bold text-sm border-t-2 border-slate-800 pt-1.5">
              <span>{t.totalDue}</span>
              <span style={{ color: accent }}>{formatMoney(totals.totalDue, data.currency)}</span>
            </div>
            <div className="flex justify-between"><span className="text-slate-500">{t.balanceToFinish}</span><span>{formatMoney(totals.balanceToFinish, data.currency)}</span></div>
          </div>
          {data.paymentTerms.trim() ? (
            <div className="mt-3">
              <div className="font-semibold text-xs">{t.paymentTerms}</div>
              <div className="text-xs whitespace-pre-line text-slate-700">{data.paymentTerms}</div>
            </div>
          ) : null}
          {data.notes.trim() ? (
            <div className="mt-3">
              <div className="font-semibold text-xs">{t.notes}</div>
              <div className="text-xs whitespace-pre-line text-slate-700">{data.notes}</div>
            </div>
          ) : null}
        </div>
        <Actions t={tt} state={state} price="$3" onFree={onFreePreview} onUnlock={onUnlock} locale={locale} />
      </div>
    </div>
  );
}
