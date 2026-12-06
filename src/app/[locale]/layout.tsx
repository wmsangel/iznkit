import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/lib/i18n/config";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ConsentBanner } from "@/components/consent-banner";
import { SupportFab } from "@/components/support-fab";
import { Analytics } from "@/components/analytics";
import { GoClickTracker } from "@/components/go-click-tracker";
import { HolidayDecor } from "@/components/holiday-decor";
import { ADSENSE_CLIENT } from "@/lib/ads";
import { SITE_URL } from "@/lib/seo/site";
import "../globals.css";

const sans = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const mono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "iznkit — clean calculators and document generators",
    template: "%s · iznkit",
  },
  description:
    "A quiet set of calculators and document generators that hand you a clean, branded PDF. Free to use right now.",
  applicationName: "iznkit",
  authors: [{ name: "iznkit" }],
  creator: "iznkit",
  publisher: "iznkit",
  category: "technology",
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "ute90jV2NyS9ys9AOKhz_TDwujA-z4uYBt1EfPkb5NQ",
    yandex: "d36ff35a574e84e1",
    other: {
      "google-adsense-account": ADSENSE_CLIENT,
      "mitgo-verification": "f217f62a-78d6-4b9d-8872-9e89a536ee3c",
    },
  },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

// This is the app's root layout — it renders <html>/<body>. Nesting the root
// layout in the [locale] segment is the supported i18n pattern and lets us set
// <html lang> correctly at render time (the middleware guarantees every HTML
// request is prefixed with a valid locale).
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable} h-full antialiased`}
    >
      <head>
        {/* AdSense loader as a plain server-rendered tag in <head> (Google's reviewer must
            find it in the HTML; next/script only emitted a preload under OpenNext). async
            => React 19 treats it as a hoistable RESOURCE, outside hydration, so the helper
            <script> adsbygoogle.js inserts at the top of <head> cannot cause a hydration
            mismatch (React error #418). The Consent Mode defaults run from the first child
            of <body> (below) — inline, during parsing, i.e. before this async script's
            network response arrives. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script
          async
          crossOrigin="anonymous"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        {/* Consent Mode v2 defaults, first thing in <body>: EEA/UK/CH everything denied until
            the visitor opts in; ad_storage denied elsewhere. Runs before the async AdSense
            loader executes. The GA4 block in <Analytics> repeats these harmlessly. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;" +
              "gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});" +
              "gtag('consent','default',{region:['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'],ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});" +
              "try{var _c=localStorage.getItem('iznkit:consent');if(_c==='granted'){gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});}else if(_c==='denied'){gtag('consent','update',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});}}catch(e){}",
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('iznkit:theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t;}catch(e){}})();",
          }}
        />
        {/* izn-beacon queue stub — must run before b.js so tool_opened (fired at
            hydration) is queued, not lost. See beacon README. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.iznTrack=window.iznTrack||function(){(window.iznTrackQ=window.iznTrackQ||[]).push(arguments)};",
          }}
        />
        <HolidayDecor />
        <SiteHeader locale={locale} />
        <main className="flex-1">{children}</main>
        <SiteFooter locale={locale} />
        <ConsentBanner locale={locale} />
        <SupportFab locale={locale} />
        {/* Arms affiliate links (a[data-go]) on a real press and counts the click —
            the HTML carries no partner or /go URL (variant B', see gotoken.ts). */}
        <GoClickTracker />
        {/* GA4 + AdSense + Yandex Metrika — only in a production build AND only on
            the canonical host iznkit.com (the Analytics component checks hostname,
            so preview/mirror aliases like *.vercel.app never start analytics). */}
        {process.env.NODE_ENV === "production" ? <Analytics /> : null}
        {/* Cloudflare Web Analytics — маячок без кук и без согласия; сайт идёт мимо
            прокси, поэтому вставляется руками. Не через next/script: с afterInteractive
            Next сериализует конфиг в RSC-поток и реального <script data-cf-beacon> в HTML
            нет — RUM не стартует. Канонический серверный тег гарантирует атрибут в HTML. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "655ace7d1c49465fb93410161f8a38a8"}'
        />
        {/* izn-beacon — cookieless network event beacon (b.izntools.com, owner
            17.11). Raw server <script> like the CF beacon above: next/script
            afterInteractive serializes into the RSC stream and no real tag lands
            in the HTML. Sends only from network hosts (localhost/preview → 403). */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script defer src="https://b.izntools.com/b.js" />
      </body>
    </html>
  );
}
