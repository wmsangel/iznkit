# Change Order — отчёт (04.12.2026)

Ветка: `cursor/change-order` (от `main`). Push не делался.

## Что сделано

Новый live-инструмент `change-order` (EN + RU) по образцу Purchase order:

- форма: CO #, дата, проект/адрес, подрядчик и заказчик, номер договора, исходная цена, сумма прежних CO, строки изменений (что / причина / стоимость ±), сдвиг срока в днях, новая дата завершения, примечания, логотип, `DesignPicker`;
- итоги в целых минорных единицах (`coTotals`);
- черновик `localStorage` ключ `izn.tools:change-order:draft`;
- PDF собирается **в браузере** через `@react-pdf/renderer` + `ChangeOrderDocument` (шрифты `/fonts/NotoSans-*.ttf`, семья `Doc`) — файл не уходит на сервер для сборки; фраза «файл не покидает устройство» в SEO корректна;
- события: `track("tool_use", { tool: "change-order", action: "download" })` (как в образце; значений формы нет);
- реестр: `status: "live"`, `priceCents: 300`, `affiliate: "pdf-tools"` рядом с `purchase-order`;
- посадочная EN/RU в `tool-content.ts`; словари `co` в EN и RU;
- sitemap: live из реестра → `/en|ru/tools/change-order` (в `sitemap.xml` на dev — 8 вхождений `change-order`).

## Посадочная (слова / FAQ)

| Locale | Слов (intro+benefits+steps+faq+useCases+metaExtra) | FAQ | metaExtra chars |
|--------|-----------------------------------------------------|-----|-----------------|
| EN     | 501                                                 | 6   | 106             |
| RU     | 357                                                 | 6   | 91              |

## 5 примеров расчёта (вход → итог CO → новая цена)

Формула: `revised = original + previous + Σ(line.amount)` в центах.

1. **Простое увеличение** — original `100000`, previous `0`, lines `2500 + 1500` → change **4000**, revised **104000**.
2. **С прежними CO** — original `50000`, previous `3200.50`, lines `800.25` → change **800.25**, revised **54000.75**.
3. **Кредит (отрицательные строки)** — original `200000`, previous `0`, lines `-1500 + 500` → change **-1000**, revised **199000**.
4. **Ловушка float 0.1+0.2** — original `0`, previous `0`, lines `0.1 + 0.2` → change **0.3**, revised **0.3** (не `0.3000…4`).
5. **Смешанный** — original `99999.99`, previous `0.01`, lines `0.1 + (-0.2) + 1000.05` → change **999.95**, revised **100999.95**.

Проверено скриптом на той же логике, что в `src/lib/tools/change-order/model.ts`.

## Проверки

| Команда | Код |
|---------|-----|
| `npx tsc --noEmit` | **0** |
| `npx eslint` по файлам change-order | **0** |
| `npm run lint` (весь репо) | **1** — уже ~62k проблем на `main` (не в наших файлах); новых предупреждений в своих файлах нет |
| `npm run build` (Node 22) | **0**; маршруты `/en/tools/change-order`, `/ru/tools/change-order` в выводе |

## Проверка в UI (dev `:3010`)

- `GET /en/tools/change-order` → 200, есть `CHANGE ORDER`, Live preview, FAQ «What is a change order».
- `GET /ru/tools/change-order` → 200, есть `ИЗМЕНЕНИЕ`, «Живое превью», FAQ «Что такое change order».
- Smoke PDF (Node + тот же документ, кириллица в полях) → `%PDF-`, ~15 KB, totals сходятся.
- Консоль браузера вручную не открывалась в headless; серверные ошибки при рендере страниц отсутствуют.

## Затронутые файлы

- `src/components/tools/change-order-tool.tsx` (новый)
- `src/lib/tools/change-order/model.ts` (новый)
- `src/lib/pdf/change-order-document.tsx` (новый)
- `src/app/[locale]/tools/change-order/page.tsx` (новый)
- `src/lib/tools/registry.ts` (добавлена запись)
- `src/lib/i18n/dictionaries.ts` (блок `co` EN+RU)
- `src/lib/seo/tool-content.ts` (запись `change-order`)
- `docs/change-order-REPORT.md` (этот отчёт)

## Что не удалось / ограничения

1. **Нельзя было трогать `src/app/api/**`** — нет `/api/pdf/change-order` и нет `tool:change-order` в `ALLOWED_SKUS` checkout. PDF клиентский; в `FREE_MODE` скачивание без checkout. Когда платежи включат — нужно добавить SKU в `src/app/api/checkout/route.ts` (вне границ этого промпта).
2. Полный `npm run lint` репозитория не зелёный (предсуществующее).
3. Интерактивный клик «Download» в браузере с проверкой DevTools не прогонялся (только HTTP + PDF smoke).
