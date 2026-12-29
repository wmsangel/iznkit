import QRCode from "qrcode";
import type { Locale } from "@/lib/i18n/config";
import { buildPalettes, rgbToHsl } from "@/lib/tools/color-palette";
import { buildHtml, empty } from "@/lib/tools/sig/html";
import { buildPayload } from "@/lib/tools/wifi-qr";

/**
 * Plain-text answer above a tool and a worked example right under it, for readers
 * and AI assistants that cite the first screen. Examples are produced by the same
 * functions the tools use.
 */

const UPDATED = "2026-12-29";

type Slug = "email-signature" | "color-palette" | "wifi-qr-code";

const ANSWERS: Record<Slug, Record<Locale, { h: string; p: string }>> = {
  "email-signature": {
    en: {
      h: "How to make an HTML email signature for free",
      p: "Type your name, role and contacts below, add a photo link and pick a colour, then press “Copy signature” and paste it into the signature box in Gmail, Outlook or Apple Mail. The result is a small HTML table with inline styles. No account is needed and your details stay in the browser.",
    },
    ru: {
      h: "Как бесплатно сделать HTML-подпись для почты",
      p: "Введите ниже имя, должность и контакты, добавьте ссылку на фото и выберите цвет, затем нажмите «Скопировать подпись» и вставьте её в поле подписи в Gmail, Outlook или Apple Mail. Получается небольшая HTML-таблица со встроенными стилями. Аккаунт не нужен, данные остаются в браузере.",
    },
  },
  "color-palette": {
    en: {
      h: "Color palette from one HEX color: tints, shades and harmonies",
      p: "Enter a base color and you get five tints (lightness moves toward white in equal steps of one sixth), five shades (toward black the same way) and three harmonies on the HSL wheel: complementary at 180°, analogous at ±30° and triad at 120°. Click any swatch to copy its HEX code.",
    },
    ru: {
      h: "Палитра из одного HEX-цвета: оттенки и гармонии",
      p: "Введите базовый цвет и получите пять светлых оттенков (светлота движется к белому равными шагами по одной шестой), пять тёмных (так же к чёрному) и три гармонии на круге HSL: комплементарную на 180°, аналоговую на ±30° и триаду через 120°. Клик по образцу копирует HEX-код.",
    },
  },
  "wifi-qr-code": {
    en: {
      h: "How to make a Wi-Fi QR code",
      p: "Enter the network name (SSID), the password and the security type below, then download the code as PNG or SVG. A phone camera that scans it offers to join the network, so guests do not type the password. The code holds a short text line in the WIFI: format and is generated in your browser.",
    },
    ru: {
      h: "Как сделать QR-код для подключения к Wi-Fi",
      p: "Введите ниже имя сети (SSID), пароль и тип защиты, затем скачайте код в PNG или SVG. Камера телефона, считавшая код, предлагает подключиться к сети, и гостям не нужно набирать пароль. Внутри кода — короткая строка формата WIFI:, и создаётся он прямо в браузере.",
    },
  },
};

export function ToolAnswer({ locale, slug }: { locale: Locale; slug: Slug }) {
  const a = ANSWERS[slug][locale];
  return (
    <div className="mt-5 max-w-3xl">
      <h2 className="text-lg font-semibold">{a.h}</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{a.p}</p>
      <p className="mt-1 text-xs text-[var(--muted)]">
        {locale === "ru" ? "Обновлено" : "Updated"}: <time dateTime={UPDATED}>{UPDATED}</time>
      </p>
    </div>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} className="border-b border-[var(--border)] py-1.5 pr-4 text-left font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              {r.map((c, i) => (
                <td key={i} className="border-b border-[var(--border)] py-1.5 pr-4 align-top text-[var(--muted)]">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SignatureSample({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const html = buildHtml({
    ...empty(),
    name: ru ? "Анна Петрова" : "Anna Petrova",
    role: ru ? "Менеджер по продажам" : "Sales manager",
    company: ru ? "Название компании" : "Company name",
    phone: "+1 555 0100",
    email: "anna@example.com",
    website: "example.com",
  });
  return (
    <>
      <h2 className="text-lg font-semibold">{ru ? "Пример подписи для письма" : "Email signature example"}</h2>
      <div
        className="mt-4 overflow-x-auto rounded-lg border border-[var(--border)] bg-white p-4"
        // fixed sample data, escaped by buildHtml
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <Table
        head={ru ? ["Почта", "Куда вставить"] : ["Mail client", "Where to paste it"]}
        rows={[
          ["Gmail", ru ? "Настройки → Все настройки → Общие → Подпись" : "Settings → See all settings → General → Signature"],
          [ru ? "Outlook в браузере и новый Outlook" : "Outlook on the web and new Outlook", ru ? "Параметры → Учётные записи → Подписи" : "Settings → Accounts → Signatures"],
          [ru ? "Классический Outlook для Windows" : "Classic Outlook for Windows", ru ? "Файл → Параметры → Почта → Подписи" : "File → Options → Mail → Signatures"],
          ["Apple Mail", ru ? "Mail → Настройки → Подписи" : "Mail → Settings → Signatures"],
        ]}
      />
    </>
  );
}

function PaletteSample({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const base = "#1b6a49";
  const n = parseInt(base.slice(1), 16);
  const p = buildPalettes(rgbToHsl({ r: n >> 16, g: (n >> 8) & 255, b: n & 255 }));
  const rows: [string, string[]][] = [
    [ru ? "Светлые оттенки" : "Tints", p.tints],
    [ru ? "Тёмные оттенки" : "Shades", p.shades],
    [ru ? "Комплементарная" : "Complementary", p.complementary],
    [ru ? "Аналоговая" : "Analogous", p.analogous],
    [ru ? "Триада" : "Triad", p.triad],
  ];
  return (
    <>
      <h2 className="text-lg font-semibold">{ru ? `Пример палитры для ${base}` : `Palette example for ${base}`}</h2>
      <Table head={ru ? ["Ряд", "HEX-коды"] : ["Row", "HEX codes"]} rows={rows.map(([k, v]) => [k, v.join("  ")])} />
    </>
  );
}

async function WifiSample({ locale }: { locale: Locale }) {
  const ru = locale === "ru";
  const payload = buildPayload("Example-Guest", "example-password", "WPA", false);
  const svg = await QRCode.toString(payload, { type: "svg", margin: 1, errorCorrectionLevel: "M" });
  return (
    <>
      <h2 className="text-lg font-semibold">{ru ? "Пример QR-кода Wi-Fi" : "Wi-Fi QR code example"}</h2>
      <p className="mt-2 text-sm text-[var(--muted)]">
        {ru ? "Сеть Example-Guest, пароль example-password, защита WPA. В коде записана строка:" : "Network Example-Guest, password example-password, WPA security. The code contains this line:"}
      </p>
      <p className="mt-2 break-all rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 font-mono text-sm">{payload}</p>
      <div
        role="img"
        aria-label={ru ? "Пример QR-кода для сети Example-Guest" : "Sample QR code for the Example-Guest network"}
        className="mt-4 w-40 rounded-lg bg-white p-2"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <Table
        head={ru ? ["Часть строки", "Что означает"] : ["Part", "Meaning"]}
        rows={[
          ["T:", ru ? "тип защиты: WPA, WEP или nopass" : "security type: WPA, WEP or nopass"],
          ["S:", ru ? "имя сети (SSID)" : "network name (SSID)"],
          ["P:", ru ? "пароль; нет у открытой сети" : "password; omitted for an open network"],
          ["H:true", ru ? "добавляется для скрытой сети" : "added for a hidden network"],
        ]}
      />
    </>
  );
}

export function ToolSample({ locale, slug }: { locale: Locale; slug: Slug }) {
  return (
    <div id="sample" className="mt-12 max-w-3xl">
      {slug === "email-signature" ? <SignatureSample locale={locale} /> : null}
      {slug === "color-palette" ? <PaletteSample locale={locale} /> : null}
      {slug === "wifi-qr-code" ? <WifiSample locale={locale} /> : null}
    </div>
  );
}
