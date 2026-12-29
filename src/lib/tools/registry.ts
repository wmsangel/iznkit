import type { Locale } from "@/lib/i18n/config";

/** A localized string: same shape for every UI language we support. */
export type L10n = Record<Locale, string>;

export type ToolStatus = "live" | "soon";

export interface ToolDef {
  /** URL slug, used at /[locale]/tools/<slug> */
  slug: string;
  title: L10n;
  blurb: L10n;
  status: ToolStatus;
  popular?: boolean;
  /** one-time unlock price in cents (USD), for display; real pricing handled by payment provider */
  priceCents: number;
  /** optional affiliate category key (see src/lib/affiliates.ts) for a "You may like" block */
  affiliate?: string;
}

export type SectionId =
  | "documents"
  | "realestate"
  | "freelance"
  | "marketing"
  | "ecommerce"
  | "developer"
  | "utilities"
  | "everyday";

export interface SectionDef {
  id: SectionId;
  emoji: string;
  title: L10n;
  blurb: L10n;
  tools: ToolDef[];
}

export const sections: SectionDef[] = [
  {
    id: "documents",
    emoji: "📄",
    title: { en: "Documents", ru: "Документы" },
    blurb: {
      en: "Generate clean, ready-to-send business documents.",
      ru: "Генераторы аккуратных документов, готовых к отправке.",
    },
    tools: [
      {
        slug: "invoice",
        status: "live",
        popular: true,
        priceCents: 300,
        affiliate: "pdf-tools",
        title: { en: "Invoice generator", ru: "Генератор счёта" },
        blurb: {
          en: "A polished PDF invoice in under a minute.",
          ru: "Аккуратный PDF-счёт меньше чем за минуту.",
        },
      },
      {
        slug: "schet-faktura",
        status: "live",
        priceCents: 0,
        affiliate: "pdf-tools",
        title: { en: "Счёт-фактура (RU VAT invoice)", ru: "Генератор счёта-фактуры" },
        blurb: {
          en: "A Russian счёт-фактура PDF following the Decree 1137 layout.",
          ru: "Счёт-фактура в PDF по форме постановления № 1137.",
        },
      },
      {
        slug: "upd",
        status: "live",
        priceCents: 0,
        affiliate: "pdf-tools",
        title: { en: "УПД (universal transfer document)", ru: "Генератор УПД" },
        blurb: {
          en: "A Russian УПД PDF — status 1 (VAT invoice + transfer) or 2.",
          ru: "УПД в PDF — статус 1 (счёт-фактура + передаточный) или 2.",
        },
      },
      {
        slug: "torg12",
        status: "live",
        priceCents: 0,
        affiliate: "pdf-tools",
        title: { en: "ТОРГ-12 (goods consignment note)", ru: "Генератор ТОРГ-12" },
        blurb: {
          en: "A Russian ТОРГ-12 goods note PDF in the unified form № 132.",
          ru: "Товарная накладная ТОРГ-12 в PDF по форме № 132.",
        },
      },
      {
        slug: "akt-sverki",
        status: "live",
        priceCents: 0,
        affiliate: "pdf-tools",
        title: { en: "Акт сверки (reconciliation statement)", ru: "Генератор акта сверки" },
        blurb: {
          en: "A Russian reconciliation statement PDF — mutual settlements for a period.",
          ru: "Акт сверки взаимных расчётов в PDF — за период, по договору.",
        },
      },
      {
        slug: "quote",
        status: "live",
        priceCents: 500,
        affiliate: "pdf-tools",
        title: { en: "Quote / estimate", ru: "Смета / КП" },
        blurb: {
          en: "Send a professional quote clients can say yes to.",
          ru: "Профессиональное КП, на которое легко согласиться.",
        },
      },
      {
        slug: "purchase-order",
        status: "live",
        priceCents: 300,
        affiliate: "pdf-tools",
        title: { en: "Purchase order", ru: "Заказ поставщику" },
        blurb: {
          en: "Order from a supplier with a clean PO.",
          ru: "Закажите у поставщика аккуратным заказом.",
        },
      },
      {
        slug: "change-order",
        status: "live",
        priceCents: 300,
        affiliate: "pdf-tools",
        title: { en: "Change order", ru: "Изменение к договору" },
        blurb: {
          en: "Amend a signed contract with a clear change order PDF.",
          ru: "Оформите изменение к подписанному договору в PDF.",
        },
      },
      {
        slug: "statement-of-work",
        status: "live",
        priceCents: 300,
        affiliate: "pdf-tools",
        title: { en: "Statement of work (SOW)", ru: "ТЗ и объём работ (SOW)" },
        blurb: {
          en: "Define scope, deliverables, milestones and payments in one PDF.",
          ru: "Объём, результаты, этапы и оплата в одном PDF.",
        },
      },
      {
        slug: "progress-invoice",
        status: "live",
        priceCents: 300,
        affiliate: "pdf-tools",
        title: { en: "Progress invoice template", ru: "Счёт по степени готовности" },
        blurb: {
          en: "Bill a fixed-price job by percent complete, with retainage.",
          ru: "Счёт по проценту выполнения договора, с удержанием.",
        },
      },
      {
        slug: "delivery-note",
        status: "live",
        priceCents: 300,
        affiliate: "pdf-tools",
        title: { en: "Delivery note", ru: "Товарная накладная" },
        blurb: {
          en: "A clean delivery note with sign-off lines.",
          ru: "Аккуратная накладная с местом для подписей.",
        },
      },
      {
        slug: "gift-certificate",
        status: "live",
        popular: true,
        priceCents: 400,
        title: { en: "Gift certificate", ru: "Подарочный сертификат" },
        blurb: {
          en: "18 designs — a beautiful gift certificate or coupon.",
          ru: "18 дизайнов — красивый подарочный сертификат или купон.",
        },
      },
      {
        slug: "receipt",
        status: "live",
        priceCents: 200,
        affiliate: "pdf-tools",
        title: { en: "Receipt generator", ru: "Генератор чека" },
        blurb: {
          en: "A clean proof-of-payment receipt in seconds.",
          ru: "Аккуратная квитанция об оплате за секунды.",
        },
      },
      {
        slug: "inspection-report",
        status: "live",
        popular: true,
        priceCents: 400,
        title: { en: "Inspection report", ru: "Акт осмотра" },
        blurb: {
          en: "Turn field notes and photos into a consistent report.",
          ru: "Заметки и фото с объекта — в единый отчёт.",
        },
      },
      {
        slug: "nda",
        status: "live",
        popular: true,
        priceCents: 500,
        title: { en: "NDA / contract", ru: "NDA / договор" },
        blurb: {
          en: "Fill a proven template, get a signed-ready PDF.",
          ru: "Заполните проверенный шаблон — получите готовый PDF.",
        },
      },
    ],
  },
  {
    id: "realestate",
    emoji: "🏠",
    title: { en: "Real estate", ru: "Недвижимость" },
    blurb: {
      en: "Decide with numbers before you sign.",
      ru: "Решайте цифрами до того, как подписать.",
    },
    tools: [
      {
        slug: "rental-yield",
        status: "live",
        popular: true,
        priceCents: 300,
        title: { en: "Rental yield calculator", ru: "Доходность аренды" },
        blurb: {
          en: "Is this property worth buying to rent out?",
          ru: "Стоит ли покупать эту квартиру под сдачу?",
        },
      },
    ],
  },
  {
    id: "freelance",
    emoji: "💼",
    title: { en: "Freelance & taxes", ru: "Фриланс и налоги" },
    blurb: {
      en: "Know what you keep and what to charge.",
      ru: "Понимайте, сколько останется и сколько брать.",
    },
    tools: [
      {
        slug: "llc-cost",
        // Published 2026-12-07; unread states show "not verified yet" with the check date.
        status: "live",
        priceCents: 0,
        title: { en: "LLC cost by state", ru: "Стоимость LLC по штатам" },
        blurb: {
          en: "What an LLC really costs in each US state — filing, annual reports, taxes.",
          ru: "Сколько на самом деле стоит LLC в каждом штате США — регистрация, отчёты, налоги.",
        },
      },
      {
        slug: "self-employed-tax",
        status: "live",
        popular: true,
        priceCents: 300,
        affiliate: "education",
        title: { en: "Freelance tax estimate", ru: "Налог самозанятого" },
        blurb: {
          en: "Estimate your tax and take-home in seconds.",
          ru: "Оцените налог и «чистыми» за секунды.",
        },
      },
      {
        slug: "hourly-rate",
        status: "live",
        priceCents: 300,
        affiliate: "education",
        title: { en: "Hourly rate calculator", ru: "Калькулятор ставки" },
        blurb: {
          en: "Work out the rate that hits your income goal.",
          ru: "Ставка, которая закрывает вашу цель по доходу.",
        },
      },
      {
        slug: "timesheet",
        status: "live",
        priceCents: 300,
        title: { en: "Timesheet", ru: "Табель учёта часов" },
        blurb: {
          en: "Log hours and turn them into a clean PDF.",
          ru: "Учёт часов — в аккуратный PDF с итогом.",
        },
      },
    ],
  },
  {
    id: "marketing",
    emoji: "📈",
    title: { en: "Marketing & SEO", ru: "Маркетинг и SEO" },
    blurb: {
      en: "Small tools to plan and measure campaigns.",
      ru: "Мини-инструменты для планирования и замеров.",
    },
    tools: [
      {
        slug: "utm-builder",
        status: "live",
        priceCents: 0,
        title: { en: "UTM builder", ru: "UTM-генератор" },
        blurb: {
          en: "Consistent, trackable campaign links.",
          ru: "Единые ссылки с корректными метками.",
        },
      },
      {
        slug: "ad-roi",
        status: "live",
        priceCents: 300,
        title: { en: "Ad ROI calculator", ru: "ROI рекламы" },
        blurb: {
          en: "See if the spend actually pays off.",
          ru: "Понять, окупается ли рекламный бюджет.",
        },
      },
    ],
  },
  {
    id: "ecommerce",
    emoji: "🛒",
    title: { en: "E-commerce", ru: "E-commerce" },
    blurb: {
      en: "Unit economics for marketplace sellers.",
      ru: "Юнит-экономика для продавцов маркетплейсов.",
    },
    tools: [
      {
        slug: "unit-economics",
        status: "live",
        popular: true,
        priceCents: 500,
        title: {
          en: "Marketplace unit economics",
          ru: "Юнит-экономика маркетплейса",
        },
        blurb: {
          en: "Profit per sale across marketplaces, with a report.",
          ru: "Прибыль с продажи по площадкам, с отчётом.",
        },
      },
      {
        slug: "marketplace-payout",
        status: "live",
        priceCents: 0,
        title: {
          en: "Marketplace payout calculator",
          ru: "Калькулятор выплаты маркетплейса",
        },
        blurb: {
          en: "What the marketplace keeps and what you get paid.",
          ru: "Сколько удержит маркетплейс и что придёт на руки.",
        },
      },
      {
        slug: "marketplace-price",
        status: "live",
        priceCents: 0,
        title: {
          en: "Marketplace price calculator",
          ru: "Калькулятор цены для маркетплейса",
        },
        blurb: {
          en: "The sell price that hits your target margin after fees.",
          ru: "Цена продажи под целевую маржу после всех сборов.",
        },
      },
      {
        slug: "marketplace-commissions",
        status: "live",
        priceCents: 0,
        title: {
          en: "Marketplace commissions: official tariff pages",
          ru: "Комиссии Ozon, Wildberries и Яндекс Маркета: официальные тарифы",
        },
        blurb: {
          en: "Official tariff pages and verified Yandex Market fees.",
          ru: "Официальные страницы тарифов и проверенные комиссии Яндекс Маркета.",
        },
      },
      {
        slug: "marketplace-taxes",
        status: "live",
        priceCents: 0,
        title: {
          en: "Marketplace seller tax calculator (Russia)",
          ru: "Калькулятор налогов для продавца маркетплейса",
        },
        blurb: {
          en: "Compare УСН, АУСН and НПД tax for a Russian marketplace seller.",
          ru: "Сравните налог по УСН, АУСН и НПД для продавца маркетплейса.",
        },
      },
      {
        slug: "margin-calculator",
        status: "live",
        priceCents: 0,
        title: { en: "Margin calculator", ru: "Калькулятор маржи" },
        blurb: {
          en: "Profit margin and markup from cost and price.",
          ru: "Маржа и наценка из себестоимости и цены.",
        },
      },
      {
        slug: "margin-vat",
        status: "live",
        priceCents: 0,
        title: { en: "Margin with VAT calculator", ru: "Калькулятор маржи с НДС" },
        blurb: {
          en: "True margin when prices include VAT — VAT stripped out.",
          ru: "Настоящая маржа, когда цены с НДС — налог вычитается.",
        },
      },
      {
        slug: "break-even-calculator",
        status: "live",
        popular: true,
        priceCents: 0,
        title: { en: "Break-even calculator", ru: "Калькулятор безубыточности" },
        blurb: {
          en: "Units and revenue to break even, with a chart.",
          ru: "Точка безубыточности в штуках и деньгах, с графиком.",
        },
      },
    ],
  },
  {
    id: "developer",
    emoji: "⚙️",
    title: { en: "Developer tools", ru: "Инструменты разработчика" },
    blurb: {
      en: "Fast, no-login utilities for everyday coding.",
      ru: "Быстрые утилиты для повседневной разработки, без входа.",
    },
    tools: [
      {
        slug: "json-formatter",
        status: "live",
        popular: true,
        priceCents: 0,
        affiliate: "developer-tools",
        title: { en: "JSON formatter", ru: "JSON-форматтер" },
        blurb: {
          en: "Format, validate and minify JSON in your browser.",
          ru: "Форматирование, проверка и минификация JSON в браузере.",
        },
      },
      {
        slug: "base64",
        status: "live",
        priceCents: 0,
        affiliate: "developer-tools",
        title: { en: "Base64 encoder / decoder", ru: "Base64: кодер и декодер" },
        blurb: {
          en: "Encode or decode Base64 text, UTF-8 safe.",
          ru: "Кодирование и декодирование Base64, с поддержкой UTF-8.",
        },
      },
      {
        slug: "jwt-decoder",
        status: "live",
        priceCents: 0,
        affiliate: "developer-tools",
        title: { en: "JWT decoder", ru: "JWT-декодер" },
        blurb: {
          en: "Decode a JWT's header and payload in your browser.",
          ru: "Декодируйте заголовок и payload JWT в браузере.",
        },
      },
      {
        slug: "regex-tester",
        status: "live",
        priceCents: 0,
        affiliate: "developer-tools",
        title: { en: "Regex tester", ru: "Regex-тестер" },
        blurb: {
          en: "Test regular expressions with live match highlighting.",
          ru: "Проверяйте регулярные выражения с подсветкой совпадений.",
        },
      },
      {
        slug: "url-encode",
        status: "live",
        priceCents: 0,
        affiliate: "developer-tools",
        title: { en: "URL encoder / decoder", ru: "URL-кодер и декодер" },
        blurb: {
          en: "Percent-encode or decode URLs and query strings.",
          ru: "Кодирование и декодирование URL и query-строк.",
        },
      },
      {
        slug: "uuid",
        status: "live",
        priceCents: 0,
        affiliate: "developer-tools",
        title: { en: "UUID generator", ru: "Генератор UUID" },
        blurb: {
          en: "Generate random UUID v4 identifiers in bulk.",
          ru: "Генерация случайных UUID v4, в том числе списком.",
        },
      },
      {
        slug: "hash",
        status: "live",
        priceCents: 0,
        affiliate: "developer-tools",
        title: { en: "Hash generator (SHA)", ru: "Генератор хешей (SHA)" },
        blurb: {
          en: "SHA-1, SHA-256, SHA-384 and SHA-512 of any text.",
          ru: "SHA-1, SHA-256, SHA-384 и SHA-512 для любого текста.",
        },
      },
      {
        slug: "timestamp",
        status: "live",
        priceCents: 0,
        affiliate: "developer-tools",
        title: { en: "Unix timestamp converter", ru: "Конвертер Unix-времени" },
        blurb: {
          en: "Convert Unix timestamps to dates and back.",
          ru: "Конвертация Unix-времени в дату и обратно.",
        },
      },
      {
        slug: "color",
        status: "live",
        priceCents: 0,
        affiliate: "creative-assets",
        title: { en: "Color converter", ru: "Конвертер цветов" },
        blurb: {
          en: "Convert colors between HEX, RGB and HSL.",
          ru: "Конвертация цветов между HEX, RGB и HSL.",
        },
      },
      {
        slug: "text-diff",
        status: "live",
        priceCents: 0,
        affiliate: "developer-tools",
        title: { en: "Text diff / compare", ru: "Сравнение текста (diff)" },
        blurb: {
          en: "Compare two texts and highlight what changed, line by line.",
          ru: "Сравните два текста и подсветите изменения построчно.",
        },
      },
      {
        slug: "cron-parser",
        status: "live",
        priceCents: 0,
        affiliate: "developer-tools",
        title: { en: "Cron expression parser", ru: "Разбор cron-выражения" },
        blurb: {
          en: "Explain a cron schedule in plain English and see the next run times.",
          ru: "Объясните cron-расписание простыми словами и ближайшие запуски.",
        },
      },
      {
        slug: "case-converter",
        status: "live",
        priceCents: 0,
        affiliate: "developer-tools",
        title: { en: "Case converter", ru: "Конвертер регистра" },
        blurb: {
          en: "UPPERCASE, lowercase, Title, camelCase, snake_case and more.",
          ru: "UPPERCASE, lowercase, Title, camelCase, snake_case и другие.",
        },
      },
      {
        slug: "lorem-ipsum",
        status: "live",
        priceCents: 0,
        affiliate: "creative-assets",
        title: { en: "Lorem ipsum generator", ru: "Генератор Lorem Ipsum" },
        blurb: {
          en: "Placeholder text — paragraphs, sentences or words.",
          ru: "Текст-заглушка — абзацы, предложения или слова.",
        },
      },
      {
        slug: "css-gradient-generator",
        status: "live",
        priceCents: 0,
        affiliate: "creative-assets",
        title: { en: "CSS gradient generator", ru: "Генератор CSS-градиентов" },
        blurb: {
          en: "Build a gradient and copy the CSS.",
          ru: "Соберите градиент и скопируйте CSS.",
        },
      },
      {
        slug: "json-to-csv",
        status: "live",
        priceCents: 0,
        affiliate: "developer-tools",
        title: { en: "JSON to CSV converter", ru: "Конвертер JSON ↔ CSV" },
        blurb: {
          en: "Convert JSON to CSV and CSV to JSON in your browser.",
          ru: "Конвертация JSON в CSV и обратно прямо в браузере.",
        },
      },
      {
        slug: "json-to-types",
        status: "live",
        priceCents: 0,
        affiliate: "developer-tools",
        title: { en: "JSON to TypeScript & Go", ru: "JSON → типы TypeScript и Go" },
        blurb: {
          en: "Generate TypeScript interfaces or Go structs from JSON.",
          ru: "Интерфейсы TypeScript или структуры Go из JSON.",
        },
      },
      {
        slug: "yaml-json",
        status: "live",
        priceCents: 0,
        affiliate: "developer-tools",
        title: { en: "YAML ↔ JSON converter", ru: "Конвертер YAML ↔ JSON" },
        blurb: {
          en: "Convert YAML to JSON and JSON to YAML in your browser.",
          ru: "Конвертация YAML в JSON и обратно прямо в браузере.",
        },
      },
      {
        slug: "markdown-preview",
        status: "live",
        priceCents: 0,
        affiliate: "developer-tools",
        title: { en: "Markdown to HTML preview", ru: "Markdown → HTML превью" },
        blurb: {
          en: "Write Markdown, see the HTML preview and copy the source.",
          ru: "Пишите Markdown, смотрите HTML-превью и копируйте исходник.",
        },
      },
      {
        slug: "image-to-base64",
        status: "live",
        priceCents: 0,
        affiliate: "developer-tools",
        title: { en: "Image to Base64", ru: "Картинка в Base64" },
        blurb: {
          en: "Turn an image into a Base64 data URI — in your browser.",
          ru: "Превратите картинку в Base64 data-URI — прямо в браузере.",
        },
      },
      {
        slug: "sql-formatter",
        status: "live",
        priceCents: 0,
        affiliate: "developer-tools",
        title: { en: "SQL formatter & beautifier", ru: "Форматтер SQL" },
        blurb: {
          en: "Format and beautify SQL for 10+ dialects — in your browser.",
          ru: "Форматирование и красивый SQL для 10+ диалектов — в браузере.",
        },
      },
      {
        slug: "webp-converter",
        status: "live",
        affiliate: "developer-tools",
        priceCents: 0,
        title: { en: "Image to WebP converter & compressor", ru: "Конвертер картинок в WebP и сжатие" },
        blurb: {
          en: "Convert images to WebP, JPEG or PNG and shrink the file — in your browser.",
          ru: "Конвертация картинок в WebP, JPEG или PNG и сжатие файла — в браузере.",
        },
      },
      {
        slug: "chmod-calculator",
        status: "live",
        priceCents: 0,
        affiliate: "developer-tools",
        title: { en: "chmod calculator", ru: "Калькулятор chmod (права доступа)" },
        blurb: {
          en: "Build Unix file permissions — octal, symbolic and a ready chmod command.",
          ru: "Соберите права Unix — восьмеричный и символьный вид и готовая команда chmod.",
        },
      },
      {
        slug: "xml-formatter",
        status: "live",
        priceCents: 0,
        affiliate: "developer-tools",
        title: { en: "XML formatter", ru: "Форматтер XML" },
        blurb: {
          en: "Beautify or minify XML and catch parse errors in your browser.",
          ru: "Форматируйте или минифицируйте XML и ловите ошибки разбора в браузере.",
        },
      },
      {
        slug: "minify-beautify",
        status: "live",
        priceCents: 0,
        affiliate: "developer-tools",
        title: { en: "Minify & beautify (HTML/CSS/JS)", ru: "Минификация и форматирование (HTML/CSS/JS)" },
        blurb: {
          en: "Beautify or minify HTML, CSS and JavaScript — locally, with size stats.",
          ru: "Форматируйте или минифицируйте HTML, CSS и JavaScript — локально, со статистикой размера.",
        },
      },
      {
        slug: "cron-builder",
        status: "live",
        priceCents: 0,
        affiliate: "developer-tools",
        title: { en: "Cron expression builder", ru: "Конструктор cron-выражений" },
        blurb: {
          en: "Build a cron schedule from presets or fields, with a plain-language summary.",
          ru: "Соберите cron из пресетов или полей — с описанием простыми словами.",
        },
      },
      {
        slug: "color-palette",
        status: "live",
        priceCents: 0,
        affiliate: "creative-assets",
        title: { en: "Color palette & shades generator", ru: "Палитра и оттенки цвета" },
        blurb: {
          en: "Generate tints, shades and color harmonies from any base color.",
          ru: "Генерируйте оттенки светлее/темнее и гармонии из любого базового цвета.",
        },
      },
    ],
  },
  {
    id: "utilities",
    emoji: "🔧",
    title: { en: "Utilities", ru: "Утилиты" },
    blurb: {
      en: "Quick everyday converters and generators.",
      ru: "Быстрые повседневные конвертеры и генераторы.",
    },
    tools: [
      {
        slug: "email-signature",
        status: "live",
        priceCents: 0,
        affiliate: "creative-assets",
        title: { en: "Email signature", ru: "Подпись для почты" },
        blurb: {
          en: "A clean HTML signature for your team.",
          ru: "Аккуратная HTML-подпись для команды.",
        },
      },
      {
        slug: "qr-code",
        status: "live",
        priceCents: 0,
        title: { en: "QR code generator", ru: "QR-генератор" },
        blurb: {
          en: "Make a QR for a link, Wi-Fi or text.",
          ru: "QR для ссылки, Wi-Fi или текста.",
        },
      },
      {
        slug: "wifi-qr-code",
        status: "live",
        priceCents: 0,
        title: { en: "Wi-Fi QR code generator", ru: "Генератор Wi-Fi QR-кода" },
        blurb: {
          en: "Share your Wi-Fi — guests scan to connect, no typing.",
          ru: "Поделитесь Wi-Fi — гости сканируют и подключаются без ввода.",
        },
      },
      {
        slug: "password-generator",
        status: "live",
        popular: true,
        priceCents: 0,
        affiliate: "password-managers",
        title: { en: "Password generator", ru: "Генератор паролей" },
        blurb: {
          en: "Strong, random passwords — right in your browser.",
          ru: "Надёжные случайные пароли — прямо в браузере.",
        },
      },
      {
        slug: "password-strength",
        status: "live",
        priceCents: 0,
        affiliate: "password-managers",
        title: { en: "Password strength checker", ru: "Проверка надёжности пароля" },
        blurb: {
          en: "Test how strong a password is — entropy and crack time.",
          ru: "Проверка надёжности пароля — энтропия и время взлома.",
        },
      },
      {
        slug: "word-counter",
        status: "live",
        priceCents: 0,
        title: { en: "Word counter", ru: "Счётчик слов" },
        blurb: {
          en: "Words, characters, sentences and reading time.",
          ru: "Слова, символы, предложения и время чтения.",
        },
      },
      {
        slug: "image-size-checker",
        status: "live",
        priceCents: 0,
        affiliate: "creative-assets",
        title: { en: "Image size checker", ru: "Проверка размера изображения" },
        blurb: {
          en: "Dimensions, file size and format of any image.",
          ru: "Размеры, вес файла и формат любого изображения.",
        },
      },
      {
        slug: "image-file-size",
        status: "live",
        priceCents: 0,
        affiliate: "creative-assets",
        title: { en: "Image file size calculator", ru: "Калькулятор веса изображения" },
        blurb: {
          en: "Estimate file size from dimensions and colour depth.",
          ru: "Оценка веса из размеров и глубины цвета.",
        },
      },
      {
        slug: "aspect-ratio-calculator",
        status: "live",
        priceCents: 0,
        affiliate: "creative-assets",
        title: { en: "Aspect ratio calculator", ru: "Калькулятор пропорций" },
        blurb: {
          en: "Resize width and height keeping the same ratio.",
          ru: "Изменение размеров с сохранением пропорций.",
        },
      },
    ],
  },
  {
    id: "everyday",
    emoji: "🧮",
    title: { en: "Everyday calculators", ru: "Повседневные калькуляторы" },
    blurb: {
      en: "Quick, free calculators for daily life.",
      ru: "Быстрые бесплатные калькуляторы на каждый день.",
    },
    tools: [
      {
        slug: "loan-calculator",
        status: "live",
        priceCents: 0,
        title: { en: "Loan calculator", ru: "Кредитный калькулятор" },
        blurb: {
          en: "Monthly payment, total interest and cost.",
          ru: "Ежемесячный платёж, переплата и итог.",
        },
      },
      {
        slug: "tip-calculator",
        status: "live",
        priceCents: 0,
        title: { en: "Tip calculator", ru: "Калькулятор чаевых" },
        blurb: {
          en: "Tip and split the bill in seconds.",
          ru: "Чаевые и деление счёта за секунды.",
        },
      },
      {
        slug: "percentage-calculator",
        status: "live",
        priceCents: 0,
        title: { en: "Percentage calculator", ru: "Калькулятор процентов" },
        blurb: {
          en: "Percent of, change and share — all in one.",
          ru: "Процент от, изменение и доля — всё сразу.",
        },
      },
      {
        slug: "vat-calculator",
        status: "live",
        priceCents: 0,
        title: { en: "VAT calculator", ru: "Калькулятор НДС" },
        blurb: {
          en: "Add or remove VAT — net, tax and gross.",
          ru: "Начислить или выделить НДС — нетто, налог и брутто.",
        },
      },
      {
        slug: "discount-calculator",
        status: "live",
        priceCents: 0,
        title: { en: "Discount calculator", ru: "Калькулятор скидки" },
        blurb: {
          en: "Final price and how much you save.",
          ru: "Итоговая цена и сколько вы экономите.",
        },
      },
      {
        slug: "compound-interest",
        status: "live",
        popular: true,
        priceCents: 0,
        title: { en: "Compound interest calculator", ru: "Сложный процент" },
        blurb: {
          en: "Grow savings with interest and regular deposits.",
          ru: "Рост сбережений с процентом и взносами.",
        },
      },
      {
        slug: "date-difference",
        status: "live",
        priceCents: 0,
        title: { en: "Date difference calculator", ru: "Разница дат" },
        blurb: {
          en: "Days, weeks and months between two dates.",
          ru: "Дни, недели и месяцы между двумя датами.",
        },
      },
      {
        slug: "age-calculator",
        status: "live",
        popular: true,
        priceCents: 0,
        title: { en: "Age calculator", ru: "Калькулятор возраста" },
        blurb: {
          en: "Your exact age in years, months and days.",
          ru: "Точный возраст в годах, месяцах и днях.",
        },
      },
    ],
  },
];

export function getTool(slug: string): { section: SectionDef; tool: ToolDef } | null {
  for (const section of sections) {
    const tool = section.tools.find((t) => t.slug === slug);
    if (tool) return { section, tool };
  }
  return null;
}

export function allTools(): ToolDef[] {
  return sections.flatMap((s) => s.tools);
}
