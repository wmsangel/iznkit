/**
 * Marketplace seller commissions (Ozon / Wildberries / Yandex Market).
 *
 * Only figures read on the marketplace's own official page are published, each with
 * its page and the check date. Ozon and Wildberries pages could not be read by an
 * automated check on 2026-12-10 (redirect loop / HTTP 418), so no percentages are
 * shown for them — only the link to the official tariff page. Category tables from
 * seller blogs were removed: they contradicted the official Yandex page.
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

export const COMMISSION_UPDATED = "2026-12-28";

const H = {
  cat: { en: "Item", ru: "Позиция" },
  rate: { en: "Official value", ru: "Значение по официальной странице" },
  model: { en: "Note", ru: "Примечание" },
};

export const MARKETPLACE_COMMISSIONS: MarketplaceCommission[] = [
  {
    id: "ozon",
    name: "Ozon",
    asOf: { en: "not read on 10 Dec 2026", ru: "не прочитано 10.12.2026" },
    officialUrl: "https://seller-edu.ozon.ru/commissions-tariffs/legal-information/full-actual-commissions",
    headers: H,
    structure: {
      en: "Ozon publishes the full current commission table by category on its seller education site.",
      ru: "Полную актуальную таблицу комиссий по категориям Ozon публикует на сайте обучения продавцов.",
    },
    rows: [],
    note: {
      en: "We could not read this page automatically on 10 December 2026, so no Ozon percentages are shown. Open the official page for the rate of your category.",
      ru: "10.12.2026 страницу не удалось прочитать автоматически, поэтому процентов Ozon здесь нет. Ставку своей категории смотрите на официальной странице.",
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
