/**
 * Marketplace seller commissions (Ozon / Wildberries / Yandex Market).
 *
 * Only figures read on the marketplace's own official page are published, each with
 * its page and the check date. Ozon: read in a normal browser on 2026-12-29 (category
 * tables are downloadable files and are not copied). Wildberries asks for a seller
 * sign-in, so no percentages are shown. Category tables from seller blogs were removed:
 * they contradicted the official Yandex page.
 */
export interface Bi {
  en: string;
  ru: string;
}
export interface CommissionRow {
  cat: Bi;
  rate: string;
  model?: Bi;
}
export interface MarketplaceCommission {
  id: "ozon" | "wildberries" | "yandex-market";
  name: string;
  asOf: Bi;
  officialUrl: string;
  headers: { cat: Bi; rate: Bi; model: Bi };
  structure: Bi;
  rows: CommissionRow[];
  note: Bi;
}

export const COMMISSION_UPDATED = "2026-12-29";

const H = {
  cat: { en: "Item", ru: "Позиция" },
  rate: { en: "Official value", ru: "Значение по официальной странице" },
  model: { en: "Note", ru: "Примечание" },
};

export const MARKETPLACE_COMMISSIONS: MarketplaceCommission[] = [
  {
    id: "ozon",
    name: "Ozon",
    asOf: { en: "checked 29 Dec 2026", ru: "проверено 29.12.2026" },
    officialUrl: "https://seller-edu.ozon.ru/commissions-tariffs/legal-information/full-actual-commissions",
    headers: H,
    structure: {
      en: "Ozon publishes the full current commission table by category on its seller education site.",
      ru: "Полную актуальную таблицу комиссий по категориям Ozon публикует на сайте обучения продавцов.",
    },
    rows: [
      { cat: { en: "Sales commission, goods up to 100 ₽ (FBO, FBO Fresh, FBS; most categories; from 16 December 2026)", ru: "Вознаграждение за продажу, товар до 100 ₽ (FBO, FBO Fresh, FBS; большинство категорий; с 16 декабря 2026)" }, rate: "17%" },
      { cat: { en: "Sales commission, goods 101–300 ₽ (same schemes, from 16 December 2026)", ru: "Вознаграждение за продажу, товар 101–300 ₽ (те же схемы, с 16 декабря 2026)" }, rate: "23%" },
      { cat: { en: "FBS shipment handling at a partner point, or at a sorting centre with trusted or per-piece acceptance (from 29 September 2026)", ru: "Обработка отправления FBS в партнёрском пункте или в сортцентре при доверительной и поштучной приёмке (с 29 сентября 2026)" }, rate: "10 ₽" },
    ],
    note: {
      en: "Rates for the other categories and logistics tariffs are published as downloadable tables on the same page; we do not copy them. Acquiring is set by the bank that processes the payment. Some partner points charge a different handling fee. Read 29 December 2026.",
      ru: "Ставки по остальным категориям и тарифы логистики опубликованы на той же странице скачиваемыми таблицами, мы их не копируем. Тариф эквайринга устанавливает банк, принявший платёж. В отдельных пунктах приёма плата за обработку другая. Прочитано 29.12.2026.",
    },
  },
  {
    id: "wildberries",
    name: "Wildberries",
    asOf: { en: "not read on 10 Dec 2026", ru: "не прочитано 10.12.2026" },
    officialUrl: "https://seller.wildberries.ru/dynamic-product-categories/commission",
    headers: H,
    structure: {
      en: "Wildberries sets the commission per item type (предмет) in the seller account and on its commission page.",
      ru: "Wildberries задаёт комиссию по предмету в личном кабинете продавца и на странице комиссий.",
    },
    rows: [],
    note: {
      en: "The official page refused automated access on 10 December 2026 (HTTP 418), so no Wildberries percentages are shown. Look up your item type on the official page or in the seller account (the page asks you to sign in to the seller account).",
      ru: "10.12.2026 официальная страница отказала автоматическому доступу (HTTP 418), поэтому процентов Wildberries здесь нет. Свой предмет смотрите на официальной странице или в кабинете продавца (страница просит войти в кабинет).",
    },
  },
  {
    id: "yandex-market",
    name: "Yandex Market",
    asOf: { en: "checked 28 Dec 2026", ru: "проверено 28.12.2026" },
    officialUrl: "https://yandex.ru/support/marketplace/ru/introduction/rates",
    headers: H,
    structure: {
      en: "Placement rate by category and model, payment acceptance and payout fee, delivery to the buyer, storage. Figures below are copied from the official rates pages.",
      ru: "Ставка размещения по категории и модели, приём платежа и перевод выплат, доставка покупателю, хранение. Цифры ниже взяты с официальных страниц тарифов.",
    },
    rows: [
      { cat: { en: "Payment acceptance (payout weekly, 4-week delay)", ru: "Приём платежа: выплата раз в неделю, отсрочка 4 недели" }, rate: "1.6%" },
      { cat: { en: "Payment acceptance (weekly, 2-week delay)", ru: "Приём платежа: раз в неделю, отсрочка 2 недели" }, rate: "2.3%" },
      { cat: { en: "Payment acceptance (weekly, 1-week delay)", ru: "Приём платежа: раз в неделю, отсрочка 1 неделя" }, rate: "2.8%" },
      { cat: { en: "Payment acceptance (daily payout)", ru: "Приём платежа: ежедневная выплата" }, rate: "3.3%" },
      { cat: { en: "Payment handling per distinct SKU in an order", ru: "Обработка платежа за каждый уникальный SKU в заказе" }, rate: "0.12 ₽" },
      { cat: { en: "Delivery to the buyer (FBY and FBS)", ru: "Доставка покупателю (FBY и FBS)" }, rate: "5%, max 1000 ₽" },
      { cat: { en: "Special tariff: price up to 300 ₽ and volume up to 5 l (until 16 January 2027)", ru: "Специальный тариф: цена до 300 ₽ и объём до 5 л (до 16 января 2027 года)" }, rate: "42%" },
      { cat: { en: "Low-price tariff: price up to 500 ₽ and volume up to 15 l, 16 January – 31 March 2027 (FBS / FBY)", ru: "Тариф для недорогих товаров: цена до 500 ₽ и объём до 15 л, с 16 января по 31 марта 2027 года (FBS / FBY)" }, rate: "42% / 38%" },
    ],
    note: {
      en: "Placement rates by category are in the table on the official placement page; we do not copy it here. Sources: yandex.ru/support/marketplace/ru/introduction/rates (acquiring, FBS and FBY pages), read 28 December 2026.",
      ru: "Ставки размещения по категориям — в таблице на официальной странице размещения, мы их не копируем. Источники: yandex.ru/support/marketplace/ru/introduction/rates (страницы приёма платежа, FBS и FBY), прочитано 28.12.2026.",
    },
  },
];
