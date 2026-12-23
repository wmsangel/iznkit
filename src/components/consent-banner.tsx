"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { CONSENT_KEY } from "@/lib/consent-regions";

const COPY = {
  en: {
    text: "In the EU, UK, Switzerland and the rest of the EEA, analytics and ad cookies stay off until you accept. Elsewhere they work from the start; you can turn them off here at any time, and a Global Privacy Control signal from your browser counts as a decline.",
    accept: "Accept",
    decline: "Decline",
    more: "Privacy",
  },
  ru: {
    text: "В ЕС, Великобритании, Швейцарии и остальных странах ЕЭЗ cookie аналитики и рекламы выключены, пока вы не согласитесь. В других странах они работают с самого начала; отключить их можно здесь в любой момент, а сигнал Global Privacy Control от браузера считается отказом.",
    accept: "Принять",
    decline: "Отклонить",
    more: "Подробнее",
  },
};

const KEY = CONSENT_KEY;
export const CONSENT_OPEN_EVENT = "iznkit:consent-open";

export function ConsentBanner({ locale }: { locale: Locale }) {
  const [show, setShow] = useState(false);
  const c = COPY[locale];

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setShow(true);
    } catch {
      /* storage unavailable — don't nag */
    }
    // "Cookie settings" in the footer reopens the banner so the choice can be changed any time.
    const open = () => setShow(true);
    window.addEventListener(CONSENT_OPEN_EVENT, open);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, open);
  }, []);

  function choose(granted: boolean) {
    const v = granted ? "granted" : "denied";
    try {
      localStorage.setItem(KEY, v);
    } catch {
      /* ignore */
    }
    window.gtag?.("consent", "update", {
      ad_storage: v,
      ad_user_data: v,
      ad_personalization: v,
      analytics_storage: v,
    });
    // Let the support FAB (hidden while this banner is up) appear immediately.
    try {
      window.dispatchEvent(new Event("iznkit:consent"));
    } catch {
      /* ignore */
    }
    setShow(false);
  }

  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[41] p-3 sm:p-4">
      <div className="mx-auto max-w-3xl card rounded-xl shadow-lg p-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <p className="text-sm text-[var(--muted)] flex-1">
          {c.text}{" "}
          <Link href={`/${locale}/privacy`} className="text-[var(--accent)] hover:underline">
            {c.more}
          </Link>
        </p>
        <div className="flex gap-2 shrink-0">
          <button
            type="button"
            onClick={() => choose(false)}
            className="btn-outline rounded-lg px-4 py-2 text-sm font-medium"
          >
            {c.decline}
          </button>
          <button
            type="button"
            onClick={() => choose(true)}
            className="btn-primary rounded-lg px-4 py-2 text-sm font-medium"
          >
            {c.accept}
          </button>
        </div>
      </div>
    </div>
  );
}

/** Footer button: lets the visitor change a previous analytics/ads choice at any time. */
export function CookieSettingsButton({ locale }: { locale: Locale }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}
      className="hover:text-[var(--foreground)] transition-colors"
    >
      {locale === "ru" ? "Настройки cookie" : "Cookie settings"}
    </button>
  );
}
