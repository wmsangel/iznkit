"use client";

import { useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { track } from "@/lib/analytics";
import { buildZip } from "@/lib/zip";
import { fileNames, parseTeam, sizeBucket, teamSignatureHtml, type TeamDefaults } from "@/lib/tools/sig/team";

const inputCls =
  "w-full rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]";
const labelCls = "block text-xs font-medium text-[var(--muted)] mb-1";

export function SigTeamPanel({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).sig;
  const [text, setText] = useState("");
  const [defaults, setDefaults] = useState<TeamDefaults>({ company: "", website: "", linkedin: "", accent: "#4f46e5" });
  const [done, setDone] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const previewed = useRef(false);

  const parsed = useMemo(() => parseTeam(text), [text]);
  const previews = useMemo(
    () => parsed.rows.slice(0, 3).map((r) => teamSignatureHtml(r, defaults)),
    [parsed, defaults],
  );

  function onText(v: string) {
    setText(v);
    setDone(false);
    if (!previewed.current && parseTeam(v).rows.length > 0) {
      previewed.current = true;
      track("tool_used", { tool: "email-signature", action: "team_preview", mode: "team" });
    }
  }

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || file.size > 1024 * 1024) return;
    const reader = new FileReader();
    reader.onload = () => onText(String(reader.result));
    reader.readAsText(file);
  }

  function download() {
    const enc = new TextEncoder();
    const names = fileNames(parsed.rows);
    const files = parsed.rows.map((r, i) => ({
      name: names[i],
      data: enc.encode(
        `<!doctype html><html><head><meta charset="utf-8"><title>${names[i]}</title></head><body>${teamSignatureHtml(r, defaults)}</body></html>`,
      ),
    }));
    files.push({ name: "README.txt", data: enc.encode(`${t.teamReadmeTitle}\n\n${t.teamReadme}\n`) });
    const blob = new Blob([buildZip(files) as BlobPart], { type: "application/zip" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "email-signatures.zip";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    track("download", { item: "email-signature", tool: "email-signature", format: "zip", mode: "team", size: sizeBucket(parsed.rows.length) });
    setDone(true);
  }

  const shared = (key: keyof TeamDefaults, label: string) => (
    <div>
      <label className={labelCls}>{label}</label>
      <input className={inputCls} value={defaults[key]} onChange={(e) => setDefaults((d) => ({ ...d, [key]: e.target.value }))} />
    </div>
  );

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-4">
        <p className="text-sm text-[var(--muted)]">{t.teamIntro}</p>
        <div>
          <div className="flex items-center justify-between">
            <label className={labelCls}>{t.teamPaste}</label>
            <label className="text-sm text-[var(--accent)] hover:underline cursor-pointer">
              + {t.teamUpload}
              <input ref={fileInput} type="file" accept=".csv,.tsv,.txt,text/csv,text/plain" className="hidden" onChange={onFile} />
            </label>
          </div>
          <textarea
            className={`${inputCls} font-mono`}
            rows={9}
            spellCheck={false}
            placeholder={t.teamHeaderPh}
            value={text}
            onChange={(e) => onText(e.target.value)}
          />
          <p className="mt-1 text-xs text-[var(--muted)]">{t.teamPasteHint}</p>
        </div>
        <fieldset className="space-y-3">
          <legend className="font-semibold">{t.teamShared}</legend>
          <p className="text-xs text-[var(--muted)]">{t.teamSharedHint}</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {shared("company", t.company)}
            {shared("website", t.website)}
          </div>
          {shared("linkedin", t.linkedin)}
          <div>
            <label className={labelCls}>{t.accent}</label>
            <input type="color" value={defaults.accent} onChange={(e) => setDefaults((d) => ({ ...d, accent: e.target.value }))} className="h-10 w-16 rounded border border-[var(--border)] bg-transparent" />
          </div>
        </fieldset>
      </div>

      <div className="lg:sticky lg:top-20 self-start space-y-4">
        {parsed.rows.length === 0 ? (
          <p className="rounded-xl border border-dashed border-[var(--border)] p-6 text-sm text-[var(--muted)]">{t.teamEmpty}</p>
        ) : (
          <>
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              {t.teamPreview} · {parsed.rows.length} {t.teamFound}
            </div>
            {previews.map((h, i) => (
              <div key={i} className="rounded-xl border border-[var(--border)] bg-white p-5 shadow-sm overflow-x-auto">
                <div dangerouslySetInnerHTML={{ __html: h }} />
              </div>
            ))}
            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 space-y-3">
              {!parsed.hadHeader ? <p className="text-xs text-amber-600">{t.teamNoHeader}</p> : null}
              {parsed.skipped ? <p className="text-xs text-[var(--muted)]">{parsed.skipped} {t.teamSkipped}</p> : null}
              {parsed.truncated ? <p className="text-xs text-amber-600">{t.teamTruncated}</p> : null}
              <button type="button" onClick={download} className="btn-primary w-full rounded-lg px-4 py-2.5 text-sm font-semibold">
                {done ? t.teamDownloaded : `${t.teamDownload} (${parsed.rows.length})`}
              </button>
              <p className="text-xs text-[var(--muted)]">{t.howTo}</p>
              <ul className="text-xs text-[var(--muted)] space-y-1 list-disc pl-4">
                {t.howToSteps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
