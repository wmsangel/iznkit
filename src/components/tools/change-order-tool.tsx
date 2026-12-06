"use client";

import { track } from "@/lib/analytics";
import { useEffect, useMemo, useRef, useState } from "react";
import { Font, pdf } from "@react-pdf/renderer";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { CURRENCIES, formatMoney } from "@/lib/format";
import { emptyCo, lineAmount, coTotals, type CoData } from "@/lib/tools/change-order/model";
import { ChangeOrderDocument, type CoLabels } from "@/lib/pdf/change-order-document";
import { Actions } from "./hourly-tool";
import { DesignPicker } from "./design-picker";
import { getThemeAccent } from "@/lib/design/themes";
import { FREE_MODE } from "@/lib/payments/mode";

const SKU = "tool:change-order";
const STORAGE_KEY = "izn.tools:change-order:draft";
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

function buildLabels(t: ReturnType<typeof getDictionary>["co"]): CoLabels {
  return {
    docTitle: t.docTitle,
    number: t.number,
    date: t.date,
    project: t.project,
    address: t.address,
    contractor: t.contractor,
    owner: t.owner,
    contractNumber: t.contractNumber,
    originalPrice: t.originalPrice,
    previousChanges: t.previousChanges,
    itemDesc: t.itemDesc,
    reason: t.reason,
    amount: t.amount,
    changeTotal: t.changeTotal,
    revisedPrice: t.revisedPrice,
    scheduleChange: t.scheduleChange,
    days: t.days,
    currentCompletion: t.currentCompletion,
    revisedCompletion: t.revisedCompletion,
    notes: t.notes,
    contractorSig: t.contractorSig,
    ownerSig: t.ownerSig,
    signature: t.signature,
  };
}

export function ChangeOrderTool({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.co;
  const tt = dict.tool;
  const [data, setData] = useState<CoData>(emptyCo);
  const [state, setState] = useState<DownloadState>("idle");
  const [hydrated, setHydrated] = useState(false);
  const logoInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) setData({ ...emptyCo(), ...JSON.parse(raw) });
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

  const totals = useMemo(() => coTotals(data), [data]);
  const accent = getThemeAccent(data.theme);

  function set<K extends keyof CoData>(key: K, value: CoData[K]) {
    setData((d) => ({ ...d, [key]: value }));
  }
  function setLine(i: number, patch: Partial<CoData["lines"][number]>) {
    setData((d) => ({ ...d, lines: d.lines.map((it, idx) => (idx === i ? { ...it, ...patch } : it)) }));
  }
  function addLine() {
    setData((d) => ({ ...d, lines: [...d.lines, { description: "", reason: "", amount: 0 }] }));
  }
  function removeLine(i: number) {
    setData((d) => ({ ...d, lines: d.lines.length > 1 ? d.lines.filter((_, idx) => idx !== i) : d.lines }));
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
    setData(emptyCo());
    setState("idle");
    if (logoInput.current) logoInput.current.value = "";
  }

  async function downloadPdf(unlocked: boolean) {
    ensureClientFonts();
    const labels = buildLabels(t);
    const blob = await pdf(
      <ChangeOrderDocument
        data={data}
        labels={labels}
        brand={dict.brand.name}
        watermark={!unlocked}
      />,
    ).toBlob();
    track("tool_use", { tool: "change-order", action: "download" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `change-order-${data.number || "draft"}${unlocked ? "" : "-preview"}.pdf`;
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
      // PDF is assembled in the browser. In FREE_MODE skip checkout (SKU not yet
      // in /api/checkout ALLOWED_SKUS — noted in docs/change-order-REPORT.md).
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
  const daysLabel =
    data.scheduleDaysChange === 0
      ? "0"
      : `${data.scheduleDaysChange > 0 ? "+" : ""}${data.scheduleDaysChange} ${t.days}`;

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3">
            {data.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={data.logo}
                alt={t.logo}
                className="h-10 max-w-[120px] object-contain rounded border border-[var(--border)] bg-white p-1"
              />
            ) : null}
            <label className="text-sm text-[var(--accent)] hover:underline cursor-pointer">
              {data.logo ? t.logo : `+ ${t.uploadLogo}`}
              <input
                ref={logoInput}
                type="file"
                accept="image/png,image/jpeg"
                className="hidden"
                onChange={onLogo}
              />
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
          <button
            type="button"
            onClick={resetDraft}
            className="text-sm text-[var(--muted)] hover:text-[var(--foreground)]"
          >
            ↺ {t.reset}
          </button>
        </div>

        <DesignPicker value={data.theme} onChange={(id) => set("theme", id)} locale={locale} label={tt.design} />

        <div className="grid sm:grid-cols-2 gap-4">
          <fieldset className="space-y-2">
            <legend className="font-semibold mb-1">{t.contractor}</legend>
            <input
              className={inputCls}
              placeholder={t.contractorName}
              value={data.contractorName}
              onChange={(e) => set("contractorName", e.target.value)}
            />
            <textarea
              className={inputCls}
              rows={2}
              placeholder={t.contractorDetails}
              value={data.contractorDetails}
              onChange={(e) => set("contractorDetails", e.target.value)}
            />
          </fieldset>
          <fieldset className="space-y-2">
            <legend className="font-semibold mb-1">{t.owner}</legend>
            <input
              className={inputCls}
              placeholder={t.ownerName}
              value={data.ownerName}
              onChange={(e) => set("ownerName", e.target.value)}
            />
            <textarea
              className={inputCls}
              rows={2}
              placeholder={t.ownerDetails}
              value={data.ownerDetails}
              onChange={(e) => set("ownerDetails", e.target.value)}
            />
          </fieldset>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className={labelCls}>{t.project}</label>
            <input
              className={inputCls}
              placeholder={t.projectName}
              value={data.projectName}
              onChange={(e) => set("projectName", e.target.value)}
            />
          </div>
          <div>
            <label className={labelCls}>{t.address}</label>
            <input
              className={inputCls}
              placeholder={t.projectAddress}
              value={data.projectAddress}
              onChange={(e) => set("projectAddress", e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <label className={labelCls}>{t.number}</label>
            <input className={inputCls} value={data.number} onChange={(e) => set("number", e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>{t.date}</label>
            <input type="date" className={inputCls} value={data.date} onChange={(e) => set("date", e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>{t.contractNumber}</label>
            <input
              className={inputCls}
              value={data.contractNumber}
              onChange={(e) => set("contractNumber", e.target.value)}
            />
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

        <div className="grid sm:grid-cols-3 gap-3">
          <div>
            <label className={labelCls}>{t.originalPrice}</label>
            <input
              type="number"
              step="0.01"
              className={inputCls}
              value={data.originalContractPrice}
              onChange={(e) => set("originalContractPrice", Number(e.target.value))}
            />
          </div>
          <div>
            <label className={labelCls}>{t.previousChanges}</label>
            <input
              type="number"
              step="0.01"
              className={inputCls}
              value={data.previousChangesTotal}
              onChange={(e) => set("previousChangesTotal", Number(e.target.value))}
            />
          </div>
          <div>
            <label className={labelCls}>{t.scheduleChange}</label>
            <input
              type="number"
              step="1"
              className={inputCls}
              value={data.scheduleDaysChange}
              onChange={(e) => set("scheduleDaysChange", Number(e.target.value))}
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className={labelCls}>{t.currentCompletion}</label>
            <input
              type="date"
              className={inputCls}
              value={data.currentCompletionDate}
              onChange={(e) => set("currentCompletionDate", e.target.value)}
            />
          </div>
          <div>
            <label className={labelCls}>{t.revisedCompletion}</label>
            <input className={inputCls} value={totals.revisedCompletionDate || "—"} readOnly />
          </div>
        </div>

        <fieldset>
          <div className="flex items-center justify-between mb-2">
            <legend className="font-semibold">{t.items}</legend>
            <button type="button" onClick={addLine} className="text-sm text-[var(--accent)] hover:underline">
              + {t.addItem}
            </button>
          </div>
          <div className="space-y-2">
            {data.lines.map((line, i) => (
              <div key={i} className="flex gap-2 items-start">
                <input
                  className={`${inputCls} flex-1`}
                  placeholder={t.itemDesc}
                  value={line.description}
                  onChange={(e) => setLine(i, { description: e.target.value })}
                />
                <input
                  className={`${inputCls} flex-1`}
                  placeholder={t.reason}
                  value={line.reason}
                  onChange={(e) => setLine(i, { reason: e.target.value })}
                />
                <input
                  type="number"
                  step="0.01"
                  className={`${inputCls} w-28`}
                  value={line.amount}
                  onChange={(e) => setLine(i, { amount: Number(e.target.value) })}
                  title={t.amountHint}
                />
                <button
                  type="button"
                  onClick={() => removeLine(i)}
                  className="px-2 py-2 text-[var(--muted)] hover:text-red-500"
                  aria-label={t.remove}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          <p className="mt-1 text-xs text-[var(--muted)]">{t.amountHint}</p>
        </fieldset>

        <div>
          <label className={labelCls}>{t.notes}</label>
          <textarea
            className={inputCls}
            rows={2}
            placeholder={t.notesPlaceholder}
            value={data.notes}
            onChange={(e) => set("notes", e.target.value)}
          />
        </div>
      </div>

      <div className="lg:sticky lg:top-20 self-start space-y-4">
        <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">{t.previewTitle}</div>
        <div className="rounded-xl border border-[var(--border)] bg-white text-slate-900 p-6 shadow-sm text-sm">
          <div className="flex justify-between items-start mb-4">
            <div>
              {data.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={data.logo} alt="" className="h-10 max-w-[140px] object-contain mb-2" />
              ) : null}
              <div className="text-xl font-bold tracking-wide" style={{ color: accent }}>
                {t.docTitle}
              </div>
            </div>
            <div className="text-right text-xs">
              <div className="text-slate-500">{t.number}</div>
              <div className="font-semibold mb-1">{data.number || "—"}</div>
              <div className="text-slate-500">{t.date}</div>
              <div className="font-semibold">{data.date || "—"}</div>
            </div>
          </div>
          <div className="mb-3 text-xs">
            <div className="text-[10px] uppercase text-slate-400">{t.project}</div>
            <div className="font-semibold">{data.projectName || "—"}</div>
            <div className="text-slate-500">{data.projectAddress || "—"}</div>
          </div>
          <div className="flex justify-between gap-4 mb-4">
            <div className="w-1/2">
              <div className="text-[10px] uppercase text-slate-400">{t.contractor}</div>
              <div className="font-semibold">{data.contractorName || "—"}</div>
              <div className="text-slate-500 whitespace-pre-line text-xs">{data.contractorDetails}</div>
            </div>
            <div className="w-1/2">
              <div className="text-[10px] uppercase text-slate-400">{t.owner}</div>
              <div className="font-semibold">{data.ownerName || "—"}</div>
              <div className="text-slate-500 whitespace-pre-line text-xs">{data.ownerDetails}</div>
            </div>
          </div>
          <table className="w-full text-xs">
            <thead>
              <tr className="text-slate-400 border-y border-slate-200">
                <th className="text-left py-1 font-medium">{t.itemDesc}</th>
                <th className="text-left py-1 font-medium">{t.reason}</th>
                <th className="text-right py-1 font-medium">{t.amount}</th>
              </tr>
            </thead>
            <tbody>
              {data.lines.map((line, i) => (
                <tr key={i} className="border-b border-slate-100">
                  <td className="py-1.5">{line.description || "—"}</td>
                  <td>{line.reason || "—"}</td>
                  <td className="text-right">{formatMoney(lineAmount(line), data.currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4 ml-auto w-3/5 space-y-1 text-xs">
            <div className="flex justify-between text-slate-500">
              <span>{t.changeTotal}</span>
              <span>{formatMoney(totals.changeTotal, data.currency)}</span>
            </div>
            <div className="flex justify-between font-bold text-sm border-t-2 border-slate-800 pt-1.5 mt-1.5">
              <span>{t.revisedPrice}</span>
              <span style={{ color: accent }}>{formatMoney(totals.revisedContractPrice, data.currency)}</span>
            </div>
            <div className="flex justify-between text-slate-500 pt-2">
              <span>{t.scheduleChange}</span>
              <span>{daysLabel}</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span>{t.revisedCompletion}</span>
              <span>{totals.revisedCompletionDate || "—"}</span>
            </div>
          </div>
        </div>
        <Actions t={tt} state={state} price="$3" onFree={onFreePreview} onUnlock={onUnlock} locale={locale} />
      </div>
    </div>
  );
}
