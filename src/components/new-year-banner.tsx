"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { track } from "@/lib/analytics";

/**
 * New Year greeting card (network task 2026-12-21). Shown from Dec 24 to Jan 10 by the
 * visitor's local date, then it simply never renders again. Fixed under the header in the
 * top-right corner on desktop and as a compact strip above the bottom edge on phones (so it never covers the page title), out of the document flow (no layout shift, no content pushed down),
 * dismissed with the cross for good (localStorage), hidden in print. Colours are explicit
 * so it reads the same in the light and dark themes. No animation.
 *
 * QA: localStorage "izn:decor" = "on" forces it on, "off" forces it off (same switch as
 * the holiday decoration); "izn:newyear" = "closed" is set by the cross.
 */
const COPY = {
  en: {
    title: "Happy New Year from iznkit!",
    text: "Thank you for using our free tools. May 2027 bring fewer documents to chase and more projects to finish.",
    cta: "Browse all tools",
    close: "Close greeting",
  },
  ru: {
    title: "С Новым годом!",
    text: "Спасибо, что пользуетесь бесплатными инструментами iznkit. Пусть в 2027-м будет меньше возни с документами и больше доведённых до конца проектов.",
    cta: "Все инструменты",
    close: "Закрыть поздравление",
  },
} as const;

function inWindow(d: Date): boolean {
  const m = d.getMonth() + 1;
  const day = d.getDate();
  return (m === 12 && day >= 24) || (m === 1 && day <= 10);
}

export function NewYearBanner({ locale }: { locale: Locale }) {
  const [on, setOn] = useState(false);
  const c = COPY[locale];

  useEffect(() => {
    let force: string | null = null;
    let closed: string | null = null;
    try {
      force = localStorage.getItem("izn:decor");
      closed = localStorage.getItem("izn:newyear");
    } catch {
      /* storage blocked: show once per page view, no nagging state to keep */
    }
    if (closed === "closed" && force !== "on") return;
    setOn(force === "on" ? true : force === "off" ? false : inWindow(new Date()));
  }, []);

  if (!on) return null;

  function close() {
    try {
      localStorage.setItem("izn:newyear", "closed");
    } catch {
      /* ignore */
    }
    setOn(false);
  }

  return (
    <div
      role="region"
      aria-label={c.title}
      className="print:hidden fixed z-[35] bottom-[84px] left-3 right-3 sm:bottom-auto sm:top-[68px] sm:left-auto sm:w-[22rem]"
    >
      <div
        className="relative rounded-xl p-4 pr-14 shadow-lg"
        style={{
          backgroundColor: "#0f3d2e",
          color: "#ffffff",
          border: "1px solid #f5d90a",
        }}
      >
        <div className="text-sm font-semibold" style={{ color: "#f5d90a" }}>
          🎄 {c.title}
        </div>
        <p className="mt-1 hidden sm:block text-sm leading-snug" style={{ color: "#ffffff" }}>
          {c.text}
        </p>
        <Link
          href={`/${locale}/tools`}
          onClick={() => track("cta_click", { item: "newyear", placement: "newyear" })}
          className="mt-2 sm:mt-3 inline-flex rounded-lg px-3 py-1.5 text-sm font-medium"
          style={{ backgroundColor: "#ffffff", color: "#0f3d2e" }}
        >
          {c.cta} →
        </Link>
        <button
          type="button"
          onClick={close}
          aria-label={c.close}
          className="absolute top-0 right-0 grid place-items-center w-11 h-11 text-xl leading-none"
          style={{ color: "#ffffff" }}
        >
          ×
        </button>
      </div>
    </div>
  );
}
