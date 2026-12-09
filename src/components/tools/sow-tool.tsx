"use client";

import { track } from "@/lib/analytics";
import { useEffect, useMemo, useRef, useState } from "react";
import { Font, pdf } from "@react-pdf/renderer";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { CURRENCIES, formatMoney } from "@/lib/format";
import {
  durationDays,
  emptySow,
  milestoneAmount,
  sowTotals,
  type SowData,
} from "@/lib/tools/sow/model";
import { SowDocument } from "@/lib/pdf/sow-document";
import { Actions } from "./hourly-tool";
import { DesignPicker } from "./design-picker";
import { getThemeAccent } from "@/lib/design/themes";
import { FREE_MODE } from "@/lib/payments/mode";

const SKU = "tool:statement-of-work";
const STORAGE_KEY = "izn.tools:sow:draft";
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

export function SowTool({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.sow;
  const tt = dict.tool;
  const [data, setData] = useState<SowData>(emptySow);
  const [state, setState] = useState<DownloadState>("idle");
  const [hydrated, setHydrated] = useState(false);
  const logoInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) setData({ ...emptySow(), ...JSON.parse(raw) });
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

  const totals = useMemo(() => sowTotals(data), [data]);
  const days = durationDays(data.startDate, data.endDate);
  const accent = getThemeAccent(data.theme);

  function set<K extends keyof SowData>(key: K, value: SowData[K]) {
    setData((d) => ({ ...d, [key]: value }));
  }
  function setDeliverable(i: number, patch: Partial<SowData["deliverables"][number]>) {
    setData((d) => ({ ...d, deliverables: d.deliverables.map((x, idx) => (idx === i ? { ...x, ...patch } : x)) }));
  }
  function setMilestone(i: number, patch: Partial<SowData["milestones"][number]>) {
    setData((d) => ({ ...d, milestones: d.milestones.map((x, idx) => (idx === i ? { ...x, ...patch } : x)) }));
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
    setData(emptySow());
    setState("idle");
    if (logoInput.current) logoInput.current.value = "";
  }

  async function downloadPdf(unlocked: boolean) {
    ensureClientFonts();
    const blob = await pdf(
      <SowDocument data={data} labels={t} brand={dict.brand.name} watermark={!unlocked} />,
    ).toBlob();
    track("tool_use", { tool: "statement-of-work", action: "download" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sow-${data.number || "draft"}${unlocked ? "" : "-preview"}.pdf`;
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

  const textArea = (label: string, key: "background" | "objectives" | "outOfScope" | "acceptance" | "assumptions" | "paymentTerms", ph: string) => (
    <div>
      <label className={labelCls}>{label}</label>
      <textarea className={inputCls} rows={3} placeholder={ph} value={data[key]} onChange={(e) => set(key, e.target.value)} />
    </div>
  );

  const previewBlock = (title: string, text: string) =>
    text.trim() ? (
      <div className="mt-3">
        <div className="font-semibold text-xs">{title}</div>
        <div className="text-xs whitespace-pre-line text-slate-700">{text}</div>
      </div>
    ) : null;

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

        <div>
          <label className={labelCls}>{t.projectTitle}</label>
          <input className={inputCls} placeholder={t.projectTitlePh} value={data.projectTitle} onChange={(e) => set("projectTitle", e.target.value)} />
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
            <label className={labelCls}>{t.startDate}</label>
            <input type="date" className={inputCls} value={data.startDate} onChange={(e) => set("startDate", e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>{t.endDate}</label>
            <input type="date" className={inputCls} value={data.endDate} onChange={(e) => set("endDate", e.target.value)} />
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

        {textArea(t.background, "background", t.backgroundPh)}
        {textArea(t.objectives, "objectives", t.objectivesPh)}

        <fieldset>
          <div className="flex items-center justify-between mb-2">
            <legend className="font-semibold">{t.deliverables}</legend>
            <button
              type="button"
              onClick={() => setData((d) => ({ ...d, deliverables: [...d.deliverables, { name: "", description: "", due: "" }] }))}
              className="text-sm text-[var(--accent)] hover:underline"
            >
              + {t.addDeliverable}
            </button>
          </div>
          <div className="space-y-2">
            {data.deliverables.map((d, i) => (
              <div key={i} className="flex gap-2 items-start flex-wrap sm:flex-nowrap">
                <input className={`${inputCls} sm:w-1/4`} placeholder={t.deliverableName} value={d.name} onChange={(e) => setDeliverable(i, { name: e.target.value })} />
                <input className={`${inputCls} flex-1`} placeholder={t.deliverableDesc} value={d.description} onChange={(e) => setDeliverable(i, { description: e.target.value })} />
                <input type="date" className={`${inputCls} sm:w-36`} aria-label={t.deliverableDue} value={d.due} onChange={(e) => setDeliverable(i, { due: e.target.value })} />
                <button
                  type="button"
                  onClick={() => setData((x) => ({ ...x, deliverables: x.deliverables.length > 1 ? x.deliverables.filter((_, idx) => idx !== i) : x.deliverables }))}
                  className="px-2 py-2 text-[var(--muted)] hover:text-red-500"
                  aria-label={t.remove}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </fieldset>

        {textArea(t.outOfScope, "outOfScope", t.outOfScopePh)}
        {textArea(t.acceptance, "acceptance", t.acceptancePh)}
        {textArea(t.assumptions, "assumptions", t.assumptionsPh)}

        <fieldset>
          <div className="flex items-center justify-between mb-2">
            <legend className="font-semibold">{t.milestones}</legend>
            <button
              type="button"
              onClick={() => setData((d) => ({ ...d, milestones: [...d.milestones, { name: "", date: "", amount: 0 }] }))}
              className="text-sm text-[var(--accent)] hover:underline"
            >
              + {t.addMilestone}
            </button>
          </div>
          <div className="space-y-2">
            {data.milestones.map((m, i) => (
              <div key={i} className="flex gap-2 items-start flex-wrap sm:flex-nowrap">
                <input className={`${inputCls} flex-1`} placeholder={t.milestoneName} value={m.name} onChange={(e) => setMilestone(i, { name: e.target.value })} />
                <input type="date" className={`${inputCls} sm:w-36`} aria-label={t.milestoneDate} value={m.date} onChange={(e) => setMilestone(i, { date: e.target.value })} />
                <input type="number" step="0.01" min="0" className={`${inputCls} sm:w-28`} aria-label={t.milestoneAmount} value={m.amount} onChange={(e) => setMilestone(i, { amount: Number(e.target.value) })} />
                <button
                  type="button"
                  onClick={() => setData((x) => ({ ...x, milestones: x.milestones.length > 1 ? x.milestones.filter((_, idx) => idx !== i) : x.milestones }))}
                  className="px-2 py-2 text-[var(--muted)] hover:text-red-500"
                  aria-label={t.remove}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          <p className="mt-1 text-xs text-[var(--muted)]">
            {t.total}: <strong>{formatMoney(totals.total, data.currency)}</strong>
          </p>
        </fieldset>

        {textArea(t.paymentTerms, "paymentTerms", t.paymentTermsPh)}

        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input type="checkbox" checked={data.includeChangeClause} onChange={(e) => set("includeChangeClause", e.target.checked)} className="accent-[var(--accent)]" />
          {t.changeClause}
        </label>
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
              <div className="font-semibold">{data.date || "—"}</div>
            </div>
          </div>
          <div className="font-bold">{data.projectTitle || "—"}</div>
          <div className="text-xs text-slate-500 mb-3">
            {t.startDate}: {data.startDate || "—"} · {t.endDate}: {data.endDate || "—"}
            {days ? ` · ${t.duration}: ${days} ${t.days}` : ""}
          </div>
          <div className="flex justify-between gap-4 mb-2">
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
          {previewBlock(t.background, data.background)}
          {previewBlock(t.objectives, data.objectives)}
          {data.deliverables.some((d) => d.name || d.description) ? (
            <div className="mt-3">
              <div className="font-semibold text-xs mb-1">{t.deliverables}</div>
              <table className="w-full text-xs">
                <tbody>
                  {data.deliverables
                    .filter((d) => d.name || d.description)
                    .map((d, i) => (
                      <tr key={i} className="border-b border-slate-100 align-top">
                        <td className="py-1 pr-2 font-medium">{d.name || "—"}</td>
                        <td className="py-1 pr-2">{d.description || "—"}</td>
                        <td className="py-1 text-right text-slate-500">{d.due}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          ) : null}
          {previewBlock(t.outOfScope, data.outOfScope)}
          {previewBlock(t.acceptance, data.acceptance)}
          {previewBlock(t.assumptions, data.assumptions)}
          <div className="mt-3">
            <div className="font-semibold text-xs mb-1">{t.milestones}</div>
            <table className="w-full text-xs">
              <tbody>
                {data.milestones.map((m, i) => (
                  <tr key={i} className="border-b border-slate-100">
                    <td className="py-1 pr-2">{m.name || "—"}</td>
                    <td className="py-1 pr-2 text-slate-500">{m.date}</td>
                    <td className="py-1 pr-2 text-right text-slate-500">{totals.shares[i]}%</td>
                    <td className="py-1 text-right">{formatMoney(milestoneAmount(m), data.currency)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex justify-between font-bold text-sm border-t-2 border-slate-800 pt-1.5 mt-1.5">
              <span>{t.total}</span>
              <span style={{ color: accent }}>{formatMoney(totals.total, data.currency)}</span>
            </div>
          </div>
          {previewBlock(t.paymentTerms, data.paymentTerms)}
          {data.includeChangeClause ? previewBlock(t.changeClauseTitle, t.changeClauseText) : null}
        </div>
        <Actions t={tt} state={state} price="$3" onFree={onFreePreview} onUnlock={onUnlock} locale={locale} />
      </div>
    </div>
  );
}
