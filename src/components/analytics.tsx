"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { consentDefaultScript } from "@/lib/consent-regions";
import { YandexMetrika } from "./yandex-metrika";

const GA_ID = "G-PE4C500X45";

/**
 * Canonical production host. Analytics (GA4, AdSense, Yandex Metrika) must run
 * ONLY here — not on preview/mirror aliases like *.vercel.app, which share
 * NODE_ENV=production and would otherwise pollute stats and set cookies where
 * we don't control the privacy surface. The check is client-side (hostname)
 * because the mirror serves the same server-rendered HTML.
 */
const PROD_HOST = "iznkit.com";

export function Analytics() {
  const [onProd, setOnProd] = useState(false);
  useEffect(() => {
    setOnProd(window.location.hostname === PROD_HOST);
  }, []);

  if (!onProd) return null;

  return (
    <>
      {/* Google Analytics 4 — Consent Mode v2 (see src/lib/consent-regions.ts): EEA/UK/CH denied until
          the visitor opts in; elsewhere granted unless Global Privacy Control. */}
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`${consentDefaultScript()}
gtag('js', new Date());
var _u=new URL(location.href);['q','s','query','search'].forEach(function(k){_u.searchParams.delete(k)});
gtag('config', '${GA_ID}', {page_location:_u.toString()});`}
      </Script>
      {/* The AdSense loader is NOT here any more: it lives as a plain server-rendered
          <script async> in the layout <head>, after the Consent Mode defaults — Google's
          reviewer looks for the tag in the HTML, and next/script only emitted a preload. */}
      {/* Yandex Metrika + Webvisor — loads only after an explicit "accept" in the
          banner (opt-in), so EEA/UK/CH visitors who don't opt in are never tracked. */}
      <YandexMetrika />
    </>
  );
}
