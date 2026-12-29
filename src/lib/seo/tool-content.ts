import type { Locale } from "@/lib/i18n/config";
import { FREE_MODE } from "@/lib/payments/mode";

export interface FaqItem {
  q: string;
  a: string;
}

export interface ToolContent {
  /** One-paragraph SEO intro shown under the tool. */
  intro: string;
  /** Short benefit bullets. */
  benefits: string[];
  /** "How it works" ordered steps. */
  steps: string[];
  /** FAQ — also emitted as FAQPage JSON-LD. */
  faq: FaqItem[];
  /** "Who it's for" scenarios. */
  useCases: string[];
  /** Extra keyword-rich sentence for meta description fallback. */
  metaExtra: string;
  /** Official sources shown on the page, with the country and the date they were checked. */
  sources?: {
    title: string;
    country: string;
    checked: string;
    links: { label: string; url: string }[];
    note: string;
  };
  /** Optional platform how-to with an official source and the date it was checked. */
  guide?: {
    title: string;
    intro: string;
    blocks: { h: string; items: string[] }[];
    cta: string;
    sourceNote: string;
    sourceUrl: string;
  };
}

type Content = Record<Locale, ToolContent>;

const invoice: Content = {
  en: {
    intro:
      "Create a professional invoice online and download it as a clean PDF in under a minute. This free invoice generator is built for freelancers, contractors, and small businesses who need a good-looking, ready-to-send invoice without signing up or installing anything. Fill in your details, add line items, set a tax rate, and watch the live preview update instantly.",
    benefits: [
      "Save your business details once: they fill in across invoice, quote, purchase order, receipt and inspection report, and stay in this browser",
      "No sign-up, no account — start typing and download",
      "Add your own logo and pick from multiple currencies",
      "Automatic subtotal, tax, and total calculation",
      "Clean, branded PDF you can email straight to your client",
      "Your draft is saved in your browser, not on our servers",
    ],
    steps: [
      "Enter your details and your client's billing information.",
      "Add line items with quantity and unit price — totals update live.",
      "Set the invoice number, dates, currency, and optional tax rate.",
      "Preview it for free, then unlock a clean PDF for a small one-time fee.",
    ],
    faq: [
      {
        q: "Is the invoice generator free?",
        a: "Yes — building the invoice and previewing it is completely free. You only pay a small one-time fee when you want to download the clean, watermark-free PDF.",
      },
      {
        q: "Do I need to create an account?",
        a: "No. There is no sign-up. Your invoice draft is stored locally in your browser, so nothing is uploaded until you generate the PDF.",
      },
      {
        q: "Can I add my company logo?",
        a: "Yes. Upload a logo (PNG or JPG) and it appears in the invoice header, both in the live preview and in the downloaded PDF.",
      },
      {
        q: "Which currencies are supported?",
        a: "USD, EUR, GBP, RUB and several more. Pick your currency from the dropdown and every amount is formatted accordingly.",
      },
      {
        q: "Does it work in Russian?",
        a: "Yes. The whole tool and the generated PDF are fully bilingual (English and Russian), including Cyrillic text and the ruble symbol.",
      },
      {
        q: "Can it add a payment QR code?",
        a: "Yes — open the 'Payment QR (Russia)' section and fill the recipient's bank requisites (account, bank, BIC, corr. account, ИНН/КПП). The PDF then shows a ruble payment QR in the ГОСТ Р 56042-2014 format (ST00012) that the payer scans in their banking app; the amount is taken from the invoice total.",
      },
    ],
    useCases: [
      "Freelancers and contractors billing clients per project or per hour",
      "Small agencies and studios sending monthly retainers",
      "Online sellers and consultants who need a quick one-off invoice",
      "Anyone who wants a branded invoice without accounting software",
    ],
    metaExtra:
      "Free online invoice generator: add your logo, line items and tax, pick a currency and download the PDF. Your business details are saved in the browser.",
  },
  ru: {
    intro:
      "Создайте профессиональный счёт (инвойс) онлайн и скачайте его чистым PDF меньше чем за минуту. Этот бесплатный генератор счетов сделан для фрилансеров, самозанятых и малого бизнеса, которым нужен аккуратный, готовый к отправке счёт без регистрации и установки программ. Заполните реквизиты, добавьте позиции, укажите ставку налога — и следите за живым превью, которое обновляется мгновенно.",
    benefits: [
      "Реквизиты сохраняются один раз и подставляются в счёт, смету/КП, заказ поставщику, квитанцию и акт осмотра; хранятся в этом браузере",
      "Без регистрации и аккаунта — просто заполняйте и скачивайте",
      "Свой логотип и выбор из нескольких валют",
      "Автоматический расчёт подытога, налога и итоговой суммы",
      "Чистый брендированный PDF — можно сразу отправить клиенту",
      "Черновик хранится в вашем браузере, а не на наших серверах",
    ],
    steps: [
      "Укажите свои данные и реквизиты клиента.",
      "Добавьте позиции с количеством и ценой — суммы считаются на лету.",
      "Задайте номер счёта, даты, валюту и при необходимости ставку налога.",
      "Посмотрите превью бесплатно, затем разблокируйте чистый PDF за небольшую разовую плату.",
    ],
    faq: [
      {
        q: "Генератор счетов бесплатный?",
        a: "Да — собрать счёт и посмотреть превью можно совершенно бесплатно. Небольшая разовая плата берётся только за скачивание чистого PDF без водяного знака.",
      },
      {
        q: "Нужно ли регистрироваться?",
        a: "Нет. Регистрации нет. Черновик счёта хранится локально в вашем браузере, ничего не загружается на сервер до момента генерации PDF.",
      },
      {
        q: "Можно ли добавить логотип компании?",
        a: "Да. Загрузите логотип (PNG или JPG) — он появится в шапке счёта и в превью, и в скачанном PDF.",
      },
      {
        q: "Какие валюты поддерживаются?",
        a: "USD, EUR, GBP, RUB и ещё несколько. Выберите валюту из списка — все суммы отформатируются соответственно.",
      },
      {
        q: "Работает ли на русском?",
        a: "Да. Весь инструмент и итоговый PDF полностью двуязычные (русский и английский), включая кириллицу и символ рубля.",
      },
      {
        q: "Можно ли добавить QR для оплаты?",
        a: "Да — раскройте блок «QR для оплаты (РФ)» и заполните банковские реквизиты получателя (расчётный счёт, банк, БИК, корр. счёт, ИНН/КПП). В PDF появится рублёвый платёжный QR по ГОСТ Р 56042-2014 (формат ST00012), который плательщик сканирует в банковском приложении; сумма берётся из итога счёта.",
      },
    ],
    useCases: [
      "Фрилансеры и самозанятые, выставляющие счета за проект или час",
      "Небольшие агентства и студии на ежемесячных платежах",
      "Продавцы и консультанты, которым нужен разовый счёт",
      "Все, кому нужен брендированный счёт без бухгалтерской программы",
    ],
    metaExtra:
      "Бесплатный онлайн-генератор счёта (инвойса): логотип, позиции, налог, выбор валюты и скачивание PDF. Реквизиты вашего бизнеса сохраняются в браузере.",
  },
};

const rentalYield: Content = {
  en: {
    intro:
      "Work out whether a property is worth buying to rent out. This rental yield calculator turns the purchase price, expected rent, running costs, and an optional mortgage into the numbers that actually matter: gross yield, net yield (cap rate), monthly cash flow, cash-on-cash return, and payback period. See the result instantly and download a clean PDF report to keep or share.",
    benefits: [
      "Gross and net rental yield in one place",
      "Monthly cash flow after expenses and mortgage",
      "Cash-on-cash return and simple payback period",
      "Accounts for vacancy, running costs, and one-off purchase costs",
      "Downloadable PDF report for your records or your agent",
    ],
    steps: [
      "Enter the purchase price and one-off buying costs.",
      "Add the expected monthly rent and your running costs.",
      "Optionally add a mortgage (down payment, rate, term).",
      "Read the yields and cash flow, then download the PDF report.",
    ],
    faq: [
      {
        q: "What is a good rental yield?",
        a: "It depends on the market, but many investors look for a gross yield above 5–7%. What matters more is the net yield after costs and your monthly cash flow — this calculator shows both.",
      },
      {
        q: "What's the difference between gross and net yield?",
        a: "Gross yield is annual rent divided by the property price. Net yield (cap rate) subtracts running costs and vacancy first, so it reflects what you actually keep.",
      },
      {
        q: "What is cash-on-cash return?",
        a: "It's your annual pre-tax cash flow divided by the cash you actually put in (down payment plus buying costs). It shows the return on the money you invested, not the full price.",
      },
      {
        q: "Does it include the mortgage?",
        a: "Yes, optionally. Add the down payment, interest rate, and term, and the calculator factors the loan repayment into your monthly cash flow and cash-on-cash return.",
      },
      {
        q: "Why is my cash-on-cash return different from the net yield?",
        a: "Net yield divides yearly net income by the property value or price, while cash-on-cash divides the cash flow left after mortgage payments by the money you actually put in. With a loan the two can differ a lot.",
      },
    ],
    useCases: [
      "First-time buy-to-let investors comparing properties",
      "Landlords checking whether to keep or sell a rental",
      "Agents showing clients the numbers behind a listing",
      "Anyone weighing a mortgage against renting the place out",
    ],
    metaExtra:
      "Free rental yield calculator: gross and net yield, monthly cash flow, cash-on-cash return and payback, with vacancy, costs, mortgage and a PDF report.",
  },
  ru: {
    intro:
      "Разберитесь, стоит ли покупать квартиру под сдачу. Этот калькулятор доходности аренды превращает цену покупки, ожидаемую арендную плату, расходы и (по желанию) ипотеку в цифры, которые действительно важны: валовую и чистую доходность, ежемесячный денежный поток, доходность на вложенные средства (cash-on-cash) и срок окупаемости. Результат виден сразу, а чистый PDF-отчёт можно скачать и сохранить или отправить.",
    benefits: [
      "Валовая и чистая доходность аренды в одном месте",
      "Ежемесячный денежный поток после расходов и ипотеки",
      "Доходность на вложенные средства и срок окупаемости",
      "Учёт простоя, текущих расходов и разовых затрат на покупку",
      "PDF-отчёт для себя или для риелтора",
    ],
    steps: [
      "Укажите цену покупки и разовые расходы на сделку.",
      "Добавьте ожидаемую месячную аренду и текущие расходы.",
      "При желании добавьте ипотеку (первый взнос, ставку, срок).",
      "Посмотрите доходность и денежный поток, затем скачайте PDF-отчёт.",
    ],
    faq: [
      {
        q: "Какая доходность аренды считается хорошей?",
        a: "Зависит от рынка, но многие инвесторы ориентируются на валовую доходность выше 5–7%. Важнее чистая доходность после расходов и ваш ежемесячный денежный поток — калькулятор показывает и то, и другое.",
      },
      {
        q: "Чем отличается валовая доходность от чистой?",
        a: "Валовая доходность — это годовая аренда, делённая на цену объекта. Чистая доходность (cap rate) сначала вычитает расходы и простой, поэтому отражает то, что вы реально оставляете себе.",
      },
      {
        q: "Что такое доходность на вложенные средства (cash-on-cash)?",
        a: "Это годовой денежный поток до налогов, делённый на реально вложенные деньги (первый взнос плюс расходы на покупку). Показывает отдачу на вложенные средства, а не на полную стоимость.",
      },
      {
        q: "Учитывается ли ипотека?",
        a: "Да, по желанию. Добавьте первый взнос, ставку и срок — калькулятор учтёт платёж по кредиту в денежном потоке и в доходности на вложенные средства.",
      },
      {
        q: "Почему доходность на вложенные деньги отличается от чистой доходности?",
        a: "Чистая доходность делит годовой чистый доход на стоимость объекта, а доходность на вложенное (cash-on-cash) делит остаток после платежей по ипотеке на ваши собственные деньги. С кредитом эти цифры могут сильно различаться.",
      },
    ],
    useCases: [
      "Начинающие инвесторы, сравнивающие квартиры под сдачу",
      "Собственники, решающие — держать или продать",
      "Риелторы, показывающие клиенту цифры по объекту",
      "Все, кто взвешивает ипотеку против сдачи в аренду",
    ],
    metaExtra:
      "Доходность квартиры под сдачу онлайн: валовая и чистая, окупаемость в годах, денежный поток с ипотекой. Бесплатно, без регистрации, PDF-отчёт.",
  },
};

const nda: Content = {
  en: {
    intro:
      "Create a non-disclosure agreement in minutes. This NDA generator fills a clear, proven template with your parties, purpose, term and governing law, and hands you a signed-ready PDF — one-way or mutual. Ideal for early conversations with contractors, partners, and potential clients before anything confidential changes hands.",
    benefits: [
      "One-way or mutual NDA from a single form",
      "Plain-English clauses covering the essentials",
      "Your parties, purpose, term and jurisdiction filled in",
      "Signature blocks and a clean, printable PDF",
      "Bilingual (English and Russian), Cyrillic included",
    ],
    steps: [
      "Choose one-way or mutual, then enter both parties.",
      "Describe the purpose and set the confidentiality term.",
      "Add the effective date and governing law.",
      "Preview for free, then unlock the clean PDF to sign.",
    ],
    faq: [
      {
        q: "Is this NDA legally binding?",
        a: "It's a solid, commonly used template that becomes binding once both parties sign. It is not legal advice — for high-stakes deals, have a qualified lawyer review it.",
      },
      {
        q: "What's the difference between one-way and mutual?",
        a: "A one-way NDA protects information one party shares; a mutual NDA protects information both parties share. Toggle 'Mutual NDA' to switch.",
      },
      {
        q: "Can I set how long confidentiality lasts?",
        a: "Yes. Set the term in months — the agreement states how long the obligations remain in effect from the effective date.",
      },
      {
        q: "Does it work under Russian law?",
        a: "You can set any governing law or jurisdiction, and the whole document (including Cyrillic) renders correctly in Russian.",
      },
      {
        q: "Is this NDA generator free to use?",
        a: "Yes — create and download as many non-disclosure agreements as you need at no cost, with no account and no sign-up. It's a genuinely free NDA generator, not a trial.",
      },
      {
        q: "Can I create an NDA online without registering?",
        a: "Yes. This online NDA maker builds a signature-ready agreement from your details — fill the form, preview for free and download. Nothing to install and no registration needed.",
      },
      {
        q: "How do I write an NDA for pitching a game to a publisher?",
        a: "Pick the \"Game pitch to a publisher\" preset: it fills in the purpose (evaluating your game project — concept, pitch deck, design document, prototype and build) and a 36-month term, with you as the disclosing developer. Add your details and the publisher's, set the jurisdiction and download. Tell the publisher up front that you share materials under an NDA only, and hold back source code until it is signed. This is a template, not legal advice.",
      },
    ],
    useCases: [
      "Freelancers and contractors before sharing work or code",
      "Startups talking to potential partners or investors",
      "Agencies onboarding a new client or subcontractor",
      "Anyone sharing an idea before a formal agreement",
    ],
    metaExtra:
      "Free NDA generator, creator and maker — create a one-way or mutual non-disclosure agreement with clear clauses and a signed-ready PDF.",
  },
  ru: {
    intro:
      "Создайте соглашение о неразглашении за минуты. Этот генератор NDA заполняет понятный проверенный шаблон вашими сторонами, целью, сроком и применимым правом и выдаёт готовый к подписанию PDF — одностороннее или взаимное. Идеально для первых переговоров с подрядчиками, партнёрами и потенциальными клиентами до передачи конфиденциальной информации.",
    benefits: [
      "Одностороннее или взаимное NDA из одной формы",
      "Понятные пункты, покрывающие главное",
      "Ваши стороны, цель, срок и юрисдикция подставляются",
      "Блоки для подписей и чистый PDF для печати",
      "Двуязычно (русский и английский), с кириллицей",
    ],
    steps: [
      "Выберите одностороннее или взаимное, укажите обе стороны.",
      "Опишите цель и задайте срок конфиденциальности.",
      "Добавьте дату вступления в силу и применимое право.",
      "Посмотрите превью бесплатно, затем разблокируйте чистый PDF для подписи.",
    ],
    faq: [
      {
        q: "Имеет ли это NDA юридическую силу?",
        a: "Это надёжный распространённый шаблон, который становится обязательным после подписания обеими сторонами. Это не юридическая консультация — для важных сделок покажите документ квалифицированному юристу.",
      },
      {
        q: "Чем отличается одностороннее от взаимного?",
        a: "Одностороннее NDA защищает информацию, которую раскрывает одна сторона; взаимное — информацию обеих сторон. Переключите «Взаимное NDA».",
      },
      {
        q: "Можно ли задать срок конфиденциальности?",
        a: "Да. Укажите срок в месяцах — в соглашении будет указано, как долго действуют обязательства с даты вступления в силу.",
      },
      {
        q: "Подойдёт ли под российское право?",
        a: "Вы можете указать любое применимое право и юрисдикцию, а весь документ (включая кириллицу) корректно отображается на русском.",
      },
      {
        q: "Генератор NDA бесплатный?",
        a: "Да — создавайте и скачивайте сколько угодно соглашений о неразглашении бесплатно, без аккаунта и регистрации. Это по-настоящему бесплатный генератор NDA, а не пробный период.",
      },
      {
        q: "Можно ли создать NDA онлайн без регистрации?",
        a: "Да. Этот онлайн-конструктор NDA собирает готовый к подписи документ по вашим данным — заполните форму, посмотрите превью бесплатно и скачайте. Ничего ставить не нужно, регистрация не требуется.",
      },
      {
        q: "Как оформить NDA для питча игры издателю?",
        a: "Выберите пресет «Питч игры издателю»: он подставит цель (оценка игрового проекта — концепт, питч-презентация, диздок, прототип, сборка) и срок 36 месяцев, а раскрывающей стороной будете вы как разработчик. Впишите себя и издателя, проверьте юрисдикцию и скачайте. Заранее скажите издателю, что будете присылать материалы только под NDA, и не отправляйте исходный код, пока соглашение не подписано. Это шаблон, а не юридическая консультация.",
      },
    ],
    useCases: [
      "Фрилансеры и подрядчики перед передачей работы или кода",
      "Стартапы в переговорах с партнёрами или инвесторами",
      "Агентства при подключении клиента или субподрядчика",
      "Все, кто делится идеей до формального договора",
    ],
    metaExtra:
      "Бесплатный генератор NDA: одностороннее или взаимное соглашение о неразглашении с понятными пунктами, реквизитами сторон и готовым PDF без регистрации.",
  },
};

const inspection: Content = {
  en: {
    intro:
      "Write a clean inspection report on the spot. Add what you checked with a status, snap or upload photos with captions, and get a consistent, professional PDF — ideal for property handovers, vehicle checks, equipment audits and site visits. Everything stays on your device until you download.",
    benefits: [
      "Save your business details once: they fill in across invoice, quote, purchase order, receipt and inspection report, and stay in this browser",
      "Checklist with OK / Issue / N/A statuses",
      "Attach photos with captions, resized automatically",
      "Object, inspector, date and report number filled in",
      "A tidy, signature-ready PDF report",
      "Bilingual (English and Russian), Cyrillic included",
    ],
    steps: [
      "Enter the object, inspector and report details.",
      "Add checklist items and mark each OK, Issue or N/A.",
      "Attach photos and caption them.",
      "Write a summary, preview free, then download the PDF.",
    ],
    faq: [
      {
        q: "Can I add photos to the report?",
        a: "Yes — upload up to ten photos with captions. They're downscaled in your browser so the PDF stays small, and embedded directly in the report.",
      },
      {
        q: "Where are my photos stored?",
        a: "Only in your browser while you work. Nothing is uploaded to a server until you generate the PDF, and photos aren't kept in the saved draft.",
      },
      {
        q: "What is it good for?",
        a: "Apartment and property handovers, rental move-in/move-out, vehicle condition checks, equipment and site inspections — anywhere you need a documented, photo-backed report.",
      },
      {
        q: "Does it work in Russian?",
        a: "Yes. The tool and the generated PDF (акт осмотра) are fully bilingual, including Cyrillic text.",
      },
      {
        q: "Who should sign the report?",
        a: "Usually the inspector and the person responsible for the object, such as the owner or tenant. Signing on the day, with the photos attached, makes it much harder to dispute later what condition the object was in.",
      },
    ],
    useCases: [
      "Landlords and agents documenting handovers",
      "Car buyers and sellers recording condition",
      "Contractors and surveyors on site visits",
      "Anyone who needs a photo-backed report",
    ],
    metaExtra:
      "Free inspection report generator: checklist with OK, issue or N/A statuses, photos with captions and a signature-ready PDF for handovers and site visits.",
  },
  ru: {
    intro:
      "Составьте аккуратный акт осмотра прямо на месте. Добавьте, что проверяли, со статусом, приложите фото с подписями — и получите единый профессиональный PDF. Идеально для приёмки жилья, осмотра авто, проверки оборудования и выездов на объект. Всё остаётся на вашем устройстве до момента скачивания.",
    benefits: [
      "Реквизиты сохраняются один раз и подставляются в счёт, смету/КП, заказ поставщику, квитанцию и акт осмотра; хранятся в этом браузере",
      "Чек-лист со статусами Норма / Замечание / Н/П",
      "Фото с подписями, автоматически уменьшаются",
      "Объект, осматривающий, дата и номер акта — в шапке",
      "Аккуратный PDF-акт с местом для подписи",
      "Двуязычно (русский и английский), с кириллицей",
    ],
    steps: [
      "Укажите объект, кто осматривал и реквизиты акта.",
      "Добавьте позиции чек-листа и отметьте Норма/Замечание/Н/П.",
      "Приложите фотографии и подпишите их.",
      "Напишите заключение, посмотрите превью и скачайте PDF.",
    ],
    faq: [
      {
        q: "Можно ли добавить фото в акт?",
        a: "Да — до десяти фотографий с подписями. Они уменьшаются прямо в браузере, чтобы PDF оставался лёгким, и встраиваются в акт.",
      },
      {
        q: "Где хранятся мои фото?",
        a: "Только в вашем браузере во время работы. Ничего не загружается на сервер до генерации PDF, а в сохранённый черновик фото не попадают.",
      },
      {
        q: "Для чего это подходит?",
        a: "Приёмка квартиры и жилья, заезд/выезд арендатора, осмотр авто, проверка оборудования и объектов — везде, где нужен документ с фотофиксацией.",
      },
      {
        q: "Работает ли на русском?",
        a: "Да. Инструмент и итоговый PDF (акт осмотра) полностью двуязычны, включая кириллицу.",
      },
      {
        q: "Кто должен подписать акт?",
        a: "Обычно проверяющий и ответственный за объект, например владелец или арендатор. Подпись в день осмотра вместе с фото сильно затрудняет спор о том, в каком состоянии был объект.",
      },
    ],
    useCases: [
      "Собственники и риелторы при приёмке-передаче",
      "Покупатели и продавцы авто — фиксация состояния",
      "Подрядчики и инженеры на выездах",
      "Все, кому нужен акт с фотофиксацией",
    ],
    metaExtra:
      "Бесплатный генератор акта осмотра: чек-лист со статусами, фото с подписями, объект, инспектор и дата — аккуратный PDF с местом для подписи.",
  },
};

const hourly: Content = {
  en: {
    intro:
      "Stop guessing your freelance rate. This calculator works backwards from the income you actually want to keep — factoring in tax, business expenses, time off and a profit buffer — to the hourly and day rate you should charge. Set your target, your billable hours, and see the number in real time.",
    benefits: [
      "Rate derived from your real take-home goal",
      "Accounts for tax, expenses and unpaid time",
      "Hourly and day rate, plus yearly revenue target",
      "Adjustable profit buffer so you're not scraping by",
      "A tidy PDF you can keep or share with a client",
    ],
    steps: [
      "Enter the yearly income you want to keep.",
      "Add business expenses and your tax rate.",
      "Set billable hours per week and working weeks per year.",
      "Read your rate, then download the PDF.",
    ],
    faq: [
      {
        q: "Why is my rate higher than my salary equivalent?",
        a: "Freelancers pay their own tax and expenses and don't bill every hour. This calculator grosses your take-home goal up for all of that, which is why the rate looks higher than an hourly salary.",
      },
      {
        q: "What should I put for billable hours?",
        a: "Only the hours you actually invoice — admin, marketing and breaks aren't billable. Many full-time freelancers bill 20–30 hours a week, not 40.",
      },
      {
        q: "What's the profit buffer for?",
        a: "It's a margin on top so slow months, bad debt and surprises don't wipe out your target. A 10–20% buffer is a sensible starting point.",
      },
      {
        q: "Should my rate change by client or project?",
        a: "It can. Use this result as your floor, then price up for rush work, specialist skills or clients who need a lot of support, and consider a lower rate only when it still clears the floor.",
      },
      {
        q: "Is hourly pricing the only option?",
        a: "No. Project or value-based fees can earn more for fast work. Use the hourly figure to check that any fixed price still pays you at least your target for the hours it will take.",
      },
    ],
    useCases: [
      "New freelancers setting their first rate",
      "Contractors deciding whether a project pays enough",
      "Anyone raising rates and wanting the target number",
      "Agencies sanity-checking a day rate",
    ],
    metaExtra:
      "Free freelance hourly rate calculator: set your take-home goal, tax, expenses, time off and profit buffer to get the hourly and day rate to charge.",
  },
  ru: {
    intro:
      "Хватит гадать со ставкой. Калькулятор идёт от дохода, который вы реально хотите оставить себе — с учётом налога, расходов на дело, отпуска и запаса прибыли — к часовой и дневной ставке, которую стоит выставлять. Задайте цель и оплачиваемые часы и смотрите цифру в реальном времени.",
    benefits: [
      "Ставка от реальной цели «на руки»",
      "Учитывает налог, расходы и неоплачиваемое время",
      "Часовая и дневная ставка плюс цель по выручке",
      "Настраиваемый запас прибыли, чтобы не выживать",
      "Аккуратный PDF — сохранить или показать клиенту",
    ],
    steps: [
      "Укажите желаемый доход в год «чистыми».",
      "Добавьте расходы на дело и ставку налога.",
      "Задайте оплачиваемые часы в неделю и рабочие недели.",
      "Посмотрите ставку и скачайте PDF.",
    ],
    faq: [
      {
        q: "Почему ставка выше, чем «как в найме»?",
        a: "Фрилансер сам платит налог и расходы и оплачивает не каждый час. Калькулятор «догоняет» вашу цель на руки под всё это — поэтому ставка выше почасовой зарплаты.",
      },
      {
        q: "Сколько ставить оплачиваемых часов?",
        a: "Только те, что реально выставляете в счёт — админка, маркетинг и перерывы не в счёт. Многие фрилансеры на фултайме бьют 20–30 часов в неделю, а не 40.",
      },
      {
        q: "Зачем запас прибыли?",
        a: "Это margin сверху, чтобы простои, неплатежи и сюрпризы не съели цель. 10–20% — разумная точка старта.",
      },
      {
        q: "Менять ли ставку под клиента или проект?",
        a: "Можно. Считайте результат нижней границей, а за срочную работу, редкие навыки или клиентов, которым нужно много сопровождения, просите больше; ставку ниже берите, только если она всё равно не уходит ниже границы.",
      },
      {
        q: "Почасовая оплата — единственный вариант?",
        a: "Нет. Цена за проект или за ценность может приносить больше при быстрой работе. По почасовой цифре проверьте, что любая фиксированная цена оплачивает вам хотя бы цель за те часы, которые уйдут.",
      },
    ],
    useCases: [
      "Начинающие фрилансеры и первая ставка",
      "Подрядчики: хватает ли денег в проекте",
      "Все, кто поднимает ставку и хочет цифру-цель",
      "Агентства — проверить дневную ставку",
    ],
    metaExtra:
      "Сколько брать за час фрилансеру? Ставка от желаемого дохода «на руки» с учётом налога, расходов и неоплачиваемых часов. Бесплатно, PDF.",
  },
};

const tax: Content = {
  en: {
    intro:
      "See what you actually keep. This freelance tax estimator takes your income and expenses, applies a regime or your own rate, and shows the tax, your take-home and your effective rate. Pick a quick preset or type any rate — great for pricing, budgeting and setting money aside.",
    benefits: [
      "Tax, after-tax income and take-home at a glance",
      "Quick presets or your own custom rate",
      "Choose tax on gross or on profit",
      "Monthly or yearly view",
      "A clean PDF estimate to keep",
    ],
    steps: [
      "Pick a regime preset or enter your own rate.",
      "Enter your income and expenses.",
      "Choose whether expenses reduce the taxable base.",
      "Read the take-home, then download the PDF.",
    ],
    faq: [
      {
        q: "Is this official tax advice?",
        a: "No — it's a planning estimate. Real rules, thresholds and deductions vary by country and change over time. Confirm the specifics with an accountant.",
      },
      {
        q: "Should expenses be deducted?",
        a: "It depends on your regime. Some tax the gross income (turn the toggle off); profit-based regimes tax income minus expenses (turn it on).",
      },
      {
        q: "What's the effective rate?",
        a: "Your tax divided by your gross income — the real share of your income that goes to tax, which can differ from the headline rate once expenses are involved.",
      },
      {
        q: "Which rate should I enter?",
        a: "Use the rate that applies to your country and tax regime, taken from your tax authority or accountant. Presets only save typing: check the current rate before relying on the result.",
      },
      {
        q: "Is the estimate the same as what I will pay?",
        a: "No. Real tax depends on your regime, deductions, contributions and thresholds that a single percentage cannot model. Treat the result as a planning figure for how much to set aside.",
      },
    ],
    useCases: [
      "Self-employed and freelancers estimating tax",
      "Pricing a project with tax in mind",
      "Setting aside the right amount each month",
      "Comparing regimes before registering",
    ],
    metaExtra:
      "Free freelance tax estimator: enter income and expenses, pick a preset or your own rate, and see the tax, take-home pay and effective rate by month or year.",
  },
  ru: {
    intro:
      "Посмотрите, сколько реально останется. Калькулятор берёт доход и расходы, применяет режим или вашу ставку и показывает налог, сумму «на руки» и эффективную ставку. Выберите быстрый пресет или впишите любую ставку — удобно для ценообразования, бюджета и откладывания на налог.",
    benefits: [
      "Налог, доход после налога и «на руки» сразу",
      "Быстрые пресеты или своя ставка",
      "Налог с оборота или с прибыли",
      "Вид за месяц или за год",
      "Чистый PDF-расчёт на память",
    ],
    steps: [
      "Выберите пресет режима или впишите свою ставку.",
      "Укажите доход и расходы.",
      "Выберите, уменьшают ли расходы налоговую базу.",
      "Посмотрите «на руки» и скачайте PDF.",
    ],
    faq: [
      {
        q: "Это официальная налоговая консультация?",
        a: "Нет — это оценка для планирования. Реальные правила, лимиты и вычеты зависят от страны и меняются. Уточняйте детали у бухгалтера.",
      },
      {
        q: "Вычитать ли расходы?",
        a: "Зависит от режима. Часть режимов облагает весь доход (выключите переключатель); режимы «с прибыли» облагают доход за вычетом расходов (включите).",
      },
      {
        q: "Что такое эффективная ставка?",
        a: "Это налог, делённый на весь доход — реальная доля дохода, уходящая на налог, которая может отличаться от «номинальной» ставки при учёте расходов.",
      },
      {
        q: "Какую ставку вводить?",
        a: "Ставку, которая действует для вашей страны и налогового режима, по данным налоговой или бухгалтера. Пресеты только экономят набор: перед тем как полагаться на результат, проверьте актуальную ставку.",
      },
      {
        q: "Совпадёт ли оценка с тем, что придётся платить?",
        a: "Нет. Реальный налог зависит от режима, вычетов, взносов и порогов, которые одна ставка не описывает. Считайте результат ориентиром, сколько откладывать.",
      },
    ],
    useCases: [
      "Самозанятые и фрилансеры — оценка налога",
      "Цена проекта с учётом налога",
      "Откладывать нужную сумму каждый месяц",
      "Сравнить режимы до регистрации",
    ],
    metaExtra:
      "Калькулятор налога самозанятого и фрилансера — рассчитать онлайн НДФЛ/НПД, сумму «на руки» и эффективную ставку. Бесплатно.",
  },
};

const receipt: Content = {
  en: {
    intro:
      "Give your customer a clean receipt the moment they pay. This receipt generator turns a few details — who paid, for what, how, and how much — into a tidy, branded PDF with a clear PAID mark. No sign-up, no spreadsheet; just fill in and download.",
    benefits: [
      "Save your business details once: they fill in across invoice, quote, purchase order, receipt and inspection report, and stay in this browser",
      "A clear PAID proof-of-payment your customer trusts",
      "Cash, card or bank transfer — your payment method shown",
      "Add your logo and pick from multiple currencies",
      "Automatic line totals and optional tax",
      "Your draft stays in your browser, not on our servers",
    ],
    steps: [
      "Enter who received the payment and who paid.",
      "Add the items, quantities and prices.",
      "Set the receipt number, date and payment method.",
      "Preview for free, then download the clean PDF.",
    ],
    faq: [
      {
        q: "What's the difference between a receipt and an invoice?",
        a: "An invoice requests payment; a receipt confirms it was paid. This tool marks the document PAID and shows the payment method, so it works as proof of payment.",
      },
      {
        q: "Is it free?",
        a: "Building and previewing is free. A small one-time fee unlocks the clean, watermark-free PDF.",
      },
      {
        q: "Can I add my logo and currency?",
        a: "Yes — upload a logo and choose from USD, EUR, GBP, RUB and more. Everything is formatted for you.",
      },
      {
        q: "Does a receipt replace an invoice for my records?",
        a: "No. Keep the invoice as the request for payment and the receipt as proof it was paid. Many bookkeepers file the two together, so number the receipt and mention the invoice it settles in the notes.",
      },
      {
        q: "Can I issue a receipt for a part payment?",
        a: "Yes. Enter only the amount actually received and say in the notes that it is a partial payment, with the balance still due, so the receipt cannot be read as full settlement.",
      },
    ],
    useCases: [
      "Freelancers confirming a client's payment",
      "Small shops and market sellers giving receipts",
      "Landlords issuing a rent-received receipt",
      "Anyone who needs proof a payment was made",
    ],
    metaExtra:
      "Free receipt generator: who paid, what for, how much and by cash, card or bank transfer, with a PAID mark, your logo and optional tax in a PDF.",
  },
  ru: {
    intro:
      "Выдайте клиенту аккуратную квитанцию сразу после оплаты. Генератор превращает несколько полей — кто платил, за что, как и сколько — в опрятный брендированный PDF с пометкой «ОПЛАЧЕНО». Без регистрации и таблиц: заполните и скачайте.",
    benefits: [
      "Реквизиты сохраняются один раз и подставляются в счёт, смету/КП, заказ поставщику, квитанцию и акт осмотра; хранятся в этом браузере",
      "Понятное подтверждение оплаты с пометкой «ОПЛАЧЕНО»",
      "Наличные, карта или перевод — способ оплаты в чеке",
      "Свой логотип и выбор из нескольких валют",
      "Автоматический расчёт сумм и налог по желанию",
      "Черновик хранится в браузере, а не на серверах",
    ],
    steps: [
      "Укажите, кто получил оплату и кто платил.",
      "Добавьте позиции, количество и цены.",
      "Задайте номер, дату и способ оплаты.",
      "Посмотрите превью бесплатно и скачайте чистый PDF.",
    ],
    faq: [
      {
        q: "Чем квитанция отличается от счёта?",
        a: "Счёт запрашивает оплату, квитанция подтверждает, что оплата получена. Инструмент помечает документ «ОПЛАЧЕНО» и показывает способ оплаты — это подтверждение платежа.",
      },
      {
        q: "Это бесплатно?",
        a: "Собрать и посмотреть — бесплатно. Небольшая разовая плата снимает водяной знак и даёт чистый PDF.",
      },
      {
        q: "Можно логотип и валюту?",
        a: "Да — загрузите логотип и выберите USD, EUR, GBP, RUB и другие. Всё форматируется автоматически.",
      },
      {
        q: "Заменяет ли квитанция счёт в учёте?",
        a: "Нет. Счёт остаётся запросом на оплату, а квитанция — подтверждением, что деньги получены. Бухгалтеры обычно хранят их вместе, поэтому пронумеруйте квитанцию и укажите в примечании, какой счёт она закрывает.",
      },
      {
        q: "Можно ли выдать квитанцию на частичную оплату?",
        a: "Да. Укажите только фактически полученную сумму и напишите в примечании, что это частичная оплата и остаток ещё к уплате, чтобы квитанцию не прочли как полный расчёт.",
      },
    ],
    useCases: [
      "Фрилансеры — подтвердить оплату клиента",
      "Магазины и продавцы на рынке — выдать чек",
      "Арендодатели — квитанция о получении аренды",
      "Все, кому нужно подтверждение оплаты",
    ],
    metaExtra:
      "Бесплатный генератор чека об оплате: кто заплатил, за что и каким способом, отметка «ОПЛАЧЕНО», ваш логотип и налог по желанию — скачайте PDF.",
  },
};

const utm: Content = {
  en: {
    intro:
      "Build clean, consistent UTM links so your analytics actually make sense. Fill in the URL and campaign tags, and get a properly encoded, trackable link you can paste into ads, emails and posts. Free, no sign-up, and your recent links stay in your browser.",
    benefits: [
      "Correctly encoded utm_source, medium, campaign, term, content",
      "One consistent format across your whole team",
      "Copy in one click, open to test instantly",
      "Recent links saved locally for reuse",
      "Completely free — no account, no limits",
    ],
    steps: [
      "Paste your destination URL.",
      "Add the source and medium (and campaign if you have one).",
      "Copy the tracked link.",
      "Use it in your ad, email or post.",
    ],
    faq: [
      {
        q: "What are UTM parameters?",
        a: "They're tags added to a URL (utm_source, utm_medium, utm_campaign…) that tell analytics tools where your traffic came from, so you can measure each channel.",
      },
      {
        q: "Which fields are required?",
        a: "A URL and a source at minimum. Medium and campaign are strongly recommended; term and content are optional, often used for paid search and A/B tests.",
      },
      {
        q: "Is my data uploaded anywhere?",
        a: "No. Links are built in your browser and your recent list is stored locally — nothing is sent to a server.",
      },
      {
        q: "Are UTM values case sensitive?",
        a: "In most analytics tools, yes: Email and email are reported as two sources. Pick lowercase names, use them the same way every time and keep a short naming list for your team.",
      },
      {
        q: "Should I add UTM tags to links inside my own site?",
        a: "No. Tags on internal links can overwrite the original traffic source and start a new session in some setups. Use them on links from outside your site, such as emails, ads and social posts.",
      },
    ],
    useCases: [
      "Marketers tagging ad and email campaigns",
      "Founders tracking where signups come from",
      "Teams standardizing link formats",
      "Anyone measuring a social post's traffic",
    ],
    metaExtra:
      "Free UTM link builder: fill in source, medium, campaign, term and content to get a correctly encoded tracking URL. Recent links stay in your browser.",
  },
  ru: {
    intro:
      "Собирайте чистые единые UTM-ссылки, чтобы аналитика была понятной. Заполните URL и метки кампании — получите корректно закодированную отслеживаемую ссылку для рекламы, писем и постов. Бесплатно, без регистрации, недавние ссылки хранятся в браузере.",
    benefits: [
      "Корректные utm_source, medium, campaign, term, content",
      "Единый формат на всю команду",
      "Копирование в один клик, открытие для проверки",
      "Недавние ссылки сохраняются локально",
      "Полностью бесплатно — без аккаунта и лимитов",
    ],
    steps: [
      "Вставьте целевой URL.",
      "Укажите источник и канал (и кампанию, если есть).",
      "Скопируйте ссылку с метками.",
      "Используйте в рекламе, письме или посте.",
    ],
    faq: [
      {
        q: "Что такое UTM-метки?",
        a: "Это метки в URL (utm_source, utm_medium, utm_campaign…), которые показывают аналитике, откуда пришёл трафик, чтобы измерять каждый канал.",
      },
      {
        q: "Какие поля обязательны?",
        a: "Минимум — URL и источник. Канал и кампанию очень желательно указать; term и content необязательны, их часто используют для платного поиска и A/B-тестов.",
      },
      {
        q: "Данные куда-то загружаются?",
        a: "Нет. Ссылки собираются в браузере, недавние хранятся локально — ничего не отправляется на сервер.",
      },
      {
        q: "Важен ли регистр в UTM-метках?",
        a: "В большинстве систем аналитики да: Email и email попадут в отчёт как два источника. Выберите строчные названия, пишите их всегда одинаково и ведите для команды короткий список.",
      },
      {
        q: "Нужно ли ставить UTM на ссылки внутри своего сайта?",
        a: "Нет. Метки на внутренних ссылках в ряде настроек затирают исходный источник трафика и начинают новую сессию. Используйте их на ссылках извне: в рассылках, рекламе и постах.",
      },
    ],
    useCases: [
      "Маркетологи — метки для рекламы и рассылок",
      "Основатели — откуда приходят регистрации",
      "Команды — единый формат ссылок",
      "Все, кто измеряет трафик поста",
    ],
    metaExtra:
      "Бесплатный конструктор UTM-меток: source, medium, campaign, term и content, корректно закодированная ссылка и недавние варианты, сохранённые в браузере.",
  },
};

const quote: Content = {
  en: {
    intro:
      "Win the work with a quote that looks the part. This quote and estimate generator turns your scope, line items and price into a clean, branded PDF with a clear total and a valid-until date — the kind of proposal clients say yes to. Free to build, a small fee to download.",
    benefits: [
      "Save your business details once: they fill in across invoice, quote, purchase order, receipt and inspection report, and stay in this browser",
      "Professional, branded PDF quote in minutes",
      "Line items with automatic totals and optional tax",
      "A valid-until date that nudges a decision",
      "Space for scope, timeline and payment terms",
      "Your logo, 12 currencies, fully bilingual",
    ],
    steps: [
      "Name the project and add your client.",
      "List the work as line items with prices.",
      "Set the quote number, date and valid-until.",
      "Add your terms, preview free, then download.",
    ],
    faq: [
      {
        q: "What's the difference between a quote and an invoice?",
        a: "A quote proposes a price before the work; an invoice requests payment after. This tool is built for quotes and estimates, with a valid-until date and a terms section.",
      },
      {
        q: "Can I turn a quote into an invoice later?",
        a: "Yes — reuse the same line items in the invoice generator to bill the client once the work is agreed.",
      },
      {
        q: "Is it free?",
        a: "Building and previewing is free. A small one-time fee unlocks the clean, watermark-free PDF.",
      },
      {
        q: "How long should a quote stay valid?",
        a: "There is no fixed rule: pick a date that matches how fast your own costs can change, often 14 to 30 days, and write it in the valid-until field so both sides know when the price expires.",
      },
      {
        q: "What should the terms section say?",
        a: "Cover what is included and excluded, the payment schedule or deposit, and how changes to the scope are priced. Short, specific terms prevent most disputes about what the price covered.",
      },
    ],
    useCases: [
      "Freelancers quoting a project scope",
      "Agencies and studios sending proposals",
      "Trades and services estimating a job",
      "Anyone pricing work before starting",
    ],
    metaExtra:
      "Free quote and estimate generator: line items, tax, valid-until date, scope and payment terms in a branded PDF you can send to a client. No sign-up.",
  },
  ru: {
    intro:
      "Выигрывайте заказы с КП, которое выглядит солидно. Генератор сметы и КП превращает объём работ, позиции и цену в аккуратный брендированный PDF с понятным итогом и сроком действия — предложение, на которое легко ответить «да». Собрать бесплатно, скачать — за небольшую плату.",
    benefits: [
      "Реквизиты сохраняются один раз и подставляются в счёт, смету/КП, заказ поставщику, квитанцию и акт осмотра; хранятся в этом браузере",
      "Профессиональное брендированное КП за минуты",
      "Позиции с авторасчётом и налогом по желанию",
      "Срок действия предложения подталкивает к решению",
      "Место для объёма, сроков и условий оплаты",
      "Ваш логотип, 12 валют, полностью двуязычно",
    ],
    steps: [
      "Назовите проект и укажите клиента.",
      "Перечислите работы позициями с ценами.",
      "Задайте номер КП, дату и срок действия.",
      "Добавьте условия, посмотрите превью и скачайте.",
    ],
    faq: [
      {
        q: "Чем КП отличается от счёта?",
        a: "КП предлагает цену до работы; счёт запрашивает оплату после. Этот инструмент — для смет и КП, со сроком действия и разделом условий.",
      },
      {
        q: "Можно ли потом сделать из КП счёт?",
        a: "Да — перенесите те же позиции в генератор счёта, когда работа согласована.",
      },
      {
        q: "Это бесплатно?",
        a: "Собрать и посмотреть — бесплатно. Небольшая разовая плата снимает водяной знак.",
      },
      {
        q: "На какой срок выдавать КП?",
        a: "Жёсткого правила нет: выберите дату под то, как быстро могут измениться ваши затраты, часто это 14–30 дней, и впишите её в поле «действительно до», чтобы обе стороны знали, когда цена перестаёт действовать.",
      },
      {
        q: "Что писать в разделе условий?",
        a: "Что входит и что не входит в цену, график оплаты или аванс и как оценивается изменение объёма работ. Короткие конкретные условия снимают большинство споров о том, что покрывала цена.",
      },
    ],
    useCases: [
      "Фрилансеры — КП по объёму проекта",
      "Агентства и студии — коммерческие предложения",
      "Услуги и подряд — смета на работу",
      "Все, кто оценивает работу до старта",
    ],
    metaExtra:
      "Бесплатный генератор сметы и коммерческого предложения: позиции, налог, срок действия, объём работ и условия оплаты в брендированном PDF без регистрации.",
  },
};

const sig: Content = {
  en: {
    intro:
      "Give every email a polished, professional sign-off. This free email signature generator builds a clean, mobile-friendly HTML signature from your details — name, role, contacts, photo and an accent colour — that you copy straight into Gmail, Outlook or Apple Mail. No sign-up, nothing uploaded.",
    benefits: [
      "Clean, consistent signature for you or your team",
      "Copy the rendered signature or the raw HTML",
      "Photo or logo, links and an accent colour",
      "Works in Gmail, Outlook and Apple Mail",
      "Whole-team mode: paste a staff table or CSV and download a ZIP with one signature per person",
      "Completely free — no account, nothing to install",
    ],
    steps: [
      "Fill in your name, role and contact details.",
      "Add a photo and pick an accent colour.",
      "Copy the signature (or the HTML code).",
      "Paste it into your email client's signature settings.",
    ],
    faq: [
      {
        q: "How do I add it to Gmail?",
        a: "Copy the signature, then go to Gmail → Settings → General → Signature, and paste it into the box. For Outlook, use 'Copy HTML code' and paste into the signature editor.",
      },
      {
        q: "Is my photo uploaded anywhere?",
        a: "No. The signature is built entirely in your browser and your details are stored locally — nothing is sent to a server.",
      },
      {
        q: "Is it really free?",
        a: "Yes, completely — no account and no limits. Copy as many signatures as you like.",
      },
      { q: "Why does my photo disappear when I paste the signature into Gmail?", a: "A photo uploaded in the generator is embedded in the signature code, and Gmail and some other clients drop embedded images. Host the photo somewhere with a public https link (your website or an image host) and paste that link into the \"Photo link\" field: the signature then points to the hosted image, which email clients keep." },
      { q: "How do I add the signature to Outlook?", a: "In Outlook on the web and the new Outlook open Settings → Accounts → Signatures, create a signature and paste the copied one. In classic Outlook for Windows use File → Options → Mail → Signatures. Use \"Copy signature\", not the HTML code, when you paste into the editor." },
      { q: "How do I add the signature to Apple Mail?", a: "Open Mail → Settings → Signatures, add a signature, and untick \"Always match my default message font\" so the formatting is kept, then paste the copied signature." },
      { q: "Should I use \"Copy signature\" or \"Copy HTML code\"?", a: "\"Copy signature\" puts the formatted signature on the clipboard, which is what you want when pasting into a visual signature editor such as Gmail's. \"Copy HTML code\" copies the raw code for tools that ask for HTML." },
      { q: "What size should the photo or logo be?", a: "The generator shows it at 64 × 64 pixels, round. Use a square image of about 128 × 128 pixels so it stays sharp on high-density screens, and keep the file small." },
      { q: "How do I make email signatures for a whole team?", a: "Switch to the Whole team tab, paste your staff table (or upload a CSV) with one person per row, set the company, website and colour that everyone shares, check the first three previews and download the ZIP. You get one HTML signature file per person plus a short README on adding it to Gmail and Outlook." },
      { q: "Which columns does the team table need?", a: "Only a name is required. The tool recognises name, role (or title, position), phone, email, company, website, linkedin and photo as column names in the first row, in any order. Without a header row it reads the columns as name, role, phone and email. A company, website or LinkedIn value in a person's row wins over the shared one." },
      { q: "Is the team table uploaded anywhere?", a: "No. The table is parsed and the ZIP is built in your browser; nothing is sent to our servers. Up to 200 people are used per file." },
      { q: "How do employees add their signature from the ZIP?", a: "Each person opens their own .html file in a browser, selects everything, copies it and pastes it into the signature box of their mail client (Gmail: Settings, See all settings, Signature). The steps for Gmail on the web and in the mobile app follow Google's help page, linked above." },
    ],
    useCases: [
      "Freelancers and founders branding their email",
      "Teams standardizing a signature format",
      "New hires setting up their mail",
      "Anyone wanting a tidier email sign-off",
    ],
    metaExtra:
      "Free email signature generator: one clean HTML signature or a ZIP for your whole team from a table, for Gmail, Outlook and Apple Mail.",
    guide: {
      title: "How to add an email signature in Gmail",
      intro:
        "Build your signature above, press Copy signature, then paste it into Gmail. The steps below follow Google's own help page for each device.",
      blocks: [
        {
          h: "On a computer",
          items: [
            "Open Gmail, click Settings at the top right, then See all settings.",
            "In the Signature section, add your signature in the box and paste what you copied.",
            "Click Save Changes at the bottom of the page.",
          ],
        },
        {
          h: "In the Gmail app on Android",
          items: [
            "Open the Gmail app, tap Menu at the top left, then Settings.",
            "Under Compose and reply, tap Mobile signature.",
            "Enter your signature text and tap OK.",
          ],
        },
        {
          h: "In the Gmail app on iPhone or iPad",
          items: [
            "Open the Gmail app, tap Menu at the top left, then Settings.",
            "Under Compose and Reply, tap Signature settings and turn on Mobile Signature.",
            "Add or edit the signature, then tap Back to save. With several accounts, repeat this for each one.",
          ],
        },
        {
          h: "Good to know",
          items: [
            "A Gmail signature can hold up to 10,000 characters, and an image counts toward that limit.",
            "If you send mail from more than one address (Send mail as), you can set a different signature for each.",
            "A mobile signature is used only for mail sent from the Gmail app. If you have not set one, the app uses the signature from Gmail on the web.",
          ],
        },
      ],
      cta: "Build your signature above",
      sourceNote: "Source: Google, Create a Gmail signature (Gmail Help), checked 21 December 2026.",
      sourceUrl: "https://support.google.com/mail/answer/8395?hl=en",
    },
  },
  ru: {
    intro:
      "Пусть каждое письмо заканчивается аккуратно и профессионально. Бесплатный генератор подписи собирает чистую адаптивную HTML-подпись из ваших данных — имя, должность, контакты, фото и акцентный цвет — которую вы вставляете прямо в Gmail, Outlook или Apple Mail. Без регистрации, ничего не загружается.",
    benefits: [
      "Аккуратная единая подпись для вас или команды",
      "Копируйте готовую подпись или сырой HTML",
      "Фото или логотип, ссылки и акцентный цвет",
      "Работает в Gmail, Outlook и Apple Mail",
      "Режим для всей команды: вставьте таблицу сотрудников или CSV и скачайте ZIP с подписью на каждого",
      "Полностью бесплатно — без аккаунта и установки",
    ],
    steps: [
      "Заполните имя, должность и контакты.",
      "Добавьте фото и выберите акцентный цвет.",
      "Скопируйте подпись (или HTML-код).",
      "Вставьте в настройки подписи почтового клиента.",
    ],
    faq: [
      {
        q: "Как добавить в Gmail?",
        a: "Скопируйте подпись, откройте Gmail → Настройки → Общие → Подпись и вставьте в поле. Для Outlook используйте «Скопировать HTML-код» и вставьте в редактор подписи.",
      },
      {
        q: "Фото куда-то загружается?",
        a: "Нет. Подпись собирается прямо в браузере, данные хранятся локально — ничего не отправляется на сервер.",
      },
      {
        q: "Правда бесплатно?",
        a: "Да, полностью — без аккаунта и лимитов. Копируйте сколько угодно подписей.",
      },
      { q: "Почему фото пропадает при вставке подписи в Gmail?", a: "Фото, загруженное в генератор, встраивается в код подписи, а Gmail и часть других клиентов удаляют встроенные изображения. Разместите фото по публичной https-ссылке (на своём сайте или фотохостинге) и вставьте её в поле «Ссылка на фото»: подпись будет указывать на размещённое изображение, которое почтовые клиенты сохраняют." },
      { q: "Как добавить подпись в Outlook?", a: "В Outlook в браузере и новом Outlook откройте Настройки → Учётные записи → Подписи, создайте подпись и вставьте скопированную. В классическом Outlook для Windows: Файл → Параметры → Почта → Подписи. В редактор вставляйте кнопкой «Скопировать подпись», а не HTML-код." },
      { q: "Как добавить подпись в Apple Mail?", a: "Откройте Почта → Настройки → Подписи, добавьте подпись и снимите галочку «Всегда использовать шрифт сообщений по умолчанию», чтобы сохранилось оформление, затем вставьте скопированную подпись." },
      { q: "Что выбрать: «Скопировать подпись» или «Скопировать HTML-код»?", a: "«Скопировать подпись» кладёт в буфер оформленную подпись: это нужно для вставки в визуальный редактор подписи, например в Gmail. «Скопировать HTML-код» копирует исходный код для сервисов, которые просят HTML." },
      { q: "Какого размера должно быть фото или логотип?", a: "Генератор показывает его круглым, 64 × 64 пикселя. Берите квадратное изображение около 128 × 128 пикселей, чтобы оно было чётким на экранах с высокой плотностью, и держите файл небольшим." },
      { q: "Как сделать подписи для всей команды?", a: "Переключитесь на вкладку «Вся команда», вставьте таблицу сотрудников (или загрузите CSV), по одному человеку в строке, задайте общие для всех компанию, сайт и цвет, проверьте три первых превью и скачайте ZIP. Внутри по одному HTML-файлу с подписью на каждого и короткая инструкция для Gmail и Outlook." },
      { q: "Какие колонки нужны в таблице?", a: "Обязательно только имя. В первой строке инструмент узнаёт колонки: имя (ФИО), должность, телефон, email, компания, сайт, linkedin и фото, в любом порядке. Без строки с названиями колонки читаются как имя, должность, телефон и email. Значение компании, сайта или LinkedIn в строке человека важнее общего." },
      { q: "Таблица загружается на сервер?", a: "Нет. Таблица разбирается, а ZIP собирается в вашем браузере, на наши серверы ничего не отправляется. В одном файле используется до 200 человек." },
      { q: "Как сотрудникам добавить подпись из архива?", a: "Каждый открывает свой .html-файл в браузере, выделяет всё, копирует и вставляет в поле подписи в почтовой программе (Gmail: Настройки, Все настройки, Подпись). Шаги для Gmail в вебе и в приложении взяты из справки Google, ссылка выше." },
    ],
    useCases: [
      "Фрилансеры и основатели — брендинг письма",
      "Команды — единый формат подписи",
      "Новые сотрудники — настройка почты",
      "Все, кто хочет аккуратную подпись",
    ],
    metaExtra:
      "Бесплатный генератор подписи для почты: одна HTML-подпись или ZIP для всей команды из таблицы, для Gmail, Outlook и Apple Mail.",
    guide: {
      title: "Как добавить подпись в Gmail",
      intro:
        "Соберите подпись выше, нажмите «Скопировать подпись» и вставьте её в Gmail. Шаги ниже взяты из официальной справки Google для каждого устройства.",
      blocks: [
        {
          h: "На компьютере",
          items: [
            "Откройте Gmail, в правом верхнем углу нажмите значок «Настройки», затем «Все настройки».",
            "В разделе «Подпись» вставьте скопированную подпись в поле.",
            "Нажмите «Сохранить изменения» внизу страницы.",
          ],
        },
        {
          h: "В приложении Gmail на Android",
          items: [
            "Откройте приложение Gmail, нажмите значок меню в левом верхнем углу, затем «Настройки».",
            "Выберите аккаунт Google и нажмите «Подпись при отправке из мобильного приложения».",
            "Введите текст подписи и нажмите «ОК».",
          ],
        },
        {
          h: "В приложении Gmail на iPhone и iPad",
          items: [
            "Откройте приложение Gmail, нажмите значок меню в левом верхнем углу, затем «Настройки».",
            "В разделе «Кнопки \"Написать\" и \"Ответить\"» выберите «Настройки подписи» и включите «Мобильная подпись».",
            "Добавьте или измените подпись и нажмите «Назад», чтобы сохранить. Если аккаунтов несколько, настройте каждый.",
          ],
        },
        {
          h: "Что учесть",
          items: [
            "Подпись в Gmail может содержать до 10 000 символов, изображение тоже входит в этот лимит.",
            "Если вы отправляете письма с нескольких адресов («Отправлять письма как»), для каждого можно задать свою подпись.",
            "Мобильная подпись используется только в письмах из приложения Gmail. Если она не задана, приложение берёт подпись из веб-версии Gmail.",
          ],
        },
      ],
      cta: "Собрать подпись выше",
      sourceNote: "Источник: справка Google «Как создать подпись в Gmail», проверено 21 декабря 2026.",
      sourceUrl: "https://support.google.com/mail/answer/8395?hl=ru",
    },
  },
};

const adroi: Content = {
  en: {
    intro:
      "Know whether your advertising makes money, not just noise. This ad ROI calculator turns spend, revenue and your margin into ROAS, ROI, profit and the break-even ROAS you need to clear — so you can scale what works and cut what doesn't. Download a clean report to share with your team or client.",
    benefits: [
      "ROAS and true ROI in one view",
      "Profit after margin and spend, not just revenue",
      "Break-even ROAS so you know your floor",
      "Works for any channel — search, social, email",
      "A shareable PDF report for clients and reports",
    ],
    steps: [
      "Enter your ad spend and the revenue it drove.",
      "Add your gross margin and any other costs.",
      "Read ROAS, ROI and your break-even.",
      "Download the PDF report.",
    ],
    faq: [
      {
        q: "What's the difference between ROAS and ROI?",
        a: "ROAS is revenue divided by spend — it ignores costs. ROI is profit (after margin and spend) divided by spend, so it tells you whether you actually made money.",
      },
      {
        q: "What is break-even ROAS?",
        a: "The revenue per unit of spend you need just to cover costs, given your margin. Below it you lose money; above it you profit. It's 1 ÷ gross margin.",
      },
      {
        q: "Which margin should I use?",
        a: "Your gross margin — the share of revenue left after the cost of the product or service, before ad spend. That's what your ads have to cover.",
      },
      {
        q: "Why can ROAS look good while I still lose money?",
        a: "ROAS compares revenue with ad spend only. If your margin is thin, or fees, returns and delivery eat the rest, a ROAS above 1 can still be a loss. Compare it with the break-even ROAS.",
      },
      {
        q: "Which period should I compare?",
        a: "Use revenue and spend from the same campaign and period, and allow for the delay between a click and a purchase. Mixing periods makes the ratio look better or worse than it is.",
      },
    ],
    useCases: [
      "Marketers judging a campaign's real return",
      "Founders deciding whether to scale spend",
      "Agencies reporting ROI to clients",
      "Anyone comparing channels by profit, not revenue",
    ],
    metaExtra:
      "Free ad ROI calculator: enter spend, revenue and margin to see ROAS, ROI, profit and the break-even ROAS, then download a PDF report for your client.",
  },
  ru: {
    intro:
      "Понимайте, зарабатывает ли реклама, а не просто шумит. Калькулятор ROI рекламы превращает расходы, выручку и вашу маржу в ROAS, ROI, прибыль и ROAS безубыточности — чтобы масштабировать рабочее и резать убыточное. Скачайте чистый отчёт для команды или клиента.",
    benefits: [
      "ROAS и настоящий ROI в одном месте",
      "Прибыль после маржи и расходов, а не только выручка",
      "ROAS безубыточности — ваша нижняя граница",
      "Для любого канала — поиск, соцсети, email",
      "PDF-отчёт для клиентов и отчётности",
    ],
    steps: [
      "Укажите расходы на рекламу и выручку с неё.",
      "Добавьте валовую маржу и прочие расходы.",
      "Смотрите ROAS, ROI и точку безубыточности.",
      "Скачайте PDF-отчёт.",
    ],
    faq: [
      {
        q: "Чем ROAS отличается от ROI?",
        a: "ROAS — это выручка, делённая на расходы, без учёта себестоимости. ROI — прибыль (после маржи и расходов), делённая на расходы, то есть реально ли вы заработали.",
      },
      {
        q: "Что такое ROAS безубыточности?",
        a: "Выручка на единицу расходов, нужная лишь чтобы покрыть затраты при вашей марже. Ниже — минус, выше — плюс. Это 1 ÷ валовая маржа.",
      },
      {
        q: "Какую маржу брать?",
        a: "Валовую — долю выручки после себестоимости товара/услуги, до рекламы. Именно её реклама и должна покрыть.",
      },
      {
        q: "Почему ROAS выглядит хорошо, а деньги всё равно теряются?",
        a: "ROAS сравнивает только выручку с расходом на рекламу. Если маржа тонкая или остальное съедают комиссии, возвраты и доставка, ROAS выше 1 всё равно может означать убыток. Сравнивайте его с точкой безубыточности.",
      },
      {
        q: "Какой период сравнивать?",
        a: "Берите выручку и расход по одной кампании и за один период и учитывайте задержку между кликом и покупкой. Смешение периодов искажает показатель.",
      },
    ],
    useCases: [
      "Маркетологи — реальная отдача кампании",
      "Основатели — масштабировать ли бюджет",
      "Агентства — отчёт ROI клиенту",
      "Все, кто сравнивает каналы по прибыли",
    ],
    metaExtra:
      "Бесплатный калькулятор ROI рекламы: расход, выручка и маржа дают ROAS, ROI, прибыль и ROAS безубыточности, результат можно скачать отчётом в PDF.",
  },
};

const unitEcon: Content = {
  en: {
    intro:
      "Find out what you really keep on every sale. This marketplace unit economics calculator takes your price, product cost, commission, logistics, fees, ads, tax and returns — and shows profit per unit, margin, ROI, your break-even price and profit adjusted for returns. Built for Wildberries, Ozon, Amazon and any marketplace.",
    benefits: [
      "Profit and margin per unit, after every fee",
      "Break-even price so you never sell at a loss",
      "Return-adjusted profit, not just the best case",
      "Commission, logistics, ads and tax in one place",
      "A clean PDF report for suppliers or partners",
    ],
    steps: [
      "Enter your sell price and product cost.",
      "Add commission, logistics, packaging and fees.",
      "Add ads per unit, tax and your return rate.",
      "Read profit and margin, then download the report.",
    ],
    faq: [
      {
        q: "Does it work for Wildberries and Ozon?",
        a: "Yes — enter each marketplace's commission, logistics and tax, and it works for WB, Ozon, Yandex Market, Amazon or any platform. Fees change often, so check the current numbers.",
      },
      {
        q: "How are returns handled?",
        a: "The return-adjusted profit assumes returned units lose their margin and cost you the return shipping, so you see a realistic figure, not just the best case.",
      },
      {
        q: "What is the break-even price?",
        a: "The lowest price at which profit is zero, given your costs and percentage fees. Below it, every sale loses money.",
      },
      {
        q: "Which costs belong in unit economics?",
        a: "Everything that changes with one more sale: purchase price, packaging, commission, delivery, returns, advertising per order and tax. Fixed costs such as rent are usually treated separately.",
      },
      {
        q: "What should I do if the unit loses money?",
        a: "Change one input at a time and see which moves the result most: often the price, the commission category, logistics or the return rate. If no realistic value turns it positive, do not scale the product.",
      },
    ],
    useCases: [
      "Marketplace sellers pricing a new product",
      "Deciding whether an item is worth stocking",
      "Comparing platforms by real profit",
      "Sanity-checking a supplier's numbers",
    ],
    metaExtra:
      "Free marketplace unit economics calculator (WB, Ozon, Amazon) — profit per unit, margin, ROI and break-even, with a PDF report.",
  },
  ru: {
    intro:
      "Узнайте, сколько реально остаётся с каждой продажи. Калькулятор юнит-экономики берёт цену, себестоимость, комиссию, логистику, сборы, рекламу, налог и возвраты — и показывает прибыль с единицы, маржу, ROI, цену безубыточности и прибыль с учётом возвратов. Для Wildberries, Ozon, Amazon и любой площадки.",
    benefits: [
      "Прибыль и маржа с единицы — после всех сборов",
      "Цена безубыточности, чтобы не продавать в минус",
      "Прибыль с учётом возвратов, а не идеальный случай",
      "Комиссия, логистика, реклама и налог в одном месте",
      "Чистый PDF-отчёт для поставщиков и партнёров",
    ],
    steps: [
      "Укажите цену продажи и себестоимость.",
      "Добавьте комиссию, логистику, упаковку и сборы.",
      "Добавьте рекламу на единицу, налог и процент возвратов.",
      "Смотрите прибыль и маржу, скачайте отчёт.",
    ],
    faq: [
      {
        q: "Подходит для Wildberries и Ozon?",
        a: "Да — впишите комиссию, логистику и налог площадки, и работает для WB, Ozon, Яндекс Маркета, Amazon и любой платформы. Сборы часто меняются — сверяйтесь с актуальными.",
      },
      {
        q: "Как учитываются возвраты?",
        a: "Прибыль с учётом возвратов считает, что возвращённые единицы теряют маржу и стоят вам обратной логистики — так вы видите реалистичную цифру, а не лучший случай.",
      },
      {
        q: "Что такое цена безубыточности?",
        a: "Минимальная цена, при которой прибыль равна нулю с учётом затрат и процентных сборов. Ниже — каждая продажа в минус.",
      },
      {
        q: "Какие расходы учитывать в юнит-экономике?",
        a: "Всё, что растёт с каждой новой продажей: закупку, упаковку, комиссию, доставку, возвраты, рекламу на заказ и налог. Постоянные расходы, например аренду, обычно считают отдельно.",
      },
      {
        q: "Что делать, если единица убыточна?",
        a: "Меняйте по одному параметру и смотрите, какой сильнее двигает результат: часто это цена, категория комиссии, логистика или доля возвратов. Если ни одно реалистичное значение не даёт плюс, не масштабируйте товар.",
      },
    ],
    useCases: [
      "Продавцы маркетплейсов — цена нового товара",
      "Стоит ли вообще заводить позицию",
      "Сравнение площадок по реальной прибыли",
      "Проверка цифр поставщика",
    ],
    metaExtra:
      "Бесплатный калькулятор юнит-экономики (WB, Ozon, Amazon) — прибыль с единицы, маржа, ROI и безубыточность, с PDF-отчётом.",
  },
};

const po: Content = {
  en: {
    intro:
      "Order from a supplier without the back-and-forth. This purchase order generator turns your buyer and supplier details, line items and a delivery date into a clean, numbered PO you can send and reference. Free to build, a small fee to download the clean PDF.",
    benefits: [
      "Save your business details once: they fill in across invoice, quote, purchase order, receipt and inspection report, and stay in this browser",
      "A numbered PO your supplier can act on",
      "Buyer and supplier details, delivery date and terms",
      "Line items with automatic totals and optional tax",
      "Your logo and 12 currencies, fully bilingual",
      "Your draft stays in your browser",
    ],
    steps: [
      "Enter your company and the supplier.",
      "List what you're ordering with quantities and prices.",
      "Set the PO number, date and delivery date.",
      "Add terms, preview free, then download.",
    ],
    faq: [
      {
        q: "What is a purchase order?",
        a: "A purchase order (PO) is a document a buyer sends to a supplier to confirm an order — what, how much, at what price and by when. It becomes a binding order once the supplier accepts it.",
      },
      {
        q: "How is it different from an invoice?",
        a: "The buyer issues a PO to order goods; the supplier later issues an invoice to request payment. This tool creates the PO.",
      },
      {
        q: "Is it free?",
        a: "Building and previewing is free. A small one-time fee unlocks the clean, watermark-free PDF.",
      },
      {
        q: "Which details should a purchase order include?",
        a: "A PO number, buyer and supplier details, the items with quantities and agreed unit prices, the delivery address and date, and the payment terms. Matching the PO number on the supplier's invoice makes it easy to reconcile.",
      },
      {
        q: "Can I edit a PO after sending it?",
        a: "Not silently. Once the supplier has accepted it, changes should be agreed in writing. Issue a revised PO with a new revision note instead of altering the old file.",
      },
    ],
    useCases: [
      "Small businesses ordering stock or supplies",
      "Agencies procuring services from vendors",
      "Anyone who needs a paper trail for an order",
      "Buyers standardizing how they order",
    ],
    metaExtra:
      "Free purchase order generator: buyer and supplier details, line items, tax, delivery date and terms in a numbered PO you can download as PDF and send.",
  },
  ru: {
    intro:
      "Заказывайте у поставщика без лишней переписки. Генератор превращает данные покупателя и поставщика, позиции и дату поставки в аккуратный пронумерованный заказ, который можно отправить и на который удобно ссылаться. Собрать бесплатно, скачать чистый PDF — за небольшую плату.",
    benefits: [
      "Реквизиты сохраняются один раз и подставляются в счёт, смету/КП, заказ поставщику, квитанцию и акт осмотра; хранятся в этом браузере",
      "Пронумерованный заказ, понятный поставщику",
      "Данные сторон, дата поставки и условия",
      "Позиции с авторасчётом и налогом по желанию",
      "Ваш логотип, 12 валют, полностью двуязычно",
      "Черновик хранится в вашем браузере",
    ],
    steps: [
      "Укажите вашу компанию и поставщика.",
      "Перечислите заказ с количеством и ценами.",
      "Задайте номер, дату и дату поставки.",
      "Добавьте условия, посмотрите превью и скачайте.",
    ],
    faq: [
      {
        q: "Что такое заказ поставщику?",
        a: "Это документ, который покупатель отправляет поставщику, чтобы подтвердить заказ — что, сколько, по какой цене и к какому сроку. После принятия поставщиком становится обязательным заказом.",
      },
      {
        q: "Чем отличается от счёта?",
        a: "Покупатель выставляет заказ, чтобы заказать товар; поставщик потом выставляет счёт на оплату. Этот инструмент создаёт заказ.",
      },
      {
        q: "Это бесплатно?",
        a: "Собрать и посмотреть — бесплатно. Небольшая разовая плата снимает водяной знак.",
      },
      {
        q: "Что указать в заказе поставщику?",
        a: "Номер заказа, реквизиты покупателя и поставщика, позиции с количеством и согласованной ценой за единицу, адрес и дату поставки и условия оплаты. Если поставщик укажет номер заказа в своём счёте, документы легко сверить.",
      },
      {
        q: "Можно ли менять заказ после отправки?",
        a: "Не втихую. Когда поставщик заказ принял, изменения нужно согласовать письменно. Выпустите исправленный заказ с пометкой о новой редакции, а не правьте старый файл.",
      },
    ],
    useCases: [
      "Малый бизнес — заказ товара и расходников",
      "Агентства — закупка услуг у подрядчиков",
      "Все, кому нужен след по заказу",
      "Покупатели — единый формат заказов",
    ],
    metaExtra:
      "Бесплатный генератор заказа поставщику — аккуратный пронумерованный PDF с данными сторон, позициями, налогом и датой поставки.",
  },
};

const progressInvoice: Content = {
  en: {
    intro:
      "A progress invoice bills a fixed-price job in instalments, based on how much of the work is finished. Instead of one bill at the end, you invoice each stage by percent complete: the contract value, what you already billed, what is done to date and what this invoice adds. This free progress invoice template does that arithmetic for you, optionally holds back retainage, adds tax, and produces a clean A4 PDF for your client.",
    benefits: [
      "Per-item contract value, percent billed before and percent complete to date",
      "This invoice's amount is the difference, so earlier invoices are never billed twice",
      "Optional retainage (a held-back share released at completion) and tax on this invoice",
      "Balance to finish shown so the client sees what remains on the contract",
      "Your logo, six colour themes and a PDF generated on your device",
      "Draft saved in your browser; money is calculated in whole cents with no rounding drift",
    ],
    steps: [
      "Enter who is billing, who is paying, the project name, the contract or PO reference and the date your work is billed through.",
      "Add each contract item with its agreed value, the percent already billed on earlier invoices and the percent complete to date.",
      "Set retainage and tax percentages if your contract uses them, then check the totals and the balance to finish.",
      "Add payment terms, preview the invoice free and download the clean PDF.",
    ],
    faq: [
      {
        q: "What is a progress invoice?",
        a: "A progress invoice (also called a progress billing, stage invoice or percentage-of-completion invoice) is a bill issued during a project for the share of the work completed so far. It is used on fixed-price contracts where the price is agreed up front but payment is spread across the job.",
      },
      {
        q: "How is the amount of a progress invoice calculated?",
        a: "For each contract item, multiply its contract value by the percent complete to date, then subtract what earlier invoices already billed. The result is the work billed on this invoice. The calculator does this per item and adds the items up, so the sum of all your invoices never exceeds the contract value.",
      },
      {
        q: "What is retainage on an invoice?",
        a: "Retainage is a share of each payment that the client holds back until the work is complete or accepted, as security that the job will be finished. Whether it applies, and its percentage, is set by your contract, so enter the figure from your agreement. This template shows the amount held on this invoice and deducts it from the total due.",
      },
      {
        q: "Progress invoice vs milestone invoice: what is the difference?",
        a: "A milestone invoice bills a fixed amount when a named milestone is reached. A progress invoice bills a percentage of the contract value based on how much work is finished. Use milestones when the payment schedule is a set of fixed amounts, and percent complete when the work is measured continuously. If you also need the scope written down first, the free statement of work generator covers deliverables and milestone payments.",
      },
      {
        q: "What happens if percent complete is lower than what I already billed?",
        a: "The line shows a negative amount, which acts as a credit against earlier billing, and the tool warns you. Usually this means a number was entered wrongly, so check the previous percentage on your last invoice.",
      },
      {
        q: "Does this calculate tax for my country?",
        a: "No. You enter the tax percentage that applies to you from your tax authority's guidance, and the tool applies it to this invoice's work before retainage. Tax rules differ by country and by type of work, so the tool does not suggest a rate.",
      },
      {
        q: "Is my data uploaded?",
        a: "No. The PDF is generated in your browser and the draft is stored in localStorage on this device. Nothing you type is sent to our servers to build the file.",
      },
    ],
    useCases: [
      "Contractors and renovation businesses billing by stage of completion",
      "Freelance developers and designers on fixed-price projects paid in instalments",
      "Agencies invoicing long engagements by percent of the contract delivered",
      "Subcontractors submitting monthly billing against a larger contract",
    ],
    metaExtra:
      "Free progress invoice template: bill by percent complete with previous billing, retainage and balance to finish in a clean PDF.",
  },
  ru: {
    intro:
      "Счёт по степени готовности выставляют по договору с фиксированной ценой частями, по мере выполнения работ. Вместо одного счёта в конце вы выставляете счёт за каждый этап по проценту выполнения: стоимость по договору, сколько уже выставлено, сколько сделано на сегодня и что добавляет этот счёт. Бесплатный шаблон сам считает арифметику, при необходимости учитывает удержание и налог и создаёт чистый PDF формата A4 для заказчика.",
    benefits: [
      "По каждой позиции: стоимость по договору, процент, выставленный ранее, и процент выполнения на сегодня",
      "Сумма счёта — это разница, поэтому ранее выставленное не попадёт в счёт дважды",
      "Необязательные удержание (часть, которую заказчик придерживает до завершения) и налог с этого счёта",
      "Остаток к выполнению, чтобы заказчик видел, что осталось по договору",
      "Ваш логотип, шесть цветовых тем и PDF, создаваемый на вашем устройстве",
      "Черновик хранится в браузере; суммы считаются в копейках без ошибок округления",
    ],
    steps: [
      "Укажите, кто выставляет счёт и кто платит, название проекта, номер договора или заказа и дату, по которую приняты работы.",
      "Добавьте позиции договора: согласованную стоимость, процент, выставленный ранее, и процент выполнения на сегодня.",
      "Если договор это предусматривает, задайте проценты удержания и налога и проверьте итоги и остаток к выполнению.",
      "Добавьте условия оплаты, посмотрите превью бесплатно и скачайте чистый PDF.",
    ],
    faq: [
      {
        q: "Что такое счёт по степени готовности?",
        a: "Это счёт, который выставляют в ходе проекта за долю уже выполненных работ. Его используют по договорам с фиксированной ценой: цена согласована заранее, а оплата растянута на время выполнения. Такие счета ещё называют счетами на промежуточную оплату или счетами по этапам.",
      },
      {
        q: "Как считается сумма такого счёта?",
        a: "По каждой позиции стоимость по договору умножают на процент выполнения на сегодня и вычитают то, что уже выставлено в прошлых счетах. Получается объём работ по этому счёту. Калькулятор делает это по каждой позиции и складывает результат, поэтому сумма всех счетов не превысит стоимость договора.",
      },
      {
        q: "Что такое удержание в счёте?",
        a: "Удержание — часть каждого платежа, которую заказчик придерживает до завершения или приёмки работ как гарантию, что работа будет выполнена. Применяется ли оно и в каком размере, определяет ваш договор, поэтому вводите цифру из соглашения. Шаблон показывает удержанную сумму по этому счёту и вычитает её из итога к оплате.",
      },
      {
        q: "Чем счёт по степени готовности отличается от счёта по этапам с фиксированной суммой?",
        a: "Счёт по этапу выставляют на фиксированную сумму, когда достигнута названная веха. Счёт по степени готовности выставляют на процент от стоимости договора по тому, сколько работы сделано. Этапы подходят, когда график платежей состоит из твёрдых сумм, процент выполнения — когда объём работ измеряется непрерывно. Если сначала нужно записать объём работ, бесплатный генератор ТЗ (statement of work) покрывает результаты и платежи по этапам.",
      },
      {
        q: "Что будет, если процент выполнения меньше, чем уже выставлено?",
        a: "По позиции получится отрицательная сумма, которая работает как зачёт ранее выставленного, и инструмент покажет предупреждение. Обычно это значит, что число введено неверно: сверьте процент из предыдущего счёта.",
      },
      {
        q: "Считает ли инструмент налог для моей страны?",
        a: "Нет. Вы вводите процент налога, который действует для вас, из разъяснений налоговой службы, а инструмент применяет его к работам по этому счёту до удержания. Правила зависят от страны и вида работ, поэтому ставку инструмент не подсказывает.",
      },
      {
        q: "Мои данные загружаются на сервер?",
        a: "Нет. PDF создаётся в вашем браузере, а черновик хранится в localStorage на этом устройстве. Введённое не отправляется на наши серверы для создания файла.",
      },
    ],
    useCases: [
      "Подрядчики и ремонтные компании, выставляющие счета по этапам готовности",
      "Фрилансеры-разработчики и дизайнеры на проектах с фиксированной ценой и оплатой частями",
      "Агентства, выставляющие счета по долгим проектам по доле выполненного договора",
      "Субподрядчики, ежемесячно предъявляющие объём работ по большому договору",
    ],
    metaExtra:
      "Бесплатный счёт по степени готовности: процент выполнения по каждой позиции, выставленное ранее, гарантийное удержание, налог и остаток по договору.",
  },
};

const statementOfWork: Content = {
  en: {
    intro:
      "A statement of work (SOW) is the document that says exactly what a service provider will deliver, by when, for how much, and how the client confirms it is done. This free statement of work template turns your answers into a clean, signature-ready PDF: parties, project dates, background and objectives, a deliverables table, what is out of scope, acceptance criteria, assumptions, a milestone payment schedule with each milestone's share of the total, payment terms and a change-control clause. Freelancers, agencies and consultants use an SOW to agree the work before it starts, so that \"can you also add…\" has a written answer. The PDF is built in your browser; nothing you type is uploaded.",
    benefits: [
      "Deliverables table with a due date per item",
      "Milestone payments add up to the total fee, with each milestone's percentage share",
      "Explicit out-of-scope and acceptance sections, where most SOW disputes start",
      "Optional change-control clause that points to a signed change order",
      "Your logo, six colour themes and A4 PDF with two signature blocks",
      "Draft saved in your browser, PDF generated on your device",
    ],
    steps: [
      "Enter the service provider, the client, the project title and the start and end dates.",
      "Describe the background and objectives, then list each deliverable with a due date.",
      "Write what is out of scope, how the work will be accepted and what you assume from the client.",
      "Add payment milestones with amounts, check the total and percentages, set payment terms, preview free and download the clean PDF.",
    ],
    faq: [
      {
        q: "What is a statement of work?",
        a: "A statement of work is a document that defines the scope of a project: the work to be done, the deliverables, the timeline, the payment schedule and how completion is accepted. It usually sits under a master services agreement or is signed on its own for a single project. This is general information, not legal advice.",
      },
      {
        q: "What should a statement of work include?",
        a: "At minimum: the parties, the project description and objectives, the deliverables with dates, what is out of scope, acceptance criteria, the price and payment schedule, and how changes are handled. This template has a section for each, plus assumptions about what the client provides.",
      },
      {
        q: "What is the difference between an SOW and a contract?",
        a: "A contract sets the legal terms between the parties, such as liability, confidentiality, intellectual property and termination. An SOW describes the specific work. Many teams keep one master agreement and sign a new SOW for each project. If you only have an SOW, make sure the legal terms are covered elsewhere or by a lawyer.",
      },
      {
        q: "SOW vs scope of work: are they the same?",
        a: "The scope of work is one part of the SOW: the description of what is and is not included. The statement of work is the whole document that also covers timeline, payments and acceptance.",
      },
      {
        q: "How do I handle changes after the SOW is signed?",
        a: "Record each change in writing before the extra work starts. The optional clause in this template states that changes take effect only through a signed change order; you can create one with the free change order generator.",
      },
      {
        q: "Is my data uploaded?",
        a: "No. The PDF is generated in your browser and the draft is stored in localStorage on this device. Nothing you type is sent to our servers to build the file.",
      },
    ],
    useCases: [
      "Freelance developers and designers agreeing a project before starting",
      "Agencies defining deliverables and milestones for a client engagement",
      "Consultants scoping a fixed-fee project with staged payments",
      "Small businesses hiring a contractor for a defined piece of work",
    ],
    metaExtra:
      "Free statement of work (SOW) template: deliverables with due dates, exclusions, acceptance criteria, milestone payments and signatures in one PDF.",
  },
  ru: {
    intro:
      "Техническое задание и объём работ (statement of work, SOW) фиксируют, что именно исполнитель сделает, к какому сроку, за какие деньги и как заказчик подтвердит результат. Этот бесплатный шаблон превращает ваши ответы в аккуратный PDF, готовый к подписанию: стороны, даты проекта, предыстория и цели, таблица результатов, что не входит в объём, критерии приёмки, допущения, график платежей по этапам с долей каждого этапа, условия оплаты и пункт об изменениях. Фрилансеры, студии и консультанты согласуют объём до начала работ, чтобы на «а можно ещё добавить…» уже был письменный ответ. PDF собирается в браузере, введённые данные никуда не отправляются.",
    benefits: [
      "Таблица результатов со сроком по каждому пункту",
      "Платежи по этапам складываются в общую стоимость с долей каждого этапа в процентах",
      "Отдельные разделы «не входит в объём» и «критерии приёмки», с них обычно начинаются споры",
      "Необязательный пункт об изменениях, ссылающийся на подписанное изменение к договору",
      "Ваш логотип, шесть цветовых тем и PDF формата A4 с двумя блоками подписей",
      "Черновик хранится в браузере, PDF создаётся на вашем устройстве",
    ],
    steps: [
      "Укажите исполнителя, заказчика, название проекта и даты начала и окончания.",
      "Опишите предысторию и цели, затем перечислите результаты работ со сроками.",
      "Напишите, что не входит в объём, как будет проходить приёмка и что вы ожидаете от заказчика.",
      "Добавьте этапы оплаты с суммами, проверьте итог и проценты, укажите условия оплаты, посмотрите превью и скачайте чистый PDF.",
    ],
    faq: [
      {
        q: "Что такое statement of work (SOW)?",
        a: "Это документ, который определяет объём проекта: какие работы выполняются, какие результаты передаются, сроки, график платежей и порядок приёмки. Его подписывают как приложение к основному договору или самостоятельно на один проект. Это общая информация, а не юридическая консультация.",
      },
      {
        q: "Что должно быть в техническом задании на услуги?",
        a: "Минимум: стороны, описание и цели проекта, результаты со сроками, что не входит в объём, критерии приёмки, цена и график оплаты, порядок изменений. В шаблоне есть раздел под каждый пункт и отдельный блок допущений об обязанностях заказчика.",
      },
      {
        q: "Чем SOW отличается от договора?",
        a: "Договор задаёт юридические условия: ответственность, конфиденциальность, права на результат, расторжение. SOW описывает конкретную работу. Часто заключают один рамочный договор и подписывают новый SOW на каждый проект. Если у вас только SOW, проверьте, что юридические условия закрыты отдельно или юристом.",
      },
      {
        q: "Чем «объём работ» отличается от SOW?",
        a: "Объём работ — часть документа: описание того, что входит и что не входит. Сам SOW шире: он включает ещё сроки, платежи и приёмку.",
      },
      {
        q: "Как менять условия после подписания?",
        a: "Фиксируйте каждое изменение письменно до начала дополнительных работ. Необязательный пункт шаблона говорит, что изменения действуют только после подписанного change order; составить его можно в бесплатном генераторе изменений к договору.",
      },
      {
        q: "Мои данные загружаются на сервер?",
        a: "Нет. PDF создаётся в вашем браузере, черновик хранится в localStorage на этом устройстве. Введённое не отправляется на наши серверы.",
      },
    ],
    useCases: [
      "Фриланс-разработчики и дизайнеры, согласующие проект до старта",
      "Студии, фиксирующие результаты и этапы для клиента",
      "Консультанты с проектами на фиксированную цену и оплатой по этапам",
      "Небольшие компании, нанимающие подрядчика на чётко описанную работу",
    ],
    metaExtra:
      "Бесплатный шаблон ТЗ и объёма работ (SOW): результаты со сроками, что не входит, критерии приёмки, этапы оплаты и подписи сторон в аккуратном PDF.",
  },
};

const changeOrder: Content = {
  en: {
    intro:
      "A change order form (also called a change order template) is how contractors document a change to a signed construction or service contract — extra work, a credit, or a schedule shift — before anyone starts the new scope. This free change order generator builds a numbered PDF with project details, both parties, line-item changes (what, why, and cost ±), a revised contract price, a schedule adjustment, and signature blocks for contractor and owner. Fill the form, watch the live preview, and download when ready. The file is assembled in your browser and does not leave your device until you choose to save it. This is a practical document template, not legal advice — check your contract and local rules before you rely on it.",
    benefits: [
      "Change order form aimed at «change order template» searches",
      "Line items with positive or negative cost, summed in minor units",
      "Revised contract price = original + prior COs + this change",
      "Schedule days and a new completion date on the PDF",
      "Draft stays in your browser; PDF is built on-device",
    ],
    steps: [
      "Enter the project, contractor, owner and original contract number.",
      "Set the original price, any prior approved change orders, and current completion date.",
      "Add each change line: what changes, why, and the cost (use a minus for a credit).",
      "Preview free, then download the clean PDF and collect both signatures.",
    ],
    faq: [
      {
        q: "What is a change order?",
        a: "A change order is a written amendment to a signed contract that records a change in scope, price, and/or schedule. Both parties usually sign it so the new terms are clear. This is general information, not legal advice.",
      },
      {
        q: "Who signs a change order?",
        a: "Typically the contractor (or design professional who proposed the change) and the owner or client's authorized representative. Your contract may name extra approvers — follow that wording.",
      },
      {
        q: "Change order vs amendment — what's the difference?",
        a: "In everyday contractor language they often mean the same thing: a written update to a signed deal. Some industries reserve «amendment» for broader contract edits and «change order» for project scope/price/schedule. Use the term your contract uses.",
      },
      {
        q: "Does a change order need to be notarized?",
        a: "Usually no — most construction change orders are binding when signed by the parties named in the contract. Notarization is uncommon unless your contract or local practice requires it. This is not legal advice.",
      },
      {
        q: "Can a change order reduce the contract price?",
        a: "Yes. Enter a negative cost on a line (for deleted work or a credit). The tool sums lines in whole cents so 0.1+0.2 style rounding errors do not appear on the total.",
      },
      {
        q: "Is my data uploaded?",
        a: "No. The change order PDF is generated in your browser. Your draft is saved in localStorage on this device; nothing is sent to our servers to build the file.",
      },
    ],
    useCases: [
      "General contractors documenting owner-directed extras",
      "Remodelers adjusting finish allowances mid-job",
      "Trade subcontractors formalizing site condition changes",
      "Owners keeping a paper trail of approved CO totals",
    ],
    metaExtra:
      "Free change order form for contractors: added or credited items, revised contract price, schedule change and two signature lines in a numbered PDF.",
  },
  ru: {
    intro:
      "Форма изменения к договору (change order / change order template) нужна подрядчику, когда уже подписанный договор меняется — добавляется работа, делается кредит или сдвигается срок. Этот генератор собирает пронумерованный PDF: проект и адрес, стороны, номер исходного договора, строки изменений (что, причина, стоимость ±), итог этого CO, новая цена договора, сдвиг срока и новая дата завершения, блоки подписей подрядчика и заказчика. Заполните форму, посмотрите превью и скачайте файл. Документ собирается в браузере и не покидает устройство, пока вы сами его не сохраните. Это практический шаблон, а не юридическая консультация — сверяйтесь с договором и местными правилами.",
    benefits: [
      "Посадочная под запросы «change order form / template»",
      "Строки с плюсом и минусом, сумма в минорных единицах",
      "Новая цена = исходная + прежние CO + это изменение",
      "Сдвиг срока в днях и новая дата на PDF",
      "Черновик в браузере; PDF собирается на устройстве",
    ],
    steps: [
      "Укажите проект, подрядчика, заказчика и номер договора.",
      "Введите исходную цену, сумму прежних CO и текущую дату завершения.",
      "Добавьте строки: что меняется, причина и стоимость (минус — кредит).",
      "Посмотрите превью и скачайте PDF, затем соберите обе подписи.",
    ],
    faq: [
      {
        q: "Что такое change order?",
        a: "Это письменное изменение к уже подписанному договору: объём, цена и/или срок. Обычно его подписывают обе стороны. Это общая информация, не юридическая консультация.",
      },
      {
        q: "Кто подписывает change order?",
        a: "Обычно подрядчик и уполномоченный представитель заказчика. В договоре могут быть указаны дополнительные согласующие — следуйте его тексту.",
      },
      {
        q: "Change order и amendment — в чём разница?",
        a: "В быту подрядчики часто имеют в виду одно и то же. Иногда «amendment» — более широкая правка договора, а «change order» — именно объём/цена/срок по проекту. Используйте термин из вашего договора.",
      },
      {
        q: "Нужно ли нотариально заверять change order?",
        a: "Обычно нет — достаточно подписей сторон, если договор не требует иного. Это не юридическая консультация.",
      },
      {
        q: "Можно ли уменьшить цену договора?",
        a: "Да. Укажите отрицательную стоимость в строке. Итоги считаются в целых центах, без ошибок вида 0.1+0.2.",
      },
      {
        q: "Загружаются ли мои данные на сервер?",
        a: "Нет. PDF собирается в браузере. Черновик хранится в localStorage на этом устройстве; для сборки файла на сервер ничего не отправляется.",
      },
    ],
    useCases: [
      "Генподряд — доп. работы по указанию заказчика",
      "Ремонт — смена отделки и допусков по ходу",
      "Субподряд — фиксация изменений условий на площадке",
      "Заказчик — учёт суммы всех утверждённых CO",
    ],
    metaExtra:
      "Бесплатная форма change order для подрядчика: доплаты и вычеты, новая цена договора, изменение сроков и подписи двух сторон в нумерованном PDF.",
  },
};

const qr: Content = {
  en: {
    intro:
      "Turn any link, text or Wi-Fi detail into a scannable QR code in seconds. Type your content, pick a colour and size, and download a crisp PNG or a scalable SVG for print. Free, no sign-up, and nothing leaves your browser.",
    benefits: [
      "QR for links, plain text and more",
      "Custom colour and size",
      "Download a sharp PNG or a vector SVG",
      "Great for menus, posters, packaging and cards",
      "Free — no account, nothing uploaded",
    ],
    steps: [
      "Paste a link or type your text.",
      "Choose a colour and size.",
      "Download the PNG or SVG.",
      "Print it or share it anywhere.",
    ],
    faq: [
      {
        q: "Do the QR codes expire?",
        a: "No. These are static QR codes — they encode your content directly, so they never expire and don't rely on any redirect or account.",
      },
      {
        q: "PNG or SVG — which should I use?",
        a: "Use PNG for screens and quick sharing, and SVG for print or large formats, since it stays sharp at any size.",
      },
      {
        q: "Is my data uploaded anywhere?",
        a: "No. The QR code is generated entirely in your browser — nothing is sent to a server.",
      },
      {
        q: "How large should a printed QR code be?",
        a: "Bigger is safer. Make it large enough to scan from the distance your audience will stand at, keep a white margin around it and test with a phone before printing a batch.",
      },
      {
        q: "Can I change the link after printing?",
        a: "A static QR code stores the content itself, so it cannot be edited. Point it to a page on your own domain that you can redirect if the destination may change.",
      },
    ],
    useCases: [
      "Restaurants linking to a digital menu",
      "Shops and packaging pointing to a page",
      "Posters and flyers with a scannable link",
      "Business cards and events",
    ],
    metaExtra:
      "Free QR code generator for links and text: choose colour and size, download a PNG or a vector SVG for menus, posters and packaging. Nothing is uploaded.",
  },
  ru: {
    intro:
      "Превратите любую ссылку, текст или данные Wi-Fi в сканируемый QR-код за секунды. Введите содержимое, выберите цвет и размер и скачайте чёткий PNG или масштабируемый SVG для печати. Бесплатно, без регистрации, ничего не покидает браузер.",
    benefits: [
      "QR для ссылок, текста и не только",
      "Свой цвет и размер",
      "Скачивание чёткого PNG или векторного SVG",
      "Для меню, плакатов, упаковки и визиток",
      "Бесплатно — без аккаунта, ничего не загружается",
    ],
    steps: [
      "Вставьте ссылку или введите текст.",
      "Выберите цвет и размер.",
      "Скачайте PNG или SVG.",
      "Распечатайте или поделитесь где угодно.",
    ],
    faq: [
      {
        q: "QR-коды не «протухают»?",
        a: "Нет. Это статические QR-коды — они кодируют содержимое напрямую, поэтому не имеют срока и не зависят от редиректов или аккаунта.",
      },
      {
        q: "PNG или SVG — что выбрать?",
        a: "PNG — для экранов и быстрой отправки, SVG — для печати и больших форматов, так как остаётся чётким при любом размере.",
      },
      {
        q: "Данные куда-то загружаются?",
        a: "Нет. QR-код генерируется прямо в браузере — ничего не отправляется на сервер.",
      },
      {
        q: "Какого размера печатать QR-код?",
        a: "Чем крупнее, тем надёжнее. Он должен сканироваться с того расстояния, на котором будет стоять человек; оставьте белое поле вокруг и проверьте телефоном до тиража.",
      },
      {
        q: "Можно ли поменять ссылку после печати?",
        a: "Статический QR хранит само содержимое, поэтому изменить его нельзя. Если адрес может меняться, ведите код на страницу на своём домене, которую можно перенаправить.",
      },
    ],
    useCases: [
      "Рестораны — ссылка на электронное меню",
      "Магазины и упаковка — переход на страницу",
      "Плакаты и флаеры со сканируемой ссылкой",
      "Визитки и мероприятия",
    ],
    metaExtra:
      "Бесплатный генератор QR-кодов для ссылок и текста: свой цвет и размер, скачивание PNG или векторного SVG для меню, афиш и упаковки без регистрации.",
  },
};

const delivery: Content = {
  en: {
    intro:
      "Ship goods with a document both sides can sign. This delivery note generator lists what's in the shipment with units and quantities, adds shipper and consignee details, and gives you a clean, numbered PDF with lines to sign on release and receipt. Free to build, a small fee to download.",
    benefits: [
      "Itemised list with units and quantities",
      "Shipper and consignee details",
      "Released-by / received-by signature lines",
      "Your logo and 12 currencies, fully bilingual",
      "Numbered and dated for your records",
    ],
    steps: [
      "Enter the shipper and consignee.",
      "List the goods with unit, quantity and price.",
      "Set the note number and date.",
      "Preview free, then download the PDF to sign.",
    ],
    faq: [
      {
        q: "What is a delivery note?",
        a: "A delivery note (or packing slip) travels with a shipment and lists what's inside. The recipient checks and signs it to confirm the goods arrived — it's proof of delivery, not a payment request.",
      },
      {
        q: "How is it different from an invoice?",
        a: "A delivery note confirms goods were delivered; an invoice requests payment. Many businesses send the note with the shipment and the invoice separately.",
      },
      {
        q: "Is it free?",
        a: "Building and previewing is free. A small one-time fee unlocks the clean PDF.",
      },
      {
        q: "What should the recipient check before signing?",
        a: "That the items and quantities on the note match what arrived and that nothing is visibly damaged. If something is wrong, write it on the note before signing so the discrepancy is on record.",
      },
      {
        q: "Do I need a price on a delivery note?",
        a: "Not necessarily. Many businesses leave prices off so the note only proves what was delivered, and keep the amounts for the invoice.",
      },
    ],
    useCases: [
      "Sellers shipping goods to a customer",
      "Warehouses recording what left the door",
      "Couriers getting proof of receipt",
      "Anyone who needs a signed delivery record",
    ],
    metaExtra:
      "Free delivery note generator: itemised goods with units and quantities, shipper and consignee details, and released-by and received-by lines in a PDF.",
  },
  ru: {
    intro:
      "Отгружайте товар с документом, который подпишут обе стороны. Генератор товарной накладной перечисляет позиции с единицами и количеством, добавляет данные поставщика и грузополучателя и выдаёт аккуратный пронумерованный PDF с местом для подписей «отпустил» и «принял». Собрать бесплатно, скачать — за небольшую плату.",
    benefits: [
      "Перечень позиций с единицами и количеством",
      "Данные поставщика и грузополучателя",
      "Строки для подписей «отпустил» / «принял»",
      "Ваш логотип, 12 валют, полностью двуязычно",
      "С номером и датой для учёта",
    ],
    steps: [
      "Укажите поставщика и грузополучателя.",
      "Перечислите товар с единицей, количеством и ценой.",
      "Задайте номер и дату накладной.",
      "Посмотрите превью и скачайте PDF для подписи.",
    ],
    faq: [
      {
        q: "Что такое товарная накладная?",
        a: "Накладная сопровождает груз и перечисляет его содержимое. Получатель сверяет и подписывает её, подтверждая, что товар получен — это подтверждение поставки, а не требование оплаты.",
      },
      {
        q: "Чем отличается от счёта?",
        a: "Накладная подтверждает передачу товара; счёт запрашивает оплату. Часто накладную отправляют с грузом, а счёт — отдельно.",
      },
      {
        q: "Это бесплатно?",
        a: "Собрать и посмотреть — бесплатно. Небольшая разовая плата снимает водяной знак.",
      },
      {
        q: "Что получателю проверить перед подписью?",
        a: "Что позиции и количество в накладной совпадают с тем, что привезли, и что нет видимых повреждений. Если что-то не так, запишите это в накладной до подписи, чтобы расхождение осталось документально.",
      },
      {
        q: "Нужна ли цена в накладной?",
        a: "Не обязательно. Многие не указывают цены, чтобы документ подтверждал только состав поставки, а суммы оставляют для счёта.",
      },
    ],
    useCases: [
      "Продавцы — отгрузка товара клиенту",
      "Склады — учёт того, что уехало",
      "Курьеры — подтверждение получения",
      "Все, кому нужна подписанная накладная",
    ],
    metaExtra:
      "Бесплатный генератор товарной накладной — аккуратный пронумерованный PDF с единицами, количеством и местом для подписей.",
  },
};

const timesheet: Content = {
  en: {
    intro:
      "Turn logged hours into a clean, professional timesheet. Add your entries by date with hours and a note, set an optional hourly rate, and download a tidy PDF that totals your hours and pay — ideal for freelancers billing clients or logging work for approval. Free to build, a small fee to download.",
    benefits: [
      "Date, hours and note per entry",
      "Automatic total hours and total pay",
      "Optional hourly rate in your currency",
      "A clean, signable PDF for clients",
      "Your draft stays in your browser",
    ],
    steps: [
      "Enter your name, client and the period.",
      "Add each day with hours and a note.",
      "Set an optional hourly rate.",
      "Preview free, then download the PDF.",
    ],
    faq: [
      {
        q: "Can I use it to bill a client?",
        a: "Yes — add your hourly rate and the timesheet totals your pay. Pair it with the invoice generator to bill the client for the same hours.",
      },
      {
        q: "Do I have to add a rate?",
        a: "No. Leave the rate empty for a simple hours-only timesheet, or add it to also show total pay.",
      },
      {
        q: "Is my data uploaded?",
        a: "Your draft is stored in your browser. Nothing is uploaded until you generate the PDF.",
      },
      {
        q: "Can I track more than one project in the same timesheet?",
        a: "Yes. Add a line for each task or project with its own hours, and the totals add them up, so one weekly or monthly sheet can cover everything you worked on.",
      },
      {
        q: "What do clients usually expect on a timesheet?",
        a: "The dates, a short description of the work for each entry, the hours and your name. Clear descriptions make an invoice for those hours much easier for the client to approve.",
      },
    ],
    useCases: [
      "Freelancers logging billable hours",
      "Contractors submitting hours for approval",
      "Teams tracking time on a project",
      "Anyone who needs a tidy record of hours",
    ],
    metaExtra:
      "Free timesheet generator: log hours by date with a note, add an hourly rate if you like, and download a PDF with total hours and pay for your client.",
  },
  ru: {
    intro:
      "Превратите учёт часов в аккуратный профессиональный табель. Добавьте записи по датам с часами и примечанием, задайте необязательную ставку — и скачайте опрятный PDF, который считает итог часов и оплаты. Идеально для фрилансеров, выставляющих счёт клиентам, или для учёта работы на согласование. Собрать бесплатно, скачать — за небольшую плату.",
    benefits: [
      "Дата, часы и примечание в каждой записи",
      "Автоматический итог часов и суммы",
      "Необязательная ставка в вашей валюте",
      "Аккуратный PDF с местом для подписи",
      "Черновик хранится в вашем браузере",
    ],
    steps: [
      "Укажите имя, клиента и период.",
      "Добавьте каждый день с часами и примечанием.",
      "Задайте необязательную ставку в час.",
      "Посмотрите превью и скачайте PDF.",
    ],
    faq: [
      {
        q: "Можно выставить счёт клиенту?",
        a: "Да — укажите ставку, и табель посчитает сумму. Дополните его генератором счёта, чтобы выставить те же часы.",
      },
      {
        q: "Обязательно указывать ставку?",
        a: "Нет. Оставьте ставку пустой для простого табеля только с часами или добавьте её, чтобы показать сумму.",
      },
      {
        q: "Данные загружаются?",
        a: "Черновик хранится в браузере. Ничего не загружается до генерации PDF.",
      },
      {
        q: "Можно ли вести несколько проектов в одном табеле?",
        a: "Да. Добавьте строку на каждую задачу или проект с их часами, итог всё сложит, так что один недельный или месячный табель покроет всю работу.",
      },
      {
        q: "Что обычно ждут клиенты от табеля?",
        a: "Даты, краткое описание работы по каждой записи, часы и ваше имя. Понятные описания сильно облегчают клиенту согласование счёта за эти часы.",
      },
    ],
    useCases: [
      "Фрилансеры — учёт оплачиваемых часов",
      "Подрядчики — часы на согласование",
      "Команды — учёт времени по проекту",
      "Все, кому нужен аккуратный учёт часов",
    ],
    metaExtra:
      "Бесплатный генератор табеля учёта часов: записи по датам с пометками, ставка по желанию и PDF с итогом часов и суммы для согласования с заказчиком.",
  },
};

const giftCert: Content = {
  en: {
    intro:
      "Make a gift certificate people are happy to receive. Pick from 18 ready-made designs — or drop in your own background image — add the value, recipient and a message, and download a print-ready PDF in seconds. Perfect for shops, salons, studios and any small business.",
    benefits: [
      "18 polished designs — light, dark, elegant, bold",
      "Use your own background image for a custom look",
      "Set any value — an amount or “1 free class”",
      "Add a code and an expiry date",
      "Print-ready landscape PDF, fully bilingual",
    ],
    steps: [
      "Pick a design (or upload a background image).",
      "Enter the value, recipient and a message.",
      "Add a code and valid-until date.",
      "Preview for free, then download the PDF.",
    ],
    faq: [
      {
        q: "How many designs are there?",
        a: "18 built-in looks, from cream-and-gold to dark and modern — and you can upload your own background image on top of any of them for an endless number of variations.",
      },
      {
        q: "Can I use it for coupons too?",
        a: "Yes. Put a discount or offer in the value field (e.g. “-20%” or “Free dessert”) and it works as a coupon or voucher.",
      },
      {
        q: "Is it print-ready?",
        a: "Yes — the PDF is landscape and sized for clean printing. Build and preview for free; a small one-time fee unlocks the clean, watermark-free file.",
      },
      {
        q: "What should a gift certificate state?",
        a: "The recipient and giver names, the value or offer, an expiry date if you use one, a redemption code or number, and how to redeem it. Local rules on expiry and cash value vary, so check them for your area.",
      },
      {
        q: "Can I print it at home?",
        a: "Yes. The PDF is sized for standard paper, so a normal home or office printer works. Heavier paper makes it feel like a proper gift.",
      },
    ],
    useCases: [
      "Shops and salons selling gift cards",
      "Studios offering a free class or session",
      "Restaurants and cafés with vouchers",
      "Anyone gifting a personal certificate",
    ],
    metaExtra:
      "Free gift certificate maker with 18 designs or your own background: set the value, recipient, message, code and expiry date, then print the PDF.",
  },
  ru: {
    intro:
      "Сделайте подарочный сертификат, которому будут рады. Выберите один из 18 готовых дизайнов — или загрузите своё фоновое изображение — укажите номинал, получателя и пожелание, и скачайте готовый к печати PDF за секунды. Идеально для магазинов, салонов, студий и любого малого бизнеса.",
    benefits: [
      "18 аккуратных дизайнов — светлые, тёмные, элегантные, яркие",
      "Своё фоновое изображение для уникального вида",
      "Любой номинал — сумма или «1 занятие бесплатно»",
      "Код и срок действия",
      "Готовый к печати ландшафтный PDF, двуязычно",
    ],
    steps: [
      "Выберите дизайн (или загрузите фон).",
      "Укажите номинал, получателя и пожелание.",
      "Добавьте код и срок действия.",
      "Посмотрите превью бесплатно и скачайте PDF.",
    ],
    faq: [
      {
        q: "Сколько дизайнов?",
        a: "18 встроенных вариантов — от «крем и золото» до тёмных и современных, плюс можно наложить своё фоновое изображение поверх любого, получив бесконечное число вариаций.",
      },
      {
        q: "Подойдёт для купонов?",
        a: "Да. Впишите скидку или предложение в поле номинала (напр. «−20%» или «Десерт в подарок») — получится купон или ваучер.",
      },
      {
        q: "Готов к печати?",
        a: "Да — PDF ландшафтный и подходит для аккуратной печати. Собрать и посмотреть бесплатно; небольшая разовая плата снимает водяной знак.",
      },
      {
        q: "Что должен содержать подарочный сертификат?",
        a: "Имена получателя и дарителя, номинал или предложение, срок действия, если он есть, код или номер для использования и порядок получения. Правила о сроке и денежной стоимости различаются, проверьте их для своего региона.",
      },
      {
        q: "Можно ли распечатать дома?",
        a: "Да. PDF рассчитан на стандартную бумагу, подойдёт обычный домашний или офисный принтер. На плотной бумаге сертификат выглядит как настоящий подарок.",
      },
    ],
    useCases: [
      "Магазины и салоны — подарочные карты",
      "Студии — бесплатное занятие или сессия",
      "Рестораны и кафе — ваучеры",
      "Все, кто дарит личный сертификат",
    ],
    metaExtra:
      "Бесплатный конструктор подарочного сертификата: 18 дизайнов или свой фон, номинал, получатель, пожелание, код и срок действия, готовый PDF для печати.",
  },
};

const loanCalc: Content = {
  en: {
    intro:
      "See what a loan really costs before you sign. Enter the amount, interest rate and term, and this free loan calculator shows your monthly payment, the total interest you'll pay and the total cost — instantly, in any currency.",
    benefits: [
      "Monthly payment for any loan",
      "Total interest and total cost",
      "Works for car loans, personal loans and more",
      "Any currency, updates as you type",
      "Free — no sign-up, nothing to install",
    ],
    steps: ["Enter the loan amount.", "Add the interest rate and term.", "Read your monthly payment.", "Compare offers side by side."],
    faq: [
      { q: "How is the payment calculated?", a: "It uses the standard amortising formula — equal monthly payments that cover interest and principal over the full term." },
      { q: "Does it include fees?", a: "No — it shows principal and interest. Add any one-off fees separately when comparing offers." },
      { q: "Is it free?", a: "Yes, completely free with no sign-up." },
      {
        q: "Why is my bank's payment different?",
        a: "Banks may add insurance, fees, a different day-count convention or an irregular first period. The calculator shows the standard annuity for the rate and term you enter.",
      },
      {
        q: "What happens if I pay extra early?",
        a: "Early payments usually reduce the principal and with it the interest, but the lender's rules decide whether the term or the payment changes. This calculator does not model prepayments.",
      },
    ],
    useCases: ["Comparing loan or car-finance offers", "Budgeting a monthly payment", "Checking total interest before borrowing", "Anyone weighing a loan term"],
    metaExtra: "Free loan calculator: enter the amount, interest rate and term to see the monthly payment, total interest and total cost of a car or personal loan.",
  },
  ru: {
    intro:
      "Узнайте реальную стоимость кредита до подписания. Введите сумму, ставку и срок — бесплатный кредитный калькулятор мгновенно покажет ежемесячный платёж, переплату и полную стоимость в любой валюте.",
    benefits: ["Ежемесячный платёж по любому кредиту", "Переплата и полная стоимость", "Для авто, потребкредита и не только", "Любая валюта, пересчёт на лету", "Бесплатно — без регистрации"],
    steps: ["Укажите сумму кредита.", "Добавьте ставку и срок.", "Смотрите ежемесячный платёж.", "Сравнивайте предложения."],
    faq: [
      { q: "Как считается платёж?", a: "По стандартной аннуитетной формуле — равные ежемесячные платежи, покрывающие проценты и тело за весь срок." },
      { q: "Учитываются ли комиссии?", a: "Нет — показываются тело и проценты. Разовые комиссии учитывайте отдельно при сравнении." },
      { q: "Это бесплатно?", a: "Да, полностью бесплатно и без регистрации." },
      {
        q: "Почему платёж банка отличается?",
        a: "Банк может добавлять страховку и комиссии, по-другому считать дни или иметь нестандартный первый период. Калькулятор показывает обычный аннуитет по введённым ставке и сроку.",
      },
      {
        q: "Что будет при досрочном погашении?",
        a: "Обычно досрочный платёж уменьшает основной долг и проценты, но срок или платёж меняются по правилам кредитора. Калькулятор досрочные платежи не моделирует.",
      },
    ],
    useCases: ["Сравнение кредитных предложений", "Планирование ежемесячного платежа", "Проверка переплаты до займа", "Все, кто выбирает срок кредита"],
    metaExtra: "Бесплатный кредитный калькулятор: сумма, ставка и срок дают ежемесячный платёж, переплату по процентам и полную стоимость кредита в любой валюте.",
  },
};

const tipCalc: Content = {
  en: {
    intro:
      "Split the bill without the awkward maths. Enter the bill, choose a tip percentage and how many people are sharing — this free tip calculator shows the tip, the total and how much each person pays, instantly.",
    benefits: ["Tip and total in one tap", "Split evenly between any number of people", "Quick 10–20% buttons or a custom tip", "Any currency", "Free — no sign-up"],
    steps: ["Enter the bill amount.", "Pick a tip percentage.", "Set how many are splitting.", "See the per-person amount."],
    faq: [
      { q: "What tip percentage should I use?", a: "It varies by country and service, but 10–20% is common. Use the quick buttons or type your own." },
      { q: "Does it split tax too?", a: "It splits the bill plus tip evenly. Enter the amount you want to share, tax included or not." },
      { q: "Is it free?", a: "Yes, completely free." },
      {
        q: "Should I tip before or after tax?",
        a: "Customs differ. Many people tip on the amount before tax, others on the total; decide which figure to enter and the calculator applies the percentage to it.",
      },
      {
        q: "How do I split an uneven bill?",
        a: "The split is equal between the number of people. If someone ordered much more, calculate their share separately and split the rest.",
      },
    ],
    useCases: ["Splitting a restaurant bill", "Working out a fair tip", "Sharing a group check", "Quick everyday maths"],
    metaExtra: "Free tip calculator: enter the bill, pick a tip from quick buttons or your own percentage, split between any number of people and see each share.",
  },
  ru: {
    intro:
      "Делите счёт без неловкой математики. Введите сумму, выберите процент чаевых и число людей — бесплатный калькулятор чаевых сразу покажет чаевые, итог и сколько платит каждый.",
    benefits: ["Чаевые и итог в один клик", "Деление на любое число людей", "Быстрые кнопки 10–20% или свой процент", "Любая валюта", "Бесплатно — без регистрации"],
    steps: ["Введите сумму счёта.", "Выберите процент чаевых.", "Укажите, на скольких делить.", "Смотрите сумму с человека."],
    faq: [
      { q: "Сколько давать чаевых?", a: "Зависит от страны и сервиса, но 10–20% — обычная норма. Кнопки или свой процент." },
      { q: "Налог тоже делится?", a: "Делится счёт плюс чаевые поровну. Вводите сумму, которую хотите разделить." },
      { q: "Это бесплатно?", a: "Да, полностью бесплатно." },
      {
        q: "Считать чаевые до налога или после?",
        a: "Обычаи разные: одни считают от суммы до налога, другие от итога. Выберите, какую сумму ввести, и процент применится к ней.",
      },
      {
        q: "Как разделить неравный счёт?",
        a: "Калькулятор делит поровну. Если кто-то заказал гораздо больше, посчитайте его долю отдельно и разделите остаток.",
      },
    ],
    useCases: ["Разделить счёт в ресторане", "Посчитать справедливые чаевые", "Общий счёт компании", "Быстрая бытовая математика"],
    metaExtra: "Бесплатный калькулятор чаевых: введите счёт, выберите процент или укажите свой, разделите на любое число людей и узнайте долю каждого.",
  },
};

const pctCalc: Content = {
  en: {
    intro:
      "The three percentage questions you actually ask — answered instantly. Find X% of a number, work out what percent one number is of another, or calculate the percentage change between two values. Free, no sign-up.",
    benefits: ["Percent of a number", "One number as a % of another", "Percentage increase or decrease", "All three in one place", "Free — updates as you type"],
    steps: ["Pick the question you need.", "Type your two numbers.", "Read the answer instantly.", "Use it anywhere."],
    faq: [
      { q: "How do I find a percentage change?", a: "Enter the original and new value — the calculator returns (new − old) ÷ old as a percentage, positive for an increase and negative for a decrease." },
      { q: "What's “X is what % of Y”?", a: "It tells you the share one number is of another — for example, 30 is 25% of 120." },
      { q: "Is it free?", a: "Yes, completely free." },
      {
        q: "Why is a rise and a fall of the same percent not cancelling out?",
        a: "They apply to different bases. After a 20% rise, a 20% fall is taken from the higher number, so you end below where you started.",
      },
      {
        q: "What is a percentage point?",
        a: "It is the difference between two percentages. Going from 10% to 12% is a rise of 2 points, but 20% in relative terms.",
      },
    ],
    useCases: ["Discounts and markups", "Grades, shares and ratios", "Growth or drop between two numbers", "Everyday percentage maths"],
    metaExtra: "Free percentage calculator: find X percent of a number, what percent one number is of another, and the percentage increase or decrease between two values.",
  },
  ru: {
    intro:
      "Три вопроса про проценты, которые реально задают — ответ сразу. Найдите X% от числа, узнайте, сколько процентов одно число от другого, или посчитайте процентное изменение между двумя значениями. Бесплатно, без регистрации.",
    benefits: ["Процент от числа", "Одно число как % от другого", "Рост или снижение в процентах", "Всё три в одном месте", "Бесплатно — пересчёт на лету"],
    steps: ["Выберите нужный вопрос.", "Введите два числа.", "Смотрите мгновенный ответ.", "Используйте где угодно."],
    faq: [
      { q: "Как посчитать изменение в процентах?", a: "Введите старое и новое значение — калькулятор вернёт (новое − старое) ÷ старое в процентах: плюс при росте, минус при снижении." },
      { q: "Что значит «X — сколько % от Y»?", a: "Показывает долю одного числа от другого — например, 30 — это 25% от 120." },
      { q: "Это бесплатно?", a: "Да, полностью бесплатно." },
      {
        q: "Почему рост и падение на один процент не компенсируют друг друга?",
        a: "Они считаются от разных баз. После роста на 20% падение на 20% берётся от большего числа, и итог ниже исходного.",
      },
      {
        q: "Что такое процентный пункт?",
        a: "Это разница двух процентов. Переход с 10% на 12% — рост на 2 пункта, но на 20% в относительном выражении.",
      },
    ],
    useCases: ["Скидки и наценки", "Оценки, доли и соотношения", "Рост или падение между числами", "Бытовая математика процентов"],
    metaExtra: "Бесплатный онлайн-калькулятор процентов: процент от числа, сколько процентов одно число от другого и процентное изменение — с примерами, без регистрации.",
  },
};

const llcCost: Content = {
  en: {
    intro:
      "Pick a US state and see what an LLC costs there: the state filing fee, the annual or biennial report, fixed taxes such as Delaware's annual LLC tax or California's $800 tax, optional expedited processing and newspaper publication where a state requires it. Add your own registered agent price and get a first-year total and a yearly cost after that, then compare every state side by side and export the table. Every number comes from the state's own website, with the source link and the date it was checked; where a figure is not verified yet, the page says so instead of guessing.",
    benefits: [
      "First-year cost and yearly cost for any state, with a line-by-line breakdown",
      "Every figure linked to the official state page and dated",
      "Compare all states in one table, sort it, export it as CSV or print it",
      "Honest about gaps: unverified states and fees are flagged, never guessed",
      "Runs in your browser — nothing you enter is sent anywhere",
    ],
    steps: [
      "Choose the state where you want to form the LLC.",
      "Set online or paper filing, an expedite option if you need one, and your registered agent price.",
      "Read the first-year and yearly totals, the breakdown, and the state's notes and sources.",
      "Compare all states in the table, then export or print it.",
    ],
    faq: [
      { q: "How much does it cost to form an LLC?", a: "The state filing fee alone runs from tens of dollars to a few hundred — among the states checked so far, from $40 in Kentucky to $500 in Massachusetts. On top of that come the annual or biennial report, any fixed state tax, a registered agent if you use one, and publication where required. The calculator adds these up for the state you pick." },
      { q: "Do I pay every year, or only once?", a: "Most states charge a recurring fee to keep the LLC in good standing — an annual report, a biennial report, or a fixed tax. Delaware has no annual report but a $400 annual LLC tax; California charges an $800 annual tax; Missouri's fee schedule lists no LLC annual report. The table shows the recurring cost per state." },
      { q: "What is a registered agent and do I need one?", a: "Every state requires an LLC to name a registered agent with a physical address in that state who can receive legal papers. You can be your own agent if you have such an address, or pay a commercial agent. That price is a market price, not a state fee, so you enter it yourself." },
      { q: "Which states require newspaper publication for an LLC?", a: "New York requires publishing in two newspapers for six consecutive weeks and filing a Certificate of Publication ($50 fee), and the newspaper cost is not published by the state and varies by county. Each state's page in the calculator lists the publication rule where it has been verified." },
      { q: "Where do these numbers come from, and are they current?", a: "From each state's own website (Secretary of State, Department of Revenue or the tax authority), with the link and the check date shown for every state. State fees change every year, so check the date and the source link before you file. States we have not verified yet are marked as such." },
      { q: "Is this legal or tax advice?", a: "No. It is a cost estimate from public fee schedules. Tax treatment, banking, and whether an LLC fits your situation are separate questions — ask a qualified professional before you file." },
    ],
    useCases: [
      "Freelancers and consultants choosing where to form an LLC",
      "Online sellers and software founders comparing state costs",
      "Non-US founders estimating the real cost of a US company",
      "Anyone budgeting year-one and ongoing LLC costs",
    ],
    metaExtra: "LLC cost by state: filing fees, annual report fees and taxes from official state sites, with a first-year and yearly total you can compare and export.",
  },
  ru: {
    intro:
      "Выберите штат США и посмотрите, сколько там стоит LLC: сбор за регистрацию, ежегодный или двухгодичный отчёт, фиксированные налоги (например, ежегодный налог LLC в Делавэре или $800 в Калифорнии), срочная обработка и публикация в газете там, где штат её требует. Добавьте цену своего регистрируемого агента — получите стоимость первого года и ежегодную стоимость дальше, сравните все штаты в одной таблице и выгрузите её. Каждая цифра взята с официального сайта штата, рядом ссылка на источник и дата проверки; если сумма ещё не проверена, страница так и пишет, а не угадывает.",
    benefits: [
      "Стоимость первого года и ежегодная стоимость для любого штата с разбивкой по строкам",
      "У каждой цифры ссылка на официальную страницу штата и дата проверки",
      "Все штаты в одной таблице: сортировка, выгрузка в CSV и печать",
      "Честно о пробелах: непроверенные штаты и сборы помечены, а не угаданы",
      "Работает в браузере — введённое никуда не отправляется",
    ],
    steps: [
      "Выберите штат, где хотите зарегистрировать LLC.",
      "Укажите онлайн или бумажную подачу, срочность (если нужна) и цену регистрируемого агента.",
      "Посмотрите итоги первого года и ежегодные, разбивку, заметки и источники по штату.",
      "Сравните штаты в таблице, затем выгрузите или распечатайте её.",
    ],
    faq: [
      { q: "Сколько стоит открыть LLC в США?", a: "Один только сбор штата — от десятков до нескольких сотен долларов: среди проверенных пока штатов от $40 в Кентукки до $500 в Массачусетсе. Сверху — ежегодный или двухгодичный отчёт, фиксированный налог штата, регистрируемый агент, если он вам нужен, и публикация там, где она обязательна. Калькулятор складывает всё для выбранного штата." },
      { q: "Платить нужно каждый год или один раз?", a: "В большинстве штатов есть регулярный платёж за поддержание LLC в good standing: ежегодный отчёт, двухгодичный отчёт или фиксированный налог. В Делавэре нет годового отчёта, но есть налог LLC $400 в год; в Калифорнии — $800 в год; в тарифе Миссури годового отчёта LLC нет. В таблице видна регулярная стоимость по каждому штату." },
      { q: "Что такое регистрируемый агент и нужен ли он?", a: "Любой штат требует указать регистрируемого агента с физическим адресом в этом штате, который принимает юридические документы. Агентом можно быть самому, если у вас есть такой адрес, или нанять коммерческого. Эта цена — рыночная, а не сбор штата, поэтому вы вводите её сами." },
      { q: "В каких штатах LLC обязана публиковаться в газете?", a: "Нью-Йорк требует публикацию в двух газетах шесть недель подряд и подачу Certificate of Publication (сбор $50); стоимость газет штат не публикует, она зависит от округа. На странице каждого штата в калькуляторе правило публикации указано там, где оно проверено." },
      { q: "Откуда эти цифры и актуальны ли они?", a: "С официальных сайтов штатов (Secretary of State, налоговая служба), у каждого штата показаны ссылка и дата проверки. Сборы штатов меняются каждый год, поэтому перед подачей сверьте дату и источник. Штаты, которые ещё не проверены, помечены." },
      { q: "Это юридическая или налоговая консультация?", a: "Нет. Это оценка стоимости по публичным тарифам. Налогообложение, банковские вопросы и то, подходит ли вам LLC, — отдельные темы: перед подачей спросите квалифицированного специалиста." },
    ],
    useCases: [
      "Фрилансеры и консультанты, выбирающие штат для LLC",
      "Онлайн-продавцы и основатели софтверных проектов, сравнивающие стоимость по штатам",
      "Основатели не из США, оценивающие реальную цену американской компании",
      "Все, кто планирует бюджет первого года и дальнейших лет",
    ],
    metaExtra: "Стоимость LLC по штатам США: сборы за регистрацию, ежегодные отчёты и налоги с официальных сайтов, итог первого года и ежегодный — для сравнения и выгрузки.",
  },
};

const passwordGen: Content = {
  en: {
    intro:
      "Create strong, random passwords that are genuinely hard to crack — right in your browser. This free password generator builds a password from the character sets you choose, at the length you set, using your browser's cryptographically secure randomness. Nothing is sent anywhere: the password is generated on your device and never leaves it.",
    benefits: [
      "Cryptographically secure randomness (Web Crypto), not Math.random",
      "Choose length and character sets: upper, lower, numbers, symbols",
      "Live strength meter with an entropy estimate in bits",
      "Option to avoid look-alike characters (0/O, 1/l)",
      "Generated entirely in your browser — nothing is uploaded",
    ],
    steps: [
      "Set the password length with the slider.",
      "Pick the character sets you want to include.",
      "Optionally turn on “avoid look-alike characters”.",
      "Copy your password — a fresh one is a click away.",
    ],
    faq: [
      {
        q: "How secure are these passwords?",
        a: "They're generated with the Web Crypto API (crypto.getRandomValues) — the same secure randomness browsers use for cryptography, not the predictable Math.random. With a good length and mixed character sets, that makes them very hard to guess or brute-force.",
      },
      {
        q: "Is my password sent to a server?",
        a: "No. Everything happens on your device in the browser. The password is never transmitted, logged or stored anywhere by us.",
      },
      {
        q: "How long should my password be?",
        a: "Longer is stronger. 16+ characters with mixed sets is a solid default; for important accounts use 20 or more. The strength meter shows the entropy so you can see the effect of each change.",
      },
      {
        q: "What is entropy in bits?",
        a: "It's a measure of how unpredictable a password is — each extra bit doubles the number of possibilities. Roughly, 60 bits is okay, 75+ is strong and 100+ is very strong.",
      },
      {
        q: "Should I use symbols?",
        a: "Yes, where the site allows them — every extra character set makes a password harder to crack. If a site rejects symbols, add a few more characters to compensate.",
      },
    ],
    useCases: [
      "Creating a unique password for a new account",
      "Generating a strong master password for a password manager",
      "Making Wi-Fi or device passwords that resist guessing",
      "Anyone who reuses passwords and wants to stop",
    ],
    metaExtra:
      "Free password generator: choose length and character sets, skip look-alike characters and check strength in bits. Passwords are made in your browser.",
  },
  ru: {
    intro:
      "Создавайте надёжные случайные пароли, которые действительно трудно взломать — прямо в браузере. Этот бесплатный генератор паролей собирает пароль из выбранных наборов символов нужной длины, используя криптографически стойкую случайность вашего браузера. Ничего никуда не отправляется: пароль создаётся на вашем устройстве и не покидает его.",
    benefits: [
      "Криптостойкая случайность (Web Crypto), а не Math.random",
      "Выбор длины и наборов: заглавные, строчные, цифры, символы",
      "Индикатор надёжности с оценкой энтропии в битах",
      "Опция «избегать похожих символов» (0/O, 1/l)",
      "Всё в вашем браузере — ничего не загружается",
    ],
    steps: [
      "Задайте длину пароля ползунком.",
      "Выберите нужные наборы символов.",
      "При желании включите «избегать похожих символов».",
      "Скопируйте пароль — новый в один клик.",
    ],
    faq: [
      {
        q: "Насколько надёжны эти пароли?",
        a: "Они генерируются через Web Crypto API (crypto.getRandomValues) — той же стойкой случайностью, что браузеры используют для криптографии, а не предсказуемым Math.random. Вместе с достаточной длиной и разными наборами символов их очень трудно угадать или подобрать.",
      },
      {
        q: "Пароль отправляется на сервер?",
        a: "Нет. Всё происходит на вашем устройстве в браузере. Пароль нигде не передаётся, не логируется и не хранится нами.",
      },
      {
        q: "Какой длины должен быть пароль?",
        a: "Чем длиннее, тем надёжнее. 16+ символов со смешанными наборами — хороший вариант по умолчанию; для важных аккаунтов берите 20 и больше. Индикатор показывает энтропию, чтобы видеть эффект каждого изменения.",
      },
      {
        q: "Что такое энтропия в битах?",
        a: "Это мера непредсказуемости пароля — каждый дополнительный бит удваивает число вариантов. Грубо: 60 бит — нормально, 75+ — надёжно, 100+ — очень надёжно.",
      },
      {
        q: "Использовать ли символы?",
        a: "Да, где сайт разрешает — каждый дополнительный набор усложняет подбор. Если сайт не принимает символы, добавьте несколько символов длины взамен.",
      },
    ],
    useCases: [
      "Пароль для нового аккаунта",
      "Надёжный мастер-пароль для менеджера паролей",
      "Пароли для Wi-Fi и устройств, стойкие к подбору",
      "Все, кто переиспользует пароли и хочет перестать",
    ],
    metaExtra:
      "Бесплатный генератор паролей: длина и наборы символов на выбор, исключение похожих знаков и оценка стойкости в битах. Всё создаётся в браузере.",
  },
};

const jsonFormatter: Content = {
  en: {
    intro:
      "Format, validate and minify JSON in seconds — right in your browser. Paste messy or minified JSON and this free formatter pretty-prints it with the indentation you choose, or compresses it back to a single line. If the JSON is invalid, it shows you exactly what's wrong. Nothing is uploaded — your data is parsed locally and never leaves the page.",
    benefits: [
      "Pretty-print with 2 spaces, 4 spaces or tabs",
      "Minify JSON back to a compact single line",
      "Instant validation with a clear error message",
      "Copy the result in one click",
      "Runs entirely in your browser — nothing uploaded",
    ],
    steps: [
      "Paste your JSON into the input box.",
      "Choose your indentation, then press Format (or Minify).",
      "Fix any error the validator points out.",
      "Copy the formatted output.",
    ],
    faq: [
      {
        q: "Is my JSON sent to a server?",
        a: "No. The JSON is parsed and formatted entirely in your browser using the built-in JSON engine. Nothing is uploaded, logged or stored — it's safe for sensitive data.",
      },
      {
        q: "What does “minify” do?",
        a: "It removes all unnecessary whitespace and line breaks, producing the smallest valid JSON on a single line — handy for configs, API payloads and reducing size.",
      },
      {
        q: "Why does it say my JSON is invalid?",
        a: "The formatter uses a strict parser, so it flags issues like trailing commas, single quotes, unquoted keys or missing brackets — and shows the error so you can fix it fast.",
      },
      {
        q: "What's the difference between JSON and a JavaScript object?",
        a: "JSON is a strict text format: keys and strings must use double quotes, with no trailing commas and no comments. This tool validates against that standard.",
      },
      {
        q: "Is there a size limit?",
        a: "It handles large documents comfortably since everything runs locally, though very large files depend on your device's memory. For everyday API responses and configs it's instant.",
      },
    ],
    useCases: [
      "Developers debugging an API response",
      "Cleaning up a config or export file",
      "Minifying JSON to shrink a payload",
      "Validating JSON before pasting it into code",
    ],
    metaExtra:
      "Free JSON formatter and validator: pretty-print with 2 spaces, 4 spaces or tabs, minify to one line and see what is wrong. Your data stays in the browser.",
  },
  ru: {
    intro:
      "Форматируйте, проверяйте и минифицируйте JSON за секунды — прямо в браузере. Вставьте неаккуратный или сжатый JSON — форматтер красиво отформатирует его с выбранным отступом или свернёт обратно в одну строку. Если JSON некорректен, покажет, что именно не так. Ничего не загружается: данные разбираются локально и не покидают страницу.",
    benefits: [
      "Форматирование с 2 пробелами, 4 пробелами или табом",
      "Минификация JSON в компактную строку",
      "Мгновенная проверка с понятной ошибкой",
      "Копирование результата в один клик",
      "Всё в браузере — ничего не загружается",
    ],
    steps: [
      "Вставьте JSON в поле ввода.",
      "Выберите отступ и нажмите «Форматировать» (или «Минифицировать»).",
      "Исправьте ошибку, если валидатор её укажет.",
      "Скопируйте отформатированный результат.",
    ],
    faq: [
      {
        q: "JSON отправляется на сервер?",
        a: "Нет. JSON разбирается и форматируется полностью в браузере встроенным движком JSON. Ничего не загружается, не логируется и не хранится — безопасно для чувствительных данных.",
      },
      {
        q: "Что делает «минификация»?",
        a: "Убирает все лишние пробелы и переносы строк, оставляя минимальный корректный JSON в одну строку — удобно для конфигов, API и уменьшения размера.",
      },
      {
        q: "Почему пишет, что JSON некорректный?",
        a: "Форматтер использует строгий парсер и отмечает проблемы вроде висячих запятых, одинарных кавычек, ключей без кавычек или недостающих скобок — и показывает ошибку, чтобы быстро исправить.",
      },
      {
        q: "Чем JSON отличается от объекта JavaScript?",
        a: "JSON — строгий текстовый формат: ключи и строки только в двойных кавычках, без висячих запятых и комментариев. Инструмент проверяет по этому стандарту.",
      },
      {
        q: "Есть ли ограничение по размеру?",
        a: "Большие документы обрабатываются легко, так как всё локально, но очень большие файлы зависят от памяти устройства. Для обычных ответов API и конфигов — мгновенно.",
      },
    ],
    useCases: [
      "Разработчики — отладка ответа API",
      "Приведение в порядок конфига или экспорта",
      "Минификация JSON для уменьшения размера",
      "Проверка JSON перед вставкой в код",
    ],
    metaExtra:
      "Бесплатный JSON-форматтер: отступы 2 или 4 пробела либо табы, минификация в одну строку и понятное сообщение об ошибке. Данные не покидают браузер.",
  },
};

const base64Content: Content = {
  en: {
    intro:
      "Encode text to Base64 or decode Base64 back to text — instantly, in your browser. This free Base64 tool is UTF-8 safe, so accented characters, emoji and Cyrillic round-trip correctly, and it supports URL-safe Base64 (using - and _) for tokens and query strings. Nothing is uploaded; encoding and decoding happen entirely on your device.",
    benefits: [
      "Encode and decode with one click",
      "UTF-8 safe — handles emoji, accents and Cyrillic",
      "URL-safe option (- and _, no padding)",
      "Copy the result instantly",
      "Runs in your browser — nothing uploaded",
    ],
    steps: [
      "Choose Encode or Decode.",
      "Paste your text or Base64 string.",
      "Toggle URL-safe if you need it.",
      "Copy the result.",
    ],
    faq: [
      {
        q: "What is Base64?",
        a: "Base64 represents binary data or text as plain ASCII characters. It's used in data URLs, email attachments, JWTs and API payloads where only text is allowed.",
      },
      {
        q: "Is it UTF-8 safe?",
        a: "Yes. Text is encoded as UTF-8 first, so non-Latin characters, emoji and Cyrillic decode back exactly as you typed them — unlike a plain btoa().",
      },
      {
        q: "What is URL-safe Base64?",
        a: "A variant that replaces + with - and / with _ and drops the = padding, so the result is safe to use in URLs, filenames and tokens.",
      },
      {
        q: "Is my data uploaded?",
        a: "No. Everything runs locally in your browser — nothing is sent to a server.",
      },
      {
        q: "Does Base64 make data bigger?",
        a: "Yes. Every 3 bytes become 4 characters, so the encoded text is about a third larger than the original, plus possible padding. It is meant for transport in text, not for saving space.",
      },
    ],
    useCases: [
      "Developers encoding data for a data URL or API",
      "Decoding a Base64 string from a config or token",
      "Creating URL-safe tokens",
      "Anyone inspecting Base64 content quickly",
    ],
    metaExtra:
      "Free Base64 encoder and decoder with UTF-8 support for emoji and Cyrillic and a URL-safe option for tokens and query strings. Nothing is uploaded.",
  },
  ru: {
    intro:
      "Кодируйте текст в Base64 или декодируйте Base64 обратно — мгновенно, в браузере. Этот бесплатный инструмент Base64 корректно работает с UTF-8, поэтому буквы с диакритикой, эмодзи и кириллица преобразуются без потерь, и поддерживает URL-safe Base64 (с - и _) для токенов и query-строк. Ничего не загружается: кодирование и декодирование происходят на вашем устройстве.",
    benefits: [
      "Кодирование и декодирование в один клик",
      "Поддержка UTF-8 — эмодзи, диакритика и кириллица",
      "URL-safe вариант (- и _, без паддинга)",
      "Мгновенное копирование результата",
      "Всё в браузере — ничего не загружается",
    ],
    steps: [
      "Выберите «Кодировать» или «Декодировать».",
      "Вставьте текст или строку Base64.",
      "Включите URL-safe, если нужно.",
      "Скопируйте результат.",
    ],
    faq: [
      {
        q: "Что такое Base64?",
        a: "Base64 — способ представить бинарные данные или текст обычными ASCII-символами. Используется в data-URL, вложениях писем, JWT и API там, где допустим только текст.",
      },
      {
        q: "Поддерживается ли UTF-8?",
        a: "Да. Текст сначала кодируется в UTF-8, поэтому нелатинские символы, эмодзи и кириллица декодируются ровно так, как вы ввели — в отличие от простого btoa().",
      },
      {
        q: "Что такое URL-safe Base64?",
        a: "Вариант, где + заменён на -, / на _ и убрано выравнивание =, чтобы результат можно было безопасно использовать в URL, именах файлов и токенах.",
      },
      {
        q: "Данные загружаются на сервер?",
        a: "Нет. Всё работает локально в браузере — ничего не отправляется.",
      },
      {
        q: "Увеличивает ли Base64 размер?",
        a: "Да. Каждые 3 байта превращаются в 4 символа, поэтому текст примерно на треть больше оригинала, плюс возможное дополнение. Кодировка нужна для передачи в тексте, а не для экономии места.",
      },
    ],
    useCases: [
      "Разработчики — кодирование для data-URL или API",
      "Декодирование строки Base64 из конфига или токена",
      "Создание URL-safe токенов",
      "Все, кто быстро смотрит содержимое Base64",
    ],
    metaExtra:
      "Бесплатный кодер и декодер Base64: корректная работа с UTF-8, кириллицей и эмодзи, URL-safe вариант для токенов и строк запроса, всё в браузере.",
  },
};

const jwtContent: Content = {
  en: {
    intro:
      "Paste a JSON Web Token and instantly see what's inside. This free JWT decoder splits the token and decodes its header and payload from Base64URL into readable JSON, and highlights standard claims like issued-at and expiry in your local time. Decoding is done entirely in your browser — the token never leaves your device.",
    benefits: [
      "Header and payload as readable, formatted JSON",
      "Human-readable issued-at, not-before and expiry",
      "Expired / valid badge at a glance",
      "Runs locally — the token is never uploaded",
      "Copy the header or payload in one click",
    ],
    steps: [
      "Paste your JWT (the eyJ… string).",
      "Read the decoded header and payload.",
      "Check the expiry and other claims.",
      "Copy what you need.",
    ],
    faq: [
      {
        q: "Does this verify the signature?",
        a: "No. It decodes the header and payload so you can read them, but it does not verify the signature — that requires the secret or public key, which should never be pasted into a website.",
      },
      {
        q: "Is my token sent anywhere?",
        a: "No. The token is decoded entirely in your browser; nothing is uploaded, logged or stored.",
      },
      {
        q: "What's inside a JWT?",
        a: "Three Base64URL parts separated by dots: a header (algorithm and type), a payload (claims like sub, iat, exp), and a signature. This tool shows all three.",
      },
      {
        q: "Why is my token 'expired'?",
        a: "If the payload has an exp claim in the past, the token is expired. The decoder converts exp to your local time and flags it.",
      },
      {
        q: "Can I trust the claims shown after decoding?",
        a: "No. Decoding only reads the token. Until your server verifies the signature and checks expiry, issuer and audience, anyone could have written those values.",
      },
    ],
    useCases: [
      "Developers debugging authentication",
      "Inspecting claims in an API token",
      "Checking a token's expiry",
      "Learning how JWTs are structured",
    ],
    metaExtra:
      "Free JWT decoder: read header, payload and claims as formatted JSON, check issued-at and expiry in local time. Decode only, the token is not uploaded.",
  },
  ru: {
    intro:
      "Вставьте JSON Web Token и сразу увидите, что внутри. Этот бесплатный JWT-декодер разбивает токен и декодирует его заголовок и payload из Base64URL в читаемый JSON, а также показывает стандартные поля — время выпуска и истечения — в вашем локальном времени. Декодирование происходит полностью в браузере: токен не покидает устройство.",
    benefits: [
      "Заголовок и payload как читаемый форматированный JSON",
      "Понятные «выдан», «действует с» и «истекает»",
      "Бейдж «истёк / действует» с первого взгляда",
      "Работает локально — токен не загружается",
      "Копирование заголовка или payload в один клик",
    ],
    steps: [
      "Вставьте JWT (строку eyJ…).",
      "Прочитайте декодированные заголовок и payload.",
      "Проверьте срок действия и другие поля.",
      "Скопируйте нужное.",
    ],
    faq: [
      {
        q: "Проверяется ли подпись?",
        a: "Нет. Инструмент декодирует заголовок и payload для чтения, но не проверяет подпись — для этого нужен секрет или публичный ключ, которые нельзя вставлять на сайтах.",
      },
      {
        q: "Токен куда-то отправляется?",
        a: "Нет. Токен декодируется полностью в браузере; ничего не загружается, не логируется и не хранится.",
      },
      {
        q: "Что внутри JWT?",
        a: "Три части Base64URL через точки: заголовок (алгоритм и тип), payload (поля вроде sub, iat, exp) и подпись. Инструмент показывает все три.",
      },
      {
        q: "Почему токен «истёк»?",
        a: "Если в payload есть поле exp в прошлом — токен истёк. Декодер переводит exp в ваше локальное время и отмечает это.",
      },
      {
        q: "Можно ли доверять данным после декодирования?",
        a: "Нет. Декодирование лишь читает токен. Пока сервер не проверит подпись, срок действия, издателя и получателя, эти значения мог записать кто угодно.",
      },
    ],
    useCases: [
      "Разработчики — отладка аутентификации",
      "Просмотр полей в API-токене",
      "Проверка срока действия токена",
      "Изучение структуры JWT",
    ],
    metaExtra:
      "Бесплатный JWT-декодер: заголовок и payload в читаемом JSON, время выпуска и истечения в вашем часовом поясе. Только чтение, токен никуда не уходит.",
  },
};

const regexContent: Content = {
  en: {
    intro:
      "Test and debug regular expressions against your own text, with matches highlighted as you type. This free regex tester supports JavaScript flags (g, i, m, s, u, y), shows every match with its position and captured groups, and tells you immediately if your pattern is invalid. It all runs in your browser — nothing is uploaded.",
    benefits: [
      "Live match highlighting as you type",
      "All JavaScript flags: g, i, m, s, u, y",
      "Match positions and captured groups listed",
      "Clear error message for an invalid pattern",
      "Runs in your browser — nothing uploaded",
    ],
    steps: [
      "Type your pattern between the slashes and set flags.",
      "Paste the text you want to test against.",
      "See matches highlighted and listed below.",
      "Refine the pattern until it matches what you want.",
    ],
    faq: [
      {
        q: "Which regex flavour is this?",
        a: "JavaScript (ECMAScript) regular expressions — the same engine your browser and Node.js use, including flags g, i, m, s, u and y.",
      },
      {
        q: "What do the flags mean?",
        a: "g = find all matches, i = case-insensitive, m = ^ and $ match each line, s = dot matches newlines, u = unicode, y = sticky.",
      },
      {
        q: "Does it show capture groups?",
        a: "Yes. Each match lists its captured groups ($1, $2…) so you can see exactly what your parentheses capture.",
      },
      {
        q: "Is my text uploaded?",
        a: "No. The pattern runs against your text entirely in the browser — nothing is sent to a server.",
      },
      {
        q: "Why does my pattern behave differently on my server?",
        a: "Regex engines differ in syntax and features: look-behind, named groups and Unicode classes are not identical everywhere. This tool uses the JavaScript engine, so test server patterns in the server's own language too.",
      },
    ],
    useCases: [
      "Developers writing and debugging a regex",
      "Testing a validation pattern (email, phone, slug)",
      "Extracting data with capture groups",
      "Learning regular expressions by experiment",
    ],
    metaExtra:
      "Free regex tester for JavaScript: live match highlighting, flags g i m s u y, match positions and captured groups, plus an error for invalid patterns.",
  },
  ru: {
    intro:
      "Проверяйте и отлаживайте регулярные выражения по своему тексту — совпадения подсвечиваются по мере ввода. Этот бесплатный regex-тестер поддерживает флаги JavaScript (g, i, m, s, u, y), показывает каждое совпадение с позицией и захваченными группами и сразу сообщает, если шаблон некорректен. Всё работает в браузере — ничего не загружается.",
    benefits: [
      "Живая подсветка совпадений по мере ввода",
      "Все флаги JavaScript: g, i, m, s, u, y",
      "Позиции совпадений и захваченные группы",
      "Понятное сообщение об ошибке в шаблоне",
      "Работает в браузере — ничего не загружается",
    ],
    steps: [
      "Введите шаблон между слэшами и задайте флаги.",
      "Вставьте текст для проверки.",
      "Смотрите совпадения — подсвечены и в списке.",
      "Дорабатывайте шаблон до нужного результата.",
    ],
    faq: [
      {
        q: "Какой это диалект regex?",
        a: "Регулярные выражения JavaScript (ECMAScript) — тот же движок, что в браузере и Node.js, включая флаги g, i, m, s, u и y.",
      },
      {
        q: "Что значат флаги?",
        a: "g = все совпадения, i = без учёта регистра, m = ^ и $ по каждой строке, s = точка включает перенос строки, u = юникод, y = «липкий».",
      },
      {
        q: "Показываются ли группы?",
        a: "Да. У каждого совпадения перечислены захваченные группы ($1, $2…), чтобы видеть, что именно ловят скобки.",
      },
      {
        q: "Мой текст загружается?",
        a: "Нет. Шаблон применяется к тексту полностью в браузере — ничего не отправляется на сервер.",
      },
      {
        q: "Почему паттерн на сервере ведёт себя иначе?",
        a: "Движки регулярных выражений различаются: lookbehind, именованные группы и классы Unicode поддерживаются не везде одинаково. Здесь работает движок JavaScript, поэтому серверные паттерны проверяйте и на языке сервера.",
      },
    ],
    useCases: [
      "Разработчики — написание и отладка regex",
      "Проверка паттерна валидации (email, телефон, slug)",
      "Извлечение данных группами захвата",
      "Изучение регулярных выражений на практике",
    ],
    metaExtra:
      "Бесплатный regex-тестер для JavaScript: подсветка совпадений по мере ввода, флаги g i m s u y, позиции и группы захвата, сообщение о неверном шаблоне.",
  },
};

const urlContent: Content = {
  en: {
    intro:
      "Percent-encode text so it's safe to drop into a URL, or decode an encoded URL back to readable text — instantly, in your browser. This free URL encoder/decoder handles special characters, spaces and non-Latin text (UTF-8), and lets you choose between encoding a single component (encodeURIComponent) or a full URL (encodeURI). Nothing is uploaded.",
    benefits: [
      "Encode a component or a full URL",
      "Decode percent-encoded URLs back to text",
      "UTF-8 safe — spaces, symbols and Cyrillic",
      "Copy the result in one click",
      "Runs in your browser — nothing uploaded",
    ],
    steps: [
      "Choose Encode or Decode.",
      "Paste your text or encoded URL.",
      "Pick component or full-URI encoding.",
      "Copy the result.",
    ],
    faq: [
      {
        q: "What's the difference between component and full-URI encoding?",
        a: "Component encoding (encodeURIComponent) escapes everything that isn't allowed in a URL part, including / ? & = — use it for a query value. Full-URI (encodeURI) keeps the URL structure intact — use it for a whole address.",
      },
      {
        q: "Does it handle spaces and Cyrillic?",
        a: "Yes. Text is treated as UTF-8, so spaces become %20 and non-Latin characters encode and decode back exactly.",
      },
      {
        q: "Is my text uploaded?",
        a: "No. Encoding and decoding happen entirely in your browser — nothing is sent to a server.",
      },
      {
        q: "Why does decoding fail sometimes?",
        a: "If the input has a malformed percent sequence (like a lone %), it can't be decoded. Fix or remove it and try again.",
      },
      {
        q: "Should I encode a whole URL or only the parameter value?",
        a: "Encode parameter values with component encoding so characters like & and = do not break the query. Encoding a whole address as a component would also escape its slashes and question mark.",
      },
    ],
    useCases: [
      "Building query strings and API URLs",
      "Decoding an encoded link from logs or an email",
      "Escaping user input for a URL",
      "Debugging why a URL breaks",
    ],
    metaExtra:
      "Free URL encoder and decoder: percent-encode a single component or a full URL, decode it back, with correct UTF-8 handling of spaces and Cyrillic.",
  },
  ru: {
    intro:
      "Кодируйте текст, чтобы безопасно вставить его в URL, или декодируйте закодированный URL обратно в читаемый вид — мгновенно, в браузере. Этот бесплатный URL-кодер/декодер работает со спецсимволами, пробелами и нелатинским текстом (UTF-8) и позволяет выбрать кодирование одного компонента (encodeURIComponent) или полного URL (encodeURI). Ничего не загружается.",
    benefits: [
      "Кодирование компонента или полного URL",
      "Декодирование процент-кодированных URL в текст",
      "Поддержка UTF-8 — пробелы, символы и кириллица",
      "Копирование результата в один клик",
      "Работает в браузере — ничего не загружается",
    ],
    steps: [
      "Выберите «Кодировать» или «Декодировать».",
      "Вставьте текст или закодированный URL.",
      "Выберите кодирование компонента или полного URI.",
      "Скопируйте результат.",
    ],
    faq: [
      {
        q: "Чем отличается кодирование компонента от полного URI?",
        a: "Кодирование компонента (encodeURIComponent) экранирует всё, что недопустимо в части URL, включая / ? & = — используйте для значения query. Полный URI (encodeURI) сохраняет структуру адреса — для целого URL.",
      },
      {
        q: "Работает ли с пробелами и кириллицей?",
        a: "Да. Текст обрабатывается как UTF-8, поэтому пробелы становятся %20, а нелатинские символы кодируются и декодируются точно.",
      },
      {
        q: "Мой текст загружается?",
        a: "Нет. Кодирование и декодирование происходят полностью в браузере — ничего не отправляется.",
      },
      {
        q: "Почему декодирование иногда не срабатывает?",
        a: "Если во вводе есть некорректная процент-последовательность (например, одиночный %), декодировать нельзя. Исправьте или уберите её.",
      },
      {
        q: "Кодировать весь URL или только значение параметра?",
        a: "Значения параметров кодируйте как компонент, чтобы символы & и = не ломали запрос. Если закодировать так весь адрес, экранируются и слэши, и знак вопроса.",
      },
    ],
    useCases: [
      "Сборка query-строк и API-URL",
      "Декодирование ссылки из логов или письма",
      "Экранирование пользовательского ввода для URL",
      "Отладка ломающихся URL",
    ],
    metaExtra:
      "Бесплатный URL-кодер и декодер: кодирование отдельного параметра или всей ссылки и обратное преобразование, корректно с пробелами и кириллицей.",
  },
};

const uuidContent: Content = {
  en: {
    intro:
      "Generate random UUID v4 identifiers — one or a whole batch — instantly in your browser. This free UUID generator uses your browser's cryptographically secure randomness, and lets you copy any single ID or all of them at once, with or without hyphens and in upper or lower case. Nothing is uploaded.",
    benefits: [
      "Cryptographically random UUID v4",
      "Generate up to 100 at once",
      "Copy one or copy all",
      "Toggle hyphens and letter case",
      "Runs in your browser — nothing uploaded",
    ],
    steps: [
      "Choose how many you need.",
      "Press Generate.",
      "Toggle hyphens or uppercase if you like.",
      "Copy one ID or all of them.",
    ],
    faq: [
      {
        q: "What is a UUID v4?",
        a: "A universally unique identifier generated from random data. Version 4 UUIDs have 122 random bits, so the chance of a collision is astronomically small — ideal for keys and IDs.",
      },
      {
        q: "Are these secure and random?",
        a: "Yes. They're generated with crypto.randomUUID(), which uses the browser's cryptographically secure random source.",
      },
      {
        q: "Can I remove the hyphens?",
        a: "Yes — toggle hyphens off to get a 32-character hex string, and toggle uppercase if your system expects capitals.",
      },
      {
        q: "Is anything uploaded?",
        a: "No. UUIDs are generated locally in your browser; nothing is sent to a server.",
      },
      {
        q: "Can two generated UUIDs collide?",
        a: "In practice no: a version 4 UUID has 122 random bits, so an accidental repeat is astronomically unlikely. Still keep a unique constraint in your database.",
      },
    ],
    useCases: [
      "Developers needing unique keys or IDs",
      "Seeding a database or test data",
      "Generating API keys or request IDs",
      "Anyone needing a quick unique identifier",
    ],
    metaExtra:
      "Free UUID v4 generator: create up to 100 random identifiers at once, toggle hyphens and letter case, copy one or all of them. Runs in your browser.",
  },
  ru: {
    intro:
      "Генерируйте случайные идентификаторы UUID v4 — по одному или списком — мгновенно в браузере. Этот бесплатный генератор UUID использует криптостойкую случайность браузера и позволяет скопировать любой один ID или все сразу, с дефисами или без, в верхнем или нижнем регистре. Ничего не загружается.",
    benefits: [
      "Криптослучайный UUID v4",
      "До 100 штук за раз",
      "Копирование одного или всех",
      "Переключение дефисов и регистра",
      "Работает в браузере — ничего не загружается",
    ],
    steps: [
      "Выберите, сколько нужно.",
      "Нажмите «Сгенерировать».",
      "При желании переключите дефисы или регистр.",
      "Скопируйте один ID или все.",
    ],
    faq: [
      {
        q: "Что такое UUID v4?",
        a: "Универсальный уникальный идентификатор из случайных данных. У версии 4 — 122 случайных бита, поэтому вероятность коллизии астрономически мала — идеально для ключей и ID.",
      },
      {
        q: "Насколько они случайны?",
        a: "Генерируются через crypto.randomUUID(), использующий криптостойкий источник случайности браузера.",
      },
      {
        q: "Можно убрать дефисы?",
        a: "Да — выключите дефисы, чтобы получить 32-символьную hex-строку, и включите верхний регистр, если система ожидает заглавные.",
      },
      {
        q: "Что-то загружается?",
        a: "Нет. UUID генерируются локально в браузере; ничего не отправляется.",
      },
      {
        q: "Могут ли два UUID совпасть?",
        a: "На практике нет: в UUID версии 4 122 случайных бита, поэтому случайное повторение астрономически маловероятно. Всё же держите в базе ограничение уникальности.",
      },
    ],
    useCases: [
      "Разработчикам — уникальные ключи и ID",
      "Заполнение БД или тестовых данных",
      "Генерация API-ключей или request-ID",
      "Любой быстрый уникальный идентификатор",
    ],
    metaExtra:
      "Бесплатный генератор UUID v4: до 100 случайных идентификаторов за раз, с дефисами или без, в нужном регистре, копирование одного или всего списка.",
  },
};

const hashContent: Content = {
  en: {
    intro:
      "Compute the SHA hash of any text — SHA-1, SHA-256, SHA-384 and SHA-512 at once — right in your browser. This free hash generator uses the browser's built-in Web Crypto, updates as you type, and lets you copy any digest with one click. Your text is hashed locally and never leaves the page.",
    benefits: [
      "SHA-1, SHA-256, SHA-384 and SHA-512 together",
      "Updates live as you type",
      "Copy any hash in one click",
      "Uses secure Web Crypto, not a JS shim",
      "Runs in your browser — nothing uploaded",
    ],
    steps: [
      "Type or paste your text.",
      "See all four SHA hashes update instantly.",
      "Copy the digest you need.",
    ],
    faq: [
      {
        q: "Which hash algorithms are supported?",
        a: "SHA-1, SHA-256, SHA-384 and SHA-512, computed with the browser's Web Crypto API. MD5 isn't included because browsers don't provide it natively.",
      },
      {
        q: "Is my text uploaded to hash it?",
        a: "No. Hashing happens entirely in your browser using Web Crypto — nothing is sent to a server.",
      },
      {
        q: "Is SHA-1 safe to use?",
        a: "SHA-1 is fine as a checksum but is considered weak for security (collisions are feasible). Prefer SHA-256 or stronger for anything security-related.",
      },
      {
        q: "Can I hash a password with this?",
        a: "You can compute a hash, but a plain SHA is not how you should store passwords — use a slow, salted algorithm like bcrypt or Argon2 for that.",
      },
      {
        q: "Can I get the original text back from a hash?",
        a: "No. A cryptographic hash is one-way. Matching a hash to a text only works by guessing inputs, which is why short or common strings are weak.",
      },
    ],
    useCases: [
      "Verifying a file or text checksum",
      "Generating a digest for an API signature",
      "Comparing values without storing the original",
      "Learning how hashing works",
    ],
    metaExtra:
      "Free SHA hash generator: get SHA-1, SHA-256, SHA-384 and SHA-512 of any text at once with the browser's Web Crypto, and copy each digest in one click.",
  },
  ru: {
    intro:
      "Считайте SHA-хеш любого текста — SHA-1, SHA-256, SHA-384 и SHA-512 сразу — прямо в браузере. Этот бесплатный генератор хешей использует встроенный Web Crypto, обновляется по мере ввода и позволяет скопировать любой дайджест в один клик. Текст хешируется локально и не покидает страницу.",
    benefits: [
      "SHA-1, SHA-256, SHA-384 и SHA-512 вместе",
      "Обновление по мере ввода",
      "Копирование любого хеша в один клик",
      "Использует защищённый Web Crypto, а не JS-заглушку",
      "Работает в браузере — ничего не загружается",
    ],
    steps: [
      "Введите или вставьте текст.",
      "Смотрите, как обновляются все четыре SHA-хеша.",
      "Скопируйте нужный дайджест.",
    ],
    faq: [
      {
        q: "Какие алгоритмы поддерживаются?",
        a: "SHA-1, SHA-256, SHA-384 и SHA-512, вычисляются через Web Crypto API браузера. MD5 не включён — браузеры его нативно не предоставляют.",
      },
      {
        q: "Мой текст загружается для хеширования?",
        a: "Нет. Хеширование происходит полностью в браузере через Web Crypto — ничего не отправляется.",
      },
      {
        q: "Безопасен ли SHA-1?",
        a: "SHA-1 годится как контрольная сумма, но для безопасности считается слабым (коллизии реальны). Для задач безопасности берите SHA-256 и выше.",
      },
      {
        q: "Можно ли так захешировать пароль?",
        a: "Хеш посчитать можно, но простой SHA — не способ хранить пароли: для этого используйте медленный алгоритм с солью, вроде bcrypt или Argon2.",
      },
      {
        q: "Можно ли восстановить текст из хеша?",
        a: "Нет. Криптографический хеш односторонний. Подобрать текст можно только перебором, поэтому короткие и частые строки слабы.",
      },
    ],
    useCases: [
      "Проверка контрольной суммы файла или текста",
      "Дайджест для подписи API",
      "Сравнение значений без хранения оригинала",
      "Изучение принципов хеширования",
    ],
    metaExtra:
      "Бесплатный генератор SHA-хешей: SHA-1, SHA-256, SHA-384 и SHA-512 одновременно через Web Crypto браузера, копирование в один клик, текст не уходит.",
  },
};

const timestampContent: Content = {
  en: {
    intro:
      "Convert a Unix timestamp into a human-readable date, or turn a date back into a Unix timestamp — instantly, in your browser. This free converter shows the local time, UTC, ISO 8601 and a relative time, auto-detects seconds vs milliseconds, and gives you the current timestamp live. Nothing is uploaded.",
    benefits: [
      "Timestamp → local, UTC, ISO and relative time",
      "Date → Unix seconds and milliseconds",
      "Auto-detects seconds vs milliseconds",
      "Live current timestamp, copyable",
      "Runs in your browser — nothing uploaded",
    ],
    steps: [
      "Paste a Unix timestamp to see the date.",
      "Or pick a date to get the timestamp.",
      "Copy the value you need.",
    ],
    faq: [
      {
        q: "What is a Unix timestamp?",
        a: "The number of seconds (or milliseconds) since 1 January 1970 UTC — a compact, timezone-free way to store a moment in time, used across programming and APIs.",
      },
      {
        q: "Seconds or milliseconds?",
        a: "The tool auto-detects: 10-digit values are read as seconds, 13-digit values as milliseconds. Most back-ends use seconds; JavaScript uses milliseconds.",
      },
      {
        q: "Does it handle time zones?",
        a: "It shows both your local time and UTC. The timestamp itself is timezone-free; the local display uses your device's zone.",
      },
      {
        q: "Is anything uploaded?",
        a: "No. Conversion happens entirely in your browser — nothing is sent to a server.",
      },
      {
        q: "What is the Year 2038 problem?",
        a: "Systems that store Unix time as a signed 32-bit number overflow on 19 January 2038. Using 64-bit integers or a date type avoids it.",
      },
    ],
    useCases: [
      "Developers reading timestamps from logs or APIs",
      "Converting a date to a Unix value for a query",
      "Checking when an epoch value falls",
      "Debugging expiry or created-at fields",
    ],
    metaExtra:
      "Free Unix timestamp converter: epoch to local time, UTC, ISO 8601 and relative time, and dates back to seconds or milliseconds, with a live clock.",
  },
  ru: {
    intro:
      "Переводите Unix-время в понятную дату или дату обратно в Unix-время — мгновенно, в браузере. Этот бесплатный конвертер показывает локальное время, UTC, ISO 8601 и относительное время, авто-определяет секунды или миллисекунды и даёт текущий timestamp вживую. Ничего не загружается.",
    benefits: [
      "Время → локальное, UTC, ISO и относительное",
      "Дата → Unix-секунды и миллисекунды",
      "Авто-определение секунд/миллисекунд",
      "Текущий timestamp вживую, с копированием",
      "Работает в браузере — ничего не загружается",
    ],
    steps: [
      "Вставьте Unix-время, чтобы увидеть дату.",
      "Или выберите дату, чтобы получить timestamp.",
      "Скопируйте нужное значение.",
    ],
    faq: [
      {
        q: "Что такое Unix-время?",
        a: "Число секунд (или миллисекунд) с 1 января 1970 UTC — компактный способ хранить момент времени без часового пояса, используется в программировании и API.",
      },
      {
        q: "Секунды или миллисекунды?",
        a: "Инструмент определяет сам: 10-значные значения читаются как секунды, 13-значные — как миллисекунды. Большинство бэкендов используют секунды, JavaScript — миллисекунды.",
      },
      {
        q: "Учитываются ли часовые пояса?",
        a: "Показываются и локальное время, и UTC. Сам timestamp без пояса; локальное отображение берёт зону вашего устройства.",
      },
      {
        q: "Что-то загружается?",
        a: "Нет. Конвертация полностью в браузере — ничего не отправляется.",
      },
      {
        q: "Что такое проблема 2038 года?",
        a: "Системы, хранящие Unix-время в знаковом 32-битном числе, переполнятся 19 января 2038 года. 64-битные числа или тип даты решают проблему.",
      },
    ],
    useCases: [
      "Разработчики — timestamps из логов и API",
      "Дата в Unix-значение для запроса",
      "Проверка, когда наступает epoch-значение",
      "Отладка полей expiry/created-at",
    ],
    metaExtra:
      "Бесплатный конвертер Unix-времени: из epoch в локальное время, UTC и ISO 8601 и обратно в секунды или миллисекунды, текущий timestamp всегда под рукой.",
  },
};

const colorContent: Content = {
  en: {
    intro:
      "Convert a color between HEX, RGB and HSL — instantly, in your browser. Type any CSS color (a hex code, an rgb() value, or even a name like teal) or pick one visually, and get all three formats plus a live swatch. Nothing is uploaded.",
    benefits: [
      "HEX, RGB and HSL from any input",
      "Accepts hex, rgb(), hsl() and CSS color names",
      "Visual color picker and a live swatch",
      "Copy any format in one click",
      "Runs in your browser — nothing uploaded",
    ],
    steps: [
      "Type a color or open the picker.",
      "See HEX, RGB and HSL update instantly.",
      "Copy the format you need.",
    ],
    faq: [
      {
        q: "Which color formats are supported?",
        a: "It reads any valid CSS color — hex (#rgb or #rrggbb), rgb()/rgba(), hsl()/hsla() and named colors — and outputs HEX, RGB and HSL.",
      },
      {
        q: "How is HSL calculated?",
        a: "The color is converted to RGB, then to HSL (hue 0–360°, saturation and lightness as percentages) using the standard formula.",
      },
      {
        q: "Does it support alpha/transparency?",
        a: "It focuses on the solid color (RGB) for conversion. Alpha isn't included in the HEX/HSL output.",
      },
      {
        q: "Is anything uploaded?",
        a: "No. The conversion runs entirely in your browser — nothing is sent to a server.",
      },
      {
        q: "Which format should I use in CSS?",
        a: "All three describe the same colour. HEX is compact, rgb() is handy when you need transparency with rgba or a slash value, and hsl() makes it easy to lighten or darken by one number.",
      },
    ],
    useCases: [
      "Designers and developers matching brand colors",
      "Converting a hex code to HSL for tweaks",
      "Turning a CSS color name into a value",
      "Building a palette across formats",
    ],
    metaExtra:
      "Free color converter between HEX, RGB and HSL: paste a hex code, rgb() value or CSS color name, or use the picker, then copy any format with a click.",
  },
  ru: {
    intro:
      "Конвертируйте цвет между HEX, RGB и HSL — мгновенно, в браузере. Введите любой CSS-цвет (hex, значение rgb() или даже имя вроде teal) или выберите пипеткой — и получите все три формата плюс живой образец. Ничего не загружается.",
    benefits: [
      "HEX, RGB и HSL из любого ввода",
      "Принимает hex, rgb(), hsl() и имена CSS-цветов",
      "Визуальная пипетка и живой образец",
      "Копирование любого формата в один клик",
      "Работает в браузере — ничего не загружается",
    ],
    steps: [
      "Введите цвет или откройте пипетку.",
      "Смотрите, как обновляются HEX, RGB и HSL.",
      "Скопируйте нужный формат.",
    ],
    faq: [
      {
        q: "Какие форматы поддерживаются?",
        a: "Читается любой корректный CSS-цвет — hex (#rgb или #rrggbb), rgb()/rgba(), hsl()/hsla() и именованные цвета — на выходе HEX, RGB и HSL.",
      },
      {
        q: "Как считается HSL?",
        a: "Цвет переводится в RGB, затем в HSL (тон 0–360°, насыщенность и светлота в процентах) по стандартной формуле.",
      },
      {
        q: "Поддерживается ли прозрачность?",
        a: "Для конвертации берётся сплошной цвет (RGB). Альфа не входит в вывод HEX/HSL.",
      },
      {
        q: "Что-то загружается?",
        a: "Нет. Конвертация полностью в браузере — ничего не отправляется.",
      },
      {
        q: "Какой формат использовать в CSS?",
        a: "Все три описывают один цвет. HEX компактен, rgb() удобен, когда нужна прозрачность, а в hsl() легко сделать цвет светлее или темнее одним числом.",
      },
    ],
    useCases: [
      "Дизайнеры и разработчики — подбор брендовых цветов",
      "Перевод hex в HSL для правок",
      "Имя CSS-цвета в значение",
      "Сборка палитры в разных форматах",
    ],
    metaExtra:
      "Бесплатный конвертер цветов HEX, RGB и HSL: вставьте код, rgb() или название CSS-цвета или возьмите пипетку и скопируйте нужный формат в один клик.",
  },
};

const diffContent: Content = {
  en: {
    intro:
      "Compare two blocks of text and see exactly what changed, line by line. This free online text diff tool highlights added and removed lines instantly, right in your browser — paste an old and a new version of anything (code, config, contracts, copy) and read the changes at a glance. Nothing is uploaded; the comparison runs entirely on your device.",
    benefits: [
      "Line-by-line diff with added/removed highlighting",
      "Live comparison as you paste — no button to press",
      "A running count of added and removed lines",
      "Copy the unified diff in one click",
      "Runs in your browser — nothing is uploaded",
    ],
    steps: [
      "Paste the original text on the left.",
      "Paste the changed text on the right.",
      "Read the highlighted differences below.",
      "Copy the diff if you need to share it.",
    ],
    faq: [
      {
        q: "What does a text diff show?",
        a: "It compares two versions of text and marks which lines were added, removed or left unchanged — the same idea as a git diff, but for any text.",
      },
      {
        q: "Does it compare word by word?",
        a: "The comparison is line-based, which is the clearest view for code, config and documents. A changed line shows as one removed line plus one added line.",
      },
      {
        q: "Is my text uploaded anywhere?",
        a: "No. The diff is computed locally in your browser — your text never leaves your device.",
      },
      {
        q: "Can I compare code?",
        a: "Yes. It works well for source code, JSON, YAML, logs, contracts and any plain text — indentation and whitespace are preserved.",
      },
      {
        q: "Why are unchanged lines marked as different?",
        a: "Invisible differences count: trailing spaces, tabs instead of spaces or different line endings. Normalise whitespace in both texts and compare again.",
      },
    ],
    useCases: [
      "Reviewing edits between two versions of a document",
      "Spotting what changed in a config or JSON file",
      "Checking a contract revision before signing",
      "Comparing two snippets of code without git",
    ],
    metaExtra:
      "Free online text diff: paste two versions of code, a config or a contract and see added and removed lines highlighted. Nothing leaves your browser.",
  },
  ru: {
    intro:
      "Сравните два фрагмента текста и увидьте построчно, что именно изменилось. Этот бесплатный онлайн-инструмент сравнения текста мгновенно подсвечивает добавленные и удалённые строки прямо в браузере — вставьте старую и новую версию чего угодно (код, конфиг, договор, текст) и оцените изменения с первого взгляда. Ничего не загружается: сравнение выполняется на вашем устройстве.",
    benefits: [
      "Построчный diff с подсветкой добавленного/удалённого",
      "Живое сравнение по мере вставки — без кнопок",
      "Счётчик добавленных и удалённых строк",
      "Копирование унифицированного diff в один клик",
      "Всё в браузере — ничего не загружается",
    ],
    steps: [
      "Вставьте исходный текст слева.",
      "Вставьте изменённый текст справа.",
      "Прочитайте подсвеченные различия ниже.",
      "Скопируйте diff, если нужно поделиться.",
    ],
    faq: [
      {
        q: "Что показывает сравнение текста?",
        a: "Оно сравнивает две версии текста и отмечает, какие строки добавлены, удалены или не изменились — как git diff, но для любого текста.",
      },
      {
        q: "Сравнивает ли пословно?",
        a: "Сравнение построчное — это самый понятный вид для кода, конфигов и документов. Изменённая строка показывается как одна удалённая плюс одна добавленная.",
      },
      {
        q: "Мой текст куда-то загружается?",
        a: "Нет. Diff вычисляется локально в браузере — ваш текст не покидает устройство.",
      },
      {
        q: "Можно ли сравнивать код?",
        a: "Да. Подходит для исходного кода, JSON, YAML, логов, договоров и любого текста — отступы и пробелы сохраняются.",
      },
      {
        q: "Почему неизменённые строки помечены как разные?",
        a: "Учитываются и невидимые отличия: пробелы в конце строки, табы вместо пробелов, разные переводы строк. Приведите пробелы в обоих текстах к одному виду и сравните снова.",
      },
    ],
    useCases: [
      "Проверка правок между двумя версиями документа",
      "Поиск изменений в конфиге или JSON-файле",
      "Сверка редакции договора перед подписанием",
      "Сравнение двух фрагментов кода без git",
    ],
    metaExtra:
      "Бесплатное онлайн-сравнение текста — сравните два текста и подсветите добавленные и удалённые строки мгновенно, в браузере.",
  },
};

const cronContent: Content = {
  en: {
    intro:
      "Paste a cron expression and instantly see what it means in plain English plus the next times it will run. This free cron parser reads the standard five-field format (minute, hour, day-of-month, month, day-of-week) with ranges, lists, steps and names, so you can sanity-check a schedule before you commit it. Everything is computed in your browser.",
    benefits: [
      "Plain-English description of the schedule",
      "The next run times, in your local timezone",
      "A clear breakdown of all five fields",
      "Supports ranges, lists, steps and month/day names",
      "Runs in your browser — nothing is uploaded",
    ],
    steps: [
      "Type or paste your cron expression.",
      "Read the plain-English schedule.",
      "Check the next run times below.",
      "Adjust the fields until it's right.",
    ],
    faq: [
      {
        q: "What are the five cron fields?",
        a: "In order: minute (0–59), hour (0–23), day of month (1–31), month (1–12), and day of week (0–6, where 0 and 7 are both Sunday).",
      },
      {
        q: "What do *, - , / and , mean?",
        a: "* is every value, a-b is a range, */n is every n-th value, and a comma lists specific values. For example */15 in the minute field means every 15 minutes.",
      },
      {
        q: "How are day-of-month and day-of-week combined?",
        a: "If both are restricted, cron runs when either matches — a well-known quirk. If only one is set, only that one applies.",
      },
      {
        q: "What timezone are the next runs in?",
        a: "The upcoming run times are shown in your device's local timezone, so they match what you'd expect to see locally.",
      },
      {
        q: "Why did my job not run when I expected?",
        a: "Check the server's timezone, whether the daylight saving change skips the hour, and whether the cron daemon has the environment it needs. The next-run list here uses your browser's timezone.",
      },
    ],
    useCases: [
      "Double-checking a crontab entry before deploying",
      "Understanding a schedule someone else wrote",
      "Learning cron syntax with instant feedback",
      "Verifying a CI or backup job runs when expected",
    ],
    metaExtra:
      "Free cron expression parser: get a plain-English explanation of a five-field schedule, a breakdown of each field and the next run times in your timezone.",
  },
  ru: {
    intro:
      "Вставьте cron-выражение и сразу увидьте, что оно означает простыми словами, плюс ближайшие моменты запуска. Этот бесплатный парсер читает стандартный формат из пяти полей (минута, час, день месяца, месяц, день недели) с диапазонами, списками, шагами и названиями — чтобы проверить расписание до того, как поставить его в работу. Всё считается в браузере.",
    benefits: [
      "Описание расписания простыми словами",
      "Ближайшие запуски в вашем часовом поясе",
      "Понятный разбор всех пяти полей",
      "Диапазоны, списки, шаги и названия месяцев/дней",
      "Всё в браузере — ничего не загружается",
    ],
    steps: [
      "Введите или вставьте cron-выражение.",
      "Прочитайте расписание простыми словами.",
      "Проверьте ближайшие запуски ниже.",
      "Правьте поля, пока не получите нужное.",
    ],
    faq: [
      {
        q: "Что означают пять полей cron?",
        a: "По порядку: минута (0–59), час (0–23), день месяца (1–31), месяц (1–12) и день недели (0–6, где 0 и 7 — воскресенье).",
      },
      {
        q: "Что значат *, -, / и ,?",
        a: "* — любое значение, a-b — диапазон, */n — каждое n-е значение, запятая — список значений. Например, */15 в поле минут — каждые 15 минут.",
      },
      {
        q: "Как сочетаются день месяца и день недели?",
        a: "Если ограничены оба поля, cron срабатывает, когда совпадает любое из них — известная особенность. Если задано одно — применяется только оно.",
      },
      {
        q: "В каком часовом поясе показаны запуски?",
        a: "Ближайшие запуски показаны в локальном часовом поясе вашего устройства — так, как вы ожидаете увидеть их у себя.",
      },
      {
        q: "Почему задача не запустилась в ожидаемое время?",
        a: "Проверьте часовой пояс сервера, не выпал ли час из-за перехода на летнее время, и есть ли у cron нужное окружение. Список запусков здесь считается в часовом поясе вашего браузера.",
      },
    ],
    useCases: [
      "Проверка строки crontab перед деплоем",
      "Понимание расписания, написанного другим",
      "Изучение синтаксиса cron с мгновенной обратной связью",
      "Проверка, что задача CI или бэкапа запустится вовремя",
    ],
    metaExtra:
      "Бесплатный разбор cron-выражений: расписание из пяти полей простыми словами, расшифровка каждого поля и ближайшие запуски в вашем часовом поясе.",
  },
};

const vatCalc: Content = {
  en: {
    intro:
      "Work out VAT in seconds — add it to a net price, or pull it out of a gross one. Enter the amount and your VAT rate, switch between “add” and “remove”, and see the net, the VAT and the gross at once. Free, no sign-up.",
    benefits: ["Add VAT to a net amount", "Remove VAT from a gross amount", "Any VAT rate — 20%, 12%, 7.7%…", "Net, VAT and gross side by side", "Free — updates as you type"],
    steps: ["Enter the amount.", "Set your VAT rate.", "Choose add or remove VAT.", "Read net, VAT and gross."],
    faq: [
      { q: "How do I remove VAT from a price?", a: "Switch to “Remove VAT”: the calculator divides the gross by 1 + rate to get the net, and the difference is the VAT. For 20%, net = gross ÷ 1.2." },
      { q: "What VAT rate should I use?", a: "The standard rate where you trade — for example 20% in the UK, 19% in Germany, 12% in Kyrgyzstan. Enter any rate; the maths is the same." },
      { q: "Is it free?", a: "Yes, completely free, and it runs in your browser." },
      {
        q: "Why is removing VAT not the same as subtracting the rate?",
        a: "The gross price already includes VAT on the net amount. Divide the gross by (1 + rate) to get the net; subtracting the percentage from the gross gives too little.",
      },
      {
        q: "Can I use it for sales tax?",
        a: "The arithmetic is the same for any percentage tax added to a price. Check how your tax is defined and rounded before using the figure on documents.",
      },
    ],
    useCases: ["Invoicing and quotes", "Checking a supplier's VAT line", "Pricing with tax included", "Expense and receipt maths"],
    metaExtra: "Free VAT calculator: add VAT to a net price or remove it from a gross one at any rate, and see the net amount, the tax and the gross total side by side.",
  },
  ru: {
    intro:
      "Посчитайте НДС за секунды — начислите на цену без налога или выделите из цены с налогом. Введите сумму и ставку, переключайте «начислить/выделить» и сразу видите нетто, НДС и брутто. Бесплатно, без регистрации.",
    benefits: ["Начислить НДС на сумму без налога", "Выделить НДС из суммы с налогом", "Любая ставка — 20%, 12%, 5%…", "Нетто, НДС и брутто рядом", "Бесплатно — пересчёт на лету"],
    steps: ["Введите сумму.", "Укажите ставку НДС.", "Выберите начислить или выделить.", "Смотрите нетто, НДС и брутто."],
    faq: [
      { q: "Как выделить НДС из цены?", a: "Переключитесь на «Выделить НДС»: калькулятор делит сумму с налогом на 1 + ставка, а разница — это НДС. Для 20%: нетто = сумма ÷ 1,2." },
      { q: "Какую ставку указывать?", a: "Ставку вашей юрисдикции — например 12% в Кыргызстане, 20% в РФ и Великобритании, 19% в Германии. Введите любую — расчёт одинаков." },
      { q: "Это бесплатно?", a: "Да, полностью бесплатно и работает в браузере." },
      {
        q: "Почему выделить НДС — не то же, что отнять ставку?",
        a: "В сумме с НДС налог начислен на сумму без налога. Чтобы получить её, разделите итог на (1 + ставка); вычитание процента из итога даёт заниженный результат.",
      },
      {
        q: "Подойдёт ли для налога с продаж?",
        a: "Арифметика одна для любого процентного налога к цене. Перед использованием в документах проверьте, как ваш налог определяется и округляется.",
      },
    ],
    useCases: ["Счета и КП", "Проверка строки НДС у поставщика", "Ценообразование с налогом", "Расчёты по чекам и расходам"],
    metaExtra: "Бесплатный калькулятор НДС: начислить налог на сумму или выделить его из суммы по любой ставке и сразу увидеть цену без НДС, сам налог и итог.",
  },
};

const discountCalc: Content = {
  en: {
    intro:
      "See the real price after a discount — and exactly how much you save. Enter the original price and the discount percentage; the final price and your saving update instantly. Free, no sign-up.",
    benefits: ["Final price after a % off", "How much you save in money", "Works with any price and percentage", "Instant — updates as you type", "Free — no sign-up"],
    steps: ["Enter the original price.", "Enter the discount percentage.", "Read the final price and saving.", "Copy the link to share the result."],
    faq: [
      { q: "How is the discount calculated?", a: "Final price = original × (1 − discount ÷ 100). The saving is the original minus the final price." },
      { q: "Can I stack two discounts?", a: "Apply them one after another: take the final price from the first discount and enter it as the original for the second. Stacked percentages don't simply add up." },
      { q: "Is it free?", a: "Yes, completely free." },
      {
        q: "How do I find the original price from a sale price?",
        a: "Divide the sale price by (1 minus the discount as a fraction). A price of 80 after 20% off was 80 ÷ 0.8 = 100.",
      },
      {
        q: "Is “buy one get one half price” the same as 25% off?",
        a: "If both items cost the same, yes: you pay 1.5 prices for two, which is 25% off the total. With different prices the half price usually applies to the cheaper one.",
      },
    ],
    useCases: ["Sales and promotions", "Comparing offers", "Budgeting a purchase", "Reselling and markdowns"],
    metaExtra: "Free discount calculator: enter the original price and percent off to get the final price and how much money you save, updated as you type.",
  },
  ru: {
    intro:
      "Узнайте реальную цену после скидки — и сколько именно вы экономите. Введите цену без скидки и процент; итоговая цена и экономия считаются мгновенно. Бесплатно, без регистрации.",
    benefits: ["Цена после скидки в %", "Сколько экономите в деньгах", "Любая цена и процент", "Мгновенно — пересчёт на лету", "Бесплатно — без регистрации"],
    steps: ["Введите цену без скидки.", "Введите процент скидки.", "Смотрите итоговую цену и экономию.", "Скопируйте ссылку, чтобы поделиться."],
    faq: [
      { q: "Как считается скидка?", a: "Итоговая цена = цена × (1 − скидка ÷ 100). Экономия — это цена минус итог." },
      { q: "Можно ли сложить две скидки?", a: "Применяйте их последовательно: итог первой скидки введите как цену для второй. Проценты скидок не складываются напрямую." },
      { q: "Это бесплатно?", a: "Да, полностью бесплатно." },
      {
        q: "Как найти исходную цену по цене со скидкой?",
        a: "Разделите цену со скидкой на (1 минус скидка в долях). Цена 80 после скидки 20% была 80 ÷ 0,8 = 100.",
      },
      {
        q: "«Второй за полцены» — это скидка 25%?",
        a: "Если товары стоят одинаково, да: за два платите 1,5 цены, то есть минус 25% от суммы. При разных ценах половина обычно берётся с более дешёвого.",
      },
    ],
    useCases: ["Распродажи и акции", "Сравнение предложений", "Планирование покупки", "Перепродажа и уценка"],
    metaExtra: "Бесплатный калькулятор скидки: введите исходную цену и процент, чтобы увидеть итоговую стоимость и сколько денег вы экономите. Считает сразу.",
  },
};

const compoundCalc: Content = {
  en: {
    intro:
      "See how money grows when interest earns interest. Enter a starting amount, an annual rate, how long you'll save and an optional monthly deposit — the calculator shows the future value, everything you put in, and the interest on top. Free, no sign-up.",
    benefits: ["Future value with compound interest", "Add a regular monthly deposit", "Choose the compounding frequency", "Splits contributions vs interest earned", "Free — updates as you type"],
    steps: ["Enter your starting amount.", "Set the annual rate and number of years.", "Add a monthly deposit and compounding.", "Read the future value and interest."],
    faq: [
      { q: "What is compound interest?", a: "Interest calculated on your original amount and on the interest already added. Over time it grows faster than simple interest, which only ever pays on the original." },
      { q: "Does compounding frequency matter?", a: "Yes — more frequent compounding (monthly or daily vs yearly) earns slightly more at the same rate, because interest is added and starts earning sooner." },
      { q: "Is this financial advice?", a: "No. It's a maths tool for planning; real returns, fees and tax vary. Confirm figures with a professional before relying on them." },
      {
        q: "How do regular deposits affect the result?",
        a: "Each deposit starts earning from the time it is added, so early deposits grow more than late ones. The calculator splits your contributions from the interest earned.",
      },
      {
        q: "Does the result account for inflation or tax?",
        a: "No. It shows nominal growth at the rate you enter. Subtract expected inflation and check the tax rules for your account to see the real value.",
      },
    ],
    useCases: ["Savings goals", "Retirement planning", "Comparing deposit accounts", "Understanding investment growth"],
    metaExtra: "Free compound interest calculator — future value with regular deposits, any compounding frequency, and a month-by-month growth schedule.",
  },
  ru: {
    intro:
      "Посмотрите, как деньги растут, когда проценты начисляются на проценты. Введите начальную сумму, годовую ставку, срок и, по желанию, ежемесячный взнос — калькулятор покажет итоговую сумму, всё внесённое и проценты сверху. Бесплатно, без регистрации.",
    benefits: ["Итоговая сумма со сложным процентом", "Регулярный ежемесячный взнос", "Выбор частоты начисления", "Делит взносы и заработанные проценты", "Бесплатно — пересчёт на лету"],
    steps: ["Введите начальную сумму.", "Задайте ставку и число лет.", "Добавьте взнос и частоту начисления.", "Смотрите итог и проценты."],
    faq: [
      { q: "Что такое сложный процент?", a: "Проценты, которые начисляются и на исходную сумму, и на уже добавленные проценты. Со временем растёт быстрее простого процента, который платит только с исходной суммы." },
      { q: "Важна ли частота начисления?", a: "Да — более частое начисление (ежемесячно или ежедневно против раза в год) при той же ставке даёт чуть больше, потому что проценты добавляются и начинают работать раньше." },
      { q: "Это финансовый совет?", a: "Нет. Это инструмент для планирования; реальная доходность, комиссии и налоги различаются. Сверяйте цифры со специалистом." },
      {
        q: "Как влияют регулярные пополнения?",
        a: "Каждый взнос начинает приносить доход с момента внесения, поэтому ранние растут сильнее поздних. Калькулятор отделяет взносы от начисленных процентов.",
      },
      {
        q: "Учитываются ли инфляция и налоги?",
        a: "Нет. Показан номинальный рост по введённой ставке. Чтобы увидеть реальную стоимость, вычтите ожидаемую инфляцию и проверьте налоговые правила для своего счёта.",
      },
    ],
    useCases: ["Цели по накоплениям", "Планирование пенсии", "Сравнение вкладов", "Понимание роста инвестиций"],
    metaExtra: "Калькулятор сложного процента: рост вклада с пополнением и капитализацией, график по месяцам и годам. Итог, взносы и проценты. Бесплатно.",
  },
};

const marginCalc: Content = {
  en: {
    intro:
      "Work out profit margin and markup from a cost and a selling price — two numbers people mix up all the time. Enter the cost and the price; the calculator shows the profit, the margin (as a share of the price) and the markup (as a share of the cost). Free, no sign-up.",
    benefits: ["Profit margin and markup at once", "From any cost and selling price", "See the profit in money too", "Instant — updates as you type", "Free — no sign-up"],
    steps: ["Enter the cost.", "Enter the selling price.", "Read margin, markup and profit.", "Copy the link to share it."],
    faq: [
      { q: "What's the difference between margin and markup?", a: "Margin is profit as a share of the selling price; markup is profit as a share of the cost. A 50% markup on cost is only a 33% margin on price — that's why they're easy to confuse." },
      { q: "How do I calculate profit margin?", a: "Margin = (price − cost) ÷ price × 100. Subtract cost from price to get profit, then divide by the price." },
      { q: "Is it free?", a: "Yes, completely free." },
      {
        q: "Can margin be higher than 100%?",
        a: "No. Margin is profit divided by the selling price, so it stays below 100% for any positive cost. Markup is profit divided by cost and can exceed 100%.",
      },
      {
        q: "How do I get a price from a target margin?",
        a: "Divide the cost by (1 minus the margin as a fraction). For a 30% margin on a cost of 70, the price is 70 ÷ 0.7 = 100.",
      },
    ],
    useCases: ["Pricing products", "Freelance and service rates", "Reselling and retail", "Checking a supplier quote"],
    metaExtra: "Free margin calculator: enter cost and selling price to see profit in money, margin as a share of price and markup as a share of cost, updated as you type.",
  },
  ru: {
    intro:
      "Посчитайте маржу и наценку из себестоимости и цены продажи — их постоянно путают. Введите себестоимость и цену; калькулятор покажет прибыль, маржу (доля от цены) и наценку (доля от себестоимости). Бесплатно, без регистрации.",
    benefits: ["Маржа и наценка сразу", "Из любой себестоимости и цены", "Прибыль в деньгах тоже", "Мгновенно — пересчёт на лету", "Бесплатно — без регистрации"],
    steps: ["Введите себестоимость.", "Введите цену продажи.", "Смотрите маржу, наценку и прибыль.", "Скопируйте ссылку, чтобы поделиться."],
    faq: [
      { q: "Чем маржа отличается от наценки?", a: "Маржа — прибыль как доля от цены продажи; наценка — прибыль как доля от себестоимости. Наценка 50% к себестоимости — это лишь 33% маржи от цены, поэтому их легко спутать." },
      { q: "Как посчитать маржу?", a: "Маржа = (цена − себестоимость) ÷ цена × 100. Вычтите себестоимость из цены — получите прибыль, затем разделите на цену." },
      { q: "Это бесплатно?", a: "Да, полностью бесплатно." },
      {
        q: "Может ли маржа быть больше 100%?",
        a: "Нет. Маржа — это прибыль, делённая на цену продажи, поэтому при любой положительной себестоимости она меньше 100%. Наценка — прибыль, делённая на себестоимость, может превышать 100%.",
      },
      {
        q: "Как получить цену по нужной марже?",
        a: "Разделите себестоимость на (1 минус маржа в долях). Для маржи 30% и себестоимости 70 цена равна 70 ÷ 0,7 = 100.",
      },
    ],
    useCases: ["Ценообразование товаров", "Ставки фрилансера и услуг", "Перепродажа и розница", "Проверка КП поставщика"],
    metaExtra: "Калькулятор маржи и наценки: введите себестоимость и цену продажи и увидите прибыль в деньгах, маржу от цены и наценку от себестоимости. Бесплатно.",
  },
};

const dateDiffCalc: Content = {
  en: {
    intro:
      "Count the time between two dates — in days, weeks and months, plus a years-months-days breakdown. Pick a start and an end date and read the difference instantly. Free, no sign-up.",
    benefits: ["Days, weeks and months between dates", "A years-months-days breakdown", "Works with any two dates", "Instant — updates as you pick", "Free — no sign-up"],
    steps: ["Pick the start date.", "Pick the end date.", "Read the difference.", "Copy the link to share it."],
    faq: [
      { q: "How many days are between two dates?", a: "Pick both dates and the calculator counts the exact number of days between them, plus the same span in weeks and months." },
      { q: "Does it count the end date?", a: "It measures the span from the start date to the end date. Add one day if you need to count both endpoints inclusively." },
      { q: "Is it free?", a: "Yes, completely free and works in your browser." },
      {
        q: "Why do months differ from days divided by 30?",
        a: "Months have 28 to 31 days, so a calendar breakdown counts whole months from the start date and then the remaining days.",
      },
      {
        q: "How do I count business days?",
        a: "This calculator counts calendar days. Weekends and holidays depend on your country and employer, so subtract them separately.",
      },
    ],
    useCases: ["Deadlines and countdowns", "Notice periods and contracts", "Project timelines", "Counting days until an event"],
    metaExtra: "Free date difference calculator: pick a start and end date to get the days, weeks and months between them and a years, months and days breakdown.",
  },
  ru: {
    intro:
      "Считает время между двумя датами — в днях, неделях и месяцах, плюс разбивка «годы-месяцы-дни». Выберите дату начала и конца — разница считается сразу. Бесплатно, без регистрации.",
    benefits: ["Дни, недели и месяцы между датами", "Разбивка годы-месяцы-дни", "Любые две даты", "Мгновенно — пересчёт при выборе", "Бесплатно — без регистрации"],
    steps: ["Выберите дату начала.", "Выберите дату конца.", "Смотрите разницу.", "Скопируйте ссылку, чтобы поделиться."],
    faq: [
      { q: "Сколько дней между двумя датами?", a: "Выберите обе даты — калькулятор посчитает точное число дней между ними, а также тот же промежуток в неделях и месяцах." },
      { q: "Учитывается ли дата конца?", a: "Считается промежуток от даты начала до даты конца. Добавьте один день, если нужно включить обе граничные даты." },
      { q: "Это бесплатно?", a: "Да, полностью бесплатно и работает в браузере." },
      {
        q: "Почему месяцы не равны дням, делённым на 30?",
        a: "В месяцах от 28 до 31 дня, поэтому разбивка считает целые календарные месяцы от даты начала и затем оставшиеся дни.",
      },
      {
        q: "Как посчитать рабочие дни?",
        a: "Калькулятор считает календарные дни. Выходные и праздники зависят от страны и работодателя, поэтому вычтите их отдельно.",
      },
    ],
    useCases: ["Дедлайны и обратный отсчёт", "Сроки уведомления и договоры", "Тайминг проектов", "Сколько дней до события"],
    metaExtra: "Бесплатный калькулятор разницы дат: выберите начало и конец и получите число дней, недель и месяцев, а также разбивку на годы, месяцы и дни.",
  },
};

const ageCalc: Content = {
  en: {
    intro:
      "Find your exact age from your date of birth — in years, months and days, plus the totals in days and weeks and a countdown to your next birthday. Pick your birth date and it updates instantly. Free, no sign-up.",
    benefits: ["Exact age in years, months and days", "Total days and weeks lived", "Days until your next birthday", "Works for any birth date", "Free — no sign-up"],
    steps: ["Pick your date of birth.", "Read your age breakdown.", "See totals and your next birthday.", "Use it anywhere."],
    faq: [
      { q: "How is age calculated?", a: "From your date of birth to today: full years first, then the leftover months and days. The calculator also totals the whole span in days and weeks." },
      { q: "Does it account for leap years?", a: "Yes — it counts real calendar days, so leap years are included automatically." },
      { q: "Is it free?", a: "Yes, completely free and it runs in your browser." },
      {
        q: "How is age counted for someone born on 29 February?",
        a: "In non-leap years the birthday falls between 28 February and 1 March, and rules differ by country. Check the rule that applies if it matters for a document.",
      },
      {
        q: "Can I find the age on another date?",
        a: "The age is always counted up to today from the birth date you enter. For a different reference date, use the date difference calculator instead.",
      },
    ],
    useCases: ["Filling in forms and applications", "Checking an exact age in days", "Birthday countdowns", "Eligibility and age limits"],
    metaExtra: "Free age calculator: enter your date of birth to see your exact age in years, months and days, total days lived and the time to your next birthday.",
  },
  ru: {
    intro:
      "Узнайте точный возраст по дате рождения — в годах, месяцах и днях, плюс итоги в днях и неделях и отсчёт до следующего дня рождения. Выберите дату — всё считается сразу. Бесплатно, без регистрации.",
    benefits: ["Точный возраст: годы, месяцы, дни", "Всего прожито дней и недель", "Дней до следующего дня рождения", "Любая дата рождения", "Бесплатно — без регистрации"],
    steps: ["Выберите дату рождения.", "Смотрите разбивку возраста.", "Итоги и следующий день рождения.", "Используйте где угодно."],
    faq: [
      { q: "Как считается возраст?", a: "От даты рождения до сегодня: сначала полные годы, затем остаток месяцев и дней. Калькулятор также считает весь промежуток в днях и неделях." },
      { q: "Учитываются ли високосные годы?", a: "Да — считаются реальные календарные дни, поэтому високосные годы учтены автоматически." },
      { q: "Это бесплатно?", a: "Да, полностью бесплатно и работает в браузере." },
      {
        q: "Как считать возраст родившихся 29 февраля?",
        a: "В невисокосные годы день рождения приходится на границу 28 февраля и 1 марта, а правила зависят от страны. Если это важно для документа, проверьте применимое.",
      },
      {
        q: "Можно ли узнать возраст на другую дату?",
        a: "Этот калькулятор считает возраст на сегодня. Для другой даты воспользуйтесь калькулятором разницы между датами.",
      },
    ],
    useCases: ["Заполнение форм и анкет", "Точный возраст в днях", "Отсчёт до дня рождения", "Возрастные ограничения"],
    metaExtra: "Бесплатный калькулятор возраста: введите дату рождения и узнайте полные годы, месяцы и дни, сколько дней прожито и сколько до дня рождения.",
  },
};

const wordCounterContent: Content = {
  en: {
    intro:
      "Count words, characters, sentences, paragraphs and reading time as you type or paste. Everything is worked out live in your browser — nothing is uploaded. Free, no sign-up.",
    benefits: ["Live word and character counts", "Characters with and without spaces", "Sentences and paragraphs", "Estimated reading time", "Runs in your browser — nothing uploaded"],
    steps: ["Paste or type your text.", "Watch the counts update live.", "Check words, characters and reading time.", "Edit until it fits your limit."],
    faq: [
      { q: "How is reading time estimated?", a: "From the word count at an average reading speed of about 200 words per minute. It's a rough guide, not an exact figure." },
      { q: "How are words counted?", a: "By splitting the text on spaces and line breaks, so runs of whitespace don't inflate the count." },
      { q: "Is my text uploaded anywhere?", a: "No. Everything runs locally in your browser; your text never leaves your device." },
      { q: "What's the difference between characters with and without spaces?", a: "\"With spaces\" counts every character, including the spaces between words; \"without spaces\" counts only the visible characters. Many limits and copywriting rates use characters with spaces. The counter shows both at once." },
      { q: "How many words fit on a page?", a: "Roughly 250–300 words on a standard single-spaced page at 12pt with normal margins (about 500 double-spaced). It depends on font and spacing, so paste your text and read the actual count." },
    ],
    useCases: ["Essays and assignments with a limit", "Social posts and meta descriptions", "Articles and blog drafts", "Any text with a word or character cap"],
    metaExtra: "Free word counter: words, characters with and without spaces, sentences, paragraphs and reading time, counted live as you type. Nothing is uploaded.",
  },
  ru: {
    intro:
      "Считает слова, символы, предложения, абзацы и время чтения по мере ввода или вставки. Всё считается на лету в браузере — ничего не загружается. Бесплатно, без регистрации.",
    benefits: ["Слова и символы в реальном времени", "Символы с пробелами и без", "Предложения и абзацы", "Оценка времени чтения", "Работает в браузере — ничего не загружается"],
    steps: ["Вставьте или введите текст.", "Смотрите, как счётчики обновляются.", "Проверьте слова, символы и время чтения.", "Правьте под нужный лимит."],
    faq: [
      { q: "Как оценивается время чтения?", a: "По числу слов при средней скорости около 200 слов в минуту. Это ориентир, а не точная цифра." },
      { q: "Как считаются слова?", a: "Текст делится по пробелам и переносам строк, поэтому серии пробелов не завышают счёт." },
      { q: "Мой текст куда-то загружается?", a: "Нет. Всё работает локально в браузере; текст не покидает ваше устройство." },
      { q: "Знаки с пробелами и без — в чём разница?", a: "«С пробелами» считает каждый символ, включая пробелы между словами; «без пробелов» — только видимые символы. В копирайтинге объём обычно измеряют в знаках с пробелами (например, «1000 зн. с пробелами»). Счётчик показывает оба числа сразу." },
      { q: "Сколько слов и знаков помещается на странице A4?", a: "Ориентир: около 250–300 слов или ~1800 знаков с пробелами на страницу A4 при 14 кегле и обычных полях. Точное число зависит от шрифта и интервала — вставьте текст и посмотрите фактический счёт." },
    ],
    useCases: ["Эссе и работы с лимитом", "Посты и meta-описания", "Статьи и черновики", "Любой текст с лимитом слов/символов"],
    metaExtra: "Бесплатный счётчик слов: слова, знаки с пробелами и без, предложения, абзацы и время чтения по мере ввода. Текст никуда не загружается.",
  },
};

const caseConverterContent: Content = {
  en: {
    intro:
      "Convert text between every common case in one place — UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case and kebab-case. Type or paste, then copy the version you need. Everything runs in your browser. Free, no sign-up.",
    benefits: ["Eight cases from one input", "UPPER, lower, Title and Sentence case", "camelCase, PascalCase, snake_case, kebab-case", "One-click copy for each", "Runs in your browser — nothing uploaded"],
    steps: ["Type or paste your text.", "See every case at once.", "Copy the one you need.", "Paste it wherever."],
    faq: [
      { q: "What's the difference between camelCase and PascalCase?", a: "Both remove spaces and capitalise each word, but camelCase keeps the first letter lowercase (myVariable) while PascalCase capitalises it too (MyVariable)." },
      { q: "What is Title Case vs Sentence case?", a: "Title Case capitalises the first letter of every word; Sentence case capitalises only the first letter of the whole text." },
      { q: "Is my text uploaded?", a: "No — the conversion happens locally in your browser; your text never leaves your device." },
      {
        q: "Which case should I use in code?",
        a: "It depends on the language and team: JavaScript usually uses camelCase for variables and PascalCase for classes, Python uses snake_case, and URLs and CSS classes often use kebab-case.",
      },
      {
        q: "Will it keep accented and Cyrillic letters?",
        a: "Upper, lower and title case work with accented and Cyrillic letters. Check programmatic cases afterwards, because identifiers in most projects use only Latin characters.",
      },
    ],
    useCases: ["Variable and file names", "Slugs and identifiers", "Headings and titles", "Cleaning up pasted text"],
    metaExtra: "Free case converter: turn text into UPPERCASE, lowercase, Title, Sentence, camelCase, PascalCase, snake_case or kebab-case and copy the version you need.",
  },
  ru: {
    intro:
      "Меняйте регистр текста во все распространённые варианты сразу — ВЕРХНИЙ, нижний, Каждое Слово, Как в предложении, camelCase, PascalCase, snake_case и kebab-case. Введите или вставьте текст и скопируйте нужный вариант. Всё работает в браузере. Бесплатно, без регистрации.",
    benefits: ["Восемь регистров из одного ввода", "ВЕРХНИЙ, нижний, Title и Sentence", "camelCase, PascalCase, snake_case, kebab-case", "Копирование в один клик для каждого", "Работает в браузере — ничего не загружается"],
    steps: ["Введите или вставьте текст.", "Смотрите все регистры сразу.", "Скопируйте нужный.", "Вставьте куда угодно."],
    faq: [
      { q: "Чем camelCase отличается от PascalCase?", a: "Оба убирают пробелы и делают каждое слово с заглавной, но camelCase оставляет первую букву строчной (myVariable), а PascalCase делает заглавной и её (MyVariable)." },
      { q: "Title Case и Sentence case — в чём разница?", a: "Title Case делает заглавной первую букву каждого слова; Sentence case — только первую букву всего текста." },
      { q: "Мой текст загружается?", a: "Нет — преобразование идёт локально в браузере; текст не покидает устройство." },
      {
        q: "Какой регистр использовать в коде?",
        a: "Зависит от языка и команды: в JavaScript переменные обычно пишут camelCase, а классы PascalCase, в Python принят snake_case, а в URL и CSS часто kebab-case.",
      },
      {
        q: "Сохранятся ли буквы с диакритикой и кириллица?",
        a: "Верхний, нижний и заголовочный регистр работают с такими буквами. Программные варианты проверьте: идентификаторы в большинстве проектов пишут латиницей.",
      },
    ],
    useCases: ["Имена переменных и файлов", "Слаги и идентификаторы", "Заголовки", "Чистка вставленного текста"],
    metaExtra: "Бесплатный конвертер регистра: ВЕРХНИЙ, нижний, заголовки, предложения, camelCase, PascalCase, snake_case и kebab-case с копированием в один клик.",
  },
};

const loremContent: Content = {
  en: {
    intro:
      "Generate placeholder “lorem ipsum” text for mockups and layouts — choose paragraphs, sentences or words, and how many. Copy it with one click. Free, no sign-up.",
    benefits: ["Paragraphs, sentences or words", "Pick exactly how many", "Classic “Lorem ipsum…” start option", "One-click copy", "Free — no sign-up"],
    steps: ["Choose the unit and amount.", "Generate the text.", "Copy it.", "Drop it into your design."],
    faq: [
      { q: "What is lorem ipsum?", a: "Scrambled Latin-like placeholder text used in design and publishing to fill a layout without meaningful words distracting from the visuals." },
      { q: "Why use placeholder text?", a: "It lets you judge spacing, typography and layout before the real copy is ready, without readers focusing on the words." },
      { q: "Is it free?", a: "Yes, completely free and generated in your browser." },
      {
        q: "Can I use lorem ipsum in a live site?",
        a: "It is for drafts. Replace it with real text before publishing: placeholder text confuses readers and search engines and is easy to leave behind.",
      },
      {
        q: "Is the text real Latin?",
        a: "It is scrambled, based on a passage by Cicero, so it has the shape of Latin without meaningful sentences. That is exactly why it does not distract from the layout.",
      },
    ],
    useCases: ["UI and web mockups", "Print and layout drafts", "Typography testing", "Filling a template"],
    metaExtra: "Free lorem ipsum generator for mockups and layouts: choose paragraphs, sentences or words, set the exact number and copy the placeholder text.",
  },
  ru: {
    intro:
      "Генерируйте текст-заглушку «lorem ipsum» для макетов и вёрстки — выберите абзацы, предложения или слова и их количество. Копируйте в один клик. Бесплатно, без регистрации.",
    benefits: ["Абзацы, предложения или слова", "Точное количество", "Опция начать с «Lorem ipsum…»", "Копирование в один клик", "Бесплатно — без регистрации"],
    steps: ["Выберите единицу и количество.", "Сгенерируйте текст.", "Скопируйте.", "Вставьте в макет."],
    faq: [
      { q: "Что такое lorem ipsum?", a: "Псевдолатинский текст-заглушка, которым в дизайне и вёрстке заполняют макет, чтобы осмысленные слова не отвлекали от оформления." },
      { q: "Зачем нужен текст-заглушка?", a: "Он позволяет оценить отступы, типографику и вёрстку до готовности реального текста, не отвлекая на содержание." },
      { q: "Это бесплатно?", a: "Да, полностью бесплатно и генерируется в браузере." },
      {
        q: "Можно ли оставить lorem ipsum на рабочем сайте?",
        a: "Это текст для черновиков. Замените его настоящим до публикации: заглушка путает читателей и поисковики, и её легко забыть.",
      },
      {
        q: "Это настоящая латынь?",
        a: "Это искажённый фрагмент текста Цицерона: форма латыни без осмысленных фраз. Именно поэтому он не отвлекает от макета.",
      },
    ],
    useCases: ["Макеты UI и сайтов", "Черновики печати и вёрстки", "Тесты типографики", "Заполнение шаблона"],
    metaExtra: "Бесплатный генератор Lorem Ipsum для макетов: абзацы, предложения или слова в нужном количестве, классическое начало и копирование в один клик.",
  },
};

const imageSizeContent: Content = {
  en: {
    intro:
      "Check any image's exact dimensions, file size and format in seconds — just pick a file. Everything is read locally in your browser, so your image is never uploaded anywhere. Free, no sign-up.",
    benefits: ["Exact width and height in pixels", "File size and image format", "Aspect ratio and megapixels", "Works with JPG, PNG, WebP, GIF, SVG…", "Read in your browser — nothing uploaded"],
    steps: ["Choose an image file.", "See its dimensions and size.", "Read the format and aspect ratio.", "Pick another anytime."],
    faq: [
      { q: "Is my image uploaded?", a: "No. The file is read locally in your browser to measure it; it never leaves your device or reaches a server." },
      { q: "How do I check an image's dimensions?", a: "Pick the file here and the checker reports its width and height in pixels, along with the file size, format, aspect ratio and megapixels." },
      { q: "What formats work?", a: "Any image your browser can display — JPG, PNG, WebP, GIF, SVG, AVIF and more." },
      {
        q: "Why does the page need a certain image size?",
        a: "Platforms and print layouts often state minimum dimensions. Compare the reported width and height with the requirement rather than the file size, which depends on format and compression.",
      },
      {
        q: "What is the difference between pixels and megapixels?",
        a: "Pixels are the width and height; megapixels are their product divided by one million, which describes the total amount of detail.",
      },
    ],
    useCases: ["Checking upload size limits", "Prepping images for the web", "Verifying photo dimensions", "Design and print prep"],
    metaExtra: "Free image size checker: pick a JPG, PNG, WebP, GIF or SVG to see pixel dimensions, file size, format, aspect ratio and megapixels without uploading.",
  },
  ru: {
    intro:
      "Узнайте точные размеры, вес и формат любого изображения за секунды — просто выберите файл. Всё читается локально в браузере, изображение никуда не загружается. Бесплатно, без регистрации.",
    benefits: ["Точная ширина и высота в пикселях", "Вес файла и формат", "Соотношение сторон и мегапиксели", "JPG, PNG, WebP, GIF, SVG…", "Читается в браузере — ничего не загружается"],
    steps: ["Выберите файл изображения.", "Смотрите размеры и вес.", "Формат и соотношение сторон.", "Выбирайте другое в любой момент."],
    faq: [
      { q: "Моё изображение загружается?", a: "Нет. Файл читается локально в браузере для измерения; он не покидает устройство и не уходит на сервер." },
      { q: "Как проверить размеры изображения?", a: "Выберите файл — инструмент покажет ширину и высоту в пикселях, а также вес, формат, соотношение сторон и мегапиксели." },
      { q: "Какие форматы работают?", a: "Любые, которые показывает браузер — JPG, PNG, WebP, GIF, SVG, AVIF и другие." },
      {
        q: "Зачем нужен определённый размер изображения?",
        a: "Площадки и макеты часто задают минимальные размеры. Сверяйте ширину и высоту, а не вес файла: он зависит от формата и сжатия.",
      },
      {
        q: "Чем отличаются пиксели и мегапиксели?",
        a: "Пиксели — это ширина и высота, а мегапиксели — их произведение, делённое на миллион, то есть общий объём деталей.",
      },
    ],
    useCases: ["Проверка лимитов загрузки", "Подготовка картинок для веба", "Проверка размеров фото", "Подготовка к печати"],
    metaExtra: "Бесплатная проверка изображения: выберите JPG, PNG, WebP, GIF или SVG и узнайте размеры в пикселях, вес, формат, пропорции и мегапиксели без загрузки.",
  },
};

const cssGradientContent: Content = {
  en: {
    intro:
      "Build a CSS gradient visually — pick two colours, choose linear or radial, set the angle, and copy the ready CSS. The preview updates as you go. Free, no sign-up.",
    benefits: ["Linear and radial gradients", "Two colours and an angle", "Live preview", "Copy the CSS with one click", "Free — no sign-up"],
    steps: ["Pick your two colours.", "Choose linear or radial and the angle.", "Watch the live preview.", "Copy the CSS."],
    faq: [
      { q: "How do I make a CSS gradient?", a: "Use the background property with linear-gradient() or radial-gradient(), passing the direction and your colour stops. This tool writes it for you." },
      { q: "What's the difference between linear and radial?", a: "A linear gradient blends colours along a straight line at the angle you set; a radial gradient blends outward from the centre in a circle." },
      { q: "Is it free?", a: "Yes, completely free and runs in your browser." },
      {
        q: "Do gradients work in all browsers?",
        a: "linear-gradient and radial-gradient are supported by current browsers without prefixes. Add a solid background colour before the gradient as a fallback for very old ones.",
      },
      {
        q: "How do I keep text readable over a gradient?",
        a: "Check the contrast against the lightest and darkest parts, not only the middle. A semi-transparent overlay behind the text often solves it.",
      },
    ],
    useCases: ["Backgrounds and buttons", "Hero sections and cards", "Design prototyping", "Learning CSS gradients"],
    metaExtra: "Free CSS gradient generator: pick two colours, linear or radial type and an angle, watch the live preview and copy the ready background CSS.",
  },
  ru: {
    intro:
      "Соберите CSS-градиент визуально — выберите два цвета, линейный или радиальный тип, задайте угол и скопируйте готовый CSS. Превью обновляется на лету. Бесплатно, без регистрации.",
    benefits: ["Линейные и радиальные градиенты", "Два цвета и угол", "Живое превью", "Копирование CSS в один клик", "Бесплатно — без регистрации"],
    steps: ["Выберите два цвета.", "Тип (линейный/радиальный) и угол.", "Смотрите живое превью.", "Скопируйте CSS."],
    faq: [
      { q: "Как сделать CSS-градиент?", a: "Свойство background с linear-gradient() или radial-gradient(), указав направление и цветовые точки. Инструмент пишет это за вас." },
      { q: "Чем линейный отличается от радиального?", a: "Линейный смешивает цвета вдоль прямой под заданным углом; радиальный — от центра наружу по кругу." },
      { q: "Это бесплатно?", a: "Да, полностью бесплатно и работает в браузере." },
      {
        q: "Поддерживаются ли градиенты во всех браузерах?",
        a: "linear-gradient и radial-gradient поддерживаются современными браузерами без префиксов. Для очень старых задайте перед градиентом сплошной цвет фона.",
      },
      {
        q: "Как сохранить читаемость текста на градиенте?",
        a: "Проверяйте контраст на самой светлой и самой тёмной частях, а не только в середине. Часто помогает полупрозрачная подложка под текстом.",
      },
    ],
    useCases: ["Фоны и кнопки", "Hero-секции и карточки", "Прототипирование дизайна", "Изучение CSS-градиентов"],
    metaExtra: "Бесплатный генератор CSS-градиентов: два цвета, линейный или радиальный тип и угол, живое превью и готовый CSS, который копируется в один клик.",
  },
};

const imageFileSizeContent: Content = {
  en: {
    intro:
      "Work out how big an image file will be from its dimensions and colour depth. The raw (uncompressed) size is simply pixels × colour depth — this calculator does it for you, plus a rough JPEG estimate. Free, no sign-up.",
    benefits: ["Uncompressed (raw) file size", "Any width, height and colour depth", "Megapixels and a JPEG estimate", "Instant — updates as you type", "Free — no sign-up"],
    steps: ["Enter the width and height.", "Pick the colour depth.", "Read the raw size and megapixels.", "Use the JPEG estimate as a guide."],
    faq: [
      { q: "How do you calculate an image's file size?", a: "Raw size = width × height × colour depth (in bytes). A 1920×1080 image at 24-bit is 1920 × 1080 × 3 ≈ 5.9 MB uncompressed." },
      { q: "Why is my real JPG so much smaller?", a: "JPG, PNG and WebP compress the image, often 5–20× smaller than the raw size. The exact figure depends on the content and quality setting." },
      { q: "What colour depth should I pick?", a: "24-bit (RGB) for most photos, 32-bit (RGBA) when there's transparency, 8-bit for grayscale or indexed images." },
      {
        q: "What affects the real file size besides dimensions?",
        a: "Format, compression level, colour depth and the content itself: flat graphics compress far better than noisy photos.",
      },
      {
        q: "Why do I need the uncompressed size?",
        a: "It is close to the memory an image takes when decoded, which matters for performance on phones even when the download is small.",
      },
    ],
    useCases: ["Estimating storage and bandwidth", "Checking upload limits before exporting", "Comparing formats and resolutions", "Learning how image size works"],
    metaExtra: "Free image file size calculator: enter width, height and colour depth to get the uncompressed size, megapixels and a rough estimate of the JPEG weight.",
  },
  ru: {
    intro:
      "Посчитайте, сколько будет весить файл изображения, по его размерам и глубине цвета. Вес без сжатия — это просто пиксели × глубина цвета; калькулятор делает это за вас плюс грубая оценка JPEG. Бесплатно, без регистрации.",
    benefits: ["Вес файла без сжатия (raw)", "Любые ширина, высота и глубина цвета", "Мегапиксели и оценка JPEG", "Мгновенно — пересчёт на лету", "Бесплатно — без регистрации"],
    steps: ["Введите ширину и высоту.", "Выберите глубину цвета.", "Смотрите вес без сжатия и мегапиксели.", "Оценку JPEG используйте как ориентир."],
    faq: [
      { q: "Как посчитать вес изображения?", a: "Вес без сжатия = ширина × высота × глубина цвета (в байтах). Картинка 1920×1080 при 24 битах — это 1920 × 1080 × 3 ≈ 5,9 МБ без сжатия." },
      { q: "Почему реальный JPG намного меньше?", a: "JPG, PNG и WebP сжимают изображение, часто в 5–20 раз меньше raw. Точная цифра зависит от содержимого и качества." },
      { q: "Какую глубину цвета выбрать?", a: "24 бита (RGB) для большинства фото, 32 бита (RGBA) при прозрачности, 8 бит для оттенков серого или индексированных." },
      {
        q: "Что влияет на реальный вес кроме размеров?",
        a: "Формат, степень сжатия, глубина цвета и само содержимое: плоская графика сжимается гораздо лучше шумных фотографий.",
      },
      {
        q: "Зачем нужен размер без сжатия?",
        a: "Он близок к объёму памяти, который занимает раскодированная картинка, и это важно для телефонов, даже если скачивается файл маленький.",
      },
    ],
    useCases: ["Оценка хранения и трафика", "Проверка лимитов перед экспортом", "Сравнение форматов и разрешений", "Понимание веса изображений"],
    metaExtra: "Бесплатный калькулятор веса изображения: ширина, высота и глубина цвета дают размер без сжатия, мегапиксели и примерную оценку веса файла в JPEG.",
  },
};

const aspectRatioContent: Content = {
  en: {
    intro:
      "Resize an image or video while keeping its proportions. Set the aspect ratio — like 16:9 — then enter a new width to get the matching height, or a new height to get the width. Nothing stretches or squashes. Free, no sign-up.",
    benefits: ["Keep the exact aspect ratio", "Width → height and height → width", "Simplified ratio (e.g. 16:9)", "Any ratio and any size", "Free — updates as you type"],
    steps: ["Set the ratio width and height.", "See the simplified ratio.", "Enter a new width for the height.", "Or a new height for the width."],
    faq: [
      { q: "What is an aspect ratio?", a: "The proportional relationship between width and height, written width:height — for example 16:9, 4:3 or 1:1. Keeping it fixed stops an image from stretching." },
      { q: "How do I resize keeping the ratio?", a: "Enter your ratio, then a new width — the calculator returns the height that preserves it (new height = new width × ratio height ÷ ratio width)." },
      { q: "Is it free?", a: "Yes, completely free and runs in your browser." },
      {
        q: "How do I find the ratio of an image?",
        a: "Divide the width and height by their greatest common divisor: 1920 × 1080 becomes 16:9. The calculator shows the simplified ratio for you.",
      },
      {
        q: "What if my sizes do not reduce neatly?",
        a: "Some sizes give an odd-looking ratio, for example after cropping. Keep the exact numbers if pixel accuracy matters, or crop to a standard ratio first.",
      },
    ],
    useCases: ["Resizing images and thumbnails", "Video and screen resolutions", "Cropping to a target ratio", "Responsive design sizing"],
    metaExtra: "Free aspect ratio calculator: set 16:9, 4:3 or any ratio, enter a new width or height and get the matching side so images and video do not stretch.",
  },
  ru: {
    intro:
      "Меняйте размер изображения или видео с сохранением пропорций. Задайте соотношение — например 16:9 — затем введите новую ширину, чтобы получить высоту, или новую высоту для ширины. Ничего не растягивается. Бесплатно, без регистрации.",
    benefits: ["Сохраняет точное соотношение сторон", "Ширина → высота и высота → ширина", "Упрощённое соотношение (напр. 16:9)", "Любое соотношение и размер", "Бесплатно — пересчёт на лету"],
    steps: ["Задайте ширину и высоту соотношения.", "Смотрите упрощённое соотношение.", "Введите новую ширину — получите высоту.", "Или новую высоту — получите ширину."],
    faq: [
      { q: "Что такое соотношение сторон?", a: "Пропорция ширины к высоте, записывается ширина:высота — например 16:9, 4:3 или 1:1. Сохранение соотношения не даёт изображению растянуться." },
      { q: "Как изменить размер, сохранив пропорции?", a: "Введите соотношение, затем новую ширину — калькулятор вернёт высоту, сохраняющую пропорцию (новая высота = новая ширина × высота соотношения ÷ ширина соотношения)." },
      { q: "Это бесплатно?", a: "Да, полностью бесплатно и работает в браузере." },
      {
        q: "Как узнать соотношение сторон изображения?",
        a: "Разделите ширину и высоту на их наибольший общий делитель: 1920 × 1080 даёт 16:9. Калькулятор показывает сокращённое отношение.",
      },
      {
        q: "Что если размеры не сокращаются красиво?",
        a: "Бывает странное отношение, например после обрезки. Если важна точность до пикселя, оставьте числа как есть или сначала обрежьте под стандартное соотношение.",
      },
    ],
    useCases: ["Ресайз картинок и превью", "Разрешения видео и экранов", "Кадрирование под нужное соотношение", "Размеры в адаптивной вёрстке"],
    metaExtra: "Бесплатный калькулятор пропорций: задайте 16:9, 4:3 или своё соотношение, введите ширину или высоту и получите вторую сторону без искажений.",
  },
};

const breakEvenContent: Content = {
  en: {
    intro:
      "Find your break-even point — the number of units and the revenue at which sales cover all your costs and you start making a profit. Enter your fixed costs, price per unit and variable cost per unit; the calculator shows the break-even and draws the revenue-vs-cost chart. Free, no sign-up.",
    benefits: ["Break-even in units and revenue", "Contribution margin per unit", "A revenue vs total-cost chart", "Any prices and costs", "Free — updates as you type"],
    steps: ["Enter your fixed costs.", "Enter the price and variable cost per unit.", "Read the break-even units and revenue.", "See where the lines cross on the chart."],
    faq: [
      { q: "How do you calculate break-even?", a: "Break-even units = fixed costs ÷ (price − variable cost per unit). The bit in brackets is the contribution margin — what each sale adds toward covering your fixed costs." },
      { q: "What is the contribution margin?", a: "The price of one unit minus its variable cost. It's how much each sale contributes to fixed costs and, after break-even, to profit." },
      { q: "Why is there no break-even?", a: "If the price is at or below the variable cost per unit, every sale loses money, so you never break even. Raise the price or cut the variable cost." },
      {
        q: "Which costs are fixed and which are variable?",
        a: "Fixed costs do not change with volume within a period, such as rent or subscriptions. Variable costs appear with each unit: materials, packaging, fees and delivery.",
      },
      {
        q: "What does the break-even point not tell me?",
        a: "It shows the volume where profit is zero, not whether that volume is realistic. Compare it with the demand you can expect and leave room for a lower price or higher costs.",
      },
    ],
    useCases: ["Pricing a product or service", "Planning a launch or campaign", "Deciding a sales target", "Checking if a business idea works"],
    metaExtra: "Free break-even calculator: fixed costs, price and variable cost per unit give the break-even units and revenue, margin per unit and a revenue chart.",
  },
  ru: {
    intro:
      "Найдите точку безубыточности — сколько единиц и выручки нужно, чтобы продажи покрыли все затраты и вы вышли в плюс. Введите постоянные затраты, цену и переменные затраты на единицу; калькулятор покажет безубыточность и построит график выручки и затрат. Бесплатно, без регистрации.",
    benefits: ["Безубыточность в штуках и деньгах", "Маржинальная прибыль на единицу", "График выручки и общих затрат", "Любые цены и затраты", "Бесплатно — пересчёт на лету"],
    steps: ["Введите постоянные затраты.", "Цену и переменные затраты на единицу.", "Смотрите точку безубыточности в штуках и деньгах.", "Где пересекаются линии на графике."],
    faq: [
      { q: "Как посчитать точку безубыточности?", a: "Точка безубыточности (шт.) = постоянные затраты ÷ (цена − переменные затраты на единицу). В скобках — маржинальная прибыль: сколько каждая продажа добавляет на покрытие постоянных затрат." },
      { q: "Что такое маржинальная прибыль?", a: "Цена единицы минус её переменные затраты. Это сколько каждая продажа даёт на постоянные затраты, а после безубыточности — в прибыль." },
      { q: "Почему нет точки безубыточности?", a: "Если цена не выше переменных затрат на единицу, каждая продажа убыточна, и безубыточности не будет. Поднимите цену или снизьте переменные затраты." },
      {
        q: "Какие расходы постоянные, а какие переменные?",
        a: "Постоянные в пределах периода не зависят от объёма: аренда, подписки. Переменные появляются с каждой единицей: материалы, упаковка, комиссии и доставка.",
      },
      {
        q: "О чём не говорит точка безубыточности?",
        a: "Она показывает объём, при котором прибыль равна нулю, но не то, реален ли этот объём. Сравните его с ожидаемым спросом и заложите запас на снижение цены и рост расходов.",
      },
    ],
    useCases: ["Ценообразование товара или услуги", "Планирование запуска или акции", "Постановка цели по продажам", "Проверка бизнес-идеи"],
    metaExtra: "Бесплатный калькулятор безубыточности с графиком — штуки и выручка для выхода в ноль из постоянных, цены и переменных затрат.",
  },
};

const pwdStrengthContent: Content = {
  en: {
    intro:
      "Check how strong a password is before you rely on it. Type or paste it and see the estimated entropy in bits, a rough crack time, and which character types it uses. Everything runs in your browser — the password is never sent anywhere. Free, no sign-up.",
    benefits: ["Entropy estimate in bits", "Rough time-to-crack", "Character sets used (a–z, A–Z, 0–9, symbols)", "Live strength meter", "Runs in your browser — nothing uploaded"],
    steps: ["Type or paste your password.", "Read the strength and entropy.", "See the estimated crack time.", "Add length or symbols to improve it."],
    faq: [
      { q: "What makes a password strong?", a: "Length and randomness, far more than symbols. Every extra character multiplies the possibilities; a long random password beats a short 'complex' one. Aim for 16+ characters." },
      { q: "How is the strength estimated?", a: "From entropy: the character-set size and the length give an estimate in bits of how unpredictable the password is. It's a guide — a real attacker's dictionaries and patterns can do better against invented passwords." },
      { q: "Is my password sent anywhere?", a: "No. Everything is computed locally in your browser; the password never leaves your device." },
      {
        q: "Why does a long password score higher than a short complex one?",
        a: "Each extra character multiplies the number of possible combinations, so length usually adds more strength than swapping one letter for a symbol.",
      },
      {
        q: "Is a high score a guarantee?",
        a: "No. The estimate assumes random characters. A password that is long but made of names, dates or common phrases can be guessed far faster than shown.",
      },
    ],
    useCases: ["Checking a password before using it", "Teaching good password habits", "Comparing two passwords", "Deciding if a password needs replacing"],
    metaExtra: "Free password strength checker: entropy in bits, a rough crack time and the character types used. The password is checked in your browser and not sent.",
  },
  ru: {
    intro:
      "Проверьте надёжность пароля, прежде чем на него полагаться. Введите или вставьте его — увидите оценку энтропии в битах, примерное время взлома и какие типы символов используются. Всё считается в браузере, пароль никуда не отправляется. Бесплатно, без регистрации.",
    benefits: ["Оценка энтропии в битах", "Примерное время взлома", "Наборы символов (a–z, A–Z, 0–9, символы)", "Живой индикатор надёжности", "Работает в браузере — ничего не загружается"],
    steps: ["Введите или вставьте пароль.", "Смотрите надёжность и энтропию.", "Оцените примерное время взлома.", "Добавьте длину или символы, чтобы усилить."],
    faq: [
      { q: "Что делает пароль надёжным?", a: "Длина и случайность — гораздо больше, чем символы. Каждый лишний символ умножает число вариантов; длинный случайный пароль лучше короткого «сложного». Цельтесь в 16+ символов." },
      { q: "Как оценивается надёжность?", a: "По энтропии: размер набора символов и длина дают оценку в битах, насколько пароль непредсказуем. Это ориентир — словари и шаблоны атакующего справятся лучше против придуманных паролей." },
      { q: "Мой пароль куда-то отправляется?", a: "Нет. Всё считается локально в браузере; пароль не покидает устройство." },
      {
        q: "Почему длинный пароль оценивается выше короткого сложного?",
        a: "Каждый новый символ умножает число комбинаций, поэтому длина обычно даёт больше стойкости, чем замена буквы на знак.",
      },
      {
        q: "Гарантирует ли высокая оценка защиту?",
        a: "Нет. Оценка предполагает случайные символы. Длинный пароль из имён, дат или популярных фраз подбирается гораздо быстрее, чем показано.",
      },
    ],
    useCases: ["Проверка пароля перед использованием", "Обучение хорошим привычкам", "Сравнение двух паролей", "Решение, пора ли менять пароль"],
    metaExtra: "Бесплатная проверка надёжности пароля: энтропия в битах, примерное время взлома и использованные типы символов. Пароль не отправляется на сервер.",
  },
};

const jsonCsvContent: Content = {
  en: {
    intro:
      "Convert data between JSON and CSV in seconds — paste a JSON array of objects to get a CSV table, or paste CSV to get JSON. Everything runs in your browser; nothing is uploaded. Free, no sign-up.",
    benefits: ["JSON → CSV and CSV → JSON", "Handles quoted fields and commas (RFC 4180)", "Works with any array of objects", "Copy the result in one click", "Runs in your browser — nothing uploaded"],
    steps: ["Choose a direction (JSON→CSV or CSV→JSON).", "Paste your data.", "See the converted output.", "Copy it."],
    faq: [
      { q: "How do I convert JSON to CSV?", a: "Paste a JSON array of objects — each object becomes a row and the keys become the header columns. Nested values are kept as JSON text in the cell." },
      { q: "How do I convert CSV to JSON?", a: "Switch to CSV → JSON and paste your CSV with a header row; each row becomes an object keyed by the headers. Quoted fields with commas or newlines are handled." },
      { q: "Is my data uploaded?", a: "No. The conversion runs entirely in your browser; your data never leaves your device." },
      {
        q: "How are nested objects handled in CSV?",
        a: "CSV is flat, so nested objects and arrays have no natural columns. Flatten the data first or expect them as JSON text inside a cell.",
      },
      {
        q: "Why does Excel show Cyrillic as garbage?",
        a: "Excel may guess the wrong encoding when you open a CSV directly. Import it through the data menu and choose UTF-8.",
      },
    ],
    useCases: ["Exporting API data to a spreadsheet", "Importing a spreadsheet into code", "Quick data reshaping", "Cleaning up exports"],
    metaExtra: "Free JSON to CSV converter that also turns CSV back into JSON, handles quoted fields and commas per RFC 4180 and runs entirely in your browser.",
  },
  ru: {
    intro:
      "Конвертируйте данные между JSON и CSV за секунды — вставьте массив JSON-объектов, чтобы получить таблицу CSV, или вставьте CSV, чтобы получить JSON. Всё в браузере, ничего не загружается. Бесплатно, без регистрации.",
    benefits: ["JSON → CSV и CSV → JSON", "Кавычки и запятые в полях (RFC 4180)", "Любой массив объектов", "Копирование результата в один клик", "Работает в браузере — ничего не загружается"],
    steps: ["Выберите направление (JSON→CSV или CSV→JSON).", "Вставьте данные.", "Смотрите результат конвертации.", "Скопируйте."],
    faq: [
      { q: "Как конвертировать JSON в CSV?", a: "Вставьте массив JSON-объектов — каждый объект станет строкой, а ключи — колонками заголовка. Вложенные значения остаются как JSON-текст в ячейке." },
      { q: "Как конвертировать CSV в JSON?", a: "Переключитесь на CSV → JSON и вставьте CSV со строкой заголовков; каждая строка станет объектом с ключами из заголовков. Поля в кавычках с запятыми и переносами обрабатываются." },
      { q: "Мои данные загружаются?", a: "Нет. Конвертация полностью в браузере; данные не покидают устройство." },
      {
        q: "Как обрабатываются вложенные объекты в CSV?",
        a: "CSV плоский, поэтому для вложенных объектов и массивов нет естественных колонок. Сначала разверните данные или ожидайте их в ячейке в виде JSON.",
      },
      {
        q: "Почему Excel показывает кириллицу кракозябрами?",
        a: "При прямом открытии CSV Excel может неверно определить кодировку. Импортируйте файл через меню данных и выберите UTF-8.",
      },
    ],
    useCases: ["Экспорт данных API в таблицу", "Импорт таблицы в код", "Быстрое переформатирование данных", "Чистка экспортов"],
    metaExtra: "Бесплатный конвертер JSON в CSV (и CSV в JSON) — переформатирование данных в браузере, кавычки RFC 4180, копирование в клик.",
  },
};

const wifiQrContent: Content = {
  en: {
    intro:
      "Create a Wi-Fi QR code that lets anyone join your network by scanning it with a phone camera — no reading out or typing the password. Enter your network name and password, pick your security type, and download the code. Everything runs in your browser; your Wi-Fi details are never uploaded.",
    benefits: ["Guests connect by scanning — no typing", "WPA/WPA2/WPA3, WEP or open networks", "Works with the built-in iPhone and Android camera", "Download as PNG or SVG to print or share", "Runs in your browser — your password stays on your device"],
    steps: ["Enter your Wi-Fi network name (SSID).", "Type the password and choose the security type.", "Download the QR code as PNG or SVG.", "Print it or put it where guests can scan it."],
    faq: [
      { q: "How do I connect by scanning a Wi-Fi QR code?", a: "Open the camera app on an iPhone (iOS 11+) or a recent Android phone and point it at the code. A prompt to join the network appears — tap it. No separate app is needed." },
      { q: "Which security type should I choose?", a: "Almost all modern routers use WPA (this also covers WPA2 and WPA3). Choose WEP only for very old networks, or “No password” for an open network." },
      { q: "Is my Wi-Fi password safe?", a: "Yes. The QR code is generated entirely in your browser and your network name and password are never sent anywhere." },
      { q: "Can I use this for a hidden network?", a: "Yes — tick “Hidden network” and the code will include the flag phones need to find and join a non-broadcast SSID." },
      {
        q: "What if the QR code does not connect?",
        a: "Check the network name and password exactly, including capitals, and that the security type matches the router. Special characters are common causes of typos.",
      },
    ],
    useCases: ["A scannable Wi-Fi card for guests at home", "Café, salon or office guest Wi-Fi on a poster", "Airbnb or rental welcome sheet", "Event or meeting-room network access"],
    metaExtra: "Free Wi-Fi QR code generator — let guests scan to connect, no typing. WPA/WPA2/WPA3, hidden networks, PNG/SVG download, all in your browser.",
  },
  ru: {
    intro:
      "Создайте Wi-Fi QR-код, чтобы любой мог подключиться к сети, наведя камеру телефона, — не диктуя и не вводя пароль вручную. Укажите имя сети и пароль, выберите тип защиты и скачайте код. Всё работает в браузере; данные вашего Wi-Fi никуда не загружаются.",
    benefits: ["Гости подключаются сканированием — без ввода", "WPA/WPA2/WPA3, WEP или открытые сети", "Работает со встроенной камерой iPhone и Android", "Скачивание в PNG или SVG для печати", "Работает в браузере — пароль остаётся на вашем устройстве"],
    steps: ["Введите имя сети Wi-Fi (SSID).", "Укажите пароль и выберите тип защиты.", "Скачайте QR-код в PNG или SVG.", "Распечатайте или разместите там, где гости смогут отсканировать."],
    faq: [
      { q: "Как подключиться, отсканировав Wi-Fi QR-код?", a: "Откройте приложение «Камера» на iPhone (iOS 11+) или современном Android и наведите на код. Появится предложение подключиться к сети — нажмите на него. Отдельное приложение не нужно." },
      { q: "Какой тип защиты выбрать?", a: "Почти все современные роутеры используют WPA (это покрывает и WPA2, и WPA3). WEP выбирайте только для очень старых сетей, а «Без пароля» — для открытой сети." },
      { q: "Безопасен ли мой пароль от Wi-Fi?", a: "Да. QR-код генерируется полностью в браузере, имя сети и пароль никуда не отправляются." },
      { q: "Можно ли использовать для скрытой сети?", a: "Да — отметьте «Скрытая сеть», и код будет содержать флаг, который нужен телефонам, чтобы найти и подключиться к сети со скрытым SSID." },
      {
        q: "Что если по QR не подключается?",
        a: "Проверьте имя сети и пароль с учётом регистра и совпадает ли тип защиты с настройками роутера. Частая причина — опечатка в спецсимволах.",
      },
    ],
    useCases: ["Карточка Wi-Fi для гостей дома", "Гостевой Wi-Fi кафе, салона или офиса на постере", "Лист-приветствие для Airbnb или аренды", "Доступ к сети на мероприятии или в переговорной"],
    metaExtra: "Бесплатный генератор Wi-Fi QR-кода — гости сканируют и подключаются без ввода. WPA/WPA2/WPA3, скрытые сети, скачивание PNG/SVG, всё в браузере.",
  },
};

const marginVatContent: Content = {
  en: {
    intro:
      "Figure out your real profit margin when the cost and selling price both include VAT. VAT is pass-through money — you collect it and hand it to the tax office, so it isn't profit. This calculator strips VAT out of both numbers first, then shows the margin, markup and net profit on the ex-VAT amounts, plus the VAT you owe. Everything runs in your browser.",
    benefits: ["Correct margin on VAT-inclusive prices", "Any VAT rate (12%, 20%, …)", "Shows ex-VAT cost and price", "Shows VAT payable on the value you added", "Share the result with a link"],
    steps: ["Enter your cost and selling price.", "Set your VAT rate and whether the prices include VAT.", "Read the margin, markup and net profit.", "Check the VAT you'll owe."],
    faq: [
      { q: "Why is margin calculated without VAT?", a: "VAT is not your money — you collect it on the sale and remit it to the tax office, and you reclaim the VAT you paid on the cost. Real profit is the difference between the ex-VAT price and the ex-VAT cost, so margin is figured on those." },
      { q: "How do I remove VAT from a price?", a: "Divide by 1 plus the rate. At 20%, the ex-VAT amount is price ÷ 1.20; at 12% it's price ÷ 1.12. This tool does it for both the cost and the price automatically." },
      { q: "What does 'VAT payable' mean here?", a: "It's the VAT on the value you added — the VAT charged on the sale minus the VAT you already paid on the cost. That's the amount that goes to the tax office." },
      { q: "My prices don't include VAT — can I still use this?", a: "Yes. Untick “Prices include VAT” and the cost and price are treated as net figures; the tool then shows the VAT that would be added on top." },
      {
        q: "How do I compare margins across different VAT rates?",
        a: "Remove VAT from both the price and the cost first, then compute the margin on the net figures. That way goods with different rates are compared on the same basis.",
      },
    ],
    useCases: ["Pricing goods that are quoted VAT-inclusive", "Checking whether a marketplace price is actually profitable", "Explaining to a client why the margin isn't the markup", "Setting a price to hit a target margin"],
    metaExtra: "Free margin-with-VAT calculator — the real profit margin when prices include VAT, with markup, ex-VAT amounts and VAT payable. Runs in your browser.",
  },
  ru: {
    intro:
      "Посчитайте настоящую маржу, когда себестоимость и цена продажи указаны с НДС. НДС — транзитные деньги: вы собираете его с покупателя и отдаёте налоговой, поэтому прибылью он не является. Калькулятор сначала вычитает НДС из обеих сумм, а затем показывает маржу, наценку и чистую прибыль на суммах без НДС, плюс НДС к уплате. Всё работает в браузере.",
    benefits: ["Правильная маржа на ценах с НДС", "Любая ставка (12%, 20%, …)", "Показывает себестоимость и цену без НДС", "Показывает НДС к уплате с добавленной стоимости", "Ссылка для передачи результата"],
    steps: ["Введите себестоимость и цену продажи.", "Задайте ставку НДС и отметьте, включён ли НДС в цены.", "Смотрите маржу, наценку и чистую прибыль.", "Проверьте НДС к уплате."],
    faq: [
      { q: "Почему маржа считается без НДС?", a: "НДС — не ваши деньги: вы собираете его с продажи и перечисляете в налоговую, а НДС, уплаченный при закупке, принимаете к вычету. Реальная прибыль — это разница между ценой без НДС и себестоимостью без НДС, поэтому маржа считается на них." },
      { q: "Как вычесть НДС из цены?", a: "Разделите на единицу плюс ставка. При 20% сумма без НДС = цена ÷ 1,20; при 12% = цена ÷ 1,12. Инструмент делает это и для себестоимости, и для цены автоматически." },
      { q: "Что здесь значит «НДС к уплате»?", a: "Это НДС с добавленной стоимости — НДС, начисленный с продажи, минус НДС, уже уплаченный в себестоимости. Именно эта сумма идёт в налоговую." },
      { q: "Мои цены без НДС — можно ли пользоваться?", a: "Да. Снимите галочку «Цены с НДС», и себестоимость с ценой берутся как суммы без НДС; тогда инструмент покажет НДС, который добавится сверху." },
      {
        q: "Как сравнивать маржу при разных ставках НДС?",
        a: "Сначала уберите НДС и из цены, и из себестоимости, затем считайте маржу по суммам без НДС. Так товары с разными ставками сравниваются одинаково.",
      },
    ],
    useCases: ["Ценообразование товаров с ценами, указанными с НДС", "Проверка, прибыльна ли цена на маркетплейсе", "Объяснить клиенту, почему маржа — не наценка", "Подбор цены под целевую маржу"],
    metaExtra: "Бесплатный калькулятор маржи с НДС — настоящая маржа, когда цены с НДС: наценка, суммы без НДС и НДС к уплате. Работает в браузере.",
  },
};

const mpPayoutContent: Content = {
  en: {
    intro:
      "Work out exactly what a marketplace keeps from a sale and what reaches your payout. Enter the sell price, the category commission, per-order logistics and any other fees, and the calculator shows the commission amount, total deductions, your payout and the effective take rate. Everything runs in your browser.",
    benefits: ["Ozon commission by product type and logistics by volume and cluster (Russia)", "Acquiring, buyout rate and return logistics; break-even price", "See your payout after commission and fees", "Effective take rate as a single percentage", "Works for Ozon, Wildberries, Yandex Market and others", "Any category commission and logistics cost", "Share the result with a link"],
    steps: ["Enter the sell price.", "Add the category commission percentage.", "Add per-order logistics and any other fees.", "Read your payout and effective take rate."],
    faq: [
      { q: "Where do the Ozon figures come from?", a: "From Ozon's own commission and logistics tables, linked on its seller help page. Press \"Fill in Ozon tariffs\", find your product type, pick the scheme, volume and clusters. The logistics figure is the ceiling tariff: Ozon may charge less after its reduction coefficient." },
      { q: "How are returns and buyout rate counted?", a: "To sell one unit you ship 100 ÷ buyout orders. Each order that is not bought is charged forward and back, so logistics per sale = forward + (100 ÷ buyout − 1) × (forward + return). At a 100% buyout it is just the forward cost." },
      { q: "What is the break-even price?", a: "The sell price at which profit is zero: (cost + logistics per sale + other fees) ÷ (1 − commission% − acquiring%)." },
      { q: "What is the marketplace take rate?", a: "It's the share of the sell price the marketplace keeps once commission, logistics and other fees are added up — total deductions ÷ sell price. It's the quickest way to compare how much different platforms or categories cost you." },
      { q: "Is the payout my profit?", a: "No. The payout is what the marketplace pays you before your own cost of goods, advertising and tax. To see actual profit per unit, use the marketplace unit economics calculator." },
      { q: "Which commission percentage should I enter?", a: "Use the current commission for your specific category from your seller dashboard — rates vary widely by category and change over time." },
      { q: "Does this cover Ozon, Wildberries and Yandex Market?", a: "Yes. The maths is the same everywhere — enter that platform's commission and logistics for your category and you'll get its payout and take rate." },
      {
        q: "Why is the payout different from what the marketplace report shows?",
        a: "The calculator uses the commission and per-order costs you enter. Real reports can also include storage, returns, promotions, penalties and payment fees, so compare line by line with your report.",
      },
    ],
    sources: {
      title: "Official sources",
      country: "Country: Russia",
      checked: "checked 29 December 2026",
      links: [{ label: "Ozon: commissions and tariffs (seller help) — commission table in force from 7 October 2026, logistics table from 24 December 2026", url: "https://seller-edu.ozon.ru/commissions-tariffs/legal-information/full-actual-commissions" }],
      note: "Cost, acquiring, buyout and Wildberries or Yandex rates are your own input. Sellers outside Russia should use the tariffs of their own country.",
    },
    useCases: ["Comparing payout across marketplaces", "Checking a category's take rate before listing", "Sanity-checking a payout report", "Deciding whether a platform is worth it"],
    metaExtra: "Free marketplace payout calculator — commission, fees and your real payout with the effective take rate. For Ozon, Wildberries, Yandex Market and more.",
  },
  ru: {
    intro:
      "Посчитайте, сколько маркетплейс удержит с продажи и что дойдёт до вашей выплаты. Введите цену продажи, комиссию категории, логистику на заказ и прочие сборы — калькулятор покажет сумму комиссии, все удержания, вашу выплату и эффективный процент удержания. Всё работает в браузере.",
    benefits: ["Комиссия Ozon по типу товара и логистика по объёму и кластерам (Россия)", "Эквайринг, процент выкупа и обратная логистика; цена безубыточности", "Выплата после комиссии и сборов", "Эффективное удержание одним процентом", "Подходит для Ozon, Wildberries, Яндекс Маркета и других", "Любая комиссия категории и стоимость логистики", "Ссылка для передачи результата"],
    steps: ["Введите цену продажи.", "Добавьте процент комиссии категории.", "Добавьте логистику на заказ и прочие сборы.", "Смотрите выплату и эффективное удержание."],
    faq: [
      { q: "Откуда цифры Ozon?", a: "Из таблиц комиссий и логистики самого Ozon, на них ведёт страница справки продавца. Нажмите «Подставить тарифы Ozon», найдите свой тип товара, выберите схему, объём и кластеры. Логистика — предельный тариф: после коэффициента снижения Ozon может взять меньше." },
      { q: "Как учитываются возвраты и процент выкупа?", a: "Чтобы продать одну единицу, отправляют 100 ÷ процент выкупа заказов. Невыкупленный заказ оплачивается в обе стороны, поэтому логистика на продажу = прямая + (100 ÷ выкуп − 1) × (прямая + обратная). При выкупе 100% это просто прямая логистика." },
      { q: "Что такое цена безубыточности?", a: "Цена, при которой прибыль равна нулю: (себестоимость + логистика на продажу + прочие сборы) ÷ (1 − комиссия% − эквайринг%)." },
      { q: "Что такое эффективное удержание маркетплейса?", a: "Это доля цены продажи, которую маркетплейс оставляет себе после суммы комиссии, логистики и прочих сборов — все удержания ÷ цену продажи. Самый быстрый способ сравнить, во сколько обходятся разные площадки или категории." },
      { q: "Выплата — это моя прибыль?", a: "Нет. Выплата — это то, что маркетплейс переводит вам до вашей себестоимости, рекламы и налога. Чтобы увидеть реальную прибыль с единицы, используйте калькулятор юнит-экономики маркетплейса." },
      { q: "Какой процент комиссии вводить?", a: "Возьмите актуальную комиссию для вашей конкретной категории из кабинета продавца — ставки сильно зависят от категории и меняются со временем." },
      { q: "Подходит ли для Ozon, Wildberries и Яндекс Маркета?", a: "Да. Математика везде одинаковая — введите комиссию и логистику этой площадки для вашей категории и получите её выплату и удержание." },
      {
        q: "Почему выплата отличается от отчёта маркетплейса?",
        a: "Калькулятор берёт введённые вами комиссию и расходы на заказ. В реальном отчёте могут быть ещё хранение, возвраты, акции, штрафы и плата за приём платежей, поэтому сверяйте по строкам.",
      },
    ],
    sources: {
      title: "Официальные источники",
      country: "Страна: Россия",
      checked: "проверено 29 декабря 2026",
      links: [{ label: "Ozon: комиссии и тарифы (справка продавца) — таблица комиссий действует с 07.10.2026, таблица логистики с 24.12.2026", url: "https://seller-edu.ozon.ru/commissions-tariffs/legal-information/full-actual-commissions" }],
      note: "Себестоимость, эквайринг, выкуп и ставки Wildberries и Яндекс Маркета вы вводите сами. Продавцам из других стран нужны тарифы своей страны.",
    },
    useCases: ["Сравнение выплаты по маркетплейсам", "Проверка удержания категории до листинга", "Сверка отчёта о выплате", "Решение, стоит ли выходить на площадку"],
    metaExtra: "Бесплатный калькулятор выплаты маркетплейса — комиссия, сборы и реальная выплата с эффективным удержанием. Для Ozon, Wildberries, Яндекс Маркета и других.",
  },
};

const mpPriceContent: Content = {
  en: {
    intro:
      "Set the price by starting from the profit you want. Enter your cost of goods, the category commission, per-order logistics and the margin you're aiming for, and the calculator returns the sell price that leaves exactly that margin once the marketplace takes its cut. Everything runs in your browser.",
    benefits: ["Ozon commission by product type and logistics by volume and cluster (Russia)", "Acquiring, buyout rate and return logistics; break-even price", "Price backwards from a target margin", "Accounts for commission and per-order logistics", "Warns when a margin is unreachable", "Works for Ozon, Wildberries, Yandex Market and others", "Share the result with a link"],
    steps: ["Enter your cost of goods.", "Add the category commission and logistics per order.", "Set the margin you want.", "Read the sell price to list at."],
    faq: [
      { q: "Where do the Ozon figures come from?", a: "From Ozon's own commission and logistics tables, linked on its seller help page. Press \"Fill in Ozon tariffs\", find your product type, pick the scheme, volume and clusters. The logistics figure is the ceiling tariff: Ozon may charge less after its reduction coefficient." },
      { q: "How are returns and buyout rate counted?", a: "To sell one unit you ship 100 ÷ buyout orders. Each order that is not bought is charged forward and back, so logistics per sale = forward + (100 ÷ buyout − 1) × (forward + return). At a 100% buyout it is just the forward cost." },
      { q: "What is the break-even price?", a: "The sell price at which profit is zero: (cost + logistics per sale + other fees) ÷ (1 − commission% − acquiring%)." },
      { q: "How is the price calculated?", a: "Margin here is profit ÷ sell price. Solving for price gives P = (cost + logistics) ÷ (1 − commission% − margin%). The calculator does this and also shows the resulting profit, commission and markup." },
      { q: "Why does it say the margin isn't reachable?", a: "If the commission plus your target margin add up to 100% or more, there is no finite price that leaves that margin — every extra ruble of price is eaten by the commission and the margin you're demanding. Lower one of them." },
      { q: "Which commission should I enter?", a: "Use the current commission for your category from the marketplace's seller dashboard — rates vary by category and change over time." },
      { q: "Does this include ads and tax?", a: "No — it prices for commission and logistics. To factor in advertising, packaging and tax, model the result in the unit economics calculator." },
      {
        q: "Should I round the price the calculator gives?",
        a: "You can round up to a price your buyers are used to. Rounding down lowers the margin below your target, so recheck the result in the payout calculator if you do.",
      },
    ],
    sources: {
      title: "Official sources",
      country: "Country: Russia",
      checked: "checked 29 December 2026",
      links: [{ label: "Ozon: commissions and tariffs (seller help) — commission table in force from 7 October 2026, logistics table from 24 December 2026", url: "https://seller-edu.ozon.ru/commissions-tariffs/legal-information/full-actual-commissions" }],
      note: "Cost, acquiring, buyout and Wildberries or Yandex rates are your own input. Sellers outside Russia should use the tariffs of their own country.",
    },
    useCases: ["Setting a launch price on a marketplace", "Repricing to protect a target margin", "Checking if a category can hit your margin at all", "Planning a discount floor"],
    metaExtra: "Free marketplace price calculator — the sell price that hits your target margin after commission and logistics. For Ozon, Wildberries, Yandex Market and more.",
  },
  ru: {
    intro:
      "Задайте цену, отталкиваясь от нужной прибыли. Введите себестоимость, комиссию категории, логистику на заказ и целевую маржу — калькулятор вернёт цену продажи, при которой после удержаний маркетплейса остаётся ровно эта маржа. Всё работает в браузере.",
    benefits: ["Комиссия Ozon по типу товара и логистика по объёму и кластерам (Россия)", "Эквайринг, процент выкупа и обратная логистика; цена безубыточности", "Цена от целевой маржи", "Учитывает комиссию и логистику на заказ", "Предупреждает, когда маржа недостижима", "Подходит для Ozon, Wildberries, Яндекс Маркета и других", "Ссылка для передачи результата"],
    steps: ["Введите себестоимость.", "Добавьте комиссию категории и логистику на заказ.", "Задайте нужную маржу.", "Смотрите цену, по которой выставлять товар."],
    faq: [
      { q: "Откуда цифры Ozon?", a: "Из таблиц комиссий и логистики самого Ozon, на них ведёт страница справки продавца. Нажмите «Подставить тарифы Ozon», найдите свой тип товара, выберите схему, объём и кластеры. Логистика — предельный тариф: после коэффициента снижения Ozon может взять меньше." },
      { q: "Как учитываются возвраты и процент выкупа?", a: "Чтобы продать одну единицу, отправляют 100 ÷ процент выкупа заказов. Невыкупленный заказ оплачивается в обе стороны, поэтому логистика на продажу = прямая + (100 ÷ выкуп − 1) × (прямая + обратная). При выкупе 100% это просто прямая логистика." },
      { q: "Что такое цена безубыточности?", a: "Цена, при которой прибыль равна нулю: (себестоимость + логистика на продажу + прочие сборы) ÷ (1 − комиссия% − эквайринг%)." },
      { q: "Как считается цена?", a: "Маржа здесь — прибыль ÷ цену продажи. Решая относительно цены, получаем P = (себестоимость + логистика) ÷ (1 − комиссия% − маржа%). Калькулятор делает это и показывает прибыль, комиссию и наценку." },
      { q: "Почему пишет, что маржа недостижима?", a: "Если комиссия плюс целевая маржа дают 100% и больше, конечной цены с такой маржой не существует — каждый лишний рубль цены съедают комиссия и требуемая маржа. Снизьте что-то одно." },
      { q: "Какую комиссию вводить?", a: "Возьмите актуальную комиссию для вашей категории из кабинета продавца — ставки зависят от категории и меняются со временем." },
      { q: "Учтены ли реклама и налог?", a: "Нет — цена считается под комиссию и логистику. Чтобы заложить рекламу, упаковку и налог, прогоните результат через калькулятор юнит-экономики." },
      {
        q: "Округлять ли цену из калькулятора?",
        a: "Можно округлить вверх до привычной покупателям цены. Округление вниз опускает маржу ниже цели, поэтому в этом случае перепроверьте результат калькулятором выплаты.",
      },
    ],
    sources: {
      title: "Официальные источники",
      country: "Страна: Россия",
      checked: "проверено 29 декабря 2026",
      links: [{ label: "Ozon: комиссии и тарифы (справка продавца) — таблица комиссий действует с 07.10.2026, таблица логистики с 24.12.2026", url: "https://seller-edu.ozon.ru/commissions-tariffs/legal-information/full-actual-commissions" }],
      note: "Себестоимость, эквайринг, выкуп и ставки Wildberries и Яндекс Маркета вы вводите сами. Продавцам из других стран нужны тарифы своей страны.",
    },
    useCases: ["Стартовая цена при выходе на маркетплейс", "Переоценка под защиту целевой маржи", "Проверка, тянет ли категория вашу маржу вообще", "Планирование нижней границы скидки"],
    metaExtra: "Калькулятор цены для Wildberries, Ozon и Яндекс Маркета: по себестоимости, комиссии, логистике и марже. Какую цену ставить. Бесплатно.",
  },
};

const mpCommContent: Content = {
  en: {
    intro:
      "Where to find what Ozon, Wildberries and Yandex Market actually charge sellers. This page links the official tariff page of each marketplace and shows the figures we could read there: Ozon commission for goods up to 300 ₽, and Yandex Market payment acceptance by payout schedule, delivery to the buyer and the special low-price tariff, each with the date we checked. Ozon rates for every product type are built into the payout and price calculators; Wildberries asks for a seller sign-in, so look up your item type there. Then put your rate into a calculator to see the profit per order.",
    benefits: ["Official tariff page of all three marketplaces in one place", "Yandex Market payment, delivery and special-tariff figures with a check date", "Honest about what could not be verified instead of guessing", "One click to the payout, price and unit-economics calculators"],
    steps: ["Open the official page of your marketplace.", "Find your category (Ozon), item type (Wildberries) or placement category (Yandex Market).", "Write down the rate and the date you read it.", "Put the rate into a calculator to price the product."],
    faq: [
      { q: "Where are the commission tables by category?", a: "On the marketplaces' own pages, linked in each block. We removed the category ranges that came from seller blogs because they could not be matched to an official source and contradicted the official Yandex Market page." },
      { q: "Where are the Ozon and Wildberries percentages by category?", a: "Ozon's rates by product type are too many for one table here (about 9,300 types), so they are searchable inside the payout and price calculators. The Wildberries page asks for a seller sign-in, so no Wildberries percentages are shown." },
      { q: "Which Yandex Market fees are shown?", a: "Payment acceptance by payout schedule (1.6%, 2.3%, 2.8%, 3.3%), 0.12 ₽ per distinct SKU, delivery to the buyer at 5% of the price up to 1000 ₽, and the 42% special tariff for items up to 300 ₽ and 5 l valid until 16 January 2027. Source: the official Yandex Market rates pages, read 28 December 2026." },
      { q: "How do I turn a commission into profit?", a: "Put the rate into the marketplace payout, price or unit-economics calculators. They add logistics, storage and your cost of goods to show the real profit per order." },
      {
        q: "Why do commissions differ between categories?",
        a: "Marketplaces set rates per product type and sometimes by sales model, so the same price can give a different payout. Take the rate for your exact item from the official page or your seller account.",
      },
    ],
    sources: {
      title: "Official sources",
      country: "Country: Russia",
      checked: "checked 29 December 2026",
      links: [
        { label: "Ozon: commissions and tariffs (seller help)", url: "https://seller-edu.ozon.ru/commissions-tariffs/legal-information/full-actual-commissions" },
        { label: "Wildberries: commission page (seller sign-in required)", url: "https://seller.wildberries.ru/dynamic-product-categories/commission" },
        { label: "Yandex Market: tariffs (seller help); figures below read on 28 December 2026", url: "https://yandex.ru/support/marketplace/ru/introduction/rates" },
      ],
      note: "Percentages are shown only where they were read on the official page. Rates for other countries are not covered.",
    },
    useCases: ["Finding the right official tariff page quickly", "Checking Yandex Market payment and delivery fees", "Setting a price that survives the commission", "Sanity-checking a payout report"],
    metaExtra: "Official tariff pages of Ozon, Wildberries and Yandex Market sellers, plus verified Yandex Market fees with the check date.",
  },
  ru: {
    intro:
      "Где посмотреть, сколько на самом деле берут с продавцов Ozon, Wildberries и Яндекс Маркет. Здесь собраны ссылки на официальные страницы тарифов каждой площадки и цифры, которые удалось прочитать: комиссия Ozon для товаров до 300 ₽ и сборы Яндекс Маркета — приём платежа по графику выплат, доставка покупателю и специальный тариф для дешёвых товаров, у каждой цифры дата проверки. Ставки Ozon по всем типам товаров встроены в калькуляторы выплаты и цены; Wildberries просит войти в кабинет продавца, поэтому свой предмет смотрите там. Затем подставьте ставку в калькулятор и узнайте прибыль с заказа.",
    benefits: ["Официальные страницы тарифов трёх площадок в одном месте", "Приём платежа, доставка и специальный тариф Яндекс Маркета с датой проверки", "Честно сказано, что проверить не удалось, вместо догадок", "В один клик к калькуляторам выплаты, цены и юнит-экономики"],
    steps: ["Откройте официальную страницу своей площадки.", "Найдите свою категорию (Ozon), предмет (Wildberries) или категорию размещения (Яндекс Маркет).", "Запишите ставку и дату, когда вы её прочитали.", "Подставьте ставку в калькулятор, чтобы посчитать цену товара."],
    faq: [
      { q: "Где таблицы комиссий по категориям?", a: "На страницах самих площадок, ссылки в каждом блоке. Диапазоны по категориям из блогов продавцов мы убрали: их нельзя было привязать к официальному источнику, а на Яндекс Маркете они расходились с официальной страницей." },
      { q: "Где проценты Ozon и Wildberries по категориям?", a: "Типов товаров у Ozon около 9300, для одной таблицы это слишком много, поэтому они ищутся прямо в калькуляторах выплаты и цены. Страница Wildberries открывается только после входа продавца, поэтому процентов Wildberries здесь нет." },
      { q: "Какие комиссии Яндекс Маркета показаны?", a: "Приём платежа по графику выплат (1,6%, 2,3%, 2,8%, 3,3%), 0,12 ₽ за каждый уникальный SKU, доставка покупателю 5% от цены, не более 1000 ₽, и специальный тариф 42% для товаров до 300 ₽ и до 5 л, действует до 16 января 2027 года. Источник: официальные страницы тарифов Яндекс Маркета, прочитано 28.12.2026." },
      { q: "Как из комиссии получить прибыль?", a: "Подставьте ставку в калькуляторы выплаты, цены или юнит-экономики: они добавят логистику, хранение и себестоимость и покажут реальную прибыль с заказа." },
      {
        q: "Почему комиссии различаются по категориям?",
        a: "Маркетплейсы назначают ставки по типу товара, а иногда и по модели продаж, поэтому при одной цене выплата разная. Берите ставку для своего товара на официальной странице или в кабинете продавца.",
      },
    ],
    sources: {
      title: "Официальные источники",
      country: "Страна: Россия",
      checked: "проверено 29 декабря 2026",
      links: [
        { label: "Ozon: комиссии и тарифы (справка продавца)", url: "https://seller-edu.ozon.ru/commissions-tariffs/legal-information/full-actual-commissions" },
        { label: "Wildberries: страница комиссий (нужен вход в кабинет продавца)", url: "https://seller.wildberries.ru/dynamic-product-categories/commission" },
        { label: "Яндекс Маркет: тарифы (справка продавца); цифры ниже прочитаны 28.12.2026", url: "https://yandex.ru/support/marketplace/ru/introduction/rates" },
      ],
      note: "Проценты показаны только там, где прочитаны на официальной странице. Тарифы других стран здесь не приведены.",
    },
    useCases: ["Быстро найти нужную официальную страницу тарифов", "Проверить приём платежа и доставку Яндекс Маркета", "Поставить цену, которая переживёт комиссию", "Сверить отчёт о выплате"],
    metaExtra: "Комиссии маркетплейсов: официальные страницы тарифов Ozon, Wildberries и Яндекс Маркета и проверенные ставки Яндекс Маркета с датой проверки.",
  },
};

const jsonTypesContent: Content = {
  en: {
    intro:
      "Paste a JSON sample and get ready-to-use TypeScript interfaces or Go structs. The types are inferred in your browser — nested objects become their own named types, and arrays of objects are merged into one shape with optional fields where keys are missing. Nothing is uploaded.",
    benefits: ["TypeScript interfaces or Go structs", "Named types for nested objects", "Merges arrays of objects, marks optional fields", "Go output includes json struct tags", "Runs in your browser — nothing uploaded"],
    steps: ["Paste a JSON object or array.", "Pick TypeScript or Go.", "Name the root type if you like.", "Copy the generated types."],
    faq: [
      { q: "How does it handle arrays of objects?", a: "It merges every element into one type. A key that appears in some elements but not all becomes optional (a `?` field in TypeScript, `omitempty` in Go)." },
      { q: "Does it know int vs float in Go?", a: "Yes — a whole number becomes `int` and a decimal becomes `float64`. If an array mixes both, it uses `float64`." },
      { q: "What about null values?", a: "A null becomes `null` in TypeScript and `interface{}` in Go, since the real type can't be inferred from null alone." },
      { q: "Is my JSON uploaded?", a: "No. The types are generated entirely in your browser; your data never leaves your device." },
      {
        q: "Should I edit the generated types?",
        a: "Yes. The types come from your sample, so check optional fields, union values and number types against the real API before using them in production.",
      },
    ],
    useCases: ["Typing an API response", "Scaffolding a Go struct from a payload", "Turning a config sample into types", "Sharing a data shape with your team"],
    metaExtra: "Free JSON to TypeScript and Go converter — generate typed interfaces or structs from a JSON sample in your browser, with optional fields and json tags.",
  },
  ru: {
    intro:
      "Вставьте пример JSON и получите готовые интерфейсы TypeScript или структуры Go. Типы выводятся в браузере: вложенные объекты становятся отдельными именованными типами, а массивы объектов объединяются в одну форму с необязательными полями там, где ключи есть не везде. Ничего не загружается.",
    benefits: ["Интерфейсы TypeScript или структуры Go", "Именованные типы для вложенных объектов", "Объединяет массивы объектов, помечает необязательные поля", "В Go — json-теги структур", "Работает в браузере — ничего не загружается"],
    steps: ["Вставьте объект или массив JSON.", "Выберите TypeScript или Go.", "При желании задайте имя корневого типа.", "Скопируйте сгенерированные типы."],
    faq: [
      { q: "Как обрабатываются массивы объектов?", a: "Все элементы объединяются в один тип. Ключ, который есть в части элементов, становится необязательным (поле `?` в TypeScript, `omitempty` в Go)." },
      { q: "Различает ли int и float в Go?", a: "Да — целое число становится `int`, дробное — `float64`. Если в массиве смешаны оба, используется `float64`." },
      { q: "А значения null?", a: "null становится `null` в TypeScript и `interface{}` в Go, потому что по одному null реальный тип определить нельзя." },
      { q: "Мой JSON загружается?", a: "Нет. Типы генерируются полностью в браузере; данные не покидают устройство." },
      {
        q: "Нужно ли править сгенерированные типы?",
        a: "Да. Типы строятся по вашему образцу, поэтому перед продакшеном сверьте необязательные поля, объединения и числовые типы с настоящим API.",
      },
    ],
    useCases: ["Типизация ответа API", "Заготовка Go-структуры из payload", "Превратить пример конфига в типы", "Поделиться формой данных с командой"],
    metaExtra: "Бесплатный конвертер JSON в TypeScript и Go — интерфейсы или структуры из примера JSON прямо в браузере, с необязательными полями и json-тегами.",
  },
};

const yamlJsonContent: Content = {
  en: {
    intro:
      "Convert YAML to JSON and JSON back to YAML in seconds. Paste YAML to get formatted JSON, or paste JSON to get clean YAML. Everything runs in your browser; nothing is uploaded. Free, no sign-up.",
    benefits: ["YAML → JSON and JSON → YAML", "Standard YAML 1.2 parsing", "Pretty-printed output", "Copy the result in one click", "Runs in your browser — nothing uploaded"],
    steps: ["Choose a direction (YAML→JSON or JSON→YAML).", "Paste your data.", "See the converted output.", "Copy it."],
    faq: [
      { q: "How do I convert YAML to JSON?", a: "Paste your YAML on the YAML → JSON tab and the formatted JSON appears instantly. Comments and anchors are resolved as part of parsing." },
      { q: "How do I convert JSON to YAML?", a: "Switch to JSON → YAML and paste valid JSON; you get clean, indented YAML back." },
      { q: "Which YAML version is supported?", a: "It uses a standard YAML 1.2 parser, so common config files (maps, sequences, scalars, nesting) convert as expected." },
      { q: "Is my data uploaded?", a: "No. The conversion runs entirely in your browser; your data never leaves your device." },
      {
        q: "Why does my YAML fail to parse?",
        a: "YAML is indentation-sensitive: use spaces, not tabs, keep levels consistent and quote strings that contain a colon followed by a space.",
      },
    ],
    useCases: ["Turning a config file into JSON", "Converting an API payload to YAML", "Reading a Docker or CI YAML as JSON", "Quick format switching"],
    metaExtra: "Free YAML to JSON and JSON to YAML converter with standard YAML 1.2 parsing, pretty output and one-click copy. Your data is not uploaded anywhere.",
  },
  ru: {
    intro:
      "Конвертируйте YAML в JSON и обратно за секунды. Вставьте YAML — получите отформатированный JSON, или вставьте JSON — получите чистый YAML. Всё в браузере, ничего не загружается. Бесплатно, без регистрации.",
    benefits: ["YAML → JSON и JSON → YAML", "Стандартный разбор YAML 1.2", "Аккуратно отформатированный результат", "Копирование в один клик", "Работает в браузере — ничего не загружается"],
    steps: ["Выберите направление (YAML→JSON или JSON→YAML).", "Вставьте данные.", "Смотрите результат конвертации.", "Скопируйте."],
    faq: [
      { q: "Как конвертировать YAML в JSON?", a: "Вставьте YAML на вкладке YAML → JSON — отформатированный JSON появится сразу. Комментарии и якоря разрешаются при разборе." },
      { q: "Как конвертировать JSON в YAML?", a: "Переключитесь на JSON → YAML и вставьте корректный JSON — получите чистый YAML с отступами." },
      { q: "Какая версия YAML поддерживается?", a: "Используется стандартный парсер YAML 1.2, поэтому обычные конфиги (словари, списки, скаляры, вложенность) конвертируются как ожидается." },
      { q: "Мои данные загружаются?", a: "Нет. Конвертация полностью в браузере; данные не покидают устройство." },
      {
        q: "Почему YAML не разбирается?",
        a: "YAML чувствителен к отступам: используйте пробелы, а не табы, держите уровни одинаковыми и берите в кавычки строки с двоеточием и пробелом.",
      },
    ],
    useCases: ["Превратить конфиг в JSON", "Конвертировать payload API в YAML", "Прочитать Docker- или CI-YAML как JSON", "Быстрая смена формата"],
    metaExtra: "Бесплатный конвертер YAML в JSON (и JSON в YAML) — стандарт YAML 1.2, аккуратный вывод, копирование в клик, всё в браузере.",
  },
};

const mdPreviewContent: Content = {
  en: {
    intro:
      "Write Markdown and watch it render to HTML live, then copy the generated HTML source. The preview runs in a sandboxed frame, and everything happens in your browser — nothing is uploaded.",
    benefits: ["Live HTML preview as you type", "Copy the generated HTML source", "Headings, lists, links, tables, code blocks, blockquotes", "Safe sandboxed preview", "Runs in your browser — nothing uploaded"],
    steps: ["Write or paste Markdown on the left.", "See the rendered preview on the right.", "Switch to the HTML tab for the source.", "Copy the HTML."],
    faq: [
      { q: "What Markdown does it support?", a: "Standard Markdown — headings, bold/italic, lists, links, images, tables, fenced code blocks and blockquotes — via a well-known parser." },
      { q: "Can I get the HTML, not just the preview?", a: "Yes. Switch to the HTML tab to see the generated source and copy it with one click." },
      { q: "Is it safe to preview arbitrary Markdown?", a: "The preview renders inside a sandboxed frame with scripts disabled, so embedded HTML or scripts can't affect this page." },
      { q: "Is my text uploaded?", a: "No. The conversion runs entirely in your browser; your Markdown never leaves your device." },
      {
        q: "Why do my line breaks disappear?",
        a: "In Markdown a single newline joins lines into one paragraph. Leave a blank line for a new paragraph, or end a line with two spaces to force a break.",
      },
    ],
    useCases: ["Previewing a README before committing", "Converting notes to HTML", "Checking how Markdown renders", "Grabbing clean HTML for an email or CMS"],
    metaExtra: "Free Markdown to HTML preview — live render as you type and copy the generated HTML, all in your browser with a safe sandboxed preview.",
  },
  ru: {
    intro:
      "Пишите Markdown и смотрите, как он вживую превращается в HTML, затем скопируйте готовый HTML-исходник. Превью рендерится в песочном фрейме, всё происходит в браузере — ничего не загружается.",
    benefits: ["Живое HTML-превью по мере набора", "Копирование готового HTML-исходника", "Заголовки, списки, ссылки, таблицы, блоки кода, цитаты", "Безопасное превью в песочнице", "Работает в браузере — ничего не загружается"],
    steps: ["Напишите или вставьте Markdown слева.", "Смотрите готовое превью справа.", "Переключитесь на вкладку HTML за исходником.", "Скопируйте HTML."],
    faq: [
      { q: "Какой Markdown поддерживается?", a: "Стандартный Markdown — заголовки, жирный/курсив, списки, ссылки, картинки, таблицы, блоки кода и цитаты — через известный парсер." },
      { q: "Можно получить HTML, а не только превью?", a: "Да. Переключитесь на вкладку HTML, чтобы увидеть исходник и скопировать его в один клик." },
      { q: "Безопасно ли превью произвольного Markdown?", a: "Превью рендерится в песочном фрейме с отключёнными скриптами, поэтому встроенный HTML или скрипты не влияют на эту страницу." },
      { q: "Мой текст загружается?", a: "Нет. Конвертация полностью в браузере; ваш Markdown не покидает устройство." },
      {
        q: "Почему пропадают переносы строк?",
        a: "В Markdown один перенос склеивает строки в абзац. Для нового абзаца оставьте пустую строку, а для принудительного переноса поставьте два пробела в конце строки.",
      },
    ],
    useCases: ["Превью README перед коммитом", "Конвертация заметок в HTML", "Проверить, как отрендерится Markdown", "Забрать чистый HTML для письма или CMS"],
    metaExtra: "Бесплатное Markdown → HTML превью — живой рендер по мере набора и копирование готового HTML, всё в браузере с безопасным песочным превью.",
  },
};

const imgBase64Content: Content = {
  en: {
    intro:
      "Turn an image into a Base64 data URI you can paste straight into CSS or HTML — no more separate image request. Drop a file in and copy the data URI, a CSS background rule, or an <img> tag. The image is read in your browser and never uploaded.",
    benefits: ["Data URI, CSS, or <img> in one click", "Works with PNG, JPG, SVG, GIF and WebP", "Shows original vs encoded size", "Live preview of the image", "Runs in your browser — nothing uploaded"],
    steps: ["Drop an image or click to choose one.", "See the preview and the sizes.", "Copy the data URI, CSS rule, or <img> tag.", "Paste it into your code."],
    faq: [
      { q: "What is a Base64 data URI?", a: "It's the image encoded as text (data:image/png;base64,…) that you can embed directly in CSS or HTML, so the browser doesn't fetch a separate file." },
      { q: "When should I inline an image?", a: "Small icons and sprites are good candidates — inlining saves a request. Base64 is about 33% larger than the file, so it's not worth it for big images." },
      { q: "Which formats work?", a: "Any raster or vector image your browser reads — PNG, JPG, SVG, GIF, WebP and more." },
      { q: "Is my image uploaded?", a: "No. The file is read locally with your browser's FileReader; it never leaves your device." },
      {
        q: "Why is the Base64 version bigger than the file?",
        a: "Base64 turns 3 bytes into 4 characters, so it adds about a third. It also cannot be cached separately from the page, so keep inlining for small icons.",
      },
    ],
    useCases: ["Inlining an icon into CSS", "Embedding a logo in an HTML email", "Avoiding an extra image request", "Pasting an image into a data file"],
    metaExtra: "Free image to Base64 converter — turn PNG, JPG, SVG or WebP into a data URI for CSS or HTML, right in your browser. Nothing uploaded.",
  },
  ru: {
    intro:
      "Превратите картинку в Base64 data-URI, который можно вставить прямо в CSS или HTML — без отдельного запроса за файлом. Перетащите файл и скопируйте data-URI, CSS-правило фона или тег <img>. Картинка читается в браузере и не загружается на сервер.",
    benefits: ["Data-URI, CSS или <img> в один клик", "PNG, JPG, SVG, GIF и WebP", "Показывает размер оригинала и кодированного", "Живое превью картинки", "Работает в браузере — ничего не загружается"],
    steps: ["Перетащите картинку или выберите файл.", "Смотрите превью и размеры.", "Скопируйте data-URI, CSS-правило или тег <img>.", "Вставьте в свой код."],
    faq: [
      { q: "Что такое Base64 data-URI?", a: "Это картинка, закодированная как текст (data:image/png;base64,…), которую можно встроить прямо в CSS или HTML, чтобы браузер не запрашивал отдельный файл." },
      { q: "Когда стоит встраивать картинку?", a: "Мелкие иконки и спрайты — хорошие кандидаты: встраивание экономит запрос. Base64 примерно на 33% больше файла, так что для крупных картинок невыгодно." },
      { q: "Какие форматы подходят?", a: "Любая растровая или векторная картинка, которую читает браузер — PNG, JPG, SVG, GIF, WebP и другие." },
      { q: "Моя картинка загружается?", a: "Нет. Файл читается локально через FileReader браузера; он не покидает устройство." },
      {
        q: "Почему Base64 больше файла?",
        a: "Base64 превращает 3 байта в 4 символа, добавляя около трети. К тому же такая картинка не кэшируется отдельно от страницы, поэтому встраивайте только небольшие иконки.",
      },
    ],
    useCases: ["Встроить иконку в CSS", "Вставить логотип в HTML-письмо", "Избежать лишнего запроса за картинкой", "Вставить картинку в файл данных"],
    metaExtra: "Бесплатный конвертер картинки в Base64 — PNG, JPG, SVG или WebP в data-URI для CSS или HTML, прямо в браузере. Ничего не загружается.",
  },
};

const sqlFormatterContent: Content = {
  en: {
    intro:
      "Paste cramped, one-line or inconsistent SQL and get back clean, indented, readable SQL in seconds. Pick your dialect — PostgreSQL, MySQL, SQL Server, Oracle, BigQuery, Snowflake and more — choose how keywords are cased, and copy the result. Everything runs in your browser; nothing is uploaded. Free, no sign-up.",
    benefits: ["10+ SQL dialects (PostgreSQL, MySQL, T-SQL, Oracle, BigQuery…)", "Uppercase, lowercase or preserve keywords", "2, 4 or 8-space indentation", "Copy the formatted SQL in one click", "Runs in your browser — nothing uploaded"],
    steps: ["Paste your SQL on the left.", "Pick the dialect and keyword case.", "Read the formatted SQL on the right.", "Copy it."],
    faq: [
      { q: "Which SQL dialects are supported?", a: "Standard SQL plus PostgreSQL, MySQL, MariaDB, SQLite, SQL Server (T-SQL), Oracle (PL/SQL), BigQuery, Snowflake, Redshift and Spark SQL. Pick the one closest to your database for the most accurate formatting." },
      { q: "Does it change what my query does?", a: "No. It only reformats whitespace, indentation and keyword case — the query logic and identifiers are left exactly as written." },
      { q: "Can I keep my keyword casing?", a: "Yes. Choose UPPER, lower or Preserve. Preserve leaves SELECT/select exactly as you typed it." },
      { q: "Is my SQL uploaded?", a: "No. Formatting runs entirely in your browser; your SQL never leaves your device." },
      {
        q: "Is formatted SQL safe to run?",
        a: "Formatting changes whitespace and keyword case, not logic, but it does not check the query. Review destructive statements and test on a copy before running them.",
      },
    ],
    useCases: ["Cleaning up a query copied from code", "Making a one-line query readable", "Standardising SQL before a code review", "Formatting generated or ORM SQL"],
    metaExtra: "Free SQL formatter and beautifier — clean, indent and case SQL for PostgreSQL, MySQL, T-SQL, Oracle, BigQuery and more, right in your browser.",
  },
  ru: {
    intro:
      "Вставьте сжатый, однострочный или неаккуратный SQL — и получите чистый, с отступами, читаемый код за секунды. Выберите диалект — PostgreSQL, MySQL, SQL Server, Oracle, BigQuery, Snowflake и другие, — задайте регистр ключевых слов и скопируйте результат. Всё в браузере, ничего не загружается. Бесплатно, без регистрации.",
    benefits: ["10+ диалектов SQL (PostgreSQL, MySQL, T-SQL, Oracle, BigQuery…)", "Ключевые слова: ВЕРХНИЙ, нижний или как есть", "Отступ в 2, 4 или 8 пробелов", "Копирование результата в один клик", "Работает в браузере — ничего не загружается"],
    steps: ["Вставьте SQL слева.", "Выберите диалект и регистр ключевых слов.", "Смотрите отформатированный SQL справа.", "Скопируйте."],
    faq: [
      { q: "Какие диалекты SQL поддерживаются?", a: "Стандартный SQL плюс PostgreSQL, MySQL, MariaDB, SQLite, SQL Server (T-SQL), Oracle (PL/SQL), BigQuery, Snowflake, Redshift и Spark SQL. Выберите ближайший к вашей БД для самого точного форматирования." },
      { q: "Меняется ли при этом сам запрос?", a: "Нет. Меняются только пробелы, отступы и регистр ключевых слов — логика запроса и идентификаторы остаются как есть." },
      { q: "Можно оставить свой регистр ключевых слов?", a: "Да. Выберите ВЕРХНИЙ, нижний или «Как есть». «Как есть» сохраняет SELECT/select ровно так, как вы ввели." },
      { q: "Мой SQL загружается?", a: "Нет. Форматирование полностью в браузере; ваш SQL не покидает устройство." },
      {
        q: "Безопасно ли запускать отформатированный SQL?",
        a: "Форматирование меняет пробелы и регистр ключевых слов, а не логику, но запрос оно не проверяет. Разрушающие операции просматривайте и проверяйте на копии.",
      },
    ],
    useCases: ["Привести в порядок запрос из кода", "Сделать однострочный запрос читаемым", "Стандартизировать SQL перед код-ревью", "Отформатировать сгенерированный или ORM-SQL"],
    metaExtra: "Бесплатный форматтер и бьютифайер SQL — чистит, расставляет отступы и регистр для PostgreSQL, MySQL, T-SQL, Oracle, BigQuery и других, прямо в браузере.",
  },
};

const mpTaxContent: Content = {
  en: {
    intro:
      "Compare what a Russian marketplace seller pays in tax under each regime — УСН «Income» (6%), УСН «Income − Expenses» (15%), АУСН (8% / 20%) and НПД (self-employed, 4% / 6%). Enter your yearly income and documented expenses and the calculator shows the tax and effective rate for each, and highlights the cheapest. The УСН rates are editable because regions set their own. Everything runs in your browser.",
    benefits: ["All regimes side by side: УСН, АУСН, НПД", "Highlights the cheapest for your numbers", "Editable УСН rates (regional variation)", "Flags the НПД ₽2.4M cap and resale ban", "Notes the 2026 VAT-on-УСН change", "Share the result with a link"],
    steps: ["Enter your yearly income.", "Add documented expenses (for the «Income − Expenses» regimes).", "Add insurance contributions and adjust the УСН rates if your region differs.", "Read the tax and effective rate per regime; the cheapest is highlighted."],
    faq: [
      { q: "Which regimes does it compare?", a: "УСН «Income» and «Income − Expenses», АУСН «Income» and «Income − Expenses», and НПД (self-employed). For each it shows the yearly tax and the effective rate on revenue." },
      { q: "Why can I edit the УСН rate?", a: "Because regions can lower it — УСН «Income» ranges 1–6% and «Income − Expenses» 5–15% by region. The defaults are the federal 6% and 15%; change them to your region's rate." },
      { q: "Can a self-employed (НПД) seller work on a marketplace?", a: "Only for goods they make themselves — reselling is not allowed under НПД, and income is capped at ₽2.4M a year. The calculator disables НПД above that cap." },
      { q: "What about VAT in 2026?", a: "From 2026 a УСН seller whose income passes the VAT-exemption threshold (around ₽20M) also owes VAT. This tool shows the УСН/АУСН tax only and flags when VAT likely applies — check the current threshold and rate." },
      { q: "Is this tax advice?", a: "No. It's an estimate to compare regimes. Verify the exact rates and eligibility against the Russian Tax Code (НК РФ) or with an accountant." },
    ],
    useCases: ["Choosing a tax regime before registering", "Checking whether АУСН beats УСН for your margins", "Seeing if «Income − Expenses» is worth the bookkeeping", "Comparing the tax hit across regimes at your revenue"],
    metaExtra: "Free marketplace seller tax calculator for Russia — compare УСН, АУСН and НПД, see the cheapest regime, with the 2026 VAT change and НПД limits flagged.",
  },
  ru: {
    intro:
      "Сравните, сколько налога платит продавец маркетплейса на каждом режиме — УСН «Доходы» (6%), УСН «Доходы − Расходы» (15%), АУСН (8% / 20%) и НПД (самозанятый, 4% / 6%). Введите годовой доход и подтверждённые расходы — калькулятор покажет налог и эффективную ставку по каждому режиму и подсветит самый выгодный. Ставки УСН редактируются: регионы устанавливают свои. Всё работает в браузере.",
    benefits: ["Все режимы рядом: УСН, АУСН, НПД", "Подсвечивает выгодный для ваших цифр", "Редактируемые ставки УСН (региональные)", "Предупреждает про лимит НПД 2,4 млн ₽ и запрет перепродажи", "Отмечает изменение по НДС на УСН с 2026", "Ссылка для передачи результата"],
    steps: ["Введите годовой доход.", "Добавьте подтверждённые расходы (для режимов «Доходы − Расходы»).", "Добавьте страховые взносы и при необходимости поправьте ставки УСН под свой регион.", "Смотрите налог и эффективную ставку по режимам; самый выгодный подсвечен."],
    faq: [
      { q: "Какие режимы сравниваются?", a: "УСН «Доходы» и «Доходы − Расходы», АУСН «Доходы» и «Доходы − Расходы», а также НПД (самозанятый). По каждому показывается годовой налог и эффективная ставка к доходу." },
      { q: "Почему ставку УСН можно менять?", a: "Регионы вправе её снижать — УСН «Доходы» бывает 1–6%, «Доходы − Расходы» 5–15%. По умолчанию стоят федеральные 6% и 15%; поставьте ставку своего региона." },
      { q: "Может ли самозанятый (НПД) торговать на маркетплейсе?", a: "Только товарами собственного производства — перепродажа на НПД запрещена, а доход ограничен 2,4 млн ₽ в год. Выше лимита калькулятор отключает НПД." },
      { q: "А что с НДС в 2026?", a: "С 2026 продавец на УСН, чей доход превысил порог освобождения от НДС (ориентир — около 20 млн ₽), платит ещё и НДС. Калькулятор считает только налог УСН/АУСН и предупреждает, когда НДС, вероятно, появляется — уточните актуальный порог и ставку." },
      { q: "Это налоговая консультация?", a: "Нет. Это оценка для сравнения режимов. Точные ставки и право на применение проверяйте по НК РФ или у бухгалтера." },
    ],
    useCases: ["Выбрать налоговый режим перед регистрацией", "Проверить, выгоднее ли АУСН, чем УСН, при ваших марже", "Понять, стоит ли «Доходы − Расходы» ради учёта", "Сравнить налоговую нагрузку по режимам при вашей выручке"],
    metaExtra: "Бесплатный калькулятор налогов для продавца маркетплейса (РФ) — сравнение УСН, АУСН и НПД, самый выгодный режим, с учётом НДС-2026 и лимитов НПД.",
  },
};

const schetFakturaContent: Content = {
  en: {
    intro:
      "Create a Russian счёт-фактура (VAT invoice) in a layout following Постановление 1137 — fill in the seller and buyer with their ИНН/КПП, add line items with their VAT rate, and download a ready PDF to check, sign and issue. Per-line VAT and totals are worked out for you. Everything runs in your browser; the data is only sent to generate the PDF and is not stored. Free, no sign-up.",
    benefits: ["1137 column layout (graphs 1–11, lines 5а and 5б)", "Per-line VAT at 22% / 20% (shipments before 2026) / 10% / 0% / exempt", "Seller and buyer with ИНН/КПП, consignor/consignee", "Totals: ex-VAT, VAT and total payable", "Sole-trader mode with ОГРНИП", "Free PDF — no sign-up"],
    steps: ["Fill in the seller and buyer details.", "Add line items with quantity, price and VAT rate.", "Add the document number, date and currency.", "Download the счёт-фактура PDF."],
    faq: [
      { q: "Which VAT rate should I choose in 2026?", a: "The standard VAT rate is 22% for goods, works and services shipped from 1 January 2026 (Federal Law of 28.11.2025 No. 425-FZ); the reduced 10% rate for listed goods stays. Shipments made before 2026 keep 20%, whatever the payment date. Source: nalog.gov.ru, Federal Tax Service explanations on the 22% rate, checked 9 December 2026. Confirm your own case with an accountant." },
      { q: "What is a счёт-фактура?", a: "It's the Russian VAT invoice — the tax document a VAT payer issues so the buyer can claim an input-VAT deduction. Its form and mandatory fields are set by Постановление 1137 and article 169 of the Tax Code." },
      { q: "Which fields does it fill?", a: "Seller and buyer (name, address, ИНН/КПП), consignor and consignee, payment document, currency, and the line-item table with unit, quantity, ex-VAT price, VAT rate and amount, country of origin and customs declaration / РНПТ." },
      { q: "What about traceability columns 12–14?", a: "Those apply only to traceable goods and are filled separately. The generator produces columns 1–11, leaves out 1б and 12–14, and notes this on the document." },
      { q: "Is it legally exact?", a: "It follows the Decree 1137 layout, but the form is amended periodically. Treat the output as a template to check against the current редакция before you issue it — this is not tax advice." },
      { q: "Is my data uploaded or stored?", a: "The data is sent once to render the PDF and is not stored. Your draft is kept only in your browser's local storage." },
    ],
    sources: {
      title: "Official sources",
      country: "Country: Russia",
      checked: "checked 29 December 2026",
      links: [
        { label: "Government Decree No. 1137 form, as amended by Decree No. 26 of 23 January 2026 (in force from 1 April 2026) — publication.pravo.gov.ru", url: "http://publication.pravo.gov.ru/document/0001202601230017" },
      ],
      note: "The form has line 5а (shipping document) and line 5б (advance invoice). Columns 1б and 12–14 are not filled by this generator.",
    },
    useCases: ["Issuing a счёт-фактура as a VAT payer", "A one-off invoice without accounting software", "A template to fill and sign by hand", "Checking the 1137 column layout"],
    metaExtra: "Free счёт-фактура generator — a Russian VAT invoice PDF in a layout following Постановление 1137, with per-line VAT and ИНН/КПП. Runs in your browser.",
  },
  ru: {
    intro:
      "Составьте счёт-фактуру по форме постановления № 1137: заполните продавца и покупателя с ИНН/КПП, добавьте позиции со ставкой НДС — и скачайте готовый PDF, чтобы проверить, подписать и выставить. НДС по строкам и итоги считаются автоматически. Всё работает в браузере; данные отправляются только для формирования PDF и не сохраняются. Бесплатно, без регистрации.",
    benefits: ["Форма 1137 (графы 1–11, строки 5а и 5б)", "НДС по строке: 22% / 20% (отгрузка до 2026) / 10% / 0% / без НДС", "Продавец и покупатель с ИНН/КПП, грузоотправитель/получатель", "Итоги: без НДС, НДС и всего к оплате", "Режим ИП с ОГРНИП", "Бесплатный PDF — без регистрации"],
    steps: ["Заполните реквизиты продавца и покупателя.", "Добавьте позиции: количество, цену и ставку НДС.", "Укажите номер, дату и валюту.", "Скачайте счёт-фактуру в PDF."],
    faq: [
      { q: "Какую ставку НДС выбрать в 2026 году?", a: "Основная ставка НДС — 22% для товаров, работ и услуг, отгруженных с 1 января 2026 года (Федеральный закон от 28.11.2025 № 425-ФЗ); пониженная 10% на перечисленные товары сохраняется. Отгрузки до 2026 года остаются по ставке 20% независимо от даты оплаты. Источник: nalog.gov.ru, разъяснения ФНС России о ставке НДС 22%, проверено 09.12.2026. Свой случай уточните у бухгалтера." },
      { q: "Что такое счёт-фактура?", a: "Это налоговый документ по НДС: его выставляет плательщик НДС, чтобы покупатель мог принять входной налог к вычету. Форма и обязательные реквизиты закреплены Постановлением 1137 и статьёй 169 НК РФ." },
      { q: "Какие реквизиты заполняются?", a: "Продавец и покупатель (наименование, адрес, ИНН/КПП), грузоотправитель и грузополучатель, платёжный документ, валюта и таблица позиций: единица, количество, цена без НДС, ставка и сумма НДС, страна происхождения и № ГТД / РНПТ." },
      { q: "А графы прослеживаемости 12–14?", a: "Они нужны только для прослеживаемых товаров и заполняются отдельно. Генератор формирует графы 1–11, не заполняет 1б и 12–14 и указывает это в документе." },
      { q: "Форма юридически точная?", a: "Соответствует официальной форме, но её периодически обновляют. Воспринимайте результат как шаблон для сверки с действующей редакцией перед выставлением — это не налоговая консультация." },
      { q: "Мои данные загружаются или сохраняются?", a: "Данные отправляются один раз для формирования PDF и не сохраняются. Черновик хранится только в локальном хранилище вашего браузера." },
    ],
    sources: {
      title: "Официальные источники",
      country: "Страна: Россия",
      checked: "проверено 29 декабря 2026",
      links: [
        { label: "Изменения в форму счёта-фактуры: постановление Правительства РФ от 23.01.2026 № 26 (действует с 1 апреля 2026) — publication.pravo.gov.ru", url: "http://publication.pravo.gov.ru/document/0001202601230017" },
      ],
      note: "В форме есть строка 5а (документ об отгрузке) и строка 5б (авансовый счёт-фактура). Графы 1б и 12–14 генератор не заполняет.",
    },
    useCases: ["Выставить счёт-фактуру как плательщик НДС", "Разовый документ без бухгалтерской программы", "Шаблон для заполнения и подписи", "Проверить расположение граф формы 1137"],
    metaExtra: "Бесплатный генератор счёта-фактуры — PDF по форме постановления № 1137, с НДС по строкам и ИНН/КПП. Работает в браузере.",
  },
};

const webpConverterContent: Content = {
  en: {
    intro:
      "Convert an image to WebP, JPEG or PNG and compress it in one step — right in your browser. Drop a picture in, pick a format, set the quality, and see how much smaller it gets before you download. WebP usually saves 25–35% over JPEG at the same quality. The image is processed on a canvas locally and never uploaded. Free, no sign-up.",
    benefits: ["Convert to WebP, JPEG or PNG", "Quality slider with live size preview", "Shows how many % smaller the file gets", "Works with PNG, JPG, WebP and GIF frames", "Runs in your browser — nothing uploaded"],
    steps: ["Drop an image or click to choose one.", "Pick the output format (WebP by default).", "Set the quality and watch the size update.", "Download the converted image."],
    faq: [
      { q: "Why convert to WebP?", a: "WebP gives smaller files than JPEG or PNG at the same visual quality — typically 25–35% less — so pages load faster. Every modern browser supports it." },
      { q: "Does quality affect PNG?", a: "No. PNG is lossless, so the quality slider only applies to WebP and JPEG. For PNG the tool re-encodes without a quality setting." },
      { q: "Will it make my image larger?", a: "Sometimes — re-encoding an already-optimised or tiny image can add a few bytes. The tool shows the size change so you can tell, and you can lower the quality or keep the original." },
      { q: "Is my image uploaded?", a: "No. The conversion runs on a canvas in your browser with your own file; it never leaves your device." },
      {
        q: "Will the transparency survive the conversion?",
        a: "PNG and WebP keep transparency. JPEG has no transparency, so transparent areas are filled when you convert to it.",
      },
    ],
    useCases: ["Shrinking an image for a faster website", "Converting a PNG screenshot to WebP", "Making a JPEG smaller before emailing it", "Getting a WebP version without a desktop app"],
    metaExtra: "Free image to WebP converter and compressor — convert to WebP, JPEG or PNG with a quality slider and live size preview, all in your browser.",
  },
  ru: {
    intro:
      "Конвертируйте картинку в WebP, JPEG или PNG и сожмите её за один шаг — прямо в браузере. Перетащите изображение, выберите формат, задайте качество и посмотрите, насколько меньше станет файл, перед скачиванием. WebP обычно экономит 25–35% по сравнению с JPEG при том же качестве. Картинка обрабатывается на canvas локально и не загружается. Бесплатно, без регистрации.",
    benefits: ["Конвертация в WebP, JPEG или PNG", "Слайдер качества с живым предпросмотром размера", "Показывает, на сколько % меньше стал файл", "Работает с PNG, JPG, WebP и кадрами GIF", "Работает в браузере — ничего не загружается"],
    steps: ["Перетащите картинку или выберите файл.", "Выберите формат (по умолчанию WebP).", "Задайте качество и следите за размером.", "Скачайте результат."],
    faq: [
      { q: "Зачем конвертировать в WebP?", a: "WebP даёт файлы меньше, чем JPEG или PNG, при том же визуальном качестве — обычно на 25–35% — поэтому страницы грузятся быстрее. Его поддерживают все современные браузеры." },
      { q: "Влияет ли качество на PNG?", a: "Нет. PNG без потерь, поэтому слайдер качества работает только для WebP и JPEG. Для PNG инструмент перекодирует без настройки качества." },
      { q: "Может ли картинка стать больше?", a: "Иногда — перекодирование уже оптимизированного или крошечного изображения может добавить пару байт. Инструмент показывает изменение размера, так что видно; можно снизить качество или оставить оригинал." },
      { q: "Моя картинка загружается?", a: "Нет. Конвертация идёт на canvas в вашем браузере с вашим же файлом; он не покидает устройство." },
      {
        q: "Сохранится ли прозрачность?",
        a: "PNG и WebP сохраняют прозрачность. В JPEG её нет, поэтому при конвертации прозрачные области заливаются цветом.",
      },
    ],
    useCases: ["Уменьшить картинку для быстрого сайта", "Перевести PNG-скриншот в WebP", "Сжать JPEG перед отправкой по почте", "Получить WebP без десктоп-программы"],
    metaExtra: "Бесплатный конвертер картинок в WebP и сжатие — конвертация в WebP, JPEG или PNG со слайдером качества и живым размером, всё в браузере.",
  },
};

const updContent: Content = {
  en: {
    intro:
      "Create a Russian УПД (universal transfer document) in the form recommended by the Federal Tax Service (letter ММВ-20-3/96@). It combines a счёт-фактура (graphs 1–11) with the primary transfer document — an invoice or act — in one page. Pick status 1 (it doubles as a VAT invoice) or status 2 (transfer only), fill in the parties and line items, add who handed over and who received, and download a ready PDF. Everything runs in your browser. Free, no sign-up.",
    benefits: ["Status 1 (VAT invoice + transfer) or status 2 (transfer only)", "Column layout: графы 1–11 + VAT", "Handed-over / received blocks with position, name and dates", "Seller and buyer with ИНН/КПП, sole-trader mode", "Free PDF — no sign-up"],
    steps: ["Choose the status (1 or 2).", "Fill in the seller, buyer and line items.", "Add the basis, and who handed over / received.", "Download the УПД PDF."],
    faq: [
      { q: "What is a УПД?", a: "The universal transfer document combines a счёт-фактура and the primary document (invoice/act) in one form, recommended by the Federal Tax Service. It cuts paperwork: one document instead of two." },
      { q: "What's the difference between status 1 and 2?", a: "Status 1 serves as both a VAT invoice (счёт-фактура) and a transfer document — for VAT payers. Status 2 is only the transfer document, used when no счёт-фактура is needed (e.g. non-VAT payers)." },
      { q: "Which fields does it fill?", a: "Seller and buyer with ИНН/КПП, the line-item table (unit, quantity, ex-VAT price, VAT rate and amount, country, customs declaration), the basis of transfer, and the handed-over / received blocks with position, name and dates." },
      { q: "Is it legally exact?", a: "It follows the recommended form, which is amended over time. Treat the output as a template to check against the current редакция before you issue it — this is not tax advice." },
      { q: "Is my data uploaded?", a: "The data is sent once to render the PDF and is not stored. Your draft is kept only in your browser's local storage." },
    ],
    sources: {
      title: "Official sources",
      country: "Country: Russia",
      checked: "checked 29 December 2026",
      links: [
        { label: "Federal Tax Service letter ММВ-20-3/96@ of 21 October 2013 (recommended UPD form) — nalog.gov.ru", url: "https://www.nalog.gov.ru/rn77/about_fts/about_nalog/4319219/" },
        { label: "Invoice part: Decree No. 1137 as amended by Decree No. 26 of 23 January 2026", url: "http://publication.pravo.gov.ru/document/0001202601230017" },
      ],
      note: "The UPD form is recommended, not mandatory. Check the current wording with your accountant before issuing.",
    },
    useCases: ["Issuing one УПД instead of invoice + счёт-фактура", "A transfer act for services (status 2)", "Shipping goods with a combined document", "A template to fill and sign by hand"],
    metaExtra: "Free УПД generator — a Russian universal transfer document PDF (ФНС form ММВ-20-3/96@), status 1 or 2, графы 1–11 with VAT. Runs in your browser.",
  },
  ru: {
    intro:
      "Составьте УПД (универсальный передаточный документ) по форме, рекомендованной ФНС (письмо ММВ-20-3/96@). Он объединяет счёт-фактуру (графы 1–11) и первичный передаточный документ — накладную или акт — на одной странице. Выберите статус 1 (заменяет и счёт-фактуру) или статус 2 (только передаточный), заполните стороны и позиции, укажите, кто передал и кто принял, и скачайте готовый PDF. Всё работает в браузере. Бесплатно, без регистрации.",
    benefits: ["Статус 1 (счёт-фактура + передаточный) или статус 2 (только передаточный)", "Графы 1–11 + НДС", "Блоки «передал» / «принял» с должностью, Ф. И. О. и датами", "Продавец и покупатель с ИНН/КПП, режим ИП", "Бесплатный PDF — без регистрации"],
    steps: ["Выберите статус (1 или 2).", "Заполните продавца, покупателя и позиции.", "Укажите основание и кто передал / принял.", "Скачайте УПД в PDF."],
    faq: [
      { q: "Что такое УПД?", a: "Универсальный передаточный документ объединяет счёт-фактуру и первичку (накладную/акт) в одной форме, рекомендованной ФНС. Экономит бумагу: один документ вместо двух." },
      { q: "Чем отличаются статус 1 и 2?", a: "Статус 1 — и счёт-фактура, и передаточный документ (для плательщиков НДС). Статус 2 — только передаточный документ, когда счёт-фактура не нужна (например, у неплательщиков НДС)." },
      { q: "Какие реквизиты заполняются?", a: "Продавец и покупатель с ИНН/КПП, таблица позиций (единица, количество, цена без НДС, ставка и сумма НДС, страна, № ГТД), основание передачи и блоки «передал» / «принял» с должностью, Ф. И. О. и датами." },
      { q: "Форма юридически точная?", a: "Соответствует рекомендованной форме, которую со временем обновляют. Воспринимайте результат как шаблон для сверки с действующей редакцией перед выставлением — это не налоговая консультация." },
      { q: "Мои данные загружаются?", a: "Данные отправляются один раз для формирования PDF и не сохраняются. Черновик хранится только в локальном хранилище браузера." },
    ],
    sources: {
      title: "Официальные источники",
      country: "Страна: Россия",
      checked: "проверено 29 декабря 2026",
      links: [
        { label: "Письмо ФНС России от 21.10.2013 № ММВ-20-3/96@ (рекомендуемая форма УПД) — nalog.gov.ru", url: "https://www.nalog.gov.ru/rn77/about_fts/about_nalog/4319219/" },
        { label: "Часть счёта-фактуры: постановление № 1137 в ред. постановления от 23.01.2026 № 26", url: "http://publication.pravo.gov.ru/document/0001202601230017" },
      ],
      note: "Форма УПД рекомендуемая, не обязательная. Перед выставлением сверьте действующую редакцию с бухгалтером.",
    },
    useCases: ["Выставить один УПД вместо накладной + счёта-фактуры", "Акт передачи по услугам (статус 2)", "Отгрузка товара единым документом", "Шаблон для заполнения и подписи"],
    metaExtra: "Бесплатный генератор УПД — универсальный передаточный документ в PDF (форма ФНС ММВ-20-3/96@), статус 1 или 2, графы 1–11 с НДС. Работает в браузере.",
  },
};

const torg12Content: Content = {
  en: {
    intro:
      "Create a Russian ТОРГ-12 (goods consignment note) in the unified Goskomstat form № 132 — the standard document for releasing and handing over goods. Fill in the consignor, consignee, supplier and payer, add the goods with quantity, price and VAT, and the per-line and total sums are worked out for you. Download a ready PDF to check, sign and issue. Everything runs in your browser. Free, no sign-up.",
    benefits: ["Unified ТОРГ-12 layout (graphs 1–15)", "Per-line VAT at 22% / 20% (shipments before 2026) / 10% / 0% / exempt", "Consignor, consignee, supplier and payer blocks", "Packaging, places and mass columns", "Release and receipt signature blocks", "Free PDF — no sign-up"],
    steps: ["Fill in the parties (consignor, consignee, supplier, payer).", "Add the goods with quantity, price and VAT.", "Add packaging, places and mass if needed.", "Download the ТОРГ-12 PDF."],
    faq: [
      { q: "Which VAT rate should I choose in 2026?", a: "The standard VAT rate is 22% for goods, works and services shipped from 1 January 2026 (Federal Law of 28.11.2025 No. 425-FZ); the reduced 10% rate for listed goods stays. Shipments made before 2026 keep 20%, whatever the payment date. Source: nalog.gov.ru, Federal Tax Service explanations on the 22% rate, checked 9 December 2026. Confirm your own case with an accountant." },
      { q: "What is a ТОРГ-12?", a: "It's the Russian unified goods consignment note (form № 132), used to document the sale and handover of goods between a seller and a buyer. It confirms what was shipped and received." },
      { q: "Which fields does it fill?", a: "Consignor (with ОКПО), consignee, supplier and payer, the goods table (name, code, unit, quantity, price, VAT), packaging/places/mass, totals, and the release and receipt signature blocks including proxy details." },
      { q: "Is it the same as an invoice or счёт-фактура?", a: "No. ТОРГ-12 is the primary document for the transfer of goods; a счёт-фактура is the VAT document. A УПД combines both — use our УПД generator if you need one document instead of two." },
      { q: "Is it legally exact?", a: "It follows the unified form, which can be amended. Treat the output as a template to check against the current редакция before you issue it — this is not legal or tax advice." },
      { q: "Is my data uploaded?", a: "The data is sent once to render the PDF and is not stored. Your draft is kept only in your browser's local storage." },
    ],
    sources: {
      title: "Official sources",
      country: "Country: Russia",
      checked: "checked 29 December 2026",
      links: [
        { label: "Goskomstat Decree No. 132 of 25 December 1998 (TORG-12 form) — ConsultantPlus", url: "https://www.consultant.ru/document/cons_doc_LAW_21722/" },
        { label: "Article 9 of Federal Law 402-FZ: an organisation's head approves the primary-document forms — ConsultantPlus", url: "https://www.consultant.ru/document/cons_doc_LAW_122855/b24121ba7152f33673608559f2ca844ef5b6a74c/" },
      ],
      note: "Using TORG-12 is a choice: the organisation may approve its own form with the mandatory details.",
    },
    useCases: ["Shipping goods with a standard consignment note", "A primary document for a sale of goods", "Confirming handover and receipt with signatures", "A template to fill and sign by hand"],
    metaExtra: "Free ТОРГ-12 generator — a Russian goods consignment note PDF in the unified Goskomstat form № 132, graphs 1–15 with VAT. Runs in your browser.",
  },
  ru: {
    intro:
      "Составьте ТОРГ-12 (товарную накладную) по унифицированной форме Госкомстата № 132 — стандартный документ для отпуска и передачи товаров. Заполните грузоотправителя, грузополучателя, поставщика и плательщика, добавьте товары с количеством, ценой и НДС — суммы по строкам и итоги посчитаются автоматически. Скачайте готовый PDF, чтобы проверить, подписать и выставить. Всё работает в браузере. Бесплатно, без регистрации.",
    benefits: ["Унифицированная форма ТОРГ-12 (графы 1–15)", "НДС по строке: 22% / 20% (отгрузка до 2026) / 10% / 0% / без НДС", "Блоки грузоотправителя, получателя, поставщика, плательщика", "Графы упаковки, мест и массы", "Блоки подписей: отпуск и приёмка груза", "Бесплатный PDF — без регистрации"],
    steps: ["Заполните стороны (грузоотправитель, получатель, поставщик, плательщик).", "Добавьте товары: количество, цену, НДС.", "При необходимости — упаковку, места, массу.", "Скачайте ТОРГ-12 в PDF."],
    faq: [
      { q: "Какую ставку НДС выбрать в 2026 году?", a: "Основная ставка НДС — 22% для товаров, работ и услуг, отгруженных с 1 января 2026 года (Федеральный закон от 28.11.2025 № 425-ФЗ); пониженная 10% на перечисленные товары сохраняется. Отгрузки до 2026 года остаются по ставке 20% независимо от даты оплаты. Источник: nalog.gov.ru, разъяснения ФНС России о ставке НДС 22%, проверено 09.12.2026. Свой случай уточните у бухгалтера." },
      { q: "Что такое ТОРГ-12?", a: "Это унифицированная товарная накладная (форма № 132) для оформления продажи и передачи товаров между продавцом и покупателем. Подтверждает, что отгружено и принято." },
      { q: "Какие реквизиты заполняются?", a: "Грузоотправитель (с ОКПО), грузополучатель, поставщик и плательщик, таблица товаров (наименование, код, единица, количество, цена, НДС), упаковка/места/масса, итоги и блоки подписей отпуска и приёмки, включая данные доверенности." },
      { q: "Это то же, что счёт или счёт-фактура?", a: "Нет. ТОРГ-12 — первичный документ на передачу товара; счёт-фактура — документ по НДС. УПД объединяет оба — используйте наш генератор УПД, если нужен один документ вместо двух." },
      { q: "Форма юридически точная?", a: "Соответствует унифицированной форме, которую могут обновлять. Воспринимайте результат как шаблон для сверки с действующей редакцией перед выставлением — это не юридическая и не налоговая консультация." },
      { q: "Мои данные загружаются?", a: "Данные отправляются один раз для формирования PDF и не сохраняются. Черновик хранится только в локальном хранилище браузера." },
    ],
    sources: {
      title: "Официальные источники",
      country: "Страна: Россия",
      checked: "проверено 29 декабря 2026",
      links: [
        { label: "Постановление Госкомстата РФ от 25.12.1998 № 132 (форма ТОРГ-12) — КонсультантПлюс", url: "https://www.consultant.ru/document/cons_doc_LAW_21722/" },
        { label: "Статья 9 Федерального закона № 402-ФЗ: формы первичных документов определяет руководитель — КонсультантПлюс", url: "https://www.consultant.ru/document/cons_doc_LAW_122855/b24121ba7152f33673608559f2ca844ef5b6a74c/" },
      ],
      note: "ТОРГ-12 применяется по выбору: организация может утвердить свою форму с обязательными реквизитами.",
    },
    useCases: ["Отгрузка товара стандартной накладной", "Первичный документ на продажу товара", "Подтверждение передачи и приёмки подписями", "Шаблон для заполнения и подписи"],
    metaExtra: "Бесплатный генератор ТОРГ-12 — товарная накладная в PDF по унифицированной форме Госкомстата № 132, графы 1–15 с НДС. Работает в браузере.",
  },
};

const aktSverkiContent: Content = {
  en: {
    intro:
      "Create an акт сверки взаимных расчётов (reconciliation statement) between you and a counterparty for a period, and download a ready PDF. There is no official form — it's drawn up in free form — so this generator renders the common two-sided ledger: your side filled from your records (opening balance, operations as debit/credit, turnover and closing balance), and a blank column for the counterparty to complete and return. The balance and the 'debt in favour of' line are worked out for you. Everything runs in your browser. Free, no sign-up.",
    benefits: ["Two-sided ledger — your side filled, their side blank to return", "Opening balance, turnover and closing balance computed", "Automatic 'debt in favour of' wording", "Any period and contract reference", "Signature and stamp blocks for both parties", "Free PDF — no sign-up"],
    steps: ["Enter both parties and the period (and contract, if any).", "Set the opening balance and who it favours.", "Add operations as debit (their debt grows) and credit (their payments).", "Download the акт сверки PDF to print, sign and send."],
    faq: [
      { q: "What is an акт сверки?", a: "It's a reconciliation statement of mutual settlements between two counterparties for a period. Each side lists its ledger; where the closing balances agree, the parties confirm the debt (or its absence) with signatures and stamps." },
      { q: "Is there an official form?", a: "No. The акт сверки is drawn up in free form — there is no unified template. This generator uses the common two-column layout (your data vs the counterparty's), which is widely accepted." },
      { q: "What do debit and credit mean here?", a: "From your side, debit increases what the counterparty owes you (your shipments / sales), and credit reduces it (their payments). Closing balance = opening + debit − credit; a positive result means the counterparty owes you." },
      { q: "Does the counterparty fill anything in?", a: "Yes — the right-hand 'по данным [counterparty]' columns are left blank in the PDF for them to complete from their own records, then both sides sign if the balances match." },
      { q: "Is my data uploaded?", a: "The data is sent once to render the PDF and is not stored. Your draft is kept only in your browser's local storage." },
    ],
    useCases: ["Reconciling mutual settlements at period end", "Confirming or disputing a counterparty's balance", "Supporting debt collection or write-off", "A template to fill, sign and stamp by hand"],
    metaExtra: "Free reconciliation statement (акт сверки) generator: a PDF of mutual settlements with a two-sided ledger and balances. Runs in your browser.",
  },
  ru: {
    intro:
      "Составьте акт сверки взаимных расчётов с контрагентом за период и скачайте готовый PDF. Унифицированной формы нет — акт составляется в произвольной форме, поэтому генератор формирует привычную двустороннюю таблицу: ваша сторона заполняется по вашему учёту (сальдо на начало, операции дебет/кредит, обороты и сальдо на конец), а правая колонка остаётся пустой — её заполняет и возвращает контрагент. Сальдо и строка «задолженность в пользу…» считаются автоматически. Всё работает в браузере. Бесплатно, без регистрации.",
    benefits: ["Двусторонняя таблица — ваша сторона заполнена, сторона контрагента пустая", "Сальдо на начало, обороты и сальдо на конец считаются сами", "Автоматическая строка «задолженность в пользу…»", "Любой период и ссылка на договор", "Блоки подписей и печатей для обеих сторон", "Бесплатный PDF — без регистрации"],
    steps: ["Укажите обе стороны и период (и договор, если есть).", "Задайте сальдо на начало и в чью оно пользу.", "Добавьте операции: дебет (долг контрагента растёт) и кредит (их оплаты).", "Скачайте акт сверки в PDF — распечатать, подписать и отправить."],
    faq: [
      { q: "Что такое акт сверки?", a: "Это документ сверки взаимных расчётов между двумя контрагентами за период. Каждая сторона приводит свой учёт; если конечные сальдо совпадают, стороны подтверждают задолженность (или её отсутствие) подписями и печатями." },
      { q: "Есть ли официальная форма?", a: "Нет. Акт сверки составляется в произвольной форме — унифицированного бланка не существует. Генератор использует распространённую двухколоночную таблицу (ваши данные и данные контрагента), которая широко принимается." },
      { q: "Что здесь дебет и кредит?", a: "С вашей стороны дебет увеличивает долг контрагента перед вами (ваши отгрузки/реализация), кредит — уменьшает (их оплаты). Сальдо на конец = начало + дебет − кредит; положительный результат означает, что контрагент должен вам." },
      { q: "Контрагент что-то заполняет?", a: "Да — правые колонки «по данным [контрагента]» в PDF оставлены пустыми: он заполняет их по своему учёту, и при совпадении сальдо обе стороны подписывают акт." },
      { q: "Мои данные загружаются?", a: "Данные отправляются один раз для формирования PDF и не сохраняются. Черновик хранится только в локальном хранилище браузера." },
    ],
    useCases: ["Сверка взаимных расчётов на конец периода", "Подтверждение или оспаривание сальдо контрагента", "Основание для взыскания или списания долга", "Шаблон для заполнения, подписи и печати"],
    metaExtra: "Бесплатный генератор акта сверки — акт сверки взаимных расчётов в PDF, двусторонняя таблица с сальдо на начало и конец. Работает в браузере.",
  },
};

const chmodCalculatorContent: Content = {
  en: {
    intro:
      "Build Unix file permissions visually — tick read, write and execute for owner, group and others, and get the octal mode (like 755), the symbolic string (rwxr-xr-x) and a ready `chmod` command. Enter an octal value to update the checkboxes the other way. Optional setuid, setgid and sticky bits cover the fourth digit. Everything runs in your browser. Free, no sign-up.",
    benefits: [
      "Owner / group / others × read / write / execute",
      "Octal and symbolic output together",
      "Bidirectional: type 755 to sync checkboxes",
      "Optional setuid, setgid and sticky bits",
      "Copy octal, symbolic or the full chmod command",
      "Runs locally — nothing uploaded",
    ],
    steps: [
      "Toggle permissions for owner, group and others.",
      "Optionally enable special bits.",
      "Copy the octal mode, symbolic string or chmod command.",
      "Or type an octal value to drive the checkboxes.",
    ],
    faq: [
      { q: "What does chmod 755 mean?", a: "Owner can read, write and execute (7); group and others can read and execute (5). In symbolic form that is rwxr-xr-x — common for executable scripts and directories." },
      { q: "What is the symbolic form?", a: "Nine characters in three groups of rwx (or -): owner, group, others. Special bits may replace x with s/S (setuid/setgid) or t/T (sticky)." },
      { q: "When do I need setuid / setgid / sticky?", a: "Rarely for everyday files. setuid/setgid change effective user/group on execute; sticky on directories (like /tmp) restricts who can delete files. Enable them only when you know you need them." },
      { q: "Is this the same as ACL permissions?", a: "No — this calculator covers classic Unix mode bits only, not POSIX ACLs or macOS/Windows ACLs." },
      { q: "Is my data uploaded?", a: "No. Permission math runs entirely in your browser." },
    ],
    useCases: ["Setting script and directory permissions", "Checking what a mode number means", "Writing chmod commands for deploy docs", "Teaching Unix permissions"],
    metaExtra: "Free chmod calculator — octal and symbolic Unix permissions, setuid/setgid/sticky, ready chmod command. Runs in your browser.",
  },
  ru: {
    intro:
      "Соберите права доступа Unix наглядно — отметьте чтение, запись и выполнение для владельца, группы и остальных и получите восьмеричный режим (например 755), символьную строку (rwxr-xr-x) и готовую команду chmod. Введите восьмеричное число — чекбоксы обновятся. Опционально — setuid, setgid и sticky (четвёртая цифра). Всё в браузере. Бесплатно, без регистрации.",
    benefits: [
      "Владелец / группа / остальные × чтение / запись / выполнение",
      "Восьмеричный и символьный вывод сразу",
      "Двунаправленно: ввод 755 синхронизирует чекбоксы",
      "Опциональные setuid, setgid и sticky",
      "Копирование числа, символьной записи или команды",
      "Локально — ничего не загружается",
    ],
    steps: [
      "Отметьте права для владельца, группы и остальных.",
      "При необходимости включите спецбиты.",
      "Скопируйте восьмеричный режим, символьную строку или команду chmod.",
      "Или введите восьмеричное значение, чтобы обновить чекбоксы.",
    ],
    faq: [
      { q: "Что значит chmod 755?", a: "Владелец — чтение, запись и выполнение (7); группа и остальные — чтение и выполнение (5). В символьном виде это rwxr-xr-x — типично для исполняемых скриптов и каталогов." },
      { q: "Что такое символьная запись?", a: "Девять символов тремя группами rwx (или -): владелец, группа, остальные. Спецбиты могут заменить x на s/S (setuid/setgid) или t/T (sticky)." },
      { q: "Когда нужны setuid / setgid / sticky?", a: "Редко для обычных файлов. setuid/setgid меняют эффективного пользователя/группу при запуске; sticky на каталогах (как /tmp) ограничивает удаление. Включайте только когда понимаете зачем." },
      { q: "Это то же, что ACL?", a: "Нет — калькулятор покрывает только классические биты режима Unix, не POSIX ACL и не ACL macOS/Windows." },
      { q: "Данные куда-то уходят?", a: "Нет. Расчёт прав идёт полностью в браузере." },
    ],
    useCases: ["Права на скрипты и каталоги", "Понять, что означает режим", "Команды chmod для документации деплоя", "Обучение правам Unix"],
    metaExtra: "Бесплатный калькулятор chmod — восьмеричные и символьные права Unix, setuid/setgid/sticky, готовая команда chmod. В браузере.",
  },
};

const xmlFormatterContent: Content = {
  en: {
    intro:
      "Format messy XML or compress it to a single line — validate with the browser's DOMParser and see human-readable parse errors when something is wrong. Choose 2-space, 4-space or tab indentation for beautify. No upload: parsing and serialisation stay on your device. Free, no sign-up.",
    benefits: [
      "Beautify with 2 / 4 spaces or tabs",
      "Minify by stripping inter-tag whitespace",
      "DOMParser validation with clear errors",
      "No dependencies — pure browser XML",
      "One-click copy of the result",
      "Runs locally — nothing uploaded",
    ],
    steps: [
      "Paste your XML into the input.",
      "Pick an indent size if you plan to beautify.",
      "Click Beautify or Minify.",
      "Copy the result or fix any reported parse error.",
    ],
    faq: [
      { q: "Does this validate against an XSD?", a: "No — it checks well-formedness via DOMParser (application/xml). Schema validation is out of scope." },
      { q: "What does minify do?", a: "It removes insignificant whitespace between tags while keeping element structure and text content." },
      { q: "Why did I get a parser error?", a: "The markup is not well-formed — common causes are unclosed tags, mismatched names, or illegal characters in text. The message points at what the browser rejected." },
      { q: "Are namespaces preserved?", a: "Yes — attributes and tag names are serialised as the parser saw them, including prefixed names." },
      { q: "Is my XML uploaded?", a: "No. Everything runs in your browser." },
    ],
    useCases: ["Cleaning API or config XML", "Debugging malformed payloads", "Preparing readable samples for docs", "Shrinking XML before embedding"],
    metaExtra: "Free XML formatter: beautify with 2 or 4 spaces or tabs, minify, and validate with clear parse errors. Parsing happens on your device, nothing is uploaded.",
  },
  ru: {
    intro:
      "Приведите запутанный XML в порядок или сожмите в одну строку — проверка через DOMParser браузера, при ошибке — понятное сообщение. Для форматирования выберите отступ 2/4 пробела или tab. Без загрузки: разбор и сериализация на устройстве. Бесплатно, без регистрации.",
    benefits: [
      "Форматирование с отступом 2 / 4 или tab",
      "Минификация без лишних пробелов между тегами",
      "Валидация DOMParser с понятными ошибками",
      "Без зависимостей — чистый браузерный XML",
      "Копирование результата в один клик",
      "Локально — ничего не загружается",
    ],
    steps: [
      "Вставьте XML во входное поле.",
      "Выберите размер отступа для форматирования.",
      "Нажмите «Форматировать» или «Минифицировать».",
      "Скопируйте результат или исправьте ошибку разбора.",
    ],
    faq: [
      { q: "Это проверка по XSD?", a: "Нет — проверяется корректность разметки через DOMParser (application/xml). Схемы не поддерживаются." },
      { q: "Что делает минификация?", a: "Убирает незначимые пробелы между тегами, сохраняя структуру элементов и текст." },
      { q: "Почему ошибка парсера?", a: "Разметка некорректна — часто незакрытые теги, несовпадение имён или недопустимые символы. Сообщение показывает, что отклонил браузер." },
      { q: "Пространства имён сохраняются?", a: "Да — атрибуты и имена тегов сериализуются так, как их увидел парсер, включая префиксы." },
      { q: "XML куда-то уходит?", a: "Нет. Всё выполняется в браузере." },
    ],
    useCases: ["Чистка XML из API и конфигов", "Отладка битых payload", "Читаемые примеры для документации", "Сжатие XML перед встраиванием"],
    metaExtra: "Бесплатный форматтер XML: отступы 2 или 4 пробела либо табы, минификация и проверка с понятными ошибками разбора. Файлы остаются на устройстве.",
  },
};

const minifyBeautifyContent: Content = {
  en: {
    intro:
      "Beautify or minify HTML, CSS and JavaScript in one place. Formatting uses js-beautify; CSS/HTML minify is a conservative strip of comments and extra whitespace; JS minify uses Terser. Heavy parsers load only when you run the tool, so the page stays light. See byte size before and after. Everything stays in your browser. Free, no sign-up.",
    benefits: [
      "HTML, CSS and JS in one tool",
      "Beautify via js-beautify",
      "Conservative CSS/HTML minify",
      "JS minify with Terser",
      "Dynamic import — libraries load on demand",
      "Size before / after with percent change",
    ],
    steps: [
      "Pick the language and beautify or minify.",
      "Paste your code.",
      "Click Run and wait for the result.",
      "Copy the output and check the size stats.",
    ],
    faq: [
      { q: "Will minify break my HTML?", a: "The HTML/CSS minify is conservative (comments and excess whitespace). It does not rewrite markup structure; always spot-check critical templates." },
      { q: "Does JS minify understand modern syntax?", a: "Terser handles contemporary ECMAScript. Unusual or incomplete snippets may fail — the error message will say so." },
      { q: "Why is the first run slower?", a: "js-beautify and Terser are loaded dynamically on first use so they do not bloat the initial page bundle." },
      { q: "Is my code uploaded?", a: "No. Processing happens entirely in your browser." },
      { q: "Can I choose indent size?", a: "Beautify uses a 2-space indent by default — enough for readable output without extra controls." },
    ],
    useCases: ["Cleaning pasted frontend snippets", "Preparing demos and gists", "Shrinking inline CSS/JS", "Quick format before code review"],
    metaExtra: "Free HTML, CSS and JavaScript beautifier and minifier using js-beautify and Terser in your browser, with file size before and after each run.",
  },
  ru: {
    intro:
      "Форматируйте или минифицируйте HTML, CSS и JavaScript в одном месте. Форматирование — js-beautify; минификация CSS/HTML — консервативное удаление комментариев и лишних пробелов; JS — через Terser. Тяжёлые парсеры подгружаются только при запуске. Смотрите размер до и после. Всё в браузере. Бесплатно, без регистрации.",
    benefits: [
      "HTML, CSS и JS в одном инструменте",
      "Форматирование через js-beautify",
      "Консервативная минификация CSS/HTML",
      "Минификация JS через Terser",
      "Динамический импорт — библиотеки по требованию",
      "Размер до / после с процентом изменения",
    ],
    steps: [
      "Выберите язык и режим (форматировать / минифицировать).",
      "Вставьте код.",
      "Нажмите «Выполнить» и дождитесь результата.",
      "Скопируйте вывод и посмотрите статистику размера.",
    ],
    faq: [
      { q: "Минификация сломает HTML?", a: "Для HTML/CSS минификация консервативная (комментарии и лишние пробелы). Структуру разметки она не переписывает — критичные шаблоны лучше проверить глазами." },
      { q: "JS minify понимает современный синтаксис?", a: "Terser умеет современный ECMAScript. Необычные или незавершённые фрагменты могут дать ошибку — сообщение об этом скажет." },
      { q: "Почему первый запуск медленнее?", a: "js-beautify и Terser подгружаются динамически при первом использовании, чтобы не раздувать начальный бандл страницы." },
      { q: "Код куда-то уходит?", a: "Нет. Обработка полностью в браузере." },
      { q: "Можно выбрать размер отступа?", a: "Форматирование по умолчанию с отступом в 2 пробела — достаточно для читаемого результата без лишних настроек." },
    ],
    useCases: ["Чистка вставленных фронтенд-фрагментов", "Подготовка демо и gist", "Сжатие inline CSS/JS", "Быстрый формат перед ревью"],
    metaExtra: "Бесплатное форматирование и минификация HTML, CSS и JavaScript через js-beautify и Terser прямо в браузере, с размером кода до и после обработки.",
  },
};

const cronBuilderContent: Content = {
  en: {
    intro:
      "Build a standard 5-field cron expression from presets — every minute, every hour, daily at HH:MM, weekly on a weekday, monthly on a day — or edit the five fields yourself. See a plain-language description and the next run times, then copy the expression. Uses the same parser as our cron expression parser. Free, no sign-up.",
    benefits: [
      "Presets for common schedules",
      "Custom minute / hour / day / month / weekday fields",
      "Human-readable schedule summary",
      "Next five run times preview",
      "One-click copy of the cron string",
      "Shares logic with the cron parser tool",
    ],
    steps: [
      "Pick a preset or switch to Custom.",
      "Adjust time, weekday or day-of-month as needed.",
      "Read the description and upcoming runs.",
      "Copy the cron expression into your crontab or scheduler.",
    ],
    faq: [
      { q: "Which cron dialect is this?", a: "Standard 5-field cron (minute hour day-of-month month day-of-week). It does not cover seconds fields or systemd OnCalendar." },
      { q: "How is this different from the cron parser?", a: "The parser explains an expression you already have; the builder helps you create one from presets and fields. Both reuse the same description and next-run logic." },
      { q: "Are times local or UTC?", a: "Next runs are shown in your local timezone — the same clock your browser uses." },
      { q: "Can I use names like MON or JAN?", a: "In Custom mode you can enter numeric fields or names the shared parser accepts (e.g. mon, jan)." },
      { q: "Is anything uploaded?", a: "No. Building and previewing run entirely in your browser." },
    ],
    useCases: ["Writing crontab entries", "CI and backup schedules", "Explaining a schedule to teammates", "Quick daily / weekly job templates"],
    metaExtra: "Free cron expression builder: start from hourly, daily, weekly or monthly presets or edit five fields, read the summary and preview the next runs.",
  },
  ru: {
    intro:
      "Соберите стандартное cron-выражение из 5 полей по пресетам — каждую минуту, каждый час, ежедневно в HH:MM, еженедельно по дню, ежемесячно числа N — или отредактируйте пять полей сами. Смотрите описание простыми словами и ближайшие запуски, затем скопируйте выражение. Тот же парсер, что у инструмента разбора cron. Бесплатно, без регистрации.",
    benefits: [
      "Пресеты для типичных расписаний",
      "Свои поля минута / час / день / месяц / день недели",
      "Понятное текстовое описание",
      "Превью ближайших пяти запусков",
      "Копирование cron-строки в один клик",
      "Общая логика с инструментом разбора cron",
    ],
    steps: [
      "Выберите пресет или режим «Свой вариант».",
      "При необходимости поправьте время, день недели или число месяца.",
      "Прочитайте описание и ближайшие запуски.",
      "Скопируйте выражение в crontab или планировщик.",
    ],
    faq: [
      { q: "Какой диалект cron?", a: "Стандартные 5 полей (минута час день-месяца месяц день-недели). Без поля секунд и без systemd OnCalendar." },
      { q: "Чем отличается от разбора cron?", a: "Парсер объясняет уже готовое выражение; конструктор помогает создать его из пресетов и полей. Описание и ближайшие запуски считаются одной логикой." },
      { q: "Время локальное или UTC?", a: "Ближайшие запуски показываются в вашем локальном часовом поясе — том же, что использует браузер." },
      { q: "Можно ли писать MON или JAN?", a: "В режиме «Свой вариант» можно вводить числа или имена, которые принимает общий парсер (например mon, jan)." },
      { q: "Что-то загружается?", a: "Нет. Сборка и превью полностью в браузере." },
    ],
    useCases: ["Записи в crontab", "Расписания CI и бэкапов", "Объяснить расписание команде", "Шаблоны ежедневных / еженедельных задач"],
    metaExtra: "Бесплатный конструктор cron: пресеты от каждой минуты до раза в месяц или ручная настройка пяти полей, описание расписания и пять ближайших запусков.",
  },
};

const colorPaletteContent: Content = {
  en: {
    intro:
      "Generate a color palette from any base color — tints (lighter), shades (darker), plus complementary, analogous and triad harmonies. Click any swatch to copy its hex. Pure HSL math in your browser; nothing is uploaded. Built for “color palette generator”, “color shades” and “tints and shades” searches alongside our color converter. Free, no sign-up.",
    benefits: [
      "Tints and shades in stepped scales",
      "Complementary, analogous and triad harmonies",
      "Hex on every swatch — click to copy",
      "Accepts hex, rgb, hsl or CSS color names",
      "Color picker plus text input",
      "Local HSL math — no dependencies",
    ],
    steps: [
      "Enter or pick a base color.",
      "Browse tints, shades and harmony rows.",
      "Click a swatch to copy its hex.",
      "Paste into CSS, Figma or design tokens.",
    ],
    faq: [
      { q: "What is a tint vs a shade?", a: "A tint mixes the color toward white (higher lightness); a shade mixes toward black (lower lightness). Both keep the same hue and saturation in this tool." },
      { q: "How is complementary calculated?", a: "Complementary is the hue 180° opposite on the HSL wheel; analogous uses ±30°; triad uses 0° / 120° / 240°." },
      { q: "How is this different from the color converter?", a: "The converter shows HEX/RGB/HSL for one color. This page builds a palette of related colors for design systems and UI themes." },
      { q: "Are the results accessible contrast pairs?", a: "No — this generates related hues and lightness steps. Check contrast separately for text on backgrounds." },
      { q: "Is my color uploaded?", a: "No. All conversions run in your browser." },
    ],
    useCases: ["UI theme starter palettes", "Brand tint/shade scales", "Quick harmony exploration", "Copying hex into design tokens"],
    metaExtra: "Free color palette generator — tints, shades, complementary, analogous and triad harmonies. Copy hex swatches in your browser.",
  },
  ru: {
    intro:
      "Сгенерируйте палитру из любого базового цвета — оттенки светлее (tints) и темнее (shades), плюс комплементарная, аналоговые и триадная гармонии. Клик по свотчу копирует hex. Чистая HSL-математика в браузере; ничего не загружается. Рядом с нашим конвертером цветов — под запросы «color palette generator», «color shades», «tints and shades». Бесплатно, без регистрации.",
    benefits: [
      "Светлее и темнее ступенями",
      "Комплементарная, аналоговые и триадная гармонии",
      "Hex на каждом свотче — клик копирует",
      "Принимает hex, rgb, hsl и CSS-имена",
      "Пипетка и текстовый ввод",
      "Локальная HSL-математика — без зависимостей",
    ],
    steps: [
      "Введите или выберите базовый цвет.",
      "Просмотрите ряды оттенков и гармоний.",
      "Кликните свотч, чтобы скопировать hex.",
      "Вставьте в CSS, Figma или токены дизайна.",
    ],
    faq: [
      { q: "Чем tint отличается от shade?", a: "Tint смешивает цвет к белому (выше lightness); shade — к чёрному (ниже lightness). Оттенок (hue) и насыщенность в этом инструменте сохраняются." },
      { q: "Как считается комплементарная?", a: "Комплементарная — hue на 180° напротив на HSL-круге; аналоговые — ±30°; триада — 0° / 120° / 240°." },
      { q: "Чем отличается от конвертера цветов?", a: "Конвертер показывает HEX/RGB/HSL одного цвета. Эта страница строит палитру родственных цветов для дизайн-систем и UI-тем." },
      { q: "Это пары с доступным контрастом?", a: "Нет — здесь родственные оттенки и ступени яркости. Контраст текста на фоне проверяйте отдельно." },
      { q: "Цвет куда-то уходит?", a: "Нет. Все преобразования в браузере." },
    ],
    useCases: ["Стартовые палитры UI-тем", "Шкалы оттенков бренда", "Быстрый разбор гармоний", "Копирование hex в токены дизайна"],
    metaExtra: "Бесплатный генератор палитры — оттенки светлее/темнее, комплементарная, аналоговые и триада. Копируйте hex-свотчи в браузере.",
  },
};

const content: Record<string, Content> = {
  invoice,
  "rental-yield": rentalYield,
  nda,
  "inspection-report": inspection,
  "hourly-rate": hourly,
  "self-employed-tax": tax,
  receipt,
  "utm-builder": utm,
  quote,
  "email-signature": sig,
  "ad-roi": adroi,
  "unit-economics": unitEcon,
  "purchase-order": po,
  "change-order": changeOrder,
  "statement-of-work": statementOfWork,
  "progress-invoice": progressInvoice,
  "qr-code": qr,
  "delivery-note": delivery,
  timesheet,
  "gift-certificate": giftCert,
  "loan-calculator": loanCalc,
  "tip-calculator": tipCalc,
  "percentage-calculator": pctCalc,
  "password-generator": passwordGen,
  "json-formatter": jsonFormatter,
  base64: base64Content,
  "jwt-decoder": jwtContent,
  "regex-tester": regexContent,
  "url-encode": urlContent,
  uuid: uuidContent,
  hash: hashContent,
  timestamp: timestampContent,
  color: colorContent,
  "text-diff": diffContent,
  "cron-parser": cronContent,
  "vat-calculator": vatCalc,
  "discount-calculator": discountCalc,
  "compound-interest": compoundCalc,
  "margin-calculator": marginCalc,
  "date-difference": dateDiffCalc,
  "age-calculator": ageCalc,
  "word-counter": wordCounterContent,
  "llc-cost": llcCost,
  "case-converter": caseConverterContent,
  "lorem-ipsum": loremContent,
  "image-size-checker": imageSizeContent,
  "css-gradient-generator": cssGradientContent,
  "image-file-size": imageFileSizeContent,
  "aspect-ratio-calculator": aspectRatioContent,
  "break-even-calculator": breakEvenContent,
  "password-strength": pwdStrengthContent,
  "json-to-csv": jsonCsvContent,
  "json-to-types": jsonTypesContent,
  "yaml-json": yamlJsonContent,
  "markdown-preview": mdPreviewContent,
  "image-to-base64": imgBase64Content,
  "sql-formatter": sqlFormatterContent,
  "webp-converter": webpConverterContent,
  "wifi-qr-code": wifiQrContent,
  "margin-vat": marginVatContent,
  "marketplace-payout": mpPayoutContent,
  "marketplace-price": mpPriceContent,
  "marketplace-commissions": mpCommContent,
  "marketplace-taxes": mpTaxContent,
  "schet-faktura": schetFakturaContent,
  upd: updContent,
  torg12: torg12Content,
  "akt-sverki": aktSverkiContent,
  "chmod-calculator": chmodCalculatorContent,
  "xml-formatter": xmlFormatterContent,
  "minify-beautify": minifyBeautifyContent,
  "cron-builder": cronBuilderContent,
  "color-palette": colorPaletteContent,
};

/**
 * While FREE_MODE is on every PDF download is free, so landing copy that talks about a
 * paid unlock would contradict the tool page ("Free" badge). These pairs swap the
 * paywall wording for the truthful free wording; with FREE_MODE off the source copy shows.
 */
const FREE_WORDING: [string, string][] = [
  ["Preview it for free, then unlock a clean PDF for a small one-time fee.", "Preview it, then download the clean PDF. It is free."],
  ["You only pay a small one-time fee when you want to download the clean, watermark-free PDF.", "Downloading the clean, watermark-free PDF is free too."],
  ["Preview for free, then unlock the clean PDF to sign.", "Preview it, then download the clean PDF to sign. It is free."],
  ["A small one-time fee unlocks the clean, watermark-free PDF.", "The clean, watermark-free PDF is free to download too."],
  ["A small one-time fee unlocks the clean PDF.", "The clean PDF is free to download too."],
  ["a small one-time fee unlocks the clean, watermark-free file.", "the clean, watermark-free file is free to download too."],
  ["Free to build, a small fee to download the clean PDF.", "Free to build and download."],
  ["Free to build, a small fee to download.", "Free to build and download."],
  ["Посмотрите превью бесплатно, затем разблокируйте чистый PDF за небольшую разовую плату.", "Посмотрите превью, затем скачайте чистый PDF. Это бесплатно."],
  ["Небольшая разовая плата берётся только за скачивание чистого PDF без водяного знака.", "Чистый PDF без водяного знака тоже скачивается бесплатно."],
  ["Посмотрите превью бесплатно, затем разблокируйте чистый PDF для подписи.", "Посмотрите превью, затем скачайте чистый PDF для подписи. Это бесплатно."],
  ["Небольшая разовая плата снимает водяной знак и даёт чистый PDF.", "Чистый PDF без водяного знака тоже скачивается бесплатно."],
  ["Небольшая разовая плата снимает водяной знак.", "PDF без водяного знака тоже скачивается бесплатно."],
  ["небольшая разовая плата снимает водяной знак.", "PDF без водяного знака тоже скачивается бесплатно."],
  ["Собрать бесплатно, скачать чистый PDF — за небольшую плату.", "Собрать и скачать бесплатно."],
  ["Собрать бесплатно, скачать — за небольшую плату.", "Собрать и скачать бесплатно."],
];

function freeWording<T>(v: T): T {
  if (typeof v === "string") {
    let out: string = v;
    for (const [a, b] of FREE_WORDING) out = out.split(a).join(b);
    return out as T;
  }
  if (Array.isArray(v)) return v.map(freeWording) as T;
  if (v && typeof v === "object") {
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, freeWording(x)])) as T;
  }
  return v;
}

export function getToolContent(slug: string, locale: Locale): ToolContent | null {
  const c = content[slug]?.[locale] ?? null;
  return c && FREE_MODE ? freeWording(c) : c;
}
