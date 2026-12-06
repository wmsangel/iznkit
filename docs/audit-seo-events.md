# Аудит SEO, событий и посадочных — iznkit.com (04.12.2026)

Ветка: `cursor/audit-seo-events` (от `main`). Только этот файл. Код не менялся. Push не делался.

Источник истины: `src/lib/tools/registry.ts`, `src/lib/seo/tool-content.ts`, `src/lib/guides.ts`, `src/lib/analytics.ts`, `src/lib/affiliates/`, `src/app/sitemap.ts`, `src/lib/seo/indexnow.ts`, `src/app/robots.ts`.

Live-инструментов на момент аудита: **69**. Гайдов: **23**.

## Сводка

### Критично
1. **54/69** live-инструментов не дотягивают до стандарта FAQ ≥5 (часто 3–4) — слабый FAQPage и меньше long-tail.
2. **5 metaExtra длиннее 160** (до 194 RU у `marketplace-price`) — обрезка в SERP.
3. **`image-size-checker`**: есть скачивание результата, **нет** `track(... download/copy)` — дыра в воронке (`src/components/tools/image-tool.tsx`).
4. **50/69** live-инструментов без гайда (`toolSlug`) — нет контентного входа; денежные PDF-доки вроде receipt/delivery/timesheet без how-to.
5. Партнёрские URL amazon `tag=` живут в `src/lib/amazon.ts` и собираются ещё в `src/app/go/[id]/route.ts` — ок по букве «вне affiliates/go» почти, но `amazon.ts` формально вне `src/lib/affiliates/` (серое правило).

### Важно
1. Title >~60: RU `marketplace-commissions` (71), плюс 4 гайда EN/RU (61–64) — риск обрезки.
2. Description >160 у 11 страниц (в основном гайды + RU metaExtra калькуляторов) — см. §2.
3. Короткий посадочный контент: 10 самых коротких (EN+RU) — `lorem-ipsum`…`margin-calculator` (274–344 слов суммарно).
4. JSON-LD `HowTo` + `SoftwareApplication` + `FAQPage` на инструментах; при FAQ=3 rich results слабые.
5. Network-ссылки на tool pages уже через `TrackedLink nofollow`; footer/projects тоже.

### Мелочь
1. `password-generator` шлёт `copy_password` → `copy_click` — ок.
2. `site_search` только `len/results/kind` — текст запроса не уходит.
3. `RELATED` в guides — guide→guide; tool→tool через `RelatedTools`.
4. `robots.ts` disallow `/api/`, `/go/` — корректно; sitemap/indexnow синхронны по live.
5. Полный `npm run lint` репо красный (предсуществующее) — вне скоупа.

---

## 1. Реестр vs контент

Критерий: live → EN+RU запись с intro, ≥3 benefits, steps, FAQ≥5, useCases, metaExtra≤160.

- Полностью ок: **14** слагов — `invoice`, `schet-faktura`, `upd`, `torg12`, `nda`, `marketplace-taxes`, `json-formatter`, `chmod-calculator`, `xml-formatter`, `minify-beautify`, `cron-builder`, `color-palette`, `password-generator`, `word-counter`.
- Провалы: **55** (почти все — `faq<5`; часть ещё metaExtra).

| slug | EN gaps | RU gaps | EN words | RU words | EN FAQ | RU FAQ | EN meta | RU meta |
|---|---|---|---:|---:|---:|---:|---:|---:|
| `akt-sverki` | metaExtra>163 | — | 407 | 332 | 5 | 5 | 163 | 140 |
| `quote` | faq<5(3) | faq<5(3) | 242 | 185 | 3 | 3 | 106 | 103 |
| `purchase-order` | faq<5(3) | faq<5(3) | 243 | 183 | 3 | 3 | 108 | 126 |
| `delivery-note` | faq<5(3) | faq<5(3) | 235 | 179 | 3 | 3 | 108 | 120 |
| `gift-certificate` | faq<5(3) | faq<5(3) | 252 | 191 | 3 | 3 | 105 | 117 |
| `receipt` | faq<5(3) | faq<5(3) | 243 | 184 | 3 | 3 | 99 | 98 |
| `inspection-report` | faq<5(4) | faq<5(4) | 264 | 231 | 4 | 4 | 106 | 92 |
| `rental-yield` | faq<5(4) | faq<5(4), metaExtra>164 | 343 | 302 | 4 | 4 | 105 | 164 |
| `self-employed-tax` | faq<5(3) | faq<5(3) | 239 | 196 | 3 | 3 | 90 | 123 |
| `hourly-rate` | faq<5(3) | faq<5(3), metaExtra>171 | 281 | 230 | 3 | 3 | 110 | 171 |
| `timesheet` | faq<5(3) | faq<5(3) | 227 | 179 | 3 | 3 | 103 | 80 |
| `utm-builder` | faq<5(3) | faq<5(3) | 231 | 180 | 3 | 3 | 95 | 89 |
| `ad-roi` | faq<5(3) | faq<5(3) | 262 | 195 | 3 | 3 | 82 | 93 |
| `unit-economics` | faq<5(3) | faq<5(3) | 259 | 217 | 3 | 3 | 127 | 121 |
| `marketplace-payout` | faq<5(4) | faq<5(4) | 295 | 237 | 4 | 4 | 151 | 154 |
| `marketplace-price` | faq<5(4) | faq<5(4), metaExtra>194 | 298 | 231 | 4 | 4 | 158 | 194 |
| `marketplace-commissions` | faq<5(4) | faq<5(4) | 329 | 267 | 4 | 4 | 156 | 159 |
| `margin-calculator` | faq<5(3) | faq<5(3) | 201 | 143 | 3 | 3 | 84 | 77 |
| `margin-vat` | faq<5(4) | faq<5(4) | 362 | 284 | 4 | 4 | 148 | 131 |
| `break-even-calculator` | faq<5(3) | faq<5(3) | 244 | 189 | 3 | 3 | 116 | 125 |
| `base64` | faq<5(4) | faq<5(4) | 255 | 228 | 4 | 4 | 97 | 89 |
| `jwt-decoder` | faq<5(4) | faq<5(4) | 270 | 218 | 4 | 4 | 100 | 108 |
| `regex-tester` | faq<5(4) | faq<5(4) | 256 | 219 | 4 | 4 | 114 | 113 |
| `url-encode` | faq<5(4) | faq<5(4) | 272 | 216 | 4 | 4 | 108 | 93 |
| `uuid` | faq<5(4) | faq<5(4) | 235 | 182 | 4 | 4 | 98 | 95 |
| `hash` | faq<5(4) | faq<5(4) | 273 | 222 | 4 | 4 | 100 | 93 |
| `timestamp` | faq<5(4) | faq<5(4) | 246 | 198 | 4 | 4 | 95 | 107 |
| `color` | faq<5(4) | faq<5(4) | 234 | 194 | 4 | 4 | 90 | 94 |
| `text-diff` | faq<5(4) | faq<5(4) | 283 | 221 | 4 | 4 | 107 | 123 |
| `cron-parser` | faq<5(4) | faq<5(4) | 298 | 239 | 4 | 4 | 104 | 115 |
| `case-converter` | faq<5(3) | faq<5(3) | 187 | 166 | 3 | 3 | 98 | 101 |
| `lorem-ipsum` | faq<5(3) | faq<5(3) | 148 | 126 | 3 | 3 | 95 | 109 |
| `css-gradient-generator` | faq<5(3) | faq<5(3) | 173 | 131 | 3 | 3 | 101 | 105 |
| `json-to-csv` | faq<5(3) | faq<5(3) | 210 | 171 | 3 | 3 | 110 | 124 |
| `json-to-types` | faq<5(4) | faq<5(4) | 250 | 204 | 4 | 4 | 151 | 144 |
| `yaml-json` | faq<5(4) | faq<5(4) | 216 | 175 | 4 | 4 | 119 | 123 |
| `markdown-preview` | faq<5(4) | faq<5(4) | 223 | 186 | 4 | 4 | 135 | 137 |
| `image-to-base64` | faq<5(4) | faq<5(4) | 264 | 216 | 4 | 4 | 133 | 133 |
| `sql-formatter` | faq<5(4) | faq<5(4) | 251 | 223 | 4 | 4 | 142 | 152 |
| `webp-converter` | faq<5(4) | faq<5(4) | 298 | 250 | 4 | 4 | 140 | 136 |
| `email-signature` | faq<5(3) | faq<5(3) | 237 | 186 | 3 | 3 | 109 | 113 |
| `qr-code` | faq<5(3) | faq<5(3) | 219 | 183 | 3 | 3 | 99 | 95 |
| `wifi-qr-code` | faq<5(4) | faq<5(4) | 313 | 266 | 4 | 4 | 140 | 143 |
| `password-strength` | faq<5(3) | faq<5(3) | 222 | 178 | 3 | 3 | 107 | 108 |
| `image-size-checker` | faq<5(3) | faq<5(3) | 186 | 148 | 3 | 3 | 107 | 108 |
| `image-file-size` | faq<5(3) | faq<5(3) | 215 | 177 | 3 | 3 | 119 | 107 |
| `aspect-ratio-calculator` | faq<5(3) | faq<5(3) | 201 | 160 | 3 | 3 | 112 | 105 |
| `loan-calculator` | faq<5(3) | faq<5(3) | 174 | 123 | 3 | 3 | 83 | 80 |
| `tip-calculator` | faq<5(3) | faq<5(3) | 162 | 120 | 3 | 3 | 65 | 78 |
| `percentage-calculator` | faq<5(3) | faq<5(3) | 165 | 145 | 3 | 3 | 89 | 153 |
| `vat-calculator` | faq<5(3) | faq<5(3) | 207 | 159 | 3 | 3 | 79 | 94 |
| `discount-calculator` | faq<5(3) | faq<5(3) | 165 | 120 | 3 | 3 | 84 | 79 |
| `compound-interest` | faq<5(3) | faq<5(3), metaExtra>189 | 207 | 180 | 3 | 3 | 136 | 189 |
| `date-difference` | faq<5(3) | faq<5(3) | 173 | 139 | 3 | 3 | 98 | 90 |
| `age-calculator` | faq<5(3) | faq<5(3) | 180 | 144 | 3 | 3 | 103 | 113 |

### 10 самых коротких посадочных (EN+RU слова)

| # | slug | EN words | RU words | sum |
|---:|---|---:|---:|---:|
| 1 | `lorem-ipsum` | 148 | 126 | 274 |
| 2 | `tip-calculator` | 162 | 120 | 282 |
| 3 | `discount-calculator` | 165 | 120 | 285 |
| 4 | `loan-calculator` | 174 | 123 | 297 |
| 5 | `css-gradient-generator` | 173 | 131 | 304 |
| 6 | `percentage-calculator` | 165 | 145 | 310 |
| 7 | `date-difference` | 173 | 139 | 312 |
| 8 | `age-calculator` | 180 | 144 | 324 |
| 9 | `image-size-checker` | 186 | 148 | 334 |
| 10 | `margin-calculator` | 201 | 143 | 344 |

Рекомендация: для каждого `faq<5` добавить 2–3 FAQ под реальные запросы; обрезать metaExtra>160 до ≤155 с ключевым запросом впереди.

---

## 2. Метаданные

- Title/description через `pageMetadata` (`src/lib/seo/metadata.ts:14-40`) → canonical + hreflang.
- Дублей title/description между слагами **не найдено**.
- Title длиннее ~60:
  - `marketplace-commissions` RU (dict `mpComm`) — 71
  - `guide:marketplace-unit-economics` RU 64 / EN 61
  - `guide:how-to-write-a-property-inspection-report` EN 62
  - `guide:fbo-vs-fbs` EN 62
- metaExtra/description >160 (tools, `tool-content.ts`):
  - `:3659` akt-sverki EN **163**
  - `:214` rental-yield RU **164**
  - `:489` hourly-rate RU **171**
  - `:2787` compound-interest RU **189**
  - `:3292` marketplace-price RU **194**
  - гайды: `margin-with-or-without-vat` RU desc **216**; `marketplace-seller-taxes…` EN/RU ~181–182; `fbo-vs-fbs` EN 164; `what-is-compound-interest` EN 164
- Sitemap (`sitemap.ts:74-88`) и IndexNow (`indexnow.ts:27-44`) — только live + все GUIDES. `robots.ts:6-8` disallow `/api/`, `/go/`. Ошибочных включений/исключений не видно.

Рекомендация: укоротить RU title комиссий и metaExtra>160.

---

## 3. Перелинковка

- Все **23** гайда: `toolSlug` на live-инструмент; битых `](tools/…)` в телах — **0**.
- `RELATED` (`guides.ts:3503-3532`) — гайд↔гайд, кластеры закрыты.
- Live без гайда: **50** (receipt, delivery-note, timesheet, gift-certificate, ad-roi, RU-доки, большинство калькуляторов/dev).
- Tool↔tool: `RelatedTools` (`tool-content.tsx:197-208`) — до 6 соседей; crawl-сирот почти нет, контентных сирот 50.

Рекомендация: how-to на money PDF + RU-доки.

---

## 4. События

Нормализация: `analytics.ts:28-97`. `tool_opened` / первый `tool_used` — breadcrumbs (`tool-opened.tsx`).

### Инструмент → локальные result-события

| tool | result events (local) | notes |
|---|---|---|
| `ad-roi` | download | — |
| `age-calculator` | — (breadcrumbs only) | — |
| `akt-sverki` | download | — |
| `aspect-ratio-calculator` | — (breadcrumbs only) | — |
| `base64` | copy_click | — |
| `break-even-calculator` | — (breadcrumbs only) | — |
| `case-converter` | copy_click | — |
| `chmod-calculator` | copy_click | — |
| `color` | copy_click | — |
| `color-palette` | copy_click | — |
| `compound-interest` | — (breadcrumbs only) | — |
| `cron-builder` | copy_click | — |
| `cron-parser` | copy_click | — |
| `css-gradient-generator` | copy_click | — |
| `date-difference` | — (breadcrumbs only) | — |
| `delivery-note` | download | — |
| `discount-calculator` | — (breadcrumbs only) | — |
| `email-signature` | copy_click | — |
| `gift-certificate` | download | — |
| `hash` | copy_click | — |
| `hourly-rate` | download | — |
| `image-file-size` | — (breadcrumbs only) | — |
| `image-size-checker` | — (breadcrumbs only) | HAS download UI, no download event |
| `image-to-base64` | copy_click | — |
| `inspection-report` | download | — |
| `invoice` | download, tool_used:download_word | — |
| `json-formatter` | copy_click | — |
| `json-to-csv` | copy_click | — |
| `json-to-types` | copy_click | — |
| `jwt-decoder` | copy_click | — |
| `llc-cost` | download, print, tool_used:state_select | — |
| `loan-calculator` | — (breadcrumbs only) | — |
| `lorem-ipsum` | copy_click | — |
| `margin-calculator` | — (breadcrumbs only) | — |
| `margin-vat` | — (breadcrumbs only) | — |
| `markdown-preview` | copy_click | — |
| `marketplace-commissions` | — (breadcrumbs only) | — |
| `marketplace-payout` | — (breadcrumbs only) | — |
| `marketplace-price` | — (breadcrumbs only) | — |
| `marketplace-taxes` | — (breadcrumbs only) | — |
| `minify-beautify` | copy_click, tool_used:convert | — |
| `nda` | download | — |
| `password-generator` | copy_password | HAS copy UI, no copy event |
| `password-strength` | — (breadcrumbs only) | — |
| `percentage-calculator` | — (breadcrumbs only) | — |
| `purchase-order` | download | — |
| `qr-code` | download | — |
| `quote` | download | — |
| `receipt` | download | — |
| `regex-tester` | — (breadcrumbs only) | — |
| `rental-yield` | download | — |
| `schet-faktura` | download | — |
| `self-employed-tax` | download | — |
| `sql-formatter` | copy_click | — |
| `text-diff` | copy_click | — |
| `timesheet` | download | — |
| `timestamp` | copy_click | — |
| `tip-calculator` | — (breadcrumbs only) | — |
| `torg12` | download | — |
| `unit-economics` | download | — |
| `upd` | download | — |
| `url-encode` | copy_click | — |
| `utm-builder` | copy_click | — |
| `uuid` | copy_click | — |
| `vat-calculator` | — (breadcrumbs only) | — |
| `webp-converter` | download | — |
| `wifi-qr-code` | download | — |
| `word-counter` | — (breadcrumbs only) | — |
| `xml-formatter` | copy_click, tool_used:convert | — |
| `yaml-json` | copy_click | — |

### Результат без события
| файл | проблема | правка |
|---|---|---|
| `src/components/tools/image-tool.tsx` | download UI без `track` | `track("tool_use", { tool: "image-size-checker", action: "download" })` |

### Пользовательский ввод в params
| место | вывод |
|---|---|
| `tools-explorer.tsx:70` | только len/results/kind — ок |
| `analytics.ts:56-61` | query text отбрасывается — ок |
| `tool-opened.tsx:44-45` | только Error.name — ок |
| `pwd-tool.tsx:84` | только length — ок |
| прочие `tool_use` | tool+action, без формы — ок |

---

## 5. Ссылки

- Network на tool pages — `TrackedLink` + `nofollow` (например `hourly-rate/page.tsx:56-59`).
- Footer / network strip / projects — nofollow.
- Guides: `guide-article.tsx:32` `isNetworkUrl` → nofollow.
- Partner URL: `src/lib/affiliates/index.ts`, amazon helper `src/lib/amazon.ts:27`, сборка в `src/app/go/[id]/route.ts:89`. Сырых partner `<a href>` вне affiliates/go/ads не найдено.

Рекомендация: перенести `amazon.ts` под `affiliates/` для буквального compliance.

---

## 6. Структурированные данные

| Шаблон | Типы | Файл |
|---|---|---|
| Tool | SoftwareApplication, HowTo, FAQPage | `tool-content.tsx:47-78` |
| Tool crumbs | BreadcrumbList | `breadcrumbs.tsx` / `tool-breadcrumbs.tsx` |
| Guide | Article-like + FAQPage + BreadcrumbList | `guides/[slug]/page.tsx:75-95` |
| Home | WebSite | `[locale]/page.tsx:83` |
| Hubs | WebPage + isPartOf WebSite | tools/guides hub pages |

FAQPage = видимый FAQ; HowTo = видимые steps; Offer.price FREE_MODE `"0.00"` согласован с UI. Лишних полей не видно.

---

## 7. Заголовки

- 69 tool `page.tsx`: ровно один `<h1>` (нарушений 0).
- Guides: один h1.
- `tool-content.tsx` / `guide-article.tsx`: только h2, без пропусков h2→h3.

---

## Топ-10 правок по эффекту на трафик и деньги

| # | Правка | Эффект | Effort |
|---|---|---|---|
| 1 | FAQ≥5 на money PDF: quote, PO, delivery, receipt, gift-cert, timesheet, hourly, rental, inspection | Long-tail + FAQ rich | M |
| 2 | FAQ≥5 на marketplace price/payout/commissions + unit-economics/ad-roi | RU commercial | M |
| 3 | Укоротить metaExtra>160 (5 tools + гайды) | CTR snippet | S |
| 4 | Гайды на delivery/receipt/timesheet/gift-cert | Новые входы | M |
| 5 | Гайды на schet-faktura / upd / torg12 / akt-sverki | RU cluster | M |
| 6 | track download на image-size-checker | Воронка | S |
| 7 | Укоротить RU title marketplace-commissions | Title CTR | S |
| 8 | Расширить 10 самых коротких посадочных | Depth | M |
| 9 | amazon.ts → affiliates/ | Hygiene | S |
| 10 | Гайды на mid-volume calc/dev | Volume | L |

---

## Как проверено

```bash
# Node 22, cwd ~/Sites/izn.tools, ветка cursor/audit-seo-events
npx tsx  # импорт registry + getToolContent + GUIDES → gaps/words/orphans
         # эталон: live=69 failing=55 guides=23 (прогон 04.12.2026)

rg -n 'track\(|iznTrack\(' src --glob '*.{ts,tsx}'
rg -n 'tp\.media|admitad|indoleads|tag=' src --glob '*.{ts,tsx}'
rg -n 'application/ld\+json|@type' src --glob '*.{ts,tsx}'
# h1: count <h1> in each tools/*/page.tsx == 1

test -s docs/audit-seo-events.md; echo $?   # 0
git status --short                            # только docs/audit-seo-events.md
git diff --stat main -- src                   # пусто
```

Цифры: live **69**, content-fail **55**, pass **14**, guides **23**, no-guide tools **50**, tool metaExtra>160 **5**, title>60 **5** (1 tool + 4 guide-locale), download-event gap **1** (`image-size-checker`).
