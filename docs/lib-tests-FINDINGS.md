# lib-tests findings (04.12.2026)

Ветка `cursor/lib-tests`. Код `src/` не менялся. Баги зафиксированы тестами `it.fails`.

## 1. Дублирующийся affiliate id `wps-office`

- Где: `src/lib/affiliates/index.ts` — оффер с `id: "wps-office"` в категориях `creative-assets` и `pdf-tools`.
- Эффект: `OFFER_BY_ID` при сборке оставляет **последнюю** запись; `/go/wps-office` резолвит только один URL.
- Тест: `tests/affiliates.test.ts` → `it.fails("every offer id is unique…")`.
- Правка (вне этой ветки): развести id (`wps-office-creative` / `wps-office-pdf`) или оставить один оффер.

## 2. metaExtra длиннее 170 у части live-инструментов

- Критерий промпта тестов: `metaExtra.length <= 170`.
- На момент прогона нарушители включают RU `hourly-rate`, `marketplace-price`, `compound-interest` (и при ужесточении до 160 — ещё несколько; см. аудит SEO).
- Тест: `tests/tool-content.test.ts` → `it.fails("every live metaExtra length ≤ 170")`.
- Правка: укоротить строки в `src/lib/seo/tool-content.ts`.

## Сомнительные места (не баг suite)

- `normalize` в `analytics.ts` не экспортирован — покрыт через публичный `track` + stub `window`.
- `isNetworkUrl` сравнивает hostname после снятия только ведущего `www.`; произвольные поддомены сети не считаются своими (ожидаемо по коду).
