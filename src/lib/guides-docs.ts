import type { Guide, GuideBody } from "@/lib/guides";

/** Guides for the PDF document tools. Legal points cite only pages opened on the date shown. */

const PP26 = "http://publication.pravo.gov.ru/document/0001202601230017";
const FNS_UPD = "https://www.nalog.gov.ru/rn77/about_fts/about_nalog/4319219/";
const GKS132 = "https://www.consultant.ru/document/cons_doc_LAW_21722/";
const ART9 = "https://www.consultant.ru/document/cons_doc_LAW_122855/b24121ba7152f33673608559f2ca844ef5b6a74c/";

type Faq = [string, string][];
type Sections = [string, ...(string | string[])[]][];

function body(
  title: string,
  description: string,
  intro: string,
  sections: Sections,
  faq: Faq,
  cta: string,
  sources?: GuideBody["sources"],
): GuideBody {
  return {
    title,
    description,
    intro,
    sections: sections.map(([h, ...p]) => ({ h, p })),
    faq: faq.map(([q, a]) => ({ q, a })),
    cta,
    ...(sources ? { sources } : {}),
  };
}

function guide(slug: string, toolSlug: string, en: GuideBody, ru: GuideBody): Guide {
  return { slug, toolSlug, updated: "2026-12-29", content: { en, ru } };
}

const src = (locale: "en" | "ru", links: [string, string][]): GuideBody["sources"] => ({
  title: locale === "ru" ? "Источники (Россия)" : "Sources (Russia)",
  checked: locale === "ru" ? "проверено 29 декабря 2026" : "checked 29 December 2026",
  links: links.map(([label, url]) => ({ label, url })),
});

export const DOC_GUIDES: Guide[] = [
  guide(
    "how-to-write-a-receipt",
    "receipt",
    body(
      "How to write a receipt for a payment",
      "What a payment receipt should contain, how it differs from an invoice, and how to number and keep receipts. Free receipt generator included.",
      "A receipt is the proof that money changed hands. The customer keeps it for returns, expense claims and their own books; you keep a copy so your income can be traced. It takes a minute to write if you know what belongs on it.",
      [
        ["What to put on a receipt", "Include enough that someone who was not there can understand the sale:", ["Your name or business name and contact details", "Who paid", "A receipt number and the date of payment", "What was paid for, with quantity and price", "Tax, if you charge it, and the total", "How it was paid: cash, card or bank transfer"]],
        ["Receipt or invoice?", "An invoice asks for money and is sent before payment. A receipt confirms money has arrived and is issued after. If a customer pays an invoice, quote the invoice number on the receipt so the two can be matched."],
        ["Numbering and keeping copies", "Number receipts in sequence and never reuse a number. If you void one, keep it and mark it as void: a gap in the sequence raises questions later. Store a copy of every PDF in one folder, named by number and date."],
        ["Partial payments and deposits", "Write the amount actually received, not the price of the whole job. State that it is a deposit or part payment and show what is still owed, so the receipt cannot be read as payment in full."],
        ["When a simple receipt is not enough", "Many countries require a fiscal or cash-register receipt for some sales, or specific wording for tax invoices. A receipt you draw up yourself does not replace those. Check the rules for your country and type of business."],
      ],
      [
        ["Does a receipt need a signature?", "Usually it is not required for an everyday sale, but a signature helps with cash payments, where there is no bank record."],
        ["Can I send a receipt as a PDF?", "Yes. A PDF is easy to send and keep, and its layout does not change between devices."],
        ["What if I made a mistake?", "Void the wrong receipt, keep it, and issue a new one with the next number. Do not quietly edit an issued document."],
        ["Is a receipt proof of ownership?", "It shows that a payment was made for something. It helps as evidence, but it is not a title document."],
      ],
      "Create a receipt",
    ),
    body(
      "Как написать расписку-квитанцию об оплате",
      "Что указать в квитанции об оплате, чем она отличается от счёта, как нумеровать и хранить копии. Бесплатный генератор квитанций.",
      "Квитанция подтверждает, что деньги получены. Покупателю она нужна для возврата и отчёта о расходах, вам — чтобы каждый приход можно было проследить. Составить её можно за минуту, если знать, что в ней должно быть.",
      [
        ["Что указать в квитанции", "Документ должен быть понятен человеку, который не видел саму сделку:", ["Ваше имя или название и контакты", "Кто заплатил", "Номер квитанции и дата оплаты", "За что заплачено, с количеством и ценой", "Налог, если вы его начисляете, и итоговая сумма", "Способ оплаты: наличные, карта или перевод"]],
        ["Квитанция или счёт", "Счёт просит оплатить и выставляется до платежа. Квитанция подтверждает, что деньги пришли, и выдаётся после. Если оплачен счёт, укажите в квитанции его номер, чтобы документы сопоставлялись."],
        ["Нумерация и копии", "Нумеруйте квитанции по порядку и не используйте номер дважды. Испорченную не удаляйте, а помечайте как аннулированную: пропуски в нумерации потом вызывают вопросы. Копии PDF держите в одной папке с номером и датой в имени."],
        ["Предоплата и частичная оплата", "Пишите сумму, которую действительно получили, а не стоимость всей работы. Отметьте, что это предоплата или часть оплаты, и укажите остаток, чтобы квитанцию нельзя было принять за полный расчёт."],
        ["Когда такой квитанции недостаточно", "Во многих странах для части продаж обязателен кассовый чек, а в России это регулируется законом о контрольно-кассовой технике. Самостоятельно составленная квитанция чек не заменяет. Проверьте правила для своей страны и вида деятельности."],
      ],
      [
        ["Нужна ли подпись?", "Для обычной продажи чаще всего нет, но при расчёте наличными подпись полезна: банковской записи о платеже не остаётся."],
        ["Можно отправить квитанцию в PDF?", "Да. PDF удобно переслать и хранить, и он одинаково выглядит на любом устройстве."],
        ["Что делать, если ошибся?", "Аннулируйте неверную квитанцию, сохраните её и выпишите новую со следующим номером. Не исправляйте выданный документ задним числом."],
        ["Заменяет ли квитанция кассовый чек?", "Нет. Если по закону нужен чек, выдавайте чек."],
      ],
      "Создать квитанцию",
    ),
  ),
  guide(
    "what-is-a-delivery-note",
    "delivery-note",
    body(
      "What is a delivery note and what goes on it",
      "A delivery note lists what was shipped and records that it arrived. What to include, how it differs from an invoice and a packing list, and how to handle shortages.",
      "A delivery note travels with goods and records what was sent and what was received. Its value shows up when something is missing or damaged: a signed note settles what arrived and when.",
      [
        ["What a delivery note should contain", "Keep it to facts that can be checked at the door:", ["A number and date", "Sender and recipient with addresses", "A reference to the order or contract", "Each item with its unit and quantity", "Lines for who released and who received the goods"]],
        ["Delivery note, packing list, invoice", "A packing list describes how the goods are packed, box by box. A delivery note confirms what is handed over. An invoice asks for payment and carries prices. One shipment can have all three, and they should agree on quantities."],
        ["Receiving: check before signing", "Count packages and compare them with the note while the courier is still there. If something is short or damaged, write it on both copies, with the date, before signing. A clean signature is usually read as acceptance of what the note lists."],
        ["Keeping two copies", "Print two copies: the recipient keeps one and the signed second copy returns to the sender. Attach the signed copy to the invoice when you file it."],
      ],
      [
        ["Is a delivery note a legal document?", "It is evidence of handover. Its legal weight depends on your contract and local accounting rules."],
        ["Do prices belong on a delivery note?", "They are optional. Many businesses leave them off so warehouse staff and couriers see quantities only."],
        ["Who keeps the signed copy?", "The sender needs it to prove delivery; the recipient keeps their own to check against the invoice."],
        ["Can one order have several delivery notes?", "Yes. With part shipments, give each its own number and list only what is in that shipment."],
      ],
      "Create a delivery note",
    ),
    body(
      "Накладная на отпуск товара: что это и как заполнить",
      "Накладная фиксирует, что отгружено и что получено. Что в ней указать, чем она отличается от счёта и как оформить недостачу.",
      "Накладная едет вместе с товаром и фиксирует, что отправили и что приняли. Она выручает, когда чего-то не хватает или что-то повреждено: подписанный документ показывает, что и когда получено.",
      [
        ["Что должно быть в накладной", "Только то, что можно проверить при приёмке:", ["Номер и дата", "Отправитель и получатель с адресами", "Ссылка на заказ или договор", "Каждая позиция с единицей измерения и количеством", "Подписи того, кто отпустил, и того, кто получил"]],
        ["Накладная, упаковочный лист, счёт", "Упаковочный лист описывает, как товар разложен по местам. Накладная подтверждает передачу. Счёт просит оплату и содержит цены. На одну отгрузку могут быть все три, и количества в них должны совпадать."],
        ["Приёмка: проверьте до подписи", "Пересчитайте места и сверьте с накладной, пока перевозчик не уехал. Недостачу или повреждение запишите в оба экземпляра с датой и только потом подписывайте. Подпись без замечаний обычно читается как приёмка всего перечисленного."],
        ["Два экземпляра", "Один остаётся получателю, второй с подписями возвращается отправителю. Подшивайте его вместе со счётом."],
      ],
      [
        ["Чем она отличается от ТОРГ-12?", "ТОРГ-12 — конкретная унифицированная форма, принятая в России. Простая накладная — свободная форма; если она служит первичным учётным документом, в ней должны быть обязательные реквизиты."],
        ["Нужны ли в накладной цены?", "Не обязательно для складской передачи, но для учёта обычно нужны суммы или хотя бы измерители количества."],
        ["Можно ли оформить несколько накладных на один заказ?", "Да. При отгрузке частями каждой даётся свой номер и перечисляется только то, что едет в этой партии."],
        ["Кому нужен подписанный экземпляр?", "Отправителю — чтобы доказать передачу. Получатель хранит свой для сверки со счётом."],
      ],
      "Создать накладную",
    ),
  ),
  guide(
    "how-to-fill-in-a-timesheet",
    "timesheet",
    body(
      "How to fill in a timesheet clients approve",
      "How to record hours so a client can approve them without questions: entries by date, useful notes, rounding and breaks. Free timesheet generator.",
      "A timesheet turns your working hours into something a client or manager can check and approve. The disputes rarely come from the total. They come from entries nobody can understand a month later.",
      [
        ["One line per date and task", "Write the date, the hours and a short note on what was done. “Development, 6 h” invites questions; “checkout form: validation and error messages, 6 h” rarely does."],
        ["Record on the day", "Hours reconstructed at the end of the month drift. Note them as you finish each block of work, even roughly, and tidy the wording later."],
        ["Agree the rules in advance", "Settle these before the first invoice:", ["The smallest unit you bill, for example a quarter or half hour", "Whether calls, travel and revisions count", "Whether unpaid breaks are excluded", "Who approves the timesheet and by when"]],
        ["From hours to money", "Total pay is total hours multiplied by the rate. If different work has different rates, keep separate timesheets or separate invoice lines, so each rate can be checked."],
        ["Send it with the invoice", "Attach the approved timesheet to the invoice for the same period. The client's accounts team then has the evidence without asking you."],
      ],
      [
        ["How detailed should notes be?", "Enough for someone to recognise the work: the feature, document or meeting. A sentence is plenty."],
        ["Should I round up?", "Round only the way you agreed. Silent rounding up is the quickest way to lose a client's trust."],
        ["Can a timesheet replace an invoice?", "No. It supports the invoice; the invoice is the request for payment."],
        ["What period should one timesheet cover?", "A week or a month is usual. Match it to your billing cycle."],
      ],
      "Create a timesheet",
    ),
    body(
      "Табель учёта часов для фрилансера: как заполнить",
      "Как записывать часы, чтобы заказчик согласовал их без вопросов: записи по датам, понятные пометки, округление и перерывы.",
      "Табель превращает рабочие часы в то, что заказчик может проверить и согласовать. Споры редко начинаются из-за итога — чаще из-за записей, которые через месяц никто не может расшифровать. Речь о табеле для расчётов с заказчиком, а не о кадровом табеле работодателя.",
      [
        ["Строка на дату и задачу", "Пишите дату, часы и коротко, что сделано. «Разработка, 6 ч» вызывает вопросы, а «форма оплаты: проверка полей и сообщения об ошибках, 6 ч» — почти никогда."],
        ["Записывайте в тот же день", "Часы, восстановленные в конце месяца, расходятся с правдой. Отмечайте после каждого блока работы, формулировки причешете потом."],
        ["Договоритесь о правилах заранее", "До первого счёта решите:", ["Какая минимальная единица оплаты, например четверть или половина часа", "Входят ли созвоны, дорога и правки", "Исключаются ли перерывы", "Кто согласует табель и в какой срок"]],
        ["От часов к деньгам", "Сумма — это часы, умноженные на ставку. Если у разных работ разные ставки, ведите отдельные табели или отдельные строки в счёте, чтобы каждую ставку можно было проверить."],
        ["Отправляйте вместе со счётом", "Приложите согласованный табель к счёту за тот же период: у бухгалтерии заказчика сразу будет обоснование."],
      ],
      [
        ["Насколько подробными делать пометки?", "Чтобы работу можно было узнать: функция, документ, встреча. Одной фразы достаточно."],
        ["Можно ли округлять вверх?", "Только так, как договорились. Тихое округление — быстрый способ потерять доверие."],
        ["Заменяет ли табель счёт?", "Нет. Он подтверждает счёт, а оплату просит счёт."],
        ["За какой период делать один табель?", "Обычно за неделю или месяц — в такт расчётам."],
      ],
      "Создать табель",
    ),
  ),
  guide(
    "how-to-make-a-gift-certificate",
    "gift-certificate",
    body(
      "How to make a gift certificate for your business",
      "What a gift certificate should say, how to prevent double use with codes, what to write about expiry, and how to print it. Free designs included.",
      "A gift certificate is money paid now for a service used later. That makes the wording matter: the holder should know what they can get and until when, and you should be able to tell a real certificate from a copy.",
      [
        ["What to print on it", "Short and unambiguous:", ["Your business name and how to book or redeem", "The value: an amount or a named service", "The recipient and a short message, if wanted", "A unique code", "The expiry date and main conditions"]],
        ["Codes stop double use", "Give every certificate its own code and keep a list with value, buyer, date sold and date used. Mark it used when redeemed. Without a list a copied PDF can be presented twice."],
        ["Amount or service", "An amount is flexible and survives price changes on your side. A named service feels more personal, but say what happens if that service is withdrawn or its price rises."],
        ["Expiry and local rules", "Many countries limit how short an expiry period may be, or require refunds in some cases. Check consumer rules where you sell before printing a date and a “non-refundable” line."],
        ["Printing and sending", "A landscape PDF prints well on thick paper and can also be sent by email or messenger. Print at actual size and check that the code is readable."],
      ],
      [
        ["Can I use my own artwork?", "Yes, the generator accepts your own background image; keep text areas calm so the value and code stay readable."],
        ["What if the holder spends less than the value?", "Decide in advance whether the rest is kept on the code or not returned, and write it in the conditions."],
        ["Is a certificate a tax document?", "No. Record the sale the way your tax rules require, including any cash receipt."],
        ["Should the buyer's name be on it?", "It is optional. The recipient's name and a message usually matter more."],
      ],
      "Design a certificate",
    ),
    body(
      "Как сделать подарочный сертификат для своего дела",
      "Что написать в подарочном сертификате, как защититься от повторного использования, что указать про срок и как напечатать.",
      "Подарочный сертификат — это деньги сейчас за услугу потом. Поэтому важны формулировки: получатель должен понимать, что и до какого числа получит, а вы — отличать настоящий сертификат от копии.",
      [
        ["Что напечатать", "Коротко и без двусмысленности:", ["Название и способ записаться или воспользоваться", "Номинал: сумма или конкретная услуга", "Получатель и пожелание, если нужно", "Уникальный код", "Срок действия и основные условия"]],
        ["Код против повторного использования", "Дайте каждому сертификату свой код и ведите список: номинал, покупатель, дата продажи и дата использования. Без списка скопированный PDF могут предъявить дважды."],
        ["Сумма или услуга", "Сумма гибче и переживает изменение ваших цен. Услуга выглядит личнее, но напишите, что будет, если услугу уберут или она подорожает."],
        ["Срок и права покупателя", "Законы о защите потребителей могут ограничивать условия о сроке и невозврате. Проверьте правила своей страны, прежде чем писать «деньги не возвращаются»."],
        ["Печать и отправка", "Альбомный PDF хорошо печатается на плотной бумаге и отправляется в мессенджер. Печатайте в реальном размере и проверьте, что код читается."],
      ],
      [
        ["Можно ли поставить свой фон?", "Да, генератор принимает вашу картинку. Оставьте под текст спокойные участки."],
        ["Что, если потратили не всю сумму?", "Решите заранее, остаётся ли остаток на коде, и напишите это в условиях."],
        ["Нужен ли чек при продаже сертификата?", "Оформляйте оплату так, как требуют кассовые и налоговые правила вашей страны: сам сертификат чек не заменяет."],
        ["Обязательно ли указывать имя покупателя?", "Нет. Имя получателя и пожелание обычно важнее."],
      ],
      "Оформить сертификат",
    ),
  ),
  guide(
    "how-to-write-a-statement-of-work",
    "statement-of-work",
    body(
      "How to write a statement of work (SOW)",
      "The sections of a statement of work, how to write deliverables and acceptance criteria that can be checked, and how to handle changes.",
      "A statement of work says what will be delivered, by when, for how much and how the client confirms it is done. Written well, it answers most “is this included?” questions before they are asked.",
      [
        ["The sections that matter", "A working SOW covers:", ["The parties and project dates", "Background and objectives", "Deliverables with due dates", "What is out of scope", "Acceptance criteria and assumptions", "Payment milestones and terms", "How changes are agreed"]],
        ["Write deliverables you can check", "“Improve the website” cannot be accepted or rejected. “Five page templates, delivered as source files, working on phone and desktop” can."],
        ["Out of scope is not optional", "List what a reasonable client might assume is included: content writing, hosting, support after launch, third-party fees. It is the cheapest dispute prevention there is."],
        ["Tie payments to milestones", "Each milestone should name a result, an amount and its share of the total. Check that the amounts add up to the fee."],
        ["Changes", "Say that extra work needs a written change order with its price and new dates, signed before the work starts."],
      ],
      [
        ["Is an SOW a contract?", "It can form part of one. Usually a master agreement holds the legal terms and the SOW describes a particular job."],
        ["Who writes it?", "Normally the provider drafts it and the client comments; both sign."],
        ["How long should it be?", "Long enough to settle scope and acceptance. Two to four pages covers most small projects."],
        ["What if the scope changes mid-project?", "Record it in a change order rather than editing the signed SOW."],
      ],
      "Create a statement of work",
    ),
    body(
      "Техническое задание и объём работ (SOW): как составить",
      "Разделы документа об объёме работ, как описать результаты и критерии приёмки, чтобы их можно было проверить, и как оформлять изменения.",
      "Документ об объёме работ фиксирует, что будет сделано, к какому сроку, за сколько и как заказчик подтвердит приёмку. Хорошо составленный, он отвечает на вопрос «а это входит?» раньше, чем его задают.",
      [
        ["Разделы, без которых нельзя", "Рабочий документ содержит:", ["Стороны и сроки проекта", "Предпосылки и цели", "Результаты со сроками", "Что не входит в объём", "Критерии приёмки и допущения", "Этапы оплаты и условия", "Порядок изменений"]],
        ["Результаты, которые можно проверить", "«Улучшить сайт» нельзя ни принять, ни отклонить. «Пять шаблонов страниц с исходниками, работающих на телефоне и компьютере» — можно."],
        ["Что не входит — обязательный раздел", "Перечислите то, что заказчик может считать включённым: тексты, хостинг, поддержку после запуска, платные сторонние сервисы. Это самая дешёвая профилактика споров."],
        ["Оплата по этапам", "У каждого этапа — результат, сумма и доля от общей стоимости. Проверьте, что суммы этапов сходятся с ценой."],
        ["Изменения", "Запишите, что дополнительная работа оформляется письменно — с ценой и новыми сроками — и подписывается до начала."],
      ],
      [
        ["Это договор?", "Может быть частью договора: юридические условия — в рамочном договоре, конкретная работа — в приложении."],
        ["Кто готовит документ?", "Обычно исполнитель, заказчик вносит замечания, подписывают оба."],
        ["Какого объёма он должен быть?", "Достаточного, чтобы закрыть объём и приёмку. Небольшому проекту хватает двух–четырёх страниц."],
        ["Что делать, если объём поменялся?", "Оформить изменение отдельным документом, а не править подписанный."],
      ],
      "Составить документ",
    ),
  ),
  guide(
    "what-is-progress-invoicing",
    "progress-invoice",
    body(
      "Progress invoicing: how to bill by percent complete",
      "How progress invoices work, the arithmetic for each line, what retainage is, and a worked example. Free progress invoice generator.",
      "Progress invoicing bills a fixed-price job in instalments as the work gets done. The client pays for what exists, and you do not finance the whole project until the last day.",
      [
        ["The arithmetic", "For each line: contract value × percent complete to date gives the amount earned so far. Subtract what was billed before, and the result is this invoice."],
        ["A worked example", "A line worth 10,000 was 30% billed on the previous invoice and is now 55% complete. Earned to date is 5,500, already billed 3,000, so this invoice is 2,500 and 4,500 remains to finish."],
        ["Retainage", "Some contracts hold back a share of every invoice until the work is accepted. Show it as its own line, so the client sees what is held and you remember to bill it at completion."],
        ["Agree how percent complete is measured", "Settle it in the contract: quantities installed, milestones reached or hours against a plan. Photos or a short progress report with each invoice shorten approval."],
        ["Changes to the contract", "Approved extra work goes in as new lines with their own value. Do not fold it silently into an old line."],
      ],
      [
        ["Is a progress invoice different from a deposit?", "Yes. A deposit is paid before work; a progress invoice bills work already done."],
        ["Can percent complete go down?", "It can if work has to be redone, and the line then produces a credit. Explain it on the invoice."],
        ["When is retainage released?", "When the contract says, usually at acceptance or after a defect period."],
        ["How often should I bill?", "Monthly or at milestones, as the contract states."],
      ],
      "Create a progress invoice",
    ),
    body(
      "Поэтапный счёт: как выставлять по проценту выполнения",
      "Поэтапные счета: расчёт по каждой строке через процент выполнения, гарантийное удержание, дополнительные работы и числовой пример расчёта.",
      "Поэтапный счёт делит оплату работы с фиксированной ценой на части по мере выполнения. Заказчик платит за сделанное, а вы не кредитуете весь проект до последнего дня.",
      [
        ["Расчёт", "По каждой строке: стоимость по договору × процент выполнения на сегодня — это заработано. Вычтите выставленное раньше — получится сумма текущего счёта."],
        ["Пример расчёта", "Строка на 10 000: в прошлом счёте было 30%, сейчас выполнено 55%. Заработано 5 500, уже выставлено 3 000, значит этот счёт — 2 500, а до конца остаётся 4 500."],
        ["Гарантийное удержание", "По некоторым договорам часть каждого счёта удерживается до приёмки. Показывайте его отдельной строкой: заказчик видит удержанное, а вы не забудете выставить его в конце."],
        ["Как измерять процент", "Закрепите в договоре: объёмы, этапы или часы по плану. Фото или короткий отчёт к каждому счёту ускоряют согласование."],
        ["Дополнительные работы", "Согласованные изменения добавляйте новыми строками со своей стоимостью, а не растворяйте в старых."],
      ],
      [
        ["Это то же самое, что предоплата?", "Нет. Предоплата вносится до работы, поэтапный счёт — за выполненное."],
        ["Может ли процент уменьшиться?", "Да, если работу пришлось переделывать: строка даст отрицательную сумму. Поясните это в счёте."],
        ["Когда возвращают удержание?", "Когда это предусмотрено договором: обычно после приёмки или гарантийного срока."],
        ["Как часто выставлять?", "Ежемесячно или по этапам — как записано в договоре."],
      ],
      "Создать поэтапный счёт",
    ),
  ),
  guide(
    "how-to-fill-in-schet-faktura",
    "schet-faktura",
    body(
      "How to fill in a Russian счёт-фактура in 2026",
      "Header lines and columns of the Russian VAT invoice after the changes in force from 1 April 2026, including lines 5а and 5б.",
      "A счёт-фактура is the Russian VAT invoice. Its form is set by Government Decree No. 1137 and was last changed by Decree No. 26 of 23 January 2026, in force from 1 April 2026.",
      [
        ["Header lines", "The header runs in this order:", ["1 and 1а — number and date; correction number and date", "2, 2а, 2б — seller, address, ИНН/КПП", "3 and 4 — consignor and consignee", "5 — payment document; 5а — shipping document", "5б — the advance invoice issued for a prepayment", "6, 6а, 6б — buyer, address, ИНН/КПП", "7 — currency; 8 — government contract ID, if any"]],
        ["What line 5б is for", "When goods are shipped against an earlier prepayment, line 5б names the invoice issued for that prepayment: its number, date and any correction."],
        ["Table columns", "The table carries the name of goods, unit, quantity, price, amount without VAT, excise, VAT rate, VAT amount, amount with VAT, country of origin and declaration number. Further columns are used for traceable goods and some exports."],
        ["Signatures", "The head of the organisation and the chief accountant, or authorised persons, sign. A sole trader signs and states the ОГРНИП with the date it was assigned."],
        ["Check before issuing", "Forms and rates change. Compare your document with the current official text, especially after the start of a quarter."],
      ],
      [
        ["Is line 5б always filled?", "Only when there was a prepayment with its own invoice; otherwise it is left empty."],
        ["Does the generator fill the traceability columns?", "No. It produces columns 1–11 and leaves out 1б and 12–14."],
        ["Can a UPD replace it?", "A UPD with status 1 combines the invoice with the transfer document."],
        ["Where is the official text?", "The decree is published on publication.pravo.gov.ru, linked below."],
      ],
      "Create a счёт-фактура",
      src("en", [["Decree No. 26 of 23 January 2026 amending Decree No. 1137", PP26]]),
    ),
    body(
      "Как заполнить счёт-фактуру в 2026 году: строки и графы",
      "Счёт-фактура в 2026 году: порядок строк и граф после изменений с 1 апреля, для чего нужны строки 5а и 5б, кто подписывает документ.",
      "Форма счёта-фактуры утверждена постановлением Правительства РФ № 1137. Последние изменения внесены постановлением от 23.01.2026 № 26 и действуют с 1 апреля 2026 года.",
      [
        ["Строки шапки", "Идут в таком порядке:", ["1 и 1а — номер и дата; номер и дата исправления", "2, 2а, 2б — продавец, адрес, ИНН/КПП", "3 и 4 — грузоотправитель и грузополучатель", "5 — платёжно-расчётный документ; 5а — документ об отгрузке", "5б — счёт-фактура на полученную предоплату", "6, 6а, 6б — покупатель, адрес, ИНН/КПП", "7 — валюта; 8 — идентификатор госконтракта, если есть"]],
        ["Для чего строка 5б", "Когда товар отгружают в счёт ранее полученной предоплаты, в строке 5б называют счёт-фактуру на этот аванс: номер, дату и исправление, если оно было."],
        ["Графы таблицы", "В таблице — наименование, единица измерения, количество, цена, стоимость без налога, акциз, ставка, сумма НДС, стоимость с налогом, страна происхождения и номер декларации. Дополнительные графы нужны для прослеживаемых товаров и части экспорта."],
        ["Подписи", "Подписывают руководитель и главный бухгалтер или уполномоченные лица. Индивидуальный предприниматель подписывает сам и указывает ОГРНИП с датой присвоения."],
        ["Проверьте перед выставлением", "Формы и ставки меняются. Сверяйте свой документ с действующим официальным текстом, особенно после начала квартала."],
      ],
      [
        ["Всегда ли заполняется строка 5б?", "Только если был аванс со своим счётом-фактурой; иначе она остаётся пустой."],
        ["Заполняет ли генератор графы прослеживаемости?", "Нет. Он формирует графы 1–11 без 1б и 12–14."],
        ["Можно ли вместо него выставить УПД?", "УПД со статусом 1 объединяет счёт-фактуру и передаточный документ."],
        ["Где официальный текст?", "Постановление опубликовано на publication.pravo.gov.ru, ссылка ниже."],
      ],
      "Составить счёт-фактуру",
      src("ru", [["Постановление Правительства РФ от 23.01.2026 № 26 об изменениях в постановление № 1137", PP26]]),
    ),
  ),
  guide(
    "what-is-upd",
    "upd",
    body(
      "What is a UPD (universal transfer document) in Russia",
      "What the UPD combines, the difference between status 1 and status 2, whether it is mandatory, and what to check before issuing.",
      "The UPD is a form recommended by the Russian Federal Tax Service that joins a счёт-фактура with a primary transfer document. One page does the work of an invoice for VAT and a delivery note or act.",
      [
        ["Status 1 and status 2", "The status in the corner changes what the document is:", ["Status 1 — VAT invoice and transfer document together", "Status 2 — transfer document only, for example for a seller not issuing VAT invoices"]],
        ["Is it mandatory?", "No. The tax service recommended the form in letter ММВ-20-3/96@ of 21 October 2013; an organisation may use its own documents."],
        ["What it contains", "The invoice part with the parties and the goods table, then the basis of the handover, transport details, and two blocks: who handed over and who received, with positions, names and dates."],
        ["Check before issuing", "The invoice part follows the счёт-фактура form, which changed on 1 April 2026. Make sure your template has the current header lines, and agree the format with your counterparty."],
      ],
      [
        ["Does a UPD replace TORG-12?", "It can serve as the transfer document instead, if the parties use it."],
        ["Who sets the status?", "The seller, according to whether a VAT invoice is being issued."],
        ["Can services be documented with a UPD?", "Yes, it is used for goods, works and services."],
        ["Does the status change the signatures?", "With status 1 the invoice signatures are needed as well as the handover blocks."],
      ],
      "Create a UPD",
      src("en", [["Federal Tax Service letter ММВ-20-3/96@ of 21 October 2013", FNS_UPD], ["Decree No. 26 of 23 January 2026 (invoice form)", PP26]]),
    ),
    body(
      "Что такое УПД: статусы 1 и 2 и как заполнить",
      "УПД простыми словами: что объединяет универсальный передаточный документ, чем отличаются статусы 1 и 2, обязателен ли он и что проверить.",
      "УПД — рекомендованная ФНС форма, которая соединяет счёт-фактуру с первичным передаточным документом. Один лист заменяет пару «счёт-фактура плюс накладная или акт».",
      [
        ["Статус 1 и статус 2", "Отметка в углу меняет смысл документа:", ["Статус 1 — счёт-фактура и передаточный документ вместе", "Статус 2 — только передаточный документ, например когда продавец не выставляет счета-фактуры"]],
        ["Обязателен ли УПД", "Нет. ФНС рекомендовала форму письмом от 21.10.2013 № ММВ-20-3/96@; организация вправе использовать свои документы."],
        ["Из чего состоит", "Часть счёта-фактуры со сторонами и таблицей товаров, затем основание передачи, сведения о перевозке и два блока: кто передал и кто принял, с должностями, фамилиями и датами."],
        ["Проверьте перед выставлением", "Часть счёта-фактуры повторяет его форму, а она изменилась с 1 апреля 2026 года. Убедитесь, что в шаблоне актуальные строки, и согласуйте формат с контрагентом."],
      ],
      [
        ["Заменяет ли УПД ТОРГ-12?", "Может служить передаточным документом вместо неё, если стороны его используют."],
        ["Кто выбирает статус?", "Продавец — по тому, выставляется ли счёт-фактура."],
        ["Можно ли оформить УПД на услуги?", "Да, его применяют для товаров, работ и услуг."],
        ["Меняются ли подписи со статусом?", "При статусе 1 нужны и подписи по счёту-фактуре, и блоки передачи и приёмки."],
      ],
      "Составить УПД",
      src("ru", [["Письмо ФНС России от 21.10.2013 № ММВ-20-3/96@", FNS_UPD], ["Постановление от 23.01.2026 № 26 (форма счёта-фактуры)", PP26]]),
    ),
  ),
  guide(
    "torg-12-how-to-fill-in",
    "torg12",
    body(
      "TORG-12: when to use it and how to fill it in",
      "What the Russian TORG-12 consignment note is, whether it is still required, its blocks and the mandatory details of a primary document.",
      "TORG-12 is the unified goods consignment note approved by Goskomstat Decree No. 132 of 25 December 1998. Many Russian businesses still use it because counterparties know its layout.",
      [
        ["Is it required?", "An organisation's head approves the forms of its primary documents (Article 9 of Law 402-FZ), so TORG-12 may be used or replaced by your own form."],
        ["Mandatory details of any primary document", "Whatever form you choose, it needs:", ["The document name and date", "The organisation that drew it up", "What happened", "Quantity and/or money measures with units", "Positions of those responsible", "Their signatures with names"]],
        ["Blocks of the form", "Consignor, consignee, supplier and payer; the basis; the goods table with packaging, places, mass, quantity, price and VAT; then release and receipt signatures."],
        ["Two copies", "One stays with the supplier as the record of release, the other goes to the buyer to record receipt."],
      ],
      [
        ["Can a UPD be used instead?", "Yes, a UPD can act as the transfer document."],
        ["Does TORG-12 replace a VAT invoice?", "No. A счёт-фактура is a separate document."],
        ["Is a stamp needed?", "Follow your contract and your organisation's rules; the law's list of mandatory details does not name a stamp."],
        ["Can columns be added?", "Your own approved form may add details, as long as the mandatory ones remain."],
      ],
      "Create a TORG-12",
      src("en", [["Goskomstat Decree No. 132 (ConsultantPlus)", GKS132], ["Law 402-FZ, Article 9 (ConsultantPlus)", ART9]]),
    ),
    body(
      "ТОРГ-12: когда нужна и как заполнить товарную накладную",
      "Что такое ТОРГ-12, обязательна ли она сегодня, из каких блоков состоит и какие реквизиты обязательны для первичного документа.",
      "ТОРГ-12 — унифицированная товарная накладная, утверждённая постановлением Госкомстата от 25.12.1998 № 132. Её по-прежнему часто используют, потому что контрагенты знают эту форму.",
      [
        ["Обязательна ли она", "Формы первичных документов определяет руководитель организации (статья 9 закона № 402-ФЗ), поэтому можно применять ТОРГ-12 или собственную форму."],
        ["Обязательные реквизиты первичного документа", "Какую бы форму вы ни выбрали, в ней должны быть:", ["Наименование и дата документа", "Организация, составившая документ", "Содержание операции", "Натуральные и (или) денежные измерители с единицами", "Должности ответственных лиц", "Их подписи с фамилиями и инициалами"]],
        ["Блоки формы", "Грузоотправитель, грузополучатель, поставщик и плательщик; основание; таблица с упаковкой, местами, массой, количеством, ценой и НДС; подписи об отпуске и получении."],
        ["Два экземпляра", "Один остаётся у поставщика как подтверждение отпуска, второй — у покупателя для оприходования."],
      ],
      [
        ["Можно ли вместо неё использовать УПД?", "Да, УПД может быть передаточным документом."],
        ["Заменяет ли ТОРГ-12 счёт-фактуру?", "Нет. Счёт-фактура — отдельный документ."],
        ["Нужна ли печать?", "Ориентируйтесь на договор и правила организации: в перечне обязательных реквизитов печати нет."],
        ["Можно ли добавить графы?", "В собственной утверждённой форме можно, если обязательные реквизиты сохранены."],
      ],
      "Составить ТОРГ-12",
      src("ru", [["Постановление Госкомстата РФ от 25.12.1998 № 132 (КонсультантПлюс)", GKS132], ["Закон № 402-ФЗ, статья 9 (КонсультантПлюс)", ART9]]),
    ),
  ),
  guide(
    "how-to-make-akt-sverki",
    "akt-sverki",
    body(
      "Reconciliation statement (акт сверки): how to prepare one",
      "Russian reconciliation statement: what goes in, how to fill your side and leave the counterparty's blank, and what to do when balances do not match.",
      "An акт сверки compares what two parties have recorded about their settlements for a period. There is no unified form; it is drawn up in free form, usually as a two-sided ledger.",
      [
        ["What goes in", "The minimum that makes it checkable:", ["Both parties and the contract", "The period", "Opening balance", "Each operation with date, document and debit or credit", "Turnover and closing balance", "Whom the closing balance favours", "Signatures of both sides"]],
        ["Fill your side, leave theirs", "Enter your operations from your own books and send the statement. The counterparty fills their column and returns it, noting differences."],
        ["When the figures differ", "Compare line by line. Usual causes are a payment recorded in the next period, a document not received, a return or a discount booked by one side only."],
        ["How often", "At year end, before closing a contract, and whenever a balance is disputed."],
      ],
      [
        ["Is it obligatory?", "Generally not by itself; a contract or your accounting policy may require it."],
        ["Is it a primary accounting document?", "It does not record a new transaction; it confirms the state of settlements already documented."],
        ["Does a signature mean the debt is acknowledged?", "A signed statement can matter in a dispute. Ask a lawyer before relying on it or signing one you disagree with."],
        ["Can it be signed with disagreements?", "Yes. Write the disagreement next to your signature and attach your figures."],
      ],
      "Create a reconciliation statement",
    ),
    body(
      "Акт сверки взаимных расчётов: как составить",
      "Акт сверки взаимных расчётов: что указать, как заполнить свою сторону и оставить место контрагенту и что делать, если сальдо не сходится.",
      "Акт сверки сопоставляет, как две стороны учли расчёты за период. Унифицированной формы нет: его составляют произвольно, обычно в виде двусторонней таблицы.",
      [
        ["Что указать", "Минимум, чтобы акт можно было проверить:", ["Обе стороны и договор", "Период", "Сальдо на начало", "Каждую операцию с датой, документом и дебетом или кредитом", "Обороты и сальдо на конец", "В чью пользу задолженность", "Подписи обеих сторон"]],
        ["Свою сторону заполните, чужую оставьте", "Внесите операции по своему учёту и отправьте акт. Контрагент заполняет свою колонку и возвращает, отмечая расхождения."],
        ["Если суммы не сходятся", "Сверяйте построчно. Обычные причины — платёж учтён в следующем периоде, не получен документ, возврат или скидка проведены только у одной стороны."],
        ["Как часто", "Перед закрытием года, перед расторжением договора и когда сальдо оспаривают."],
      ],
      [
        ["Обязателен ли акт сверки?", "Сам по себе обычно нет; его может требовать договор или учётная политика."],
        ["Это первичный документ?", "Он не фиксирует новую операцию, а подтверждает состояние расчётов по уже оформленным."],
        ["Означает ли подпись признание долга?", "Подписанный акт может иметь значение в споре. Уточните у юриста, прежде чем на него опираться или подписывать акт, с которым не согласны."],
        ["Можно подписать с разногласиями?", "Да. Напишите разногласия рядом с подписью и приложите свои цифры."],
      ],
      "Составить акт сверки",
    ),
  ),
];
