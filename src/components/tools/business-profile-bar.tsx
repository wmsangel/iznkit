"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import { track } from "@/lib/analytics";
import {
  clearProfile,
  isBlank,
  mergeProfile,
  readProfile,
  writeProfile,
  type BusinessProfile,
} from "@/lib/tools/business-profile";

const TEXT = {
  en: {
    title: "Your business details",
    hint: "Type them once and save: invoice, quote, purchase order, receipt and inspection report fill them in for you. They are kept only in this browser; when you generate a PDF they are sent to build the file and are not stored.",
    save: "Save as my details",
    fill: "Fill in saved details",
    forget: "Forget",
    saved: "Saved in this browser",
    failed: "This browser did not allow saving.",
  },
  ru: {
    title: "Ваши реквизиты",
    hint: "Заполните один раз и сохраните: счёт, смета/КП, заказ поставщику, квитанция и акт осмотра подставят их сами. Хранятся только в этом браузере; при создании PDF они отправляются для сборки файла и не сохраняются на сервере.",
    save: "Сохранить как мои",
    fill: "Подставить сохранённые",
    forget: "Удалить",
    saved: "Сохранено в этом браузере",
    failed: "Браузер не разрешил сохранение.",
  },
} as const;

export function BusinessProfileBar({
  locale,
  tool,
  ready,
  name,
  details,
  logo,
  onApply,
}: {
  locale: Locale;
  tool: string;
  /** true once the tool has restored its own draft */
  ready: boolean;
  name: string;
  details: string;
  /** omit for tools without a logo */
  logo?: string | null;
  onApply: (p: BusinessProfile) => void;
}) {
  const t = TEXT[locale];
  const [profile, setProfile] = useState<BusinessProfile | null>(null);
  const [failed, setFailed] = useState(false);
  const applied = useRef(false);

  // Once, after the draft is restored: fill an empty form from the saved details.
  useEffect(() => {
    if (!ready || applied.current) return;
    applied.current = true;
    const p = readProfile(window.localStorage);
    setProfile(p);
    if (p && isBlank({ name, details, logo: logo ?? null })) {
      onApply(p);
      track("tool_use", { tool, action: "profile_fill" });
    }
  }, [ready, name, details, logo, onApply, tool]);

  const next = mergeProfile(profile, { name, details, logo });
  const same = !!profile && profile.name === next.name && profile.details === next.details && profile.logo === next.logo;

  function save() {
    const ok = writeProfile(window.localStorage, next);
    setFailed(!ok);
    if (!ok) return;
    setProfile(next);
    track("tool_use", { tool, action: "profile_save" });
  }

  const btn = "rounded-md border border-[var(--border)] px-3 py-1.5 text-sm font-medium hover:border-[var(--accent)] disabled:opacity-50";

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
      <p className="text-sm font-semibold">{t.title}</p>
      <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">{t.hint}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {same ? (
          <span className="text-sm text-emerald-500">✓ {t.saved}</span>
        ) : (
          <button type="button" className={btn} disabled={!name.trim()} onClick={save}>
            {t.save}
          </button>
        )}
        {profile && !same ? (
          <button type="button" className={btn} onClick={() => onApply(profile)}>
            {t.fill}
          </button>
        ) : null}
        {profile ? (
          <button
            type="button"
            className="text-sm text-[var(--muted)] hover:text-red-500"
            onClick={() => {
              clearProfile(window.localStorage);
              setProfile(null);
            }}
          >
            {t.forget}
          </button>
        ) : null}
        {failed ? <span className="text-sm text-red-500">{t.failed}</span> : null}
      </div>
    </div>
  );
}
