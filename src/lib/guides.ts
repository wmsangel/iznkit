import type { Locale } from "@/lib/i18n/config";
import { DOC_GUIDES } from "@/lib/guides-docs";

export interface GuideBody {
  title: string;
  /** meta description + card blurb */
  description: string;
  intro: string;
  sections: { h: string; p: (string | string[])[] }[];
  /** optional at-a-glance comparison table (great for "X vs Y" guides) */
  table?: { title?: string; headers: string[]; rows: string[][] };
  faq: { q: string; a: string }[];
  /** call-to-action label linking to the related tool */
  cta: string;
  /** official pages behind the legal points, with the date they were opened */
  sources?: { title: string; checked: string; links: { label: string; url: string }[] };
}

export interface Guide {
  slug: string;
  /** the tool this guide funnels readers to */
  toolSlug: string;
  updated: string;
  content: Record<Locale, GuideBody>;
}

const invoiceGuide: Guide = {
  slug: "how-to-make-an-invoice",
  toolSlug: "invoice",
  updated: "2026-08-18",
  content: {
    en: {
      title: "How to make an invoice (free template)",
      description:
        "A simple guide to creating a professional invoice — what to include, how to number it, and how to get paid faster. Free invoice generator included.",
      intro:
        "An invoice is a request for payment you send after delivering work or goods. A clear, professional invoice gets you paid faster and keeps your records straight. Here is exactly what to put on one — and a free tool to turn it into a clean PDF in about a minute.",
      sections: [
        {
          h: "What every invoice must include",
          p: [
            "A complete invoice has a handful of parts. Miss one and a client may delay payment or bounce it back:",
            [
              "Your name or company and contact details (and tax ID if you have one)",
              "The client's name and billing details",
              "A unique invoice number",
              "The issue date and the due date",
              "Line items: a description, quantity, unit price and amount for each",
              "The subtotal, any tax, and the grand total",
              "Payment details — how and by when to pay",
            ],
          ],
        },
        {
          h: "How to number your invoices",
          p: [
            "Give every invoice a unique, sequential number with no gaps — it keeps your bookkeeping and taxes clean and makes each invoice easy to reference. A common format is INV-0001, or a year prefix like 2026-001. Pick one style and stay consistent.",
          ],
        },
        {
          h: "Set clear payment terms",
          p: [
            "State a due date (for example “Net 14” or “Net 30” means payment is due 14 or 30 days after the issue date), which payment methods you accept, and any late fee. Clear, upfront terms are one of the simplest ways to get paid on time.",
          ],
        },
        {
          h: "Handle tax correctly",
          p: [
            "If you are registered for VAT or sales tax, show the rate and the tax amount as a separate line, and make sure the grand total includes it. If you are not registered, you usually leave tax off entirely — check the rules where you operate.",
          ],
        },
        {
          h: "Make it look professional",
          p: [
            "Presentation matters. Add your logo, use a clean layout, and send a PDF rather than an editable document — it looks reliable and can’t be accidentally changed. A tidy, branded invoice quietly tells a client you are organised and worth paying promptly.",
          ],
        },
      ],
      faq: [
        {
          q: "Do I need to be a registered business to send an invoice?",
          a: "No. Freelancers and individuals can invoice too — just include your own name and contact details instead of a company. Check your local rules on whether a tax ID is required.",
        },
        {
          q: "What's the difference between an invoice and a receipt?",
          a: "An invoice requests payment before it's made; a receipt confirms payment was received. Send the invoice first, then a receipt once the client has paid.",
        },
        {
          q: "How do I get paid faster?",
          a: "Send the invoice promptly, set a short and specific due date, offer easy payment methods, and follow up politely a few days before it's due.",
        },
      ],
      cta: "Create your invoice free",
    },
    ru: {
      title: "Как выставить инвойс (счёт): гайд и шаблон",
      description:
        "Простой гайд по созданию профессионального счёта (инвойса) — что указать, как нумеровать и как получать оплату быстрее. Плюс бесплатный генератор.",
      intro:
        "Инвойс (счёт) — это запрос на оплату, который вы отправляете после выполнения работы или поставки товара. Понятный, аккуратный счёт ускоряет оплату и держит учёт в порядке. Ниже — что именно на нём указать и бесплатный инструмент, который за минуту превратит его в чистый PDF.",
      sections: [
        {
          h: "Что обязательно должно быть в счёте",
          p: [
            "Полный счёт состоит из нескольких частей. Пропустите одну — и клиент может задержать оплату или вернуть документ:",
            [
              "Ваше имя или компания и контакты (и ИНН, если есть)",
              "Название и реквизиты клиента",
              "Уникальный номер счёта",
              "Дата выставления и срок оплаты",
              "Позиции: описание, количество, цена и сумма по каждой",
              "Подытог, налог (если есть) и итоговая сумма",
              "Реквизиты оплаты — как и до какого числа платить",
            ],
          ],
        },
        {
          h: "Как нумеровать счета",
          p: [
            "Каждому счёту — уникальный последовательный номер без пропусков: так проще вести учёт и налоги, и на любой счёт легко сослаться. Частые форматы: INV-0001 или с годом — 2026-001. Выберите один стиль и придерживайтесь его.",
          ],
        },
        {
          h: "Задайте понятные условия оплаты",
          p: [
            "Укажите срок оплаты (например, «Net 14» или «Net 30» — оплата в течение 14 или 30 дней с даты выставления), какие способы оплаты принимаете и штраф за просрочку, если есть. Чёткие условия заранее — простейший способ получать оплату вовремя.",
          ],
        },
        {
          h: "Правильно учтите налог",
          p: [
            "Если вы плательщик НДС, покажите ставку и сумму налога отдельной строкой и убедитесь, что итог её включает. Если налог не применяется — обычно его просто не указывают. Сверяйтесь с правилами вашей юрисдикции.",
          ],
        },
        {
          h: "Сделайте вид профессиональным",
          p: [
            "Подача важна. Добавьте логотип, используйте аккуратную вёрстку и отправляйте PDF, а не редактируемый документ — это выглядит надёжно и защищает от случайных правок. Опрятный брендированный счёт ненавязчиво говорит клиенту, что вы организованы и вам стоит платить вовремя.",
          ],
        },
      ],
      faq: [
        {
          q: "Нужно ли быть ИП или компанией, чтобы выставить счёт?",
          a: "Нет. Фрилансеры и физлица тоже могут выставлять счёт — просто укажите своё имя и контакты вместо компании. Уточните местные правила о необходимости ИНН.",
        },
        {
          q: "Чем счёт отличается от квитанции (чека)?",
          a: "Счёт запрашивает оплату до её совершения; квитанция подтверждает, что оплата получена. Сначала отправляют счёт, затем — квитанцию после оплаты.",
        },
        {
          q: "Как получать оплату быстрее?",
          a: "Отправляйте счёт сразу, ставьте короткий конкретный срок, предлагайте удобные способы оплаты и вежливо напоминайте за пару дней до срока.",
        },
      ],
      cta: "Создать счёт бесплатно",
    },
  },
};

const ndaGuide: Guide = {
  slug: "one-way-vs-mutual-nda",
  toolSlug: "nda",
  updated: "2026-10-14",
  content: {
    en: {
      title: "Mutual vs unilateral NDA: what's the difference?",
      description:
        "Mutual (two-way) vs unilateral (one-way) NDA — the real differences, when to use each, mNDA vs NDA, and a free generator to make one in a minute.",
      intro:
        "An NDA (non-disclosure agreement) is a contract that keeps shared information confidential. The first decision is direction: unilateral (one-way) or mutual. Here is how to choose, what a solid NDA includes, and how to make a signature-ready one in a minute with our [free NDA generator](tools/nda).",
      sections: [
        {
          h: "Unilateral (one-way) NDA",
          p: [
            "In a one-way (or unilateral) NDA, one party shares confidential information and the other agrees to protect it. Use it when only you disclose — for example, pitching an idea to a contractor, showing numbers to a potential investor, or handing work to a freelancer.",
          ],
        },
        {
          h: "Mutual NDA",
          p: [
            "In a mutual (or bilateral) NDA, both parties share and protect each other's information. Use it for partnerships, joint ventures, or any conversation where both sides will reveal something sensitive — it's the fairer choice when the exchange goes both ways.",
          ],
        },
        {
          h: "What a good NDA includes",
          p: [
            "Whichever direction you pick, a solid NDA covers the same essentials:",
            [
              "The parties to the agreement",
              "A clear definition of what counts as “confidential information”",
              "The purpose — why the information is being shared",
              "The term — how long the confidentiality obligation lasts",
              "Exclusions — public info, or what the other side already knew or developed independently",
              "The governing law and signature blocks",
            ],
          ],
        },
        {
          h: "How long should confidentiality last?",
          p: [
            "Most NDAs set a term of one to five years. Genuine trade secrets can be protected indefinitely. Match the term to how sensitive and long-lived the information really is — an unreasonably long term can make an NDA harder to enforce.",
          ],
        },
        {
          h: "Is an NDA legally binding?",
          p: [
            "Yes — once both parties sign, a clear and reasonable NDA is binding in most jurisdictions, and usually doesn't need to be notarized. This is general information, not legal advice: for high-stakes or unusual deals, have a qualified lawyer review it.",
          ],
        },
      ],
      table: {
        title: "Unilateral vs mutual NDA at a glance",
        headers: ["", "Unilateral (one-way)", "Mutual (two-way / mNDA)"],
        rows: [
          ["Who discloses", "One party", "Both parties"],
          ["Who must protect it", "The receiving party only", "Both parties"],
          ["Best for", "Pitching an idea, hiring a freelancer, showing numbers to an investor", "Partnerships, joint ventures, M&A talks"],
          ["Fairness", "Favours the discloser", "Balanced — obligations run both ways"],
          ["Also called", "One-way NDA, NDA", "Bilateral NDA, mNDA, two-way NDA"],
          ["Clauses", "Same essentials: parties, definition, purpose, term, exclusions, law", "Same essentials — only the direction differs"],
        ],
      },
      faq: [
        {
          q: "What's the difference between a mutual and a unilateral NDA?",
          a: "In a unilateral (one-way) NDA only one side shares confidential information and the other must protect it; in a mutual (two-way) NDA both sides share and both must protect. Choose unilateral when only you disclose, mutual when both parties do.",
        },
        {
          q: "Is an mNDA the same as an NDA?",
          a: "An mNDA is a mutual NDA — the two-way version where both parties disclose. \"NDA\" is the general term and often refers to the one-way (unilateral) form. So every mNDA is an NDA, but not every NDA is mutual.",
        },
        {
          q: "What is a one-way vs a two-way NDA?",
          a: "\"One-way\" is another name for a unilateral NDA (one discloser) and \"two-way\" for a mutual NDA (both disclose). The clauses are the same — only the direction of the confidentiality obligation changes.",
        },
        {
          q: "Can I use an NDA template?",
          a: "Yes — a clear, standard template covers most everyday situations. For unusual or high-value deals, have a lawyer adapt it to your needs.",
        },
        {
          q: "Does an NDA need to be notarized?",
          a: "Usually not. A signature from each party is enough to make it binding in most jurisdictions.",
        },
        {
          q: "What can't an NDA protect?",
          a: "Information that is already public, that the other party already knew, or that they develop independently — standard NDAs explicitly exclude these.",
        },
      ],
      cta: "Create an NDA free",
    },
    ru: {
      title: "Взаимное и одностороннее NDA: в чём разница?",
      description:
        "Взаимное (двустороннее) и одностороннее NDA — в чём разница, когда какое нужно, mNDA и NDA, и бесплатный генератор, чтобы сделать документ за минуту.",
      intro:
        "NDA (соглашение о неразглашении) — это договор, который сохраняет переданную информацию конфиденциальной. Первый выбор — направление: одностороннее или взаимное. Ниже — как выбрать, что должно быть в хорошем NDA и как за минуту сделать готовый к подписи документ в нашем [бесплатном генераторе NDA](tools/nda).",
      sections: [
        {
          h: "Одностороннее NDA",
          p: [
            "В одностороннем NDA одна сторона раскрывает конфиденциальную информацию, а другая обязуется её защищать. Подходит, когда раскрываете только вы — например, показываете идею подрядчику, цифры инвестору или передаёте работу фрилансеру.",
          ],
        },
        {
          h: "Взаимное NDA",
          p: [
            "Во взаимном NDA обе стороны раскрывают и защищают информацию друг друга. Подходит для партнёрств, совместных проектов и любых переговоров, где обе стороны делятся чем-то чувствительным — это честнее, когда обмен идёт в обе стороны.",
          ],
        },
        {
          h: "Что должно быть в хорошем NDA",
          p: [
            "Независимо от направления, в надёжном NDA есть одни и те же ключевые пункты:",
            [
              "Стороны соглашения",
              "Чёткое определение, что считается «конфиденциальной информацией»",
              "Цель — зачем передаётся информация",
              "Срок — как долго действует обязательство о неразглашении",
              "Исключения — публичная информация или то, что сторона уже знала или разработала сама",
              "Применимое право и блоки для подписей",
            ],
          ],
        },
        {
          h: "Как долго должна длиться конфиденциальность?",
          p: [
            "Чаще всего срок NDA — от одного до пяти лет. Настоящую коммерческую тайну можно защищать бессрочно. Соотносите срок с тем, насколько информация чувствительна и долговечна — необоснованно длинный срок может усложнить исполнение соглашения.",
          ],
        },
        {
          h: "Имеет ли NDA юридическую силу?",
          p: [
            "Да — после подписания обеими сторонами понятное и разумное NDA обязательно в большинстве юрисдикций и обычно не требует нотариуса. Это общая информация, а не юридическая консультация: для крупных или нестандартных сделок покажите документ квалифицированному юристу.",
          ],
        },
      ],
      table: {
        title: "Одностороннее и взаимное NDA — коротко",
        headers: ["", "Одностороннее (one-way)", "Взаимное (two-way / mNDA)"],
        rows: [
          ["Кто раскрывает", "Одна сторона", "Обе стороны"],
          ["Кто обязан защищать", "Только принимающая сторона", "Обе стороны"],
          ["Когда подходит", "Показать идею, нанять фрилансера, дать цифры инвестору", "Партнёрства, совместные проекты, сделки M&A"],
          ["Справедливость", "В пользу раскрывающего", "Сбалансировано — обязательства в обе стороны"],
          ["Другие названия", "Одностороннее NDA, NDA", "Двустороннее NDA, mNDA, взаимное"],
          ["Пункты", "Те же: стороны, определение, цель, срок, исключения, право", "Те же — меняется только направление"],
        ],
      },
      faq: [
        {
          q: "Чем взаимное NDA отличается от одностороннего?",
          a: "В одностороннем NDA информацию раскрывает только одна сторона, а другая обязана её защищать; во взаимном — раскрывают и защищают обе. Одностороннее — когда раскрываете только вы, взаимное — когда обе стороны.",
        },
        {
          q: "mNDA и NDA — это одно и то же?",
          a: "mNDA — это взаимное NDA, двусторонняя версия, где раскрывают обе стороны. «NDA» — общий термин и часто означает одностороннюю форму. То есть любое mNDA — это NDA, но не каждое NDA взаимное.",
        },
        {
          q: "Что такое одностороннее и двустороннее NDA?",
          a: "«Одностороннее» — то же, что унилатеральное (раскрывает один), «двустороннее» — то же, что взаимное (раскрывают оба). Пункты те же, меняется лишь направление обязательства о неразглашении.",
        },
        {
          q: "Можно ли использовать шаблон NDA?",
          a: "Да — понятный стандартный шаблон покрывает большинство повседневных ситуаций. Для нестандартных или дорогих сделок попросите юриста адаптировать его под вас.",
        },
        {
          q: "Нужно ли заверять NDA у нотариуса?",
          a: "Обычно нет. В большинстве юрисдикций достаточно подписи каждой стороны, чтобы документ стал обязательным.",
        },
        {
          q: "Что NDA не может защитить?",
          a: "Информацию, которая уже публична, которую сторона уже знала или разработала самостоятельно — стандартные NDA прямо исключают такие случаи.",
        },
      ],
      cta: "Создать NDA бесплатно",
    },
  },
};

const passwordGuide: Guide = {
  slug: "how-to-create-a-strong-password",
  toolSlug: "password-generator",
  updated: "2026-08-18",
  content: {
    en: {
      title: "How to create a strong password",
      description:
        "What actually makes a password strong — length, randomness and entropy — plus the common mistakes to avoid and a free generator.",
      intro:
        "Most “strong” passwords aren't. What matters isn't really symbols and capital letters — it's length and true randomness. Here is how password strength actually works, and how to make one that resists guessing and brute force.",
      sections: [
        {
          h: "Length beats complexity",
          p: [
            "Every extra character multiplies the number of possible passwords, so length does more for security than sprinkling in symbols. A long random password is far harder to crack than a short “complex” one. Aim for at least 16 characters, and more for anything important.",
          ],
        },
        {
          h: "Randomness is everything",
          p: [
            "A password you invented isn't random — attackers use patterns, common substitutions and leaked wordlists to guess exactly the kind of password people think is clever. The only reliable fix is genuine randomness from a generator that uses your device's cryptographic random source.",
          ],
        },
        {
          h: "What is entropy?",
          p: [
            "Entropy measures how unpredictable a password is, in bits — and each extra bit doubles the number of possibilities. As a rough guide, around 60 bits is okay, 75+ is strong, and 100+ is very strong. A good generator shows the entropy so you can see the effect of length and character sets.",
          ],
        },
        {
          h: "Common mistakes to avoid",
          p: [
            [
              "Reusing the same password across sites — one breach then unlocks many accounts",
              "Basing it on a name, date or word",
              "Simple substitutions like P@ssw0rd — cracking tools know them all",
              "A short password, even a “complex” one",
            ],
          ],
        },
        {
          h: "Use a password manager",
          p: [
            "No one can remember dozens of long random passwords — and you shouldn't try. A password manager generates and stores a unique strong password for every account, so a leak on one site never touches the others. Generate the password, save it, and let the manager fill it in.",
          ],
        },
      ],
      faq: [
        {
          q: "Are random passwords safe if I can't remember them?",
          a: "Yes — store them in a password manager rather than memorising them. The important rule is never to reuse one password across sites.",
        },
        {
          q: "Do I need symbols in my password?",
          a: "They help, but length matters more. If a site won't accept symbols, add a few more characters to make up for it.",
        },
        {
          q: "How often should I change my password?",
          a: "Only when there's a reason — a breach, or a suspicion it was compromised. Forcing frequent changes tends to make passwords weaker, not stronger.",
        },
      ],
      cta: "Generate a strong password free",
    },
    ru: {
      title: "Как придумать надёжный пароль",
      description:
        "Что на самом деле делает пароль надёжным: длина, случайность и энтропия. Разбираем частые ошибки и даём бесплатный генератор паролей.",
      intro:
        "Большинство «надёжных» паролей на деле слабые. Важны не столько символы и заглавные буквы, сколько длина и настоящая случайность. Ниже — как надёжность пароля работает на самом деле и как сделать пароль, устойчивый к подбору и перебору.",
      sections: [
        {
          h: "Длина важнее сложности",
          p: [
            "Каждый дополнительный символ умножает число возможных паролей, поэтому длина даёт больше, чем добавление символов. Длинный случайный пароль взломать куда труднее, чем короткий «сложный». Цельтесь минимум в 16 символов, а для важного — больше.",
          ],
        },
        {
          h: "Случайность решает всё",
          p: [
            "Пароль, который вы придумали, не случаен — атакующие используют шаблоны, типовые замены и утёкшие словари, чтобы угадать ровно то, что люди считают хитрым. Единственное надёжное решение — настоящая случайность из генератора, использующего криптостойкий источник случайности устройства.",
          ],
        },
        {
          h: "Что такое энтропия",
          p: [
            "Энтропия измеряет непредсказуемость пароля в битах — каждый дополнительный бит удваивает число вариантов. Грубо: около 60 бит — нормально, 75+ — надёжно, 100+ — очень надёжно. Хороший генератор показывает энтропию, чтобы видеть эффект длины и наборов символов.",
          ],
        },
        {
          h: "Частые ошибки",
          p: [
            [
              "Один и тот же пароль на разных сайтах — одна утечка открывает много аккаунтов",
              "Пароль на основе имени, даты или слова",
              "Простые замены вроде P@ssw0rd — инструменты подбора их знают",
              "Короткий пароль, даже «сложный»",
            ],
          ],
        },
        {
          h: "Используйте менеджер паролей",
          p: [
            "Никто не запомнит десятки длинных случайных паролей — и не нужно. Менеджер паролей создаёт и хранит уникальный надёжный пароль для каждого аккаунта, поэтому утечка на одном сайте не затрагивает другие. Сгенерируйте пароль, сохраните его и позвольте менеджеру подставлять его.",
          ],
        },
      ],
      faq: [
        {
          q: "Безопасны ли случайные пароли, если их не запомнить?",
          a: "Да — храните их в менеджере паролей, а не в памяти. Главное правило — никогда не переиспользовать один пароль на разных сайтах.",
        },
        {
          q: "Нужны ли символы в пароле?",
          a: "Они помогают, но длина важнее. Если сайт не принимает символы, добавьте ещё несколько символов длины взамен.",
        },
        {
          q: "Как часто менять пароль?",
          a: "Только при причине — утечке или подозрении на компрометацию. Принудительная частая смена обычно делает пароли слабее, а не сильнее.",
        },
      ],
      cta: "Сгенерировать надёжный пароль",
    },
  },
};

const freelanceTaxGuide: Guide = {
  slug: "freelance-tax-explained",
  toolSlug: "self-employed-tax",
  updated: "2026-08-23",
  content: {
    en: {
      title: "Freelance and self-employed tax, explained",
      description:
        "How freelancers and the self-employed estimate tax and take-home pay — what's taxed, common regimes, and a free calculator.",
      intro:
        "When you work for yourself, no one withholds tax for you — you have to estimate it, set money aside, and know your real take-home before you price a job. Here's how self-employed tax works in plain terms, and a free calculator to run your numbers.",
      sections: [
        {
          h: "What gets taxed",
          p: [
            "Depending on your country's regime, tax is charged either on your income (your revenue) or on your profit (income minus business expenses). Some regimes tax a flat percentage of turnover; others tax profit at a progressive rate. The regime you're on changes both the rate and what it's applied to.",
          ],
        },
        {
          h: "Gross, tax, and take-home",
          p: [
            "Your take-home is your income minus tax (and minus expenses, if they aren't deductible). The effective rate — tax divided by gross income — is the real share you lose, and it can differ from the headline rate once expenses and thresholds are counted.",
          ],
        },
        {
          h: "Set money aside as you earn",
          p: [
            "Because tax isn't withheld, move a percentage of every payment into a separate account the moment it arrives. Estimating your rate up front tells you exactly how much to hold back so there's no nasty surprise at tax time. In the US that holdback is formalised as quarterly estimated payments on Form 1040-ES — a [quarterly estimated tax calculator](https://calclumen.com/en/quarterly-estimated-tax-calculator) sizes each one and shows the due dates.",
            "Some of what you set aside can also work for you: a tax-advantaged retirement account such as a Traditional IRA lets you defer tax on part of your income while it grows — a [Traditional IRA calculator](https://calclumen.com/en/traditional-ira-calculator) shows the deduction and long-term balance.",
          ],
        },
        {
          h: "Price with tax in mind",
          p: [
            "Quote rates that leave you the take-home you actually need after tax and expenses — not your gross. Working backwards from your target take-home is the difference between a rate that looks fine and one that pays your bills.",
          ],
        },
        {
          h: "This is an estimate, not advice",
          p: [
            "Rules, thresholds and deductions vary by country and change over time. Use a calculator to plan and to sanity-check a price, but confirm the specifics with an accountant before you rely on a figure.",
          ],
        },
      ],
      faq: [
        {
          q: "How much should I set aside for tax?",
          a: "Enough to cover the rate that applies to you, which depends on your country and tax regime — take it from your tax authority's own guidance, not a rule of thumb. Estimate it first, then move that share of each payment into savings as it arrives.",
        },
        {
          q: "Is tax on my income or my profit?",
          a: "It depends on your regime. Some tax turnover (gross income), others tax profit (income minus expenses). The calculator lets you choose which applies.",
        },
        {
          q: "What's the effective tax rate?",
          a: "Your total tax divided by your gross income — the real percentage you lose, which can differ from the nominal rate once expenses and thresholds apply.",
        },
      ],
      cta: "Estimate your tax free",
    },
    ru: {
      title: "Налог самозанятого и фрилансера: как рассчитать",
      description:
        "Как самозанятому и фрилансеру оценить налог и сумму «на руки» — что облагается, режимы (НПД/НДФЛ) и бесплатный калькулятор.",
      intro:
        "Когда работаешь на себя, налог за тебя никто не удерживает — его нужно оценить, отложить и знать сумму «на руки» ещё до того, как назвать цену. Ниже — как устроен налог самозанятого простыми словами и бесплатный калькулятор, чтобы посчитать свои цифры.",
      sections: [
        {
          h: "Что облагается налогом",
          p: [
            "В зависимости от режима налог берётся либо с дохода (выручки), либо с прибыли (доход минус расходы). Например, НПД (самозанятость) облагает выручку по ставке 4/6%, а НДФЛ — доход по прогрессивной ставке. Режим меняет и ставку, и то, к чему она применяется.",
          ],
        },
        {
          h: "Доход, налог и «на руки»",
          p: [
            "«На руки» — это доход минус налог (и минус расходы, если они не вычитаются). Эффективная ставка — налог, делённый на весь доход — реальная доля, которую вы теряете, и она может отличаться от «номинальной» после учёта расходов и лимитов.",
          ],
        },
        {
          h: "Откладывайте по мере поступления",
          p: [
            "Раз налог не удерживают, откладывайте процент с каждого поступления на отдельный счёт сразу же. Оценка ставки заранее подсказывает, сколько именно держать в резерве, чтобы к сроку уплаты не было сюрпризов.",
          ],
        },
        {
          h: "Закладывайте налог в цену",
          p: [
            "Называйте ставки так, чтобы после налога и расходов оставалась нужная сумма «на руки», а не «грязными». Расчёт от целевой суммы на руки — это разница между ставкой, которая выглядит нормально, и ставкой, которая реально покрывает расходы.",
          ],
        },
        {
          h: "Это оценка, а не консультация",
          p: [
            "Правила, лимиты и вычеты зависят от страны/региона и со временем меняются. Используйте калькулятор для планирования и проверки цены, но детали уточняйте у бухгалтера, прежде чем полагаться на цифру.",
          ],
        },
      ],
      faq: [
        {
          q: "Сколько откладывать на налог?",
          a: "Столько, чтобы покрыть ставку, которая действует для вас: она зависит от страны и налогового режима, берите её из официальных разъяснений налоговой, а не «на глаз». Сначала оцените ставку, затем откладывайте эту долю с каждого поступления.",
        },
        {
          q: "Налог с дохода или с прибыли?",
          a: "Зависит от режима. Часть режимов облагает выручку (НПД), часть — прибыль (доход минус расходы). В калькуляторе можно выбрать нужный вариант.",
        },
        {
          q: "Что такое эффективная ставка?",
          a: "Весь налог, делённый на весь доход — реальный процент, который вы теряете; он может отличаться от номинального при учёте расходов и лимитов.",
        },
      ],
      cta: "Рассчитать налог бесплатно",
    },
  },
};

const quoteGuide: Guide = {
  slug: "how-to-write-a-quote",
  toolSlug: "quote",
  updated: "2026-08-23",
  content: {
    en: {
      title: "How to write a quote clients say yes to",
      description:
        "What a good quote (estimate) includes, how to price and present it, and how to win the work — plus a free quote generator.",
      intro:
        "A quote (or estimate) is your pitch with a price on it. A clear, professional quote makes it easy for a client to say yes — and protects you from scope creep later. Here's what to put in one and how to present it.",
      sections: [
        {
          h: "Quote vs invoice",
          p: [
            "A quote proposes a price before the work; an invoice requests payment after it. A good quote states the scope and a valid-until date, so both sides agree on what's included and for how long the price holds.",
          ],
        },
        {
          h: "What a good quote includes",
          p: [
            "Cover the essentials so there's nothing to query:",
            [
              "Your details and the client's",
              "A quote number and the date",
              "A valid-until date",
              "Line items with clear descriptions and prices",
              "Subtotal, any tax, and the total",
              "The scope of work — and what's excluded",
              "Payment terms",
            ],
          ],
        },
        {
          h: "Price it with confidence",
          p: [
            "Quote the value, not just the hours. Break the work into line items so the client sees exactly what they're paying for — a single lump sum with no breakdown is harder to say yes to and easier to haggle down.",
          ],
        },
        {
          h: "Add a valid-until date",
          p: [
            "A quote that expires nudges a decision and protects you if your costs change. Two to four weeks is common. It also gives you a natural, non-pushy reason to follow up.",
          ],
        },
        {
          h: "Make it easy to accept",
          p: [
            "Send a clean PDF, state the next steps, and offer to answer questions. A tidy, branded quote signals you're organised and reliable — which is half the decision.",
          ],
        },
      ],
      faq: [
        {
          q: "What's the difference between a quote and an estimate?",
          a: "They're often used interchangeably. An estimate is a rough figure that may change; a quote is a firm price. Say which you mean, and add a valid-until date either way.",
        },
        {
          q: "Should a quote include tax?",
          a: "If you charge VAT or sales tax, show it as a separate line so the total is clear. If you're not registered for it, leave it off.",
        },
        {
          q: "Can I turn a quote into an invoice?",
          a: "Yes — once the client accepts, reuse the same line items in an invoice to bill them.",
        },
      ],
      cta: "Create a quote free",
    },
    ru: {
      title: "Как составить КП, на которое согласятся",
      description:
        "Что должно быть в хорошем коммерческом предложении (КП/смете), как оценить и подать его и как выиграть заказ — плюс бесплатный генератор.",
      intro:
        "КП (коммерческое предложение) — это ваша презентация с ценой. Понятное, аккуратное КП облегчает клиенту ответить «да» и защищает вас от расширения объёма позже. Ниже — что в нём указать и как подать.",
      sections: [
        {
          h: "КП и счёт — это разное",
          p: [
            "КП предлагает цену до работы; счёт запрашивает оплату после. В хорошем КП указаны объём работ и срок действия — чтобы обе стороны понимали, что входит и как долго держится цена.",
          ],
        },
        {
          h: "Что должно быть в хорошем КП",
          p: [
            "Закройте главное, чтобы не осталось вопросов:",
            [
              "Ваши данные и данные клиента",
              "Номер КП и дата",
              "Срок действия предложения",
              "Позиции с понятными описаниями и ценами",
              "Подытог, налог (если есть) и итог",
              "Объём работ — и что не входит",
              "Условия оплаты",
            ],
          ],
        },
        {
          h: "Оценивайте уверенно",
          p: [
            "Продавайте ценность, а не только часы. Разбейте работу на позиции — клиент видит, за что именно платит. Одна сумма без расшифровки хуже: на неё труднее согласиться и легче поторговаться.",
          ],
        },
        {
          h: "Добавьте срок действия",
          p: [
            "КП, которое истекает, подталкивает к решению и защищает вас при изменении затрат. Обычно 2–4 недели. Заодно это естественный, не навязчивый повод напомнить о себе.",
          ],
        },
        {
          h: "Упростите согласование",
          p: [
            "Отправьте чистый PDF, обозначьте следующие шаги, предложите ответить на вопросы. Аккуратное брендированное КП говорит, что вы организованы и надёжны — а это половина решения.",
          ],
        },
      ],
      faq: [
        {
          q: "Чем КП отличается от сметы?",
          a: "Часто используют как синонимы. Смета — примерная сумма, которая может измениться; КП — фиксированная цена. Уточните, что имеете в виду, и в любом случае добавьте срок действия.",
        },
        {
          q: "Указывать ли налог в КП?",
          a: "Если вы плательщик НДС — покажите его отдельной строкой, чтобы итог был понятен. Если не зарегистрированы — не указывайте.",
        },
        {
          q: "Можно ли превратить КП в счёт?",
          a: "Да — после согласия клиента перенесите те же позиции в счёт для выставления оплаты.",
        },
      ],
      cta: "Создать КП бесплатно",
    },
  },
};

const jwtGuide: Guide = {
  slug: "what-is-a-jwt",
  toolSlug: "jwt-decoder",
  updated: "2026-08-23",
  content: {
    en: {
      title: "What is a JWT? A plain-English guide",
      description:
        "What a JSON Web Token is, how header, payload and signature work, when to use a JWT, and a free decoder to inspect the contents of any token.",
      intro:
        "A JWT (JSON Web Token) is a compact, self-contained way to carry claims — like who a user is — between two parties, signed so it can't be tampered with. Here's how it's built and what each part does, with a free decoder to look inside any token.",
      sections: [
        {
          h: "The three parts",
          p: [
            "A JWT is three Base64URL parts separated by dots: a header (the signing algorithm and token type), a payload (the claims, like sub, iat and exp), and a signature (which proves the token wasn't changed). Only the signature needs the secret — the header and payload are just encoded.",
          ],
        },
        {
          h: "Encoded, not encrypted",
          p: [
            "This is the part people miss: a JWT's payload is readable by anyone who has the token — it's Base64, not encryption. Never put passwords, secrets or sensitive personal data in a JWT payload.",
          ],
        },
        {
          h: "Common claims",
          p: [
            "Standard fields you'll see in the payload:",
            [
              "sub — the subject (usually the user)",
              "iat — issued-at time",
              "exp — expiry time",
              "nbf — not valid before",
              "iss — the issuer",
              "aud — the intended audience",
            ],
            "iat, exp and nbf are Unix timestamps you can convert to a readable date.",
          ],
        },
        {
          h: "How signing works",
          p: [
            "The server signs the header and payload with a secret (HMAC) or a private key (RSA/EC). Anyone with the matching secret or public key can verify the signature — that's how a server trusts a token it receives without storing anything.",
          ],
        },
        {
          h: "When to use a JWT",
          p: [
            "Stateless authentication and authorization: after login the server issues a signed JWT, the client sends it with each request, and the server verifies it without a database lookup. Keep them short-lived and pair them with refresh tokens.",
          ],
        },
      ],
      faq: [
        {
          q: "Is a JWT secure?",
          a: "The signature makes it tamper-evident, but the payload is readable by anyone holding the token. Use HTTPS, keep tokens short-lived, and never store secrets inside them.",
        },
        {
          q: "Can I trust a decoded JWT?",
          a: "Decoding only reads the token — it does not verify the signature. To trust a token you must verify its signature with the secret or public key, which you should never paste into a public website.",
        },
        {
          q: "Why is my JWT expired?",
          a: "If the exp claim is in the past, the token has expired and should be rejected. Convert exp from a Unix timestamp to see the exact time it lapsed.",
        },
      ],
      cta: "Decode a JWT free",
    },
    ru: {
      title: "Что такое JWT? Понятный гайд",
      description:
        "Что такое JSON Web Token, как устроены его три части, когда его применять и бесплатный декодер для проверки любого токена.",
      intro:
        "JWT (JSON Web Token) — компактный самодостаточный способ передавать «утверждения» (например, кто пользователь) между двумя сторонами, подписанный так, что его нельзя подделать. Ниже — как он устроен и что делает каждая часть, плюс бесплатный декодер, чтобы заглянуть внутрь любого токена.",
      sections: [
        {
          h: "Три части",
          p: [
            "JWT — это три части Base64URL через точки: заголовок (алгоритм подписи и тип токена), payload (утверждения — sub, iat, exp) и подпись (доказывает, что токен не меняли). Секрет нужен только для подписи — заголовок и payload просто закодированы.",
          ],
        },
        {
          h: "Закодировано, а не зашифровано",
          p: [
            "Главное, что упускают: payload читается любым, у кого есть токен — это Base64, а не шифрование. Никогда не кладите в payload пароли, секреты или чувствительные персональные данные.",
          ],
        },
        {
          h: "Частые поля (claims)",
          p: [
            "Стандартные поля в payload:",
            [
              "sub — субъект (обычно пользователь)",
              "iat — время выпуска",
              "exp — время истечения",
              "nbf — недействителен ранее",
              "iss — издатель",
              "aud — целевая аудитория",
            ],
            "iat, exp и nbf — это Unix-метки времени, их можно перевести в читаемую дату.",
          ],
        },
        {
          h: "Как работает подпись",
          p: [
            "Сервер подписывает заголовок и payload секретом (HMAC) или приватным ключом (RSA/EC). Любой с подходящим секретом или публичным ключом может проверить подпись — так сервер доверяет полученному токену, ничего не храня.",
          ],
        },
        {
          h: "Когда применять JWT",
          p: [
            "Аутентификация и авторизация без состояния: после входа сервер выдаёт подписанный JWT, клиент шлёт его с каждым запросом, а сервер проверяет без обращения к базе. Держите их короткоживущими и сочетайте с refresh-токенами.",
          ],
        },
      ],
      faq: [
        {
          q: "JWT — это безопасно?",
          a: "Подпись делает подделку заметной, но payload читается любым, у кого есть токен. Используйте HTTPS, короткое время жизни и никогда не храните секреты внутри.",
        },
        {
          q: "Можно ли доверять декодированному JWT?",
          a: "Декодирование только читает токен — оно не проверяет подпись. Чтобы доверять токену, нужно проверить подпись секретом или публичным ключом, которые нельзя вставлять на публичном сайте.",
        },
        {
          q: "Почему JWT «истёк»?",
          a: "Если поле exp в прошлом, токен истёк и должен отклоняться. Переведите exp из Unix-времени, чтобы увидеть точный момент истечения.",
        },
      ],
      cta: "Декодировать JWT бесплатно",
    },
  },
};

const hashGuide: Guide = {
  slug: "what-is-hashing",
  toolSlug: "hash",
  updated: "2026-08-26",
  content: {
    en: {
      title: "What is hashing? SHA-256 in plain English",
      description:
        "How a hash function works — one-way, fixed-length and deterministic — what SHA-256 is for, and a free tool to hash any text.",
      intro:
        "A hash function turns any input — a word, a file, a password — into a short fixed-length string of characters. The same input always gives the same hash, but you can't reverse it back to the original. Here's what that's good for, how the SHA family fits in, and a free tool to hash any text yourself.",
      sections: [
        {
          h: "What a hash actually is",
          p: [
            "A hash is a fingerprint of data. Feed in a million-word book or a single letter and a hash function returns a fixed-length value — SHA-256 always returns 64 hex characters, no matter the input size. It's built to be fast to compute one way and practically impossible to reverse.",
          ],
        },
        {
          h: "Three properties that make it useful",
          p: [
            "Every good cryptographic hash has three traits:",
            [
              "Deterministic — the same input always produces the same hash",
              "One-way — you can't work backwards from the hash to the input",
              "Collision-resistant — it's infeasible to find two inputs with the same hash",
            ],
            "Change a single character of the input and the hash changes completely — this is the avalanche effect, and it's why hashes are good at detecting even tiny tampering.",
          ],
        },
        {
          h: "Hashing is not encryption",
          p: [
            "This is the point people mix up. Encryption is two-way: with the key you can decrypt it back to the original. Hashing is one-way — there is no key and no “unhash”. So a hash is for verifying data, not for storing something you need to read back later.",
          ],
        },
        {
          h: "The SHA family",
          p: [
            "SHA (Secure Hash Algorithm) is a family of standard hash functions. SHA-256, SHA-384 and SHA-512 are part of SHA-2 and are the modern default — the number is the output size in bits. SHA-1 is older and considered weak for security use, so treat it as legacy: fine for a non-security checksum, not for anything that must resist attackers.",
          ],
        },
        {
          h: "What hashing is used for",
          p: [
            [
              "File integrity — publish a checksum so a download can be verified as unmodified",
              "Password storage — sites store a hash, not your actual password (with a salt, see below)",
              "Digital signatures and certificates — the data is hashed, then the hash is signed",
              "Deduplication and quick comparisons — compare short hashes instead of large files",
            ],
          ],
        },
        {
          h: "Why passwords need a salt",
          p: [
            "Hashing a password plainly isn't enough — attackers precompute hashes of common passwords (rainbow tables) and match them instantly. A salt is a unique random value added to each password before hashing, so identical passwords get different hashes and precomputed tables are useless. Real password systems also use a slow, purpose-built function like bcrypt or Argon2 rather than a plain fast SHA.",
          ],
        },
      ],
      faq: [
        {
          q: "Can a hash be reversed?",
          a: "No — hashing is one-way by design. You can only confirm a guess by hashing it and comparing. So-called “hash decrypters” are just databases of precomputed hashes for common inputs, not actual reversal.",
        },
        {
          q: "Which SHA should I use?",
          a: "For anything security-related, use SHA-256 or stronger (SHA-384/512). Avoid SHA-1 except for non-security checksums, and never rely on it where an attacker could try to forge a match.",
        },
        {
          q: "Is it safe to hash text on a website?",
          a: "Hashing itself is safe, but never paste real secrets or passwords into any online tool. Our generator runs in your browser, but the safe habit is to hash only non-sensitive text or test data.",
        },
      ],
      cta: "Hash any text free",
    },
    ru: {
      title: "Что такое хеширование? SHA-256 простыми словами",
      description:
        "Как работает хеш-функция — односторонняя, фиксированной длины, детерминированная — зачем нужен SHA-256 и бесплатный инструмент для хеширования текста.",
      intro:
        "Хеш-функция превращает любой ввод — слово, файл, пароль — в короткую строку фиксированной длины. Один и тот же ввод всегда даёт один и тот же хеш, но обратно к исходнику его не развернуть. Ниже — зачем это нужно, при чём тут семейство SHA и бесплатный инструмент, чтобы захешировать любой текст самому.",
      sections: [
        {
          h: "Что такое хеш на самом деле",
          p: [
            "Хеш — это отпечаток данных. Подайте на вход книгу в миллион слов или одну букву — хеш-функция вернёт значение фиксированной длины: SHA-256 всегда выдаёт 64 hex-символа независимо от размера входа. Он устроен так, чтобы быстро считаться в одну сторону и практически не разворачиваться обратно.",
          ],
        },
        {
          h: "Три свойства, которые делают его полезным",
          p: [
            "У любой хорошей криптографической хеш-функции три черты:",
            [
              "Детерминированность — один и тот же ввод всегда даёт один и тот же хеш",
              "Односторонность — из хеша нельзя восстановить исходный ввод",
              "Стойкость к коллизиям — практически невозможно найти два входа с одинаковым хешем",
            ],
            "Измените один символ входа — и хеш меняется полностью. Это лавинный эффект, из-за него хеши хорошо ловят даже крошечные изменения данных.",
          ],
        },
        {
          h: "Хеширование — это не шифрование",
          p: [
            "Именно здесь чаще всего путаются. Шифрование двустороннее: с ключом можно расшифровать обратно в исходник. Хеширование одностороннее — ключа нет и «расхешировать» нельзя. Поэтому хеш нужен, чтобы проверять данные, а не хранить то, что потом нужно прочитать.",
          ],
        },
        {
          h: "Семейство SHA",
          p: [
            "SHA (Secure Hash Algorithm) — семейство стандартных хеш-функций. SHA-256, SHA-384 и SHA-512 входят в SHA-2 и сегодня являются выбором по умолчанию — число означает длину результата в битах. SHA-1 старше и считается слабым для защиты, поэтому относитесь к нему как к легаси: годится для несекьюрити-контрольной суммы, но не для того, что должно противостоять атакующим.",
          ],
        },
        {
          h: "Где применяют хеширование",
          p: [
            [
              "Целостность файлов — публикуют контрольную сумму, чтобы проверить, что загрузка не изменена",
              "Хранение паролей — сайты хранят хеш, а не сам пароль (с солью, см. ниже)",
              "Цифровые подписи и сертификаты — данные хешируют, а затем подписывают хеш",
              "Дедупликация и быстрые сравнения — сравнивают короткие хеши вместо больших файлов",
            ],
          ],
        },
        {
          h: "Зачем паролю нужна соль",
          p: [
            "Просто захешировать пароль недостаточно — атакующие заранее считают хеши популярных паролей (радужные таблицы) и мгновенно находят совпадение. Соль — это уникальное случайное значение, добавляемое к каждому паролю перед хешированием, поэтому одинаковые пароли дают разные хеши, а заранее посчитанные таблицы бесполезны. Настоящие системы хранения паролей используют медленную специализированную функцию — bcrypt или Argon2, а не быстрый обычный SHA.",
          ],
        },
      ],
      faq: [
        {
          q: "Можно ли развернуть хеш обратно?",
          a: "Нет — хеширование одностороннее по замыслу. Догадку можно только проверить: захешировать и сравнить. «Расшифровщики хешей» — это просто базы заранее посчитанных хешей для популярных входов, а не настоящее обращение.",
        },
        {
          q: "Какой SHA выбрать?",
          a: "Для всего, что связано с безопасностью, — SHA-256 или сильнее (SHA-384/512). SHA-1 — только для несекьюрити-контрольных сумм, и никогда там, где атакующий может попытаться подделать совпадение.",
        },
        {
          q: "Безопасно ли хешировать текст на сайте?",
          a: "Само хеширование безопасно, но никогда не вставляйте реальные секреты и пароли в онлайн-инструменты. Наш генератор работает у вас в браузере, но безопасная привычка — хешировать только нечувствительный текст или тестовые данные.",
        },
      ],
      cta: "Захешировать текст бесплатно",
    },
  },
};

const cronGuide: Guide = {
  slug: "what-is-a-cron-expression",
  toolSlug: "cron-parser",
  updated: "2026-08-31",
  content: {
    en: {
      title: "What is a cron expression? A plain-English guide",
      description:
        "How the five cron fields work — with ranges, lists and steps — how to read a schedule, and a free parser that shows the next run times.",
      intro:
        "A cron expression is a compact way to describe a repeating schedule — \"every weekday at 9am\", \"every 15 minutes\", \"the 1st of each month\". It's used by cron on Linux, CI pipelines, backups and countless schedulers. Here's how to read and write one, with a free parser that explains any expression and shows when it will next run.",
      sections: [
        {
          h: "The five fields",
          p: [
            "A standard cron expression has five fields separated by spaces, in this order:",
            [
              "Minute (0–59)",
              "Hour (0–23)",
              "Day of month (1–31)",
              "Month (1–12, or JAN–DEC)",
              "Day of week (0–6, where 0 and 7 are Sunday, or SUN–SAT)",
            ],
            "So 0 9 * * 1-5 means minute 0, hour 9, any day, any month, Monday to Friday — i.e. 9:00 on weekdays.",
          ],
        },
        {
          h: "Special characters",
          p: [
            "Four symbols do most of the work:",
            [
              "* — every value (every minute, every day, …)",
              ", — a list, e.g. 1,15 means the 1st and 15th",
              "- — a range, e.g. 1-5 means Monday through Friday",
              "/ — a step, e.g. */15 means every 15th value",
            ],
          ],
        },
        {
          h: "Common examples",
          p: [
            [
              "*/5 * * * * — every 5 minutes",
              "0 * * * * — at the top of every hour",
              "0 9 * * 1-5 — 9:00 on weekdays",
              "30 2 1 * * — 02:30 on the 1st of every month",
              "0 0 * * 0 — midnight every Sunday",
            ],
          ],
        },
        {
          h: "The day-of-month / day-of-week quirk",
          p: [
            "When both the day-of-month and day-of-week fields are restricted (not *), cron runs when either one matches — not both. For example 0 0 1 * 1 fires on the 1st of the month and on every Monday. If only one of the two is set, only that one applies. This trips up a lot of people, so double-check schedules that set both.",
          ],
        },
        {
          h: "Check before you deploy",
          p: [
            "The safest habit is to preview a schedule before it goes live: read the plain-English description and look at the next few run times. Our free cron parser does exactly that — paste an expression and it shows the schedule and the upcoming runs in your local timezone.",
          ],
        },
      ],
      faq: [
        {
          q: "Do all cron systems use five fields?",
          a: "The classic Unix format is five fields. Some systems add a seconds field at the front (six fields) or a year at the end; check your scheduler's docs. This guide and our parser use the standard five.",
        },
        {
          q: "What timezone does cron use?",
          a: "Traditionally the server's local time. Many modern schedulers let you set a timezone. Our parser shows the next runs in your device's local timezone.",
        },
        {
          q: "Is 0 or 7 Sunday?",
          a: "Both. In the day-of-week field, 0 and 7 both mean Sunday, so 0 0 * * 0 and 0 0 * * 7 are the same.",
        },
      ],
      cta: "Parse a cron expression free",
    },
    ru: {
      title: "Что такое cron-выражение? Понятный гайд",
      description:
        "Как работают пять полей cron — диапазоны, списки и шаги — как читать расписание, и бесплатный парсер с ближайшими запусками.",
      intro:
        "Cron-выражение — компактный способ описать повторяющееся расписание: «каждый будний день в 9 утра», «каждые 15 минут», «1-го числа каждого месяца». Его используют cron в Linux, CI, бэкапы и множество планировщиков. Ниже — как читать и писать такое выражение, плюс бесплатный парсер, который объяснит любое из них и покажет ближайшие запуски.",
      sections: [
        {
          h: "Пять полей",
          p: [
            "Стандартное cron-выражение — это пять полей через пробел, в таком порядке:",
            [
              "Минута (0–59)",
              "Час (0–23)",
              "День месяца (1–31)",
              "Месяц (1–12 или JAN–DEC)",
              "День недели (0–6, где 0 и 7 — воскресенье, или SUN–SAT)",
            ],
            "Так, 0 9 * * 1-5 означает: минута 0, час 9, любой день, любой месяц, с понедельника по пятницу — то есть 9:00 по будням.",
          ],
        },
        {
          h: "Специальные символы",
          p: [
            "Основную работу делают четыре символа:",
            [
              "* — любое значение (каждую минуту, каждый день…)",
              ", — список, напр. 1,15 — 1-е и 15-е",
              "- — диапазон, напр. 1-5 — с понедельника по пятницу",
              "/ — шаг, напр. */15 — каждое 15-е значение",
            ],
          ],
        },
        {
          h: "Частые примеры",
          p: [
            [
              "*/5 * * * * — каждые 5 минут",
              "0 * * * * — в начале каждого часа",
              "0 9 * * 1-5 — 9:00 по будням",
              "30 2 1 * * — 02:30 1-го числа каждого месяца",
              "0 0 * * 0 — полночь каждое воскресенье",
            ],
          ],
        },
        {
          h: "Особенность «день месяца / день недели»",
          p: [
            "Если ограничены оба поля — и день месяца, и день недели (не *), — cron срабатывает, когда совпадает любое из них, а не оба. Например, 0 0 1 * 1 запустится и 1-го числа месяца, и каждый понедельник. Если задано только одно из двух — применяется только оно. На этом часто ошибаются, поэтому перепроверяйте расписания, где заданы оба поля.",
          ],
        },
        {
          h: "Проверяйте перед деплоем",
          p: [
            "Самая надёжная привычка — проверить расписание до запуска: прочитать описание простыми словами и посмотреть ближайшие запуски. Наш бесплатный парсер cron делает именно это — вставьте выражение, и он покажет расписание и ближайшие запуски в вашем часовом поясе.",
          ],
        },
      ],
      faq: [
        {
          q: "Везде ли у cron пять полей?",
          a: "Классический Unix-формат — пять полей. Некоторые системы добавляют секунды в начале (шесть полей) или год в конце; сверяйтесь с документацией планировщика. Этот гайд и наш парсер используют стандартные пять.",
        },
        {
          q: "В каком часовом поясе работает cron?",
          a: "Традиционно — по локальному времени сервера. Многие современные планировщики позволяют задать часовой пояс. Наш парсер показывает ближайшие запуски в локальном поясе вашего устройства.",
        },
        {
          q: "Воскресенье — это 0 или 7?",
          a: "И то, и другое. В поле дня недели 0 и 7 означают воскресенье, поэтому 0 0 * * 0 и 0 0 * * 7 — одно и то же.",
        },
      ],
      cta: "Разобрать cron-выражение бесплатно",
    },
  },
};

const utmGuide: Guide = {
  slug: "what-is-a-utm-parameter",
  toolSlug: "utm-builder",
  updated: "2026-08-31",
  content: {
    en: {
      title: "What is a UTM parameter? A marketer's guide",
      description:
        "What UTM parameters are, what each of the five does, naming conventions that keep reports clean, and a free UTM link builder.",
      intro:
        "UTM parameters are little tags you add to a link so your analytics can tell where a visitor came from. Add them to a campaign link and reports show exactly which source, channel and campaign drove the click. Here's what each parameter does, how to name them consistently, and a free builder that assembles the link for you.",
      sections: [
        {
          h: "The five UTM parameters",
          p: [
            "You append them to a URL after a ? as name=value pairs:",
            [
              "utm_source — where the traffic comes from (google, newsletter, twitter)",
              "utm_medium — the channel type (cpc, email, social, referral)",
              "utm_campaign — the campaign name (spring_sale, launch)",
              "utm_term — paid-search keyword (optional)",
              "utm_content — which link or creative (optional, for A/B tests)",
            ],
            "Source, medium and campaign are the three you'll use most; term and content are optional.",
          ],
        },
        {
          h: "What a tagged link looks like",
          p: [
            "A finished link just adds the tags to your normal URL: https://example.com/?utm_source=newsletter&utm_medium=email&utm_campaign=spring_sale. The page loads normally; analytics reads the tags and files the visit under that source, medium and campaign.",
          ],
        },
        {
          h: "Keep your naming consistent",
          p: [
            "UTM values are case-sensitive and reported verbatim, so Email and email become two separate rows. Pick one convention and stick to it:",
            [
              "Always lowercase",
              "Use underscores or hyphens, not spaces",
              "Keep a shared list of source and medium names",
              "Be consistent — facebook, not FB one week and Facebook the next",
            ],
          ],
        },
        {
          h: "Medium vs source — the common mix-up",
          p: [
            "Source is the specific origin (facebook, mailchimp); medium is the broad channel (social, email, cpc). A good rule: medium answers \"what kind of channel?\" and source answers \"which exact place?\". Getting this right keeps your channel reports meaningful.",
          ],
        },
        {
          h: "Build links without hand-typing",
          p: [
            "Typing UTM parameters by hand invites typos that fragment your reports. A builder keeps the format correct and consistent — fill in the fields and copy a clean, trackable link. Our free UTM builder does exactly that.",
          ],
        },
      ],
      faq: [
        {
          q: "Do UTM parameters affect SEO?",
          a: "Not directly, but avoid putting UTM links in your own internal navigation — they can cause duplicate-URL and self-referral issues. Use them on outbound campaign links, and prefer a canonical tag on landing pages.",
        },
        {
          q: "Are UTM values case-sensitive?",
          a: "Yes. Email and email report as different sources, so stick to one casing — lowercase is the common choice.",
        },
        {
          q: "Which parameters are required?",
          a: "utm_source is the minimum most tools need, but source + medium + campaign together give you useful reports. term and content are optional.",
        },
      ],
      cta: "Build a UTM link free",
    },
    ru: {
      title: "Что такое UTM-метки? Гайд для маркетолога",
      description:
        "Что такое UTM-метки, за что отвечает каждая из пяти, соглашения об именовании для чистых отчётов, и бесплатный генератор ссылок.",
      intro:
        "UTM-метки — это небольшие теги, которые вы добавляете к ссылке, чтобы аналитика понимала, откуда пришёл посетитель. Добавьте их к ссылке кампании — и в отчётах видно, какой источник, канал и кампания привели клик. Ниже — за что отвечает каждая метка, как называть их единообразно, и бесплатный генератор, который соберёт ссылку за вас.",
      sections: [
        {
          h: "Пять UTM-меток",
          p: [
            "Их добавляют к URL после ? парами name=value:",
            [
              "utm_source — откуда трафик (google, newsletter, twitter)",
              "utm_medium — тип канала (cpc, email, social, referral)",
              "utm_campaign — название кампании (spring_sale, launch)",
              "utm_term — ключевое слово платного поиска (необязательно)",
              "utm_content — какая ссылка или креатив (необязательно, для A/B)",
            ],
            "Source, medium и campaign используются чаще всего; term и content — по желанию.",
          ],
        },
        {
          h: "Как выглядит помеченная ссылка",
          p: [
            "Готовая ссылка просто добавляет теги к обычному URL: https://example.com/?utm_source=newsletter&utm_medium=email&utm_campaign=spring_sale. Страница открывается как обычно; аналитика читает теги и относит визит к этому источнику, каналу и кампании.",
          ],
        },
        {
          h: "Держите именование единообразным",
          p: [
            "Значения UTM чувствительны к регистру и попадают в отчёт дословно, поэтому Email и email станут двумя разными строками. Выберите одно соглашение и придерживайтесь его:",
            [
              "Всегда нижний регистр",
              "Подчёркивания или дефисы, а не пробелы",
              "Ведите общий список имён source и medium",
              "Будьте последовательны — facebook, а не FB на этой неделе и Facebook на следующей",
            ],
          ],
        },
        {
          h: "Medium и source — частая путаница",
          p: [
            "Source — это конкретный источник (facebook, mailchimp); medium — широкий канал (social, email, cpc). Простое правило: medium отвечает на вопрос «какой тип канала?», а source — «какое именно место?». Если различать их правильно, отчёты по каналам остаются осмысленными.",
          ],
        },
        {
          h: "Собирайте ссылки без ручного ввода",
          p: [
            "Ручной ввод UTM-меток провоцирует опечатки, которые дробят отчёты. Генератор держит формат корректным и единообразным — заполните поля и скопируйте чистую отслеживаемую ссылку. Наш бесплатный UTM-генератор делает именно это.",
          ],
        },
      ],
      faq: [
        {
          q: "Влияют ли UTM-метки на SEO?",
          a: "Напрямую нет, но не ставьте UTM-ссылки во внутреннюю навигацию сайта — это вызывает проблемы с дублями URL и self-referral. Используйте их на внешних ссылках кампаний и ставьте canonical на посадочных страницах.",
        },
        {
          q: "Чувствительны ли значения UTM к регистру?",
          a: "Да. Email и email попадут в отчёт как разные источники, поэтому держитесь одного регистра — обычно нижнего.",
        },
        {
          q: "Какие метки обязательны?",
          a: "Большинству систем достаточно utm_source, но source + medium + campaign вместе дают полезные отчёты. term и content — по желанию.",
        },
      ],
      cta: "Собрать UTM-ссылку бесплатно",
    },
  },
};

const compoundGuide: Guide = {
  slug: "what-is-compound-interest",
  toolSlug: "compound-interest",
  updated: "2026-09-01",
  content: {
    en: {
      title: "What is compound interest? A plain-English guide",
      description:
        "How compound interest works, why it beats simple interest, the formula, and how compounding frequency and regular deposits grow your money — with a free calculator.",
      intro:
        "Compound interest is interest that earns interest. Money left to compound grows faster and faster over time — it's the single most important idea in saving and investing. Here's how it works, the formula behind it, and a free calculator to run your own numbers.",
      sections: [
        {
          h: "Compound vs simple interest",
          p: [
            "Simple interest pays only on your original amount. Compound interest pays on the original and on the interest already added, so each period's interest is a little bigger than the last. Over a few years the gap is small; over decades it becomes enormous.",
          ],
        },
        {
          h: "The formula",
          p: [
            "Future value = P × (1 + r/n)^(n·t), where P is the starting amount, r the annual rate as a decimal, n how many times a year interest compounds, and t the number of years. With regular deposits you add the future value of each contribution on top.",
          ],
        },
        {
          h: "Why compounding frequency matters",
          p: [
            "The more often interest is added — monthly or daily rather than once a year — the sooner it starts earning its own interest, so the same headline rate returns a little more. The effect is real but usually small next to the rate and the time.",
          ],
        },
        {
          h: "Time is the biggest lever",
          p: [
            "Because growth compounds, years matter more than almost anything else. Starting earlier — even with smaller amounts — usually beats starting later with more, thanks to the extra compounding periods working in your favour.",
            "A quick way to feel how fast time works is the Rule of 72: divide 72 by the annual rate and you get the rough number of years for your money to double — at 6% that's about 12 years, at 9% about eight. A [Rule of 72 calculator](https://calclumen.com/en/rule-of-72-calculator) turns the shortcut into exact figures.",
          ],
        },
        {
          h: "Regular deposits supercharge it",
          p: [
            "Adding a fixed amount every month means every deposit starts compounding from the day it lands. A modest monthly contribution over many years often grows to more than the initial lump sum on its own.",
          ],
        },
        {
          h: "It's a model, not a promise",
          p: [
            "Real returns vary, and fees, tax and inflation eat into them. Use the calculator to plan and compare scenarios, but treat the result as an estimate, not a guarantee.",
          ],
        },
      ],
      faq: [
        {
          q: "What's the difference between compound and simple interest?",
          a: "Simple interest is paid only on your original amount; compound interest is paid on the original plus all the interest already added. Compounding pulls further ahead the longer you leave it.",
        },
        {
          q: "How often should interest compound?",
          a: "More frequent compounding earns slightly more at the same rate. Many savings accounts compound monthly or daily; the calculator lets you pick a frequency and compare.",
        },
        {
          q: "Does a small monthly deposit really matter?",
          a: "Yes — every deposit compounds from the day it's added, so regular contributions often grow to more than the starting amount over long periods.",
        },
      ],
      cta: "Try the compound interest calculator",
    },
    ru: {
      title: "Что такое сложный процент? Понятный гайд",
      description:
        "Как работает сложный процент, почему он обгоняет простой, формула, и как частота начисления и регулярные взносы растят деньги — плюс бесплатный калькулятор.",
      intro:
        "Сложный процент — это проценты, которые начисляются на проценты. Деньги, оставленные под сложный процент, растут со временем всё быстрее — это главная идея в накоплениях и инвестициях. Ниже — как это работает, формула и бесплатный калькулятор для ваших цифр.",
      sections: [
        {
          h: "Сложный процент против простого",
          p: [
            "Простой процент начисляется только с исходной суммы. Сложный — с исходной и с уже добавленных процентов, поэтому проценты каждого периода чуть больше предыдущих. За пару лет разрыв мал, за десятилетия — огромен.",
          ],
        },
        {
          h: "Формула",
          p: [
            "Итоговая сумма = P × (1 + r/n)^(n·t), где P — начальная сумма, r — годовая ставка в долях, n — сколько раз в год начисляются проценты, t — число лет. С регулярными взносами добавляется будущая стоимость каждого взноса.",
          ],
        },
        {
          h: "Почему важна частота начисления",
          p: [
            "Чем чаще добавляются проценты — ежемесячно или ежедневно, а не раз в год — тем раньше они начинают приносить свои проценты, поэтому та же ставка даёт чуть больше. Эффект реальный, но обычно небольшой рядом со ставкой и сроком.",
          ],
        },
        {
          h: "Время — главный рычаг",
          p: [
            "Из-за сложного роста годы важнее почти всего остального. Начать раньше — даже с меньшими суммами — обычно выгоднее, чем позже с большими: работает больше периодов начисления.",
          ],
        },
        {
          h: "Регулярные взносы усиливают эффект",
          p: [
            "Фиксированная сумма каждый месяц означает, что каждый взнос начинает расти со дня поступления. Скромный ежемесячный взнос за много лет часто перерастает саму стартовую сумму.",
          ],
        },
        {
          h: "Это модель, а не обещание",
          p: [
            "Реальная доходность колеблется, а комиссии, налоги и инфляция её съедают. Используйте калькулятор для планирования и сравнения сценариев, но считайте результат оценкой, а не гарантией.",
          ],
        },
      ],
      faq: [
        {
          q: "Чем сложный процент отличается от простого?",
          a: "Простой начисляется только с исходной суммы; сложный — с исходной плюс все уже добавленные проценты. Чем дольше держите, тем сильнее сложный уходит в отрыв.",
        },
        {
          q: "Как часто должны начисляться проценты?",
          a: "Более частое начисление при той же ставке даёт чуть больше. Многие вклады начисляют ежемесячно или ежедневно; в калькуляторе можно выбрать частоту и сравнить.",
        },
        {
          q: "Правда ли важен маленький ежемесячный взнос?",
          a: "Да — каждый взнос растёт со дня добавления, поэтому регулярные взносы за долгий срок часто дают больше, чем стартовая сумма.",
        },
      ],
      cta: "Открыть калькулятор сложного процента",
    },
  },
};

const rentalYieldGuide: Guide = {
  slug: "how-to-calculate-rental-yield",
  toolSlug: "rental-yield",
  updated: "2026-09-02",
  content: {
    en: {
      title: "How to calculate rental yield (gross vs net)",
      description:
        "What rental yield is, how to work out gross and net yield, what counts as a good yield, and a free calculator to check any property.",
      intro:
        "Rental yield tells you how much a property earns in rent relative to its price — the quickest way to compare buy-to-let opportunities. Here's how gross and net yield are calculated, what a healthy number looks like, and a free calculator to run any property.",
      sections: [
        {
          h: "Gross rental yield",
          p: [
            "Gross yield = annual rent ÷ property price × 100. It's the headline number and ignores costs, so it's quick for comparing — but it flatters properties with high running costs.",
          ],
        },
        {
          h: "Net rental yield",
          p: [
            "Net yield subtracts running costs — management, maintenance, insurance, vacancy and taxes — before dividing by the price (or by the total cash invested). It's the number that reflects what you actually keep.",
          ],
        },
        {
          h: "What's a good rental yield?",
          p: [
            "It depends on the market: many investors look for 5–8% gross, but a good yield trades off against capital growth and risk. A very high yield can signal a riskier area or property.",
            "Plenty of buy-to-let investors treat rental income as a building block toward financial independence — a [FIRE calculator](https://calclumen.com/en/fire-calculator) shows the portfolio size and passive income you'd need to stop depending on a salary.",
          ],
        },
        {
          h: "Don't forget vacancy and costs",
          p: [
            "A month or two empty each year, plus repairs and fees, can turn a great-looking gross yield into a thin net one. Always stress-test with a realistic vacancy rate.",
          ],
        },
        {
          h: "Yield vs cash flow vs return",
          p: [
            "Yield measures rent against price; cash flow is what's left after the mortgage; cash-on-cash return measures profit against the cash you actually put in. Look at all three before buying.",
          ],
        },
      ],
      faq: [
        {
          q: "What is a good rental yield?",
          a: "Commonly 5–8% gross, but it varies by city and property. Weigh it against capital growth, risk and your costs — a higher yield often means higher risk.",
        },
        {
          q: "Is rental yield the same as ROI?",
          a: "No. Yield is annual rent against the property price. ROI (or cash-on-cash return) measures profit against the cash you actually invested, including the mortgage.",
        },
        {
          q: "Should I use gross or net yield?",
          a: "Gross is fine for a quick comparison; net is what matters for a real decision, because it accounts for your running costs and vacancy.",
        },
      ],
      cta: "Calculate rental yield free",
    },
    ru: {
      title: "Как посчитать доходность аренды (валовая и чистая)",
      description:
        "Что такое доходность аренды, как считать валовую и чистую доходность, какая доходность хорошая, и бесплатный калькулятор для любой квартиры.",
      intro:
        "Доходность аренды показывает, сколько недвижимость приносит в аренду относительно её цены — самый быстрый способ сравнить объекты под сдачу. Ниже — как считать валовую и чистую доходность, какие цифры нормальны и бесплатный калькулятор.",
      sections: [
        {
          h: "Валовая доходность",
          p: [
            "Валовая = годовая аренда ÷ цену объекта × 100. Это «витринная» цифра, она не учитывает расходы — быстро сравнивать, но приукрашивает объекты с большими расходами.",
          ],
        },
        {
          h: "Чистая доходность",
          p: [
            "Чистая вычитает расходы — управление, ремонт, страховку, простой и налоги — до деления на цену (или на вложенные деньги). Это цифра, отражающая то, что реально остаётся.",
          ],
        },
        {
          h: "Какая доходность хорошая?",
          p: [
            "Зависит от рынка: часто ориентируются на 5–8% валовой, но хорошая доходность — компромисс с ростом стоимости и риском. Очень высокая доходность может сигналить о более рисковом объекте.",
          ],
        },
        {
          h: "Не забудьте про простой и расходы",
          p: [
            "Месяц-два пустой квартиры в год плюс ремонт и комиссии превращают красивую валовую доходность в тонкую чистую. Всегда закладывайте реалистичный процент простоя.",
          ],
        },
        {
          h: "Доходность, денежный поток и возврат",
          p: [
            "Доходность — аренда к цене; денежный поток — что остаётся после ипотеки; cash-on-cash — прибыль к реально вложенным деньгам. Смотрите на все три до покупки.",
          ],
        },
      ],
      faq: [
        {
          q: "Какая доходность аренды хорошая?",
          a: "Часто 5–8% валовой, но зависит от города и объекта. Сопоставляйте с ростом стоимости, риском и расходами — выше доходность обычно означает выше риск.",
        },
        {
          q: "Доходность аренды — это ROI?",
          a: "Нет. Доходность — годовая аренда к цене объекта. ROI (cash-on-cash) — прибыль к реально вложенным деньгам, с учётом ипотеки.",
        },
        {
          q: "Валовую или чистую использовать?",
          a: "Валовая годится для быстрого сравнения; чистая важна для реального решения, потому что учитывает расходы и простой.",
        },
      ],
      cta: "Посчитать доходность бесплатно",
    },
  },
};

const unitEconomicsGuide: Guide = {
  slug: "what-is-unit-economics",
  toolSlug: "unit-economics",
  updated: "2026-09-02",
  content: {
    en: {
      title: "What is unit economics? A seller's guide",
      description:
        "Unit economics explained for marketplace sellers — profit per unit, margin, break-even price, and a free calculator to model it.",
      intro:
        "Unit economics is the profit or loss on a single sale, once every per-unit cost is counted. Get it right and you know whether scaling makes money or burns it. Here's how to work out profit per unit for a marketplace product, and a free calculator to model it.",
      sections: [
        {
          h: "What 'one unit' means",
          p: [
            "A unit is one sale of one product. Unit economics asks: after the marketplace commission, fees, logistics, packaging, ads and tax on this one sale, what's left? If it's negative, more sales lose more money.",
          ],
        },
        {
          h: "The costs to subtract",
          p: [
            "From the sell price, subtract cost of goods, marketplace commission, per-unit logistics and packaging, other fees, advertising per unit, and tax on the sale. What remains is profit per unit.",
          ],
        },
        {
          h: "Margin and ROI",
          p: [
            "Margin is profit ÷ sell price (the share of each sale you keep); ROI is profit ÷ cost of goods (how hard your money works). Both describe the same unit from different angles.",
          ],
        },
        {
          h: "Returns change the picture",
          p: [
            "Returned units still cost you shipping and handling. A product with a high return rate has a lower real profit per shipped unit than the headline number suggests.",
          ],
        },
        {
          h: "Find your break-even price",
          p: [
            "The break-even price is where profit per unit hits zero. Price below it and every sale loses money; price above it and each unit contributes. Knowing it protects your margin during promotions.",
          ],
        },
      ],
      faq: [
        {
          q: "Why do unit economics matter?",
          a: "Because scaling multiplies whatever the unit economics are. Positive unit economics mean growth compounds profit; negative means growth compounds losses.",
        },
        {
          q: "What's a healthy profit margin?",
          a: "It varies by category, but many marketplace sellers aim for a margin that survives a price cut and a normal return rate. Model it rather than guessing.",
        },
        {
          q: "Does the ad cost per unit belong here?",
          a: "Yes — customer acquisition is a real per-unit cost. Leaving ads out makes the unit look more profitable than it is.",
        },
      ],
      cta: "Model unit economics free",
    },
    ru: {
      title: "Что такое юнит-экономика? Гайд для продавца",
      description:
        "Юнит-экономика простыми словами для продавцов маркетплейсов — прибыль с единицы, маржа, точка безубыточности, и бесплатный калькулятор.",
      intro:
        "Юнит-экономика — это прибыль или убыток с одной продажи после учёта всех расходов на единицу. Посчитаете верно — поймёте, зарабатывает масштабирование или сжигает деньги. Ниже — как посчитать прибыль с единицы товара на маркетплейсе и бесплатный калькулятор.",
      sections: [
        {
          h: "Что такое «одна единица»",
          p: [
            "Единица — одна продажа одного товара. Юнит-экономика спрашивает: после комиссии маркетплейса, сборов, логистики, упаковки, рекламы и налога с этой продажи — что осталось? Если минус, больше продаж — больше убытка.",
          ],
        },
        {
          h: "Какие расходы вычитать",
          p: [
            "Из цены продажи вычтите себестоимость, комиссию маркетплейса, логистику и упаковку на единицу, прочие сборы, рекламу на единицу и налог с продажи. Остаток — прибыль с единицы.",
          ],
        },
        {
          h: "Маржа и ROI",
          p: [
            "Маржа = прибыль ÷ цену продажи (доля с каждой продажи); ROI = прибыль ÷ себестоимость (как работают деньги). Обе описывают одну единицу с разных сторон.",
          ],
        },
        {
          h: "Возвраты меняют картину",
          p: [
            "Возвращённые единицы всё равно стоят доставки и обработки. Товар с высоким процентом возвратов имеет меньшую реальную прибыль на отгруженную единицу, чем кажется.",
          ],
        },
        {
          h: "Найдите точку безубыточности",
          p: [
            "Это цена, при которой прибыль с единицы равна нулю. Ниже — каждая продажа в минус; выше — каждая единица в плюс. Знание точки защищает маржу на акциях.",
          ],
        },
      ],
      faq: [
        {
          q: "Почему важна юнит-экономика?",
          a: "Потому что масштаб умножает то, какая она есть. Плюсовая — рост множит прибыль; минусовая — рост множит убытки.",
        },
        {
          q: "Какая маржа здоровая?",
          a: "Зависит от категории, но многие продавцы целятся в маржу, которая переживёт снижение цены и обычный процент возвратов. Считайте, а не угадывайте.",
        },
        {
          q: "Учитывать ли рекламу на единицу?",
          a: "Да — привлечение клиента это реальный расход на единицу. Без рекламы единица выглядит прибыльнее, чем есть.",
        },
      ],
      cta: "Посчитать юнит-экономику",
    },
  },
};

const vatGuide: Guide = {
  slug: "how-to-calculate-vat",
  toolSlug: "vat-calculator",
  updated: "2026-09-02",
  content: {
    en: {
      title: "How to calculate VAT (add and remove)",
      description:
        "How VAT works, how to add VAT to a net price and remove it from a gross one, the formulas with examples, and a free VAT calculator to check them.",
      intro:
        "VAT (value-added tax) is a percentage added to most goods and services. The two everyday tasks are adding VAT to a net price and pulling it back out of a gross one. Here are both, the simple formulas, and a free calculator.",
      sections: [
        {
          h: "Adding VAT",
          p: [
            "To add VAT, multiply the net amount by the rate and add it back: gross = net × (1 + rate). At 20%, a net of 100 becomes a gross of 120, and the VAT is 20.",
          ],
        },
        {
          h: "Removing VAT",
          p: [
            "To find the net inside a VAT-inclusive (gross) price, divide by 1 + rate: net = gross ÷ (1 + rate). At 20%, a gross of 120 gives a net of 100 and VAT of 20. Dividing by 1.2 is the step people forget.",
          ],
        },
        {
          h: "Common VAT rates",
          p: [
            "Rates vary by country — 20% in the UK, 19% in Germany, 12% in Kyrgyzstan — with reduced rates for some goods. Always use the rate that applies where you trade; the maths is identical.",
          ],
        },
        {
          h: "Net, VAT and gross",
          p: [
            "Net is the price before tax, VAT is the tax itself, and gross is what the customer pays. An invoice usually shows all three so both sides can see the breakdown.",
          ],
        },
        {
          h: "When you charge VAT",
          p: [
            "You generally charge VAT only if you're registered for it. If you're not registered you don't add VAT — check the threshold and rules where you operate before deciding.",
          ],
        },
      ],
      faq: [
        {
          q: "How do I remove VAT from a price?",
          a: "Divide the VAT-inclusive (gross) price by 1 + the rate. At 20%, net = gross ÷ 1.2, and the VAT is the difference.",
        },
        {
          q: "How do I add VAT?",
          a: "Multiply the net price by 1 + the rate. At 20%, gross = net × 1.2, and the VAT is net × 0.2.",
        },
        {
          q: "What VAT rate should I use?",
          a: "The standard rate where you sell — for example 20%, 19% or 12%. Enter any rate in the calculator; the formula is the same.",
        },
      ],
      cta: "Add or remove VAT free",
    },
    ru: {
      title: "Как посчитать НДС (начислить и выделить)",
      description:
        "Как работает НДС, как начислить НДС на сумму без налога и выделить из суммы с налогом, формулы, и бесплатный калькулятор НДС.",
      intro:
        "НДС (налог на добавленную стоимость) — процент, добавляемый к большинству товаров и услуг. Две повседневные задачи — начислить НДС на сумму без налога и выделить его из суммы с налогом. Ниже — обе, простые формулы и бесплатный калькулятор.",
      sections: [
        {
          h: "Начислить НДС",
          p: [
            "Чтобы начислить, умножьте сумму без налога на ставку и прибавьте: с налогом = без налога × (1 + ставка). При 20% сумма 100 становится 120, а НДС равен 20.",
          ],
        },
        {
          h: "Выделить НДС",
          p: [
            "Чтобы найти сумму без налога внутри цены с НДС, разделите на 1 + ставка: без налога = с налогом ÷ (1 + ставка). При 20% сумма 120 даёт 100 без налога и 20 НДС. Деление на 1,2 — шаг, который забывают.",
          ],
        },
        {
          h: "Частые ставки",
          p: [
            "Ставки зависят от страны — 12% в Кыргызстане, 20% в РФ и Великобритании, 19% в Германии — плюс пониженные для части товаров. Используйте ставку своей юрисдикции; расчёт одинаков.",
          ],
        },
        {
          h: "Без НДС, НДС и с НДС",
          p: [
            "«Без налога» — цена до налога, «НДС» — сам налог, «с налогом» — то, что платит покупатель. В счёте обычно показывают все три, чтобы обе стороны видели разбивку.",
          ],
        },
        {
          h: "Когда вы начисляете НДС",
          p: [
            "Обычно НДС начисляют, только если вы его плательщик. Если не зарегистрированы — НДС не добавляете. Сверьтесь с порогом и правилами вашей юрисдикции.",
          ],
        },
      ],
      faq: [
        {
          q: "Как выделить НДС из цены?",
          a: "Разделите цену с НДС на 1 + ставка. При 20%: без налога = сумма ÷ 1,2, а НДС — разница.",
        },
        {
          q: "Как начислить НДС?",
          a: "Умножьте сумму без налога на 1 + ставка. При 20%: с налогом = сумма × 1,2, а НДС = сумма × 0,2.",
        },
        {
          q: "Какую ставку использовать?",
          a: "Ставку, где продаёте — например 12%, 20% или 19%. Введите любую в калькуляторе; формула та же.",
        },
      ],
      cta: "Начислить или выделить НДС",
    },
  },
};

const unilateralNdaGuide: Guide = {
  slug: "what-is-a-unilateral-nda",
  toolSlug: "nda",
  updated: "2026-09-09",
  content: {
    en: {
      title: "What is a unilateral NDA?",
      description:
        "A unilateral (one-way) NDA explained — what it is, how it works, when to use one, whether it's enforceable, and how to create one free.",
      intro:
        "A unilateral NDA — also called a one-way NDA — is a confidentiality agreement where one side shares secret information and the other side promises to protect it. Only one party discloses. Here's exactly what that means, when to use one, and how to [create a one-way NDA free](tools/nda).",
      sections: [
        {
          h: "What a unilateral NDA is",
          p: [
            "In a unilateral NDA, one party — the disclosing party — shares confidential information, and the other — the receiving party — agrees to keep it secret and not misuse it. The obligations run one way: only the receiver is bound. It's often just called a one-way NDA.",
          ],
        },
        {
          h: "When to use one",
          p: [
            "Reach for a unilateral NDA whenever only you disclose: pitching an idea to a contractor or agency, sharing figures with a potential investor, onboarding a freelancer or employee, or showing a prototype to a manufacturer. If only your information is at risk, a one-way agreement is enough.",
          ],
        },
        {
          h: "Unilateral vs mutual — the difference",
          p: [
            "In a unilateral NDA only one side shares and is protected. In a mutual (bilateral) NDA both sides share and both are bound. If the other party will also reveal something confidential — a partnership or joint venture, say — use a mutual NDA instead so the protection runs both ways.",
          ],
        },
        {
          h: "What a unilateral NDA includes",
          p: [
            "Whatever the direction, a solid NDA covers the same essentials:",
            [
              "The parties — who discloses and who receives",
              "A clear definition of “confidential information”",
              "The purpose the information may be used for",
              "The term — how long confidentiality lasts",
              "Exclusions — public info, or what the receiver already knew",
              "Governing law and signature blocks",
            ],
          ],
        },
        {
          h: "Is a unilateral NDA legally binding?",
          p: [
            "Yes — once both parties sign, a clear and reasonable one-way NDA is enforceable in most jurisdictions, and it usually doesn't need to be notarized. This is general information, not legal advice: for high-stakes or unusual deals, have a qualified lawyer review it.",
          ],
        },
      ],
      faq: [
        {
          q: "What is a unilateral NDA in simple terms?",
          a: "An agreement where one person shares confidential information and the other promises to keep it secret. Only the receiving side has obligations.",
        },
        {
          q: "What's the difference between a unilateral and mutual NDA?",
          a: "A unilateral (one-way) NDA protects information flowing in one direction; a mutual NDA protects both parties because both share. Pick mutual when the exchange goes both ways.",
        },
        {
          q: "Is a one-way NDA enforceable?",
          a: "Yes, when it's clear, reasonable and signed by both parties — in most jurisdictions, usually without a notary. For high-stakes deals, have a lawyer review it.",
        },
      ],
      cta: "Create an NDA free",
    },
    ru: {
      title: "Что такое одностороннее NDA?",
      description:
        "Одностороннее NDA простыми словами: что это, как работает, когда его применять, имеет ли оно силу и как бесплатно составить соглашение.",
      intro:
        "Одностороннее NDA (соглашение о неразглашении) — договор, где одна сторона раскрывает конфиденциальную информацию, а другая обязуется её защищать. Раскрывает только одна сторона. Ниже — что это значит, когда применять и как [создать одностороннее NDA бесплатно](tools/nda).",
      sections: [
        {
          h: "Что такое одностороннее NDA",
          p: [
            "В одностороннем NDA одна сторона — раскрывающая — передаёт конфиденциальную информацию, а другая — получающая — обязуется хранить её в секрете и не использовать во вред. Обязательства односторонние: связана только получающая сторона. Часто его называют просто «одностороннее NDA».",
          ],
        },
        {
          h: "Когда применять",
          p: [
            "Одностороннее NDA подходит, когда раскрываете только вы: показываете идею подрядчику или агентству, цифры инвестору, нанимаете фрилансера или сотрудника, показываете прототип производителю. Если под угрозой только ваша информация — одностороннего соглашения достаточно.",
          ],
        },
        {
          h: "Одностороннее и взаимное — разница",
          p: [
            "В одностороннем раскрывает и защищается одна сторона. Во взаимном (двустороннем) — обе стороны раскрывают и обе связаны. Если вторая сторона тоже раскроет что-то конфиденциальное — например, партнёрство или совместный проект — используйте взаимное NDA, чтобы защита работала в обе стороны.",
          ],
        },
        {
          h: "Что входит в одностороннее NDA",
          p: [
            "Независимо от направления, в надёжном NDA есть одни и те же ключевые пункты:",
            [
              "Стороны — кто раскрывает и кто получает",
              "Чёткое определение «конфиденциальной информации»",
              "Цель, для которой можно использовать информацию",
              "Срок — как долго действует конфиденциальность",
              "Исключения — публичная информация или то, что получатель уже знал",
              "Применимое право и блоки для подписей",
            ],
          ],
        },
        {
          h: "Имеет ли одностороннее NDA юридическую силу?",
          p: [
            "Да — после подписания обеими сторонами понятное и разумное одностороннее NDA обязательно в большинстве юрисдикций и обычно не требует нотариуса. Это общая информация, а не юридическая консультация: для крупных или нестандартных сделок покажите документ квалифицированному юристу.",
          ],
        },
      ],
      faq: [
        {
          q: "Что такое одностороннее NDA простыми словами?",
          a: "Договор, где одна сторона делится конфиденциальной информацией, а другая обязуется хранить её в тайне. Обязательства только у получающей стороны.",
        },
        {
          q: "Чем одностороннее NDA отличается от взаимного?",
          a: "Одностороннее защищает информацию в одну сторону; взаимное защищает обе стороны, потому что делятся оба. Взаимное — когда обмен идёт в обе стороны.",
        },
        {
          q: "Имеет ли силу одностороннее NDA?",
          a: "Да, если оно понятное, разумное и подписано обеими сторонами — в большинстве юрисдикций, обычно без нотариуса. Для крупных сделок покажите юристу.",
        },
      ],
      cta: "Создать NDA бесплатно",
    },
  },
};

const mutualNdaGuide: Guide = {
  slug: "what-is-a-mutual-nda",
  toolSlug: "nda",
  updated: "2026-09-10",
  content: {
    en: {
      title: "What is a mutual NDA?",
      description:
        "A mutual (bilateral) NDA explained — what it is, when both sides share, how it differs from a one-way NDA, and how to create one free.",
      intro:
        "A mutual NDA — also called a bilateral or two-way NDA — is a confidentiality agreement where both parties share secret information and both promise to protect it. The obligations run both ways. Here's what that means, when you need one, and how to [create a mutual NDA free](tools/nda).",
      sections: [
        {
          h: "What a mutual NDA is",
          p: [
            "In a mutual NDA both parties disclose confidential information and both agree to keep the other's secret. Each side is at once a disclosing and a receiving party, so the protections and obligations are symmetrical. It's also called a bilateral or two-way NDA.",
          ],
        },
        {
          h: "When to use one",
          p: [
            "Use a mutual NDA whenever both sides will reveal something confidential: a partnership or joint venture, merger or acquisition talks, two companies integrating products, or any negotiation where each party shows the other sensitive information. When the exchange goes both ways, a mutual NDA is the fair choice.",
          ],
        },
        {
          h: "Mutual vs unilateral — the difference",
          p: [
            "In a mutual NDA both sides share and both are bound. In a unilateral (one-way) NDA only one side discloses and only the receiver is bound. If only your information is at risk, a one-way NDA is simpler; if both sides disclose, use a mutual NDA so the protection is symmetrical.",
          ],
        },
        {
          h: "What a mutual NDA includes",
          p: [
            "A solid mutual NDA covers the same essentials as any NDA:",
            [
              "Both parties — each is a discloser and a receiver",
              "A clear definition of “confidential information”",
              "The purpose the information may be used for",
              "The term — how long confidentiality lasts",
              "Exclusions — public info, or what a party already knew",
              "Governing law and signature blocks",
            ],
          ],
        },
        {
          h: "Is a mutual NDA legally binding?",
          p: [
            "Yes — once both parties sign, a clear and reasonable mutual NDA is enforceable in most jurisdictions, and it usually doesn't need to be notarized. This is general information, not legal advice: for high-value or unusual deals, have a qualified lawyer review it.",
          ],
        },
      ],
      faq: [
        {
          q: "What is a mutual NDA in simple terms?",
          a: "An agreement where both parties share confidential information and both promise to keep the other's secret. The obligations go both ways.",
        },
        {
          q: "When should I use a mutual NDA instead of a one-way one?",
          a: "When both sides will disclose something confidential — a partnership, joint venture or merger talk. If only you disclose, a one-way NDA is enough.",
        },
        {
          q: "Is a bilateral NDA enforceable?",
          a: "Yes, when it's clear, reasonable and signed by both parties — usually without a notary. For high-value deals, have a lawyer review it.",
        },
      ],
      cta: "Create an NDA free",
    },
    ru: {
      title: "Что такое взаимное NDA?",
      description:
        "Взаимное (двустороннее) NDA простыми словами — что это, когда обе стороны раскрывают, чем отличается от одностороннего и как создать бесплатно.",
      intro:
        "Взаимное NDA — также двустороннее — договор, где обе стороны раскрывают конфиденциальную информацию и обе обязуются её защищать. Обязательства в обе стороны. Ниже — что это значит, когда нужно и как [создать взаимное NDA бесплатно](tools/nda).",
      sections: [
        {
          h: "Что такое взаимное NDA",
          p: [
            "Во взаимном NDA обе стороны передают конфиденциальную информацию и обе обязуются хранить чужой секрет. Каждая сторона одновременно раскрывающая и получающая, поэтому защита и обязательства симметричны. Также называют двусторонним.",
          ],
        },
        {
          h: "Когда применять",
          p: [
            "Взаимное NDA нужно, когда обе стороны раскроют что-то конфиденциальное: партнёрство или совместный проект, переговоры о слиянии или поглощении, интеграция продуктов двух компаний, любые переговоры, где каждая сторона показывает другой чувствительную информацию. Когда обмен идёт в обе стороны — взаимное честнее.",
          ],
        },
        {
          h: "Взаимное и одностороннее — разница",
          p: [
            "Во взаимном раскрывают и связаны обе стороны. В одностороннем раскрывает только одна и связана только получающая. Если под угрозой только ваша информация — проще одностороннее; если раскрывают оба — используйте взаимное, чтобы защита была симметричной.",
          ],
        },
        {
          h: "Что входит во взаимное NDA",
          p: [
            "В надёжном взаимном NDA те же ключевые пункты, что и в любом NDA:",
            [
              "Обе стороны — каждая раскрывает и получает",
              "Чёткое определение «конфиденциальной информации»",
              "Цель, для которой можно использовать информацию",
              "Срок — как долго действует конфиденциальность",
              "Исключения — публичная информация или то, что сторона уже знала",
              "Применимое право и блоки для подписей",
            ],
          ],
        },
        {
          h: "Имеет ли взаимное NDA юридическую силу?",
          p: [
            "Да — после подписания обеими сторонами понятное и разумное взаимное NDA обязательно в большинстве юрисдикций и обычно не требует нотариуса. Это общая информация, а не юридическая консультация: для крупных или нестандартных сделок покажите документ квалифицированному юристу.",
          ],
        },
      ],
      faq: [
        {
          q: "Что такое взаимное NDA простыми словами?",
          a: "Договор, где обе стороны делятся конфиденциальной информацией и обе обязуются хранить чужой секрет. Обязательства в обе стороны.",
        },
        {
          q: "Когда взаимное NDA вместо одностороннего?",
          a: "Когда обе стороны раскроют что-то конфиденциальное — партнёрство, совместный проект, переговоры о слиянии. Если раскрываете только вы — достаточно одностороннего.",
        },
        {
          q: "Имеет ли силу двустороннее NDA?",
          a: "Да, если оно понятное, разумное и подписано обеими сторонами — обычно без нотариуса. Для крупных сделок покажите юристу.",
        },
      ],
      cta: "Создать NDA бесплатно",
    },
  },
};

const marketplaceUnitGuide: Guide = {
  slug: "marketplace-unit-economics",
  toolSlug: "unit-economics",
  updated: "2026-09-18",
  content: {
    en: {
      title: "Marketplace unit economics: Ozon, Wildberries & Yandex Market",
      description:
        "How to calculate unit economics for a marketplace seller — commission, fulfillment, returns and promo, with a worked example and a free calculator.",
      intro:
        "Selling on a marketplace changes the maths: the platform takes a commission, charges for fulfillment and storage, and returns quietly eat into every shipped unit. This guide shows how to build a marketplace seller's unit economics — from sell price down to real profit per order — with a worked example and a free calculator to model your own numbers.",
      sections: [
        {
          h: "Why a marketplace is different from your own store",
          p: [
            "On your own site you keep the whole price minus cost and shipping. On a marketplace, the platform sits between you and the buyer and takes a cut at several points: a category commission, fulfillment and last-mile logistics, storage, and often a share of promotions. Model all of them or the unit looks far more profitable than it is.",
          ],
        },
        {
          h: "The commission bite (Ozon, Wildberries, Yandex Market)",
          p: [
            "Every marketplace charges a category commission — a percentage of the sale price. It varies widely by category, from a few percent on some electronics to roughly 20–25% on apparel and accessories, and platforms adjust the rates over time.",
            "Treat the headline commission as just the first fee. Check the exact current percentage for your category in your seller dashboard rather than assuming — then put that number into the calculator's commission field.",
          ],
        },
        {
          h: "Fulfillment model: who moves the box (FBO vs FBS)",
          p: [
            "Under a marketplace-fulfilled model (Ozon FBO, Wildberries's warehouse, Yandex Market FBY) the platform stores and ships your stock and bills you for storage plus per-order logistics. Under a seller-fulfilled model (FBS) you hold the stock and pack each order, but still pay last-mile delivery.",
            "Either way there's a per-order logistics cost and, for warehouse models, a storage cost that grows the longer stock sits. Weight and package size drive the logistics fee — a heavier or bulkier 'big pack' costs more to move than a small one.",
          ],
        },
        {
          h: "Returns and the effective cost per order",
          p: [
            "A returned item usually still costs you the outbound and return logistics, and sometimes handling or repackaging — even though you keep no revenue on it. So the real cost per shipped unit is higher than a single happy-path order suggests.",
            "The practical way to model this: take your return rate and spread the round-trip logistics of returned units across the orders that actually sell. A 10% return rate on a low-margin item can be the difference between profit and loss.",
          ],
        },
        {
          h: "Promotions and discounts eat margin fastest",
          p: [
            "Marketplace sales events push you to discount, and the discount comes straight off your margin — commission is charged on the discounted price, but your cost of goods doesn't shrink. Before joining a promo, check your break-even price: the sell price at which profit per unit hits zero. Discount below it and every extra order loses money.",
          ],
        },
        {
          h: "A worked example",
          p: [
            "Say you sell an item for 2,000 with a cost of goods of 900. The category commission is 17% (340), fulfillment and last-mile logistics are 250 per order, packaging 30, ads average 120 per unit, and tax on the sale is 6% (120).",
            "Add the costs: 900 + 340 + 250 + 30 + 120 + 120 = 1,760. Profit per order is 2,000 − 1,760 = 240, a 12% margin. Now layer a 10% return rate: the round-trip logistics on returned units pulls the real profit down further — which is exactly the kind of adjustment the calculator makes for you.",
          ],
        },
      ],
      faq: [
        {
          q: "What commission does Ozon, Wildberries or Yandex Market take?",
          a: "It depends entirely on the category and changes over time — anywhere from a few percent to about 20–25%. Always read the current rate for your specific category in the platform's seller dashboard, then model it; don't rely on a single quoted number.",
        },
        {
          q: "Should I include storage and returns in unit economics?",
          a: "Yes. Storage is a real per-unit cost the longer stock sits, and returns cost you round-trip logistics with no revenue. Leaving either out overstates profit per unit.",
        },
        {
          q: "What's the difference between FBO and FBS?",
          a: "FBO/FBY means the marketplace stores and ships your stock (you pay storage plus logistics); FBS means you hold and pack stock yourself but still pay last-mile delivery. Both carry a per-order logistics cost to model.",
        },
        {
          q: "How do I find my break-even price?",
          a: "It's the sell price where profit per unit reaches zero after every fee. Knowing it tells you how deep you can discount in a promotion before each order starts losing money — the calculator reports it for you.",
        },
      ],
      cta: "Model your marketplace unit economics free",
    },
    ru: {
      title: "Юнит-экономика на маркетплейсе: Ozon, Wildberries, Яндекс Маркет",
      description:
        "Как посчитать юнит-экономику продавца на маркетплейсе — комиссия, логистика, возвраты и акции, с разбором на числах и бесплатным калькулятором.",
      intro:
        "Торговля на маркетплейсе меняет математику: площадка берёт комиссию, берёт плату за логистику и хранение, а возвраты тихо съедают каждую отгруженную единицу. В этом гайде — как собрать юнит-экономику продавца на маркетплейсе от цены продажи до реальной прибыли с заказа, с разбором на числах и бесплатным калькулятором для ваших цифр.",
      sections: [
        {
          h: "Чем маркетплейс отличается от своего магазина",
          p: [
            "На своём сайте вы оставляете всю цену за вычетом себестоимости и доставки. На маркетплейсе площадка стоит между вами и покупателем и забирает долю в нескольких точках: комиссия категории, фулфилмент и последняя миля, хранение и часто доля в акциях. Считайте все — иначе единица выглядит намного прибыльнее, чем есть.",
          ],
        },
        {
          h: "Сколько забирает комиссия (Ozon, Wildberries, Яндекс Маркет)",
          p: [
            "Каждый маркетплейс берёт комиссию категории — процент от цены продажи. Она сильно зависит от категории: от нескольких процентов на части электроники до примерно 20–25% на одежде и аксессуарах, и площадки со временем меняют ставки.",
            "Считайте заявленную комиссию лишь первым сбором. Проверьте точный актуальный процент для вашей категории в личном кабинете продавца, а не берите на память — и подставьте это число в поле комиссии в калькуляторе.",
          ],
        },
        {
          h: "Модель фулфилмента: кто везёт коробку (FBO или FBS)",
          p: [
            "При фулфилменте маркетплейса (Ozon FBO, склад Wildberries, Яндекс Маркет FBY) площадка хранит и отгружает ваш товар и выставляет счёт за хранение плюс логистику на заказ. При модели продавца (FBS) товар держите вы и собираете каждый заказ сами, но за последнюю милю всё равно платите.",
            "В любом случае есть стоимость логистики на заказ и — для складских моделей — плата за хранение, которая растёт, чем дольше товар лежит. Вес и габарит определяют плату за логистику: тяжёлый или объёмный «крупногабарит» дороже в перевозке, чем маленький.",
          ],
        },
        {
          h: "Возвраты и эффективная стоимость заказа",
          p: [
            "Возвращённый товар обычно всё равно стоит вам логистики туда и обратно, а иногда обработки или переупаковки — при том что выручки по нему нет. Поэтому реальная стоимость на отгруженную единицу выше, чем кажется по одному «удачному» заказу.",
            "Практично моделировать так: возьмите процент возвратов и разнесите логистику возвращённых единиц туда-обратно на заказы, которые реально продаются. Возврат 10% на низкомаржинальном товаре может быть разницей между прибылью и убытком.",
          ],
        },
        {
          h: "Акции и скидки съедают маржу быстрее всего",
          p: [
            "Распродажи маркетплейса подталкивают к скидке, а скидка идёт прямо из маржи — комиссия берётся с цены со скидкой, но себестоимость не уменьшается. Перед участием в акции проверьте точку безубыточности: цену, при которой прибыль с единицы равна нулю. Скидка ниже неё — каждый заказ в минус.",
          ],
        },
        {
          h: "Разбор на числах",
          p: [
            "Допустим, вы продаёте товар за 2000 при себестоимости 900. Комиссия категории 17% (340), фулфилмент и последняя миля 250 на заказ, упаковка 30, реклама в среднем 120 на единицу, налог с продажи 6% (120).",
            "Сложите расходы: 900 + 340 + 250 + 30 + 120 + 120 = 1760. Прибыль с заказа 2000 − 1760 = 240, маржа 12%. Теперь добавьте 10% возвратов: логистика возвращённых единиц туда-обратно тянет реальную прибыль ниже — ровно такую поправку калькулятор делает за вас.",
          ],
        },
      ],
      faq: [
        {
          q: "Какую комиссию берут Ozon, Wildberries или Яндекс Маркет?",
          a: "Полностью зависит от категории и меняется со временем — от нескольких процентов до примерно 20–25%. Всегда смотрите актуальную ставку для вашей категории в кабинете продавца и подставляйте её; не полагайтесь на одно названное число.",
        },
        {
          q: "Учитывать ли хранение и возвраты в юнит-экономике?",
          a: "Да. Хранение — реальный расход на единицу, чем дольше товар лежит, а возвраты стоят логистики туда-обратно без выручки. Без них прибыль с единицы завышена.",
        },
        {
          q: "В чём разница FBO и FBS?",
          a: "FBO/FBY — маркетплейс хранит и отгружает ваш товар (вы платите хранение плюс логистику); FBS — товар держите и собираете вы сами, но за последнюю милю платите всё равно. В обоих есть логистика на заказ, которую нужно заложить.",
        },
        {
          q: "Как найти точку безубыточности?",
          a: "Это цена продажи, при которой прибыль с единицы после всех сборов равна нулю. Она показывает, насколько глубоко можно уйти в скидку на акции, прежде чем заказ начнёт приносить убыток — калькулятор считает её за вас.",
        },
      ],
      cta: "Посчитать юнит-экономику маркетплейса",
    },
  },
};

const fboVsFbsGuide: Guide = {
  slug: "fbo-vs-fbs",
  toolSlug: "marketplace-payout",
  updated: "2026-09-23",
  content: {
    en: {
      title: "FBO vs FBS: which marketplace fulfillment model costs you less",
      description:
        "FBO, FBS and realFBS compared for Ozon, Wildberries and Yandex Market sellers — who stores the stock, which fees each model charges, and how to pick by the numbers.",
      intro:
        "Every marketplace seller has to answer the same question before the first shipment: do you send stock into the platform's warehouse and let it handle everything, or keep the goods and pack each order yourself? That choice — FBO or FBS — changes which fees you pay, how fast you can react to demand, and how much cash sits frozen in inventory. This guide compares the two honestly and shows how to decide with your own numbers rather than a rule of thumb.",
      sections: [
        {
          h: "What the abbreviations actually mean",
          p: [
            "FBO (Fulfillment by Operator) means you ship stock into the marketplace's warehouse in bulk. From then on the platform stores it, picks and packs each order, delivers it and handles returns. Ozon calls it FBO, Yandex Market calls it FBY, and Wildberries calls it selling from the marketplace warehouse.",
            "FBS (Fulfillment by Seller) means the stock stays with you. When an order comes in, you pack it, label it and hand it to the marketplace at a drop-off point or pickup — the platform only does the delivery leg. Some platforms also offer realFBS (Ozon) or DBS, where you deliver to the buyer yourself with your own courier or a carrier of your choice.",
            "The important part is not the acronym but the split of work: FBO buys you the platform's logistics machine, FBS buys you control over your stock.",
          ],
        },
        {
          h: "Which fees each model charges",
          p: [
            "The category commission is charged either way — it's a percentage of the sale price and doesn't depend on who ships the box. What differs is everything around it.",
            [
              "FBO adds storage, charged per unit per day for as long as stock sits in the warehouse, plus inbound delivery of your bulk shipment.",
              "FBO usually has the cheaper per-order logistics, because the platform picks from its own shelf right next to the buyer.",
              "FBS has no storage fee at the marketplace, but you pay for your own warehouse, packing materials and labour.",
              "FBS per-order logistics is typically higher and may include a pickup or drop-off fee for getting the parcel into the network.",
              "Both models charge for returns — outbound plus return logistics on an item that brought in no revenue.",
            ],
            "Rates change regularly and differ by category, weight and package size, so read the current tariff in your seller dashboard rather than trusting a number you saw in an article — including this one.",
          ],
        },
        {
          h: "Where FBO wins",
          p: [
            "FBO is the stronger choice for steady, fast-moving items with predictable demand. If a SKU sells daily, storage costs stay low per unit because the stock turns over quickly, and you get the platform's cheaper delivery and often better placement in search and faster delivery badges that lift conversion.",
            "It also scales without you: a sales spike is the warehouse's problem, not yours. Sellers with a small team and a handful of proven bestsellers usually make more money on FBO simply because nobody has to spend evenings packing boxes.",
          ],
        },
        {
          h: "Where FBS wins",
          p: [
            "FBS is the stronger choice for slow movers, wide catalogues, expensive items and anything seasonal or fragile. Storage is the silent killer on FBO: a SKU that sells once a month accrues warehouse charges every single day it waits, and on a long enough timeline that fee can exceed the profit on the sale.",
            "FBS also keeps your cash free. Under FBO you commit inventory to a warehouse weeks before it sells; under FBS the stock stays where you can sell it through other channels, discount it, or return it to your supplier. Testing a new product is far cheaper on FBS — you learn whether it sells before you commit a pallet to a warehouse.",
          ],
        },
        {
          h: "The costs sellers forget",
          p: [
            "On FBO, the usual surprises are storage on stock that stopped selling, disposal or removal fees for pulling inventory back out, and the inbound shipment to the warehouse — which for a distant region can be a meaningful cost per unit.",
            "On FBS, the forgotten costs are your own: rent for the space, packing materials, the time you or an employee spend picking and labelling, and trips to the drop-off point. Sellers frequently compare the marketplace's fee sheet for both models and conclude FBS is cheaper, because they price their own labour at zero.",
            "Both models punish you for stock-outs and late shipments, and FBS more directly: miss the handover deadline and you risk a penalty and a rating hit that costs you visibility.",
          ],
        },
        {
          h: "How to decide with numbers, not instinct",
          p: [
            "Take one SKU and run it through both models. For each, write down the sell price, the category commission percentage, the per-order logistics you'd actually be charged, and everything else per unit — storage for the days you expect it to sit, packing, your own labour, and the return-rate adjustment.",
            "Put those two sets of numbers into the payout calculator one at a time and compare what actually lands in your account per sale. Then multiply by the units you realistically expect to sell in a month: a model that's 30 lower per unit but sells twice as fast usually wins.",
            "Do this per SKU, not once for the whole shop. Most established sellers end up mixed — bestsellers on FBO where turnover is fast, the long tail and new tests on FBS — and that split is the right answer far more often than picking one model for everything.",
          ],
        },
      ],
      faq: [
        {
          q: "Is FBO or FBS cheaper?",
          a: "Neither is cheaper in general — it depends on how fast the item sells. FBO has lower per-order logistics but charges daily storage, so it wins on fast movers; FBS has no marketplace storage but higher per-order cost and your own labour, so it wins on slow movers and expensive or seasonal stock.",
        },
        {
          q: "Can I use FBO and FBS at the same time?",
          a: "Yes, and most established sellers do. You can run proven bestsellers from the marketplace warehouse and keep the long tail and new products on FBS, sometimes even on the same listing. Decide per SKU based on turnover, not once for the whole catalogue.",
        },
        {
          q: "What is realFBS or DBS?",
          a: "It's a seller-fulfilled model where you also handle the final delivery to the buyer, using your own courier or a carrier you choose, instead of handing the parcel to the marketplace. It suits bulky goods, local delivery and items the platform's network handles badly, but the delivery quality and deadlines are then your responsibility.",
        },
        {
          q: "Does FBO really improve my ranking?",
          a: "Marketplaces favour listings that deliver fast, and warehouse stock near the buyer usually delivers fastest, so FBO items often show better delivery badges and convert better. Treat it as a conversion advantage rather than a guaranteed ranking boost — the platforms don't publish the exact weighting.",
        },
        {
          q: "What happens to FBO stock that stops selling?",
          a: "It keeps accruing storage charges every day it sits, and pulling it back costs a removal or disposal fee. Watch turnover on FBO SKUs and move dead stock out early — storage on a non-selling item is the most common way FBO quietly turns unprofitable.",
        },
      ],
      cta: "Compare your payout under both models",
    },
    ru: {
      title: "FBO или FBS: какая схема работы с маркетплейсом выгоднее",
      description:
        "Сравнение FBO, FBS и realFBS для продавцов Ozon, Wildberries и Яндекс Маркета — кто хранит товар, какие сборы берут в каждой схеме и как выбрать по цифрам.",
      intro:
        "Любой продавец на маркетплейсе отвечает на один и тот же вопрос до первой поставки: везти товар на склад площадки и отдать ей всю логистику — или держать его у себя и собирать каждый заказ руками? Выбор между FBO и FBS меняет состав расходов, скорость реакции на спрос и объём денег, замороженных в товаре. Разбираем обе схемы честно и показываем, как выбрать по своим числам, а не по общему правилу.",
      sections: [
        {
          h: "Что означают сокращения",
          p: [
            "FBO (Fulfillment by Operator) — вы отгружаете товар на склад маркетплейса партией. Дальше площадка хранит его, собирает и упаковывает заказы, доставляет покупателю и принимает возвраты. На Ozon это FBO, на Яндекс Маркете — FBY, на Wildberries — продажа со склада маркетплейса.",
            "FBS (Fulfillment by Seller) — товар остаётся у вас. Пришёл заказ — вы сами собираете, маркируете и передаёте посылку маркетплейсу в пункте приёма или через забор; площадка берёт на себя только доставку. Есть ещё realFBS (Ozon) и DBS — когда вы довозите заказ до покупателя своей или выбранной вами службой.",
            "Суть не в аббревиатуре, а в разделении работы: FBO — вы покупаете логистическую машину площадки, FBS — вы оставляете себе контроль над товаром.",
          ],
        },
        {
          h: "Какие сборы берут в каждой схеме",
          p: [
            "Комиссия категории берётся в любом случае — это процент с цены продажи, и он не зависит от того, кто везёт коробку. Отличается всё вокруг неё.",
            [
              "В FBO добавляется хранение — плата за единицу за каждый день на складе, плюс доставка вашей партии до склада.",
              "Логистика заказа в FBO обычно дешевле: площадка берёт товар со своей полки рядом с покупателем.",
              "В FBS нет платы за хранение на маркетплейсе, но вы платите за свой склад, упаковку и труд.",
              "Логистика заказа в FBS чаще выше и может включать сбор за забор или сдачу посылки в пункт приёма.",
              "Возвраты платные в обеих схемах — логистика туда и обратно по товару, который не принёс выручки.",
            ],
            "Тарифы регулярно меняются и зависят от категории, веса и габаритов, поэтому смотрите действующие ставки в кабинете продавца, а не цифры из статьи — включая эту.",
          ],
        },
        {
          h: "Когда выигрывает FBO",
          p: [
            "FBO сильнее на стабильных, быстро оборачиваемых товарах с предсказуемым спросом. Если SKU продаётся каждый день, хранение на единицу выходит копеечным за счёт оборачиваемости, а вы получаете более дешёвую доставку площадки и, как правило, лучшие сроки доставки в карточке — а они прямо влияют на конверсию.",
            "И схема масштабируется без вас: всплеск продаж — проблема склада, а не ваша. Продавцу с маленькой командой и парой проверенных бестселлеров FBO обычно приносит больше просто потому, что никто не упаковывает коробки по вечерам.",
          ],
        },
        {
          h: "Когда выигрывает FBS",
          p: [
            "FBS сильнее на медленных товарах, широком ассортименте, дорогих позициях и всём сезонном или хрупком. Хранение — тихий убийца FBO: SKU, который продаётся раз в месяц, капает складскими расходами каждый день ожидания, и на длинной дистанции эта плата способна превысить прибыль с продажи.",
            "FBS ещё и не замораживает деньги. В FBO вы отдаёте товар на склад за недели до продажи; в FBS он остаётся там, где его можно продать через другой канал, уценить или вернуть поставщику. Тестировать новинку на FBS гораздо дешевле — вы узнаёте, продаётся ли товар, до того как отвезли на склад целую паллету.",
          ],
        },
        {
          h: "Расходы, о которых забывают",
          p: [
            "В FBO чаще всего недооценивают хранение зависшего товара, платный вывоз или утилизацию при возврате остатков себе и доставку партии до склада — для удалённого региона это заметная сумма на единицу.",
            "В FBS забывают собственные расходы: аренду, упаковочные материалы, время своё или сотрудника на сборку и маркировку, поездки в пункт приёма. Продавцы часто сравнивают только тарифы маркетплейса по двум схемам и делают вывод, что FBS дешевле, потому что оценивают свой труд в ноль.",
            "Обе схемы штрафуют за отсутствие товара и срыв сроков, а FBS — напрямее: опоздали с передачей отгрузки, получили штраф и просадку рейтинга, а вместе с ней и показов.",
          ],
        },
        {
          h: "Как выбрать по цифрам, а не по ощущениям",
          p: [
            "Возьмите один SKU и прогоните его по обеим схемам. Для каждой выпишите цену продажи, процент комиссии категории, ту логистику за заказ, которую с вас реально возьмут, и всё остальное на единицу — хранение за ожидаемые дни лежания, упаковку, свой труд и поправку на процент возвратов.",
            "Подставьте оба набора в калькулятор выплаты по очереди и сравните, сколько на самом деле придёт на счёт с одной продажи. Потом умножьте на реалистичный объём продаж за месяц: схема, дающая на 30 меньше с единицы, но продающая вдвое быстрее, обычно выигрывает.",
            "Считайте по каждому SKU, а не один раз на весь магазин. У большинства окрепших продавцов схема смешанная — бестселлеры на FBO, где быстрая оборачиваемость, длинный хвост и новые тесты на FBS. Такое разделение оказывается верным ответом куда чаще, чем одна схема на всё.",
          ],
        },
      ],
      faq: [
        {
          q: "Что дешевле — FBO или FBS?",
          a: "В общем случае ни то, ни другое: всё решает скорость продажи. У FBO дешевле логистика заказа, но есть ежедневное хранение — значит, он выигрывает на быстрых товарах. У FBS нет складской платы маркетплейса, но выше стоимость заказа и добавляется ваш труд — значит, он выигрывает на медленных, дорогих и сезонных позициях.",
        },
        {
          q: "Можно ли работать по FBO и FBS одновременно?",
          a: "Да, и большинство окрепших продавцов так и делает. Проверенные бестселлеры держат на складе маркетплейса, длинный хвост и новинки — на FBS, иногда даже в одной карточке. Решение принимают по каждому SKU исходя из оборачиваемости, а не один раз на весь ассортимент.",
        },
        {
          q: "Что такое realFBS и DBS?",
          a: "Это схемы продажи со своего склада, где вы ещё и сами довозите заказ до покупателя — своим курьером или выбранной службой, не передавая посылку маркетплейсу. Подходит для крупногабарита, локальной доставки и товаров, которые плохо идут через сеть площадки, но качество и сроки доставки становятся вашей ответственностью.",
        },
        {
          q: "Правда ли, что FBO поднимает карточку в выдаче?",
          a: "Маркетплейсы продвигают товары с быстрой доставкой, а товар со склада рядом с покупателем едет быстрее всего — поэтому карточки на FBO чаще показывают лучшие сроки и лучше конвертят. Считайте это преимуществом в конверсии, а не гарантированным бустом в ранжировании: точные веса площадки не публикуют.",
        },
        {
          q: "Что будет с товаром на FBO, если он перестал продаваться?",
          a: "Он продолжит копить плату за хранение каждый день, а вывоз обратно или утилизация будут стоить отдельно. Следите за оборачиваемостью FBO-позиций и убирайте зависший товар заранее: хранение непродающегося SKU — самый частый способ незаметно увести FBO в минус.",
        },
      ],
      cta: "Сравнить выплату по обеим схемам",
    },
  },
};

const hourlyRateGuide: Guide = {
  slug: "how-to-set-your-hourly-rate",
  toolSlug: "hourly-rate",
  updated: "2026-09-23",
  content: {
    en: {
      title: "How to set your hourly rate as a freelancer",
      description:
        "Work out a freelance hourly rate from the income you want to keep — the formula, realistic billable hours, tax and expenses, and when to raise it.",
      intro:
        "Most freelancers pick a rate by asking a friend what they charge, then quietly worry about it for the next two years. There is a better way round: start from the money you need to keep, add back everything that gets taken out before it reaches you, and divide by the hours you can actually invoice. That gives you a floor — the number below which the work costs you money — and the market only tells you how far above the floor you can go.",
      sections: [
        {
          h: "Your rate is not your old salary divided by working hours",
          p: [
            "The most common mistake is converting an employed salary straight into an hourly number. If you earned 60,000 a year, 40 hours a week looks like roughly 29 an hour, and that feels like a fair starting point. It isn't close.",
            "An employer was paying for a lot of things that never showed on your payslip: payroll taxes, paid holiday, sick days, equipment, software, the accountant, the office, and all the hours you spent in meetings and training that nobody billed a client for. As a freelancer you pay every one of those out of your rate, and you only get paid for the hours you invoice.",
            "In practice a freelance rate that matches an employed salary lands two to three times higher than the naive hourly conversion. That is not greed — it is the same money with the hidden costs made visible. To sanity-check the other direction — what a given hourly rate adds up to as an annual salary — an [hourly to salary calculator](https://calclumen.com/en/hourly-to-salary-calculator) does the conversion in a second.",
          ],
        },
        {
          h: "Start from take-home, then gross it up",
          p: [
            "Work backwards in four steps, in this order:",
            [
              "Decide the income you want to keep for the year, after tax — this is the only number you should pick emotionally.",
              "Gross it up for tax: divide by (1 − your tax rate). At a 20% rate, keeping 60,000 means earning 75,000 before tax.",
              "Add your yearly business expenses on top — software, hardware, accountant, bank fees, insurance, courses. Say 6,000, giving 81,000.",
              "Add a profit buffer by dividing by (1 − buffer). A 10% buffer turns 81,000 into a 90,000 revenue target.",
            ],
            "That final figure is what you must invoice over the year. Divide it by your billable hours and you have your rate. Do the arithmetic once by hand so you trust it, then let the calculator do it every time you change an assumption.",
          ],
        },
        {
          h: "Billable hours: the number everyone gets wrong",
          p: [
            "A full-time year looks like 2,080 hours. Your billable year is nothing like that. Take out holiday, public holidays and a realistic allowance for illness, and you are down to about 46 working weeks. Then take out the work that no client pays for: finding clients, quoting, invoicing and chasing payment, bookkeeping, email, admin, and learning your craft.",
            "What survives is typically 20–30 billable hours a week for an established solo freelancer — and toward the lower end in your first year, when you spend far more time selling than delivering. Dividing your target by 40 hours instead of 25 understates your rate by more than a third and quietly guarantees you will miss your income goal while working flat out.",
            "Continuing the example: 25 billable hours over 46 weeks is 1,150 hours a year. A 90,000 target across 1,150 hours is about 78 an hour, or roughly 626 for an eight-hour day. Compare that with the 29 an hour the salary conversion suggested.",
          ],
        },
        {
          h: "Tax and expenses deserve real numbers",
          p: [
            "Use your actual tax situation, not a round guess. The rate that matters is your effective rate — what you really hand over once your regime, thresholds and deductible expenses are taken into account — and it can differ substantially from the headline percentage. If you have a year of history, divide last year's total tax by last year's gross income and use that.",
            "For expenses, go through twelve months of bank statements rather than working from memory. The recurring subscriptions are easy to forget and add up fast, and one-off purchases like a laptop belong in the yearly figure too, spread over the years you will use it.",
            "The profit buffer is not padding. It absorbs the slow month, the client who pays sixty days late, the project that overruns your estimate, and the invoice that never gets paid at all. Ten to twenty percent is a sensible range; if your work is project-based and lumpy rather than a steady retainer, sit at the top of it.",
          ],
        },
        {
          h: "Check the floor against the market",
          p: [
            "Your calculated rate is a floor, not a verdict. Once you have it, look at what comparable freelancers in your specialism and region actually charge — job boards, agency rate cards, peers you trust. Three things can happen.",
            "If the market sits comfortably above your floor, charge the market rate and keep the difference; you have been underpricing. If the market sits close to your floor, your assumptions are realistic and you have your number. If your floor is clearly above what anyone will pay, the rate is not the problem — the inputs are. Either the income goal is ahead of what this specialism supports, the billable hours are too low because too much time goes to unpaid work, or the expenses need trimming. Change one input at a time and watch which one moves the rate most.",
          ],
        },
        {
          h: "Quote projects, but price them from the hour",
          p: [
            "Clients usually prefer a fixed price for a defined piece of work, and a fixed price is often better for you too: it rewards you for getting faster instead of penalising you. Keep the hourly rate anyway as your internal measuring stick. Estimate the hours honestly, add a margin for the parts you cannot see yet, multiply by your rate, and quote that as one number.",
            "Afterwards, divide what you were paid by the hours it actually took. That effective rate is the most useful figure in your business: it tells you which clients and which kinds of project are worth repeating, and which ones look profitable until you count the hours.",
            "Then raise the rate deliberately rather than waiting to feel resentful. Recalculate whenever your costs, tax or income goal change, when your calendar is consistently full, or once a year as a matter of routine. Quote new clients at the new rate immediately, give existing clients notice, and remember that a rate you never raise loses value every year to inflation alone.",
          ],
        },
      ],
      faq: [
        {
          q: "How do I calculate my hourly rate?",
          a: "Take the yearly income you want to keep, divide by (1 − your tax rate) to gross it up, add your yearly business expenses, then divide by (1 − your profit buffer). That is your revenue target. Divide it by your billable hours for the year — billable hours per week times working weeks — and you have your hourly rate.",
        },
        {
          q: "How many billable hours a week should I assume?",
          a: "Assume 20–30 for an established solo freelancer, and closer to 20 in your first year. Only hours you actually invoice count; selling, quoting, admin, bookkeeping and learning are real work but no client pays for them. Assuming 40 is the fastest way to set a rate that cannot reach your income goal.",
        },
        {
          q: "Should I tell clients my hourly rate?",
          a: "You don't have to. Many freelancers quote a fixed price per project and keep the hourly rate as an internal benchmark for estimating and for checking profitability afterwards. Where hourly billing is the norm in your field, publishing the rate is fine — just make sure it is the calculated one, not a number that sounds comfortable.",
        },
        {
          q: "What if the rate I calculate is higher than the market?",
          a: "Treat it as a signal about your inputs rather than proof you must work for less. Check whether the income goal fits what your specialism pays, whether your billable hours are unrealistically low, and whether expenses can come down. If the gap persists, the honest options are to raise the value you deliver, move to better-paying clients, or accept a lower income goal — not to pretend the floor doesn't exist.",
        },
        {
          q: "How often should I raise my rate?",
          a: "Recalculate at least once a year, and immediately whenever your costs, tax rate or income goal change. A practical trigger: if you are turning work away or booked solid for weeks, your rate is below what the market will bear. Apply the new rate to new clients at once and give existing ones reasonable notice.",
        },
      ],
      cta: "Calculate your hourly rate",
    },
    ru: {
      title: "Как рассчитать часовую ставку фрилансера",
      description:
        "Считаем часовую ставку от дохода, который вы хотите оставлять себе: формула, реальные оплачиваемые часы, налог и расходы, когда поднимать ставку.",
      intro:
        "Большинство фрилансеров назначают ставку, спросив у знакомого, сколько берёт он, — и потом года два тихо сомневаются в этой цифре. Правильнее идти с другого конца: взять сумму, которую нужно оставить себе, добавить всё, что забирают до того, как деньги дойдут до вас, и поделить на часы, которые реально получается выставлять в счёт. Получится нижняя граница — ставка, ниже которой работа стоит вам денег. А рынок дальше только подсказывает, насколько выше этой границы вы можете подняться.",
      sections: [
        {
          h: "Ставка — это не прежняя зарплата, поделённая на часы",
          p: [
            "Самая частая ошибка — перевести зарплату в найме напрямую в часы. Получали 150 000 в месяц, значит при 40 часах в неделю выходит примерно 870 в час, и это кажется честной отправной точкой. Она далека от правды.",
            "Работодатель платил за многое, чего не было в вашем расчётном листке: взносы, оплачиваемый отпуск, больничные, техника, софт, бухгалтер, офис — и все часы на совещаниях и обучении, которые никто не выставлял клиенту. Фрилансер платит за это из своей ставки, и деньги получает только за те часы, что попали в счёт.",
            "На практике ставка фрилансера, эквивалентная зарплате в найме, оказывается в два-три раза выше наивного перевода «зарплата делить на часы». Это не жадность — это та же сумма, просто со скрытыми расходами, вынесенными наружу.",
          ],
        },
        {
          h: "Считайте от «на руки» и поднимайтесь обратно вверх",
          p: [
            "Идите назад в четыре шага, именно в таком порядке:",
            [
              "Определите доход, который хотите оставлять себе за год после налога, — это единственная цифра, которую можно выбрать «по желанию».",
              "Поднимите её до дохода до налога: поделите на (1 − ставка налога). При 6% чтобы оставить 1 800 000, нужно заработать около 1 915 000.",
              "Добавьте годовые расходы на дело — софт, техника, бухгалтер, банк, страховки, обучение. Скажем, 120 000 — итого 2 035 000.",
              "Добавьте запас прибыли, поделив на (1 − запас). Запас 10% превращает 2 035 000 в цель по выручке около 2 261 000.",
            ],
            "Последняя цифра — то, что нужно выставить в счетах за год. Поделите её на оплачиваемые часы, и вы получите ставку. Посчитайте один раз руками, чтобы поверить результату, а дальше пусть калькулятор пересчитывает при каждом изменении вводных.",
          ],
        },
        {
          h: "Оплачиваемые часы — цифра, где ошибаются все",
          p: [
            "Полный рабочий год выглядит как 2 080 часов. Ваш оплачиваемый год не имеет с этим ничего общего. Вычтите отпуск, праздники и разумный запас на болезни — останется примерно 46 рабочих недель. Потом вычтите работу, за которую не платит ни один клиент: поиск заказчиков, сметы и коммерческие предложения, счета и выбивание оплат, учёт, переписка, админка, обучение.",
            "В остатке у окрепшего фрилансера-одиночки обычно 20–30 оплачиваемых часов в неделю, а в первый год — ближе к нижней границе, потому что времени на продажи уходит гораздо больше, чем на работу. Если поделить цель на 40 часов вместо 25, ставка окажется занижена больше чем на треть — и вы гарантированно не дойдёте до цели по доходу, работая на пределе.",
            "Продолжим пример: 25 оплачиваемых часов на 46 недель — это 1 150 часов в год. Цель 2 261 000 на 1 150 часов даёт около 1 966 в час, то есть примерно 15 700 за восьмичасовой день. Сравните с 870 в час, которые подсказывал перевод зарплаты.",
          ],
        },
        {
          h: "Налог и расходы считайте по-настоящему",
          p: [
            "Берите свою реальную налоговую ситуацию, а не круглую догадку. Значение имеет эффективная ставка — сколько вы отдаёте на самом деле с учётом режима, лимитов и вычитаемых расходов, — и она может заметно отличаться от номинального процента. Если есть год истории, поделите прошлогодний налог на прошлогоднюю выручку и используйте это число.",
            "Расходы выпишите из выписки за двенадцать месяцев, а не по памяти. Регулярные подписки легко забыть, а в сумме они набегают быстро; разовые покупки вроде ноутбука тоже входят в годовую цифру — разнесите их на те годы, что будете им пользоваться.",
            "Запас прибыли — не подушка «на всякий случай ради красоты». Он закрывает простой, клиента, который платит через шестьдесят дней, проект, вылезший за оценку, и счёт, который так и не оплатят. Разумный диапазон — от десяти до двадцати процентов; если работа проектная и неровная, а не ровный ретейнер, держитесь верхней границы.",
          ],
        },
        {
          h: "Сверьте нижнюю границу с рынком",
          p: [
            "Посчитанная ставка — это пол, а не приговор. Получив её, посмотрите, сколько реально берут сопоставимые специалисты в вашей нише и регионе: вакансии и биржи, прайсы агентств, коллеги, которым вы доверяете. Дальше возможны три исхода.",
            "Если рынок уверенно выше вашего пола — берите рыночную ставку и оставляйте разницу себе: вы недооценивали свою работу. Если рынок рядом с полом — вводные реалистичны, и вы нашли свою цифру. Если пол явно выше того, что кто-либо готов платить, проблема не в ставке, а во вводных: либо цель по доходу опережает то, что даёт эта специализация, либо оплачиваемых часов слишком мало из-за неоплачиваемой возни, либо расходы просят сокращения. Меняйте по одной вводной и смотрите, какая сильнее двигает ставку.",
          ],
        },
        {
          h: "Продавайте проект, но считайте по часу",
          p: [
            "Клиенты обычно предпочитают фиксированную цену за понятный объём работы, и вам это тоже чаще выгодно: фикс награждает за то, что вы работаете быстрее, а не наказывает. Часовую ставку при этом оставьте себе как внутреннюю линейку. Оцените часы честно, добавьте запас на то, чего пока не видно, умножьте на ставку — и назовите одну цифру.",
            "А после сдачи поделите полученные деньги на фактически потраченные часы. Эта эффективная ставка — самая полезная цифра в вашем деле: она показывает, каких клиентов и какие проекты стоит повторять, а какие выглядят прибыльными, пока не посчитаешь часы.",
            "Поднимайте ставку осознанно, а не дожидаясь, пока начнёте злиться на работу. Пересчитывайте, когда меняются расходы, налог или цель по доходу, когда календарь стабильно забит — и раз в год просто по расписанию. Новым клиентам называйте новую ставку сразу, действующих предупреждайте заранее, и помните: ставка, которую не поднимают, каждый год дешевеет на одну инфляцию.",
          ],
        },
      ],
      faq: [
        {
          q: "Как рассчитать часовую ставку?",
          a: "Возьмите доход, который хотите оставлять себе за год, поделите на (1 − ставка налога), добавьте годовые расходы на дело и поделите на (1 − запас прибыли). Это ваша цель по выручке. Поделите её на оплачиваемые часы за год — часы в неделю умножить на рабочие недели — и получите часовую ставку.",
        },
        {
          q: "Сколько оплачиваемых часов в неделю закладывать?",
          a: "Для окрепшего фрилансера-одиночки 20–30, в первый год — ближе к 20. Считаются только часы, которые вы реально выставляете в счёт: продажи, сметы, админка, учёт и обучение — это настоящая работа, но за неё не платит ни один клиент. Заложить 40 — самый быстрый способ назначить ставку, которая физически не доведёт до цели по доходу.",
        },
        {
          q: "Нужно ли называть клиенту часовую ставку?",
          a: "Не обязательно. Многие фрилансеры называют фиксированную цену за проект, а часовую ставку держат внутренним ориентиром — для оценки и для проверки прибыльности после сдачи. Если в вашей нише почасовая оплата — норма, называть ставку нормально; главное, чтобы это была посчитанная цифра, а не та, которую комфортно произнести.",
        },
        {
          q: "Что делать, если посчитанная ставка выше рынка?",
          a: "Считайте это сигналом о вводных, а не доказательством, что надо работать дешевле. Проверьте, соответствует ли цель по доходу тому, что платят в вашей специализации, не занижены ли оплачиваемые часы и можно ли сократить расходы. Если разрыв остаётся, честные варианты такие: повышать ценность работы, переходить к клиентам, которые платят больше, или снижать цель по доходу — но не делать вид, что нижней границы не существует.",
        },
        {
          q: "Как часто поднимать ставку?",
          a: "Пересчитывайте минимум раз в год и сразу же, когда меняются расходы, налоговый режим или цель по доходу. Практический признак: если вы отказываете в заказах или расписаны на недели вперёд, ставка ниже того, что готов платить рынок. Новым клиентам применяйте новую ставку сразу, действующих предупредите в разумный срок.",
        },
      ],
      cta: "Рассчитать свою часовую ставку",
    },
  },
};

const marginVatGuide: Guide = {
  slug: "margin-with-or-without-vat",
  toolSlug: "margin-vat",
  updated: "2026-09-24",
  content: {
    en: {
      title: "Is margin calculated with or without VAT?",
      description:
        "The answer changes how much you really earn. A worked example of when the VAT shortcut fakes points of margin, plus a free calculator that strips VAT for you.",
      intro:
        "Short answer: without VAT (work out yours in the [margin-with-VAT calculator](tools/margin-vat)). Margin measures what your business keeps, and VAT is not yours to keep — you collect it from the customer on the government's behalf and pass it on, minus the VAT you already paid your suppliers. So the honest margin is always worked out on net, ex-VAT figures. The interesting part is when calculating on gross prices gives you the same answer anyway, and when it quietly tells you a flattering lie.",
      sections: [
        {
          h: "Why VAT stays out of margin",
          p: [
            "When you sell something for 120 including 20% VAT, 20 of that belongs to the tax authority from the moment the customer pays. When you bought the goods for 60 including VAT, the 10 of VAT inside that cost comes back to you as a credit against what you owe. Neither amount is revenue or cost of your business — they are money passing through it.",
            "That is why accountants, lenders and marketplaces all read margin on net figures: revenue without VAT, cost without VAT. The formula itself is the familiar one:",
            [
              "Profit = net price − net cost",
              "Margin % = profit ÷ net price × 100",
              "Markup % = profit ÷ net cost × 100",
            ],
            "To get a net figure from a VAT-inclusive one, divide by (1 + VAT rate): 120 ÷ 1.2 = 100. Do not subtract 20% — that gives 96 and understates the net price.",
          ],
        },
        {
          h: "A worked example",
          p: [
            "You buy an item for 60 including 20% VAT and sell it for 120 including VAT.",
            [
              "Net cost: 60 ÷ 1.2 = 50",
              "Net price: 120 ÷ 1.2 = 100",
              "Profit: 100 − 50 = 50",
              "Margin: 50 ÷ 100 = 50%; markup: 50 ÷ 50 = 100%",
              "VAT you actually remit: 20 collected − 10 reclaimed = 10",
            ],
            "Notice the profit. Subtracting gross from gross suggests you make 60 per item; you really make 50. The extra 10 is the VAT you owe on the value you added, and a business that plans spending around the gross figure finds out at the next VAT return.",
          ],
        },
        {
          h: "When the gross shortcut happens to work",
          p: [
            "Run the same example on gross prices: (120 − 60) ÷ 120 = 50%. The percentage is identical. That is not a coincidence — when both the price and the cost carry VAT at the same rate, dividing both by 1.2 cancels out in the ratio.",
            "So the gross shortcut gives the right margin percentage only when all three hold: you are VAT-registered and reclaim input VAT, your supplier charged VAT, and both sides use the same rate. The absolute profit is still overstated by the VAT you owe, so never use gross profit for cash planning, pricing floors or a break-even calculation.",
          ],
        },
        {
          h: "Where mixing gross and net inflates your margin",
          p: [
            "The expensive mistakes happen when one side has VAT and the other doesn't. The most common case: you are VAT-registered and sell with VAT, but buy from a small supplier who is not registered and charges no VAT.",
            "Say you pay 60 with no VAT and sell for 120 including 20% VAT. The gross shortcut says (120 − 60) ÷ 120 = 50%. The real figures are net price 100, net cost 60, profit 40 and a margin of 40%. Ten points of margin that never existed — on every sale, until someone reconciles the books.",
            "The mirror case catches small sellers who are not VAT-registered. You cannot reclaim the VAT your supplier charged, so for you it is simply part of the cost: use the full VAT-inclusive purchase price as the cost, and your selling price has no VAT in it. Stripping VAT out of the cost here would flatter the margin in the other direction.",
          ],
        },
        {
          h: "Different rates on each side",
          p: [
            "Rates can differ even when both sides are taxed: goods bought at a reduced rate and sold at the standard rate, or a bundle with mixed items. The gross shortcut breaks again, because the two divisions no longer cancel. Convert each side with its own rate, then compute margin on the two net numbers.",
            "Rates also change. When a country raises its VAT rate, a seller who keeps the same shelf price absorbs the increase entirely out of margin — worth recalculating the day the new rate applies rather than at the end of the quarter.",
          ],
        },
        {
          h: "How to use the calculator",
          p: [
            "Enter the cost and the selling price, set the VAT rate, and tick the box if both figures include VAT. The calculator converts both to net, then shows margin, markup, profit per unit and the VAT you remit on the difference.",
            "For a mixed case — say a supplier with no VAT and a selling price with VAT — convert the price to net yourself first (divide by 1 + rate), untick the box, and enter both numbers as net. You can then share the link to the result so a partner or accountant sees exactly the same figures.",
          ],
        },
      ],
      faq: [
        {
          q: "Is margin calculated with or without VAT?",
          a: "Without VAT. VAT is collected for the government and passed on, so it is neither your revenue nor your cost. Calculate margin as (net price − net cost) ÷ net price, where both figures exclude VAT.",
        },
        {
          q: "Why does margin come out the same with and without VAT?",
          a: "Because when price and cost both include VAT at the same rate, dividing each by (1 + rate) cancels out in the ratio. The percentage matches, but the profit in money does not — the gross figure is overstated by the VAT you owe.",
        },
        {
          q: "How do I remove VAT from a price?",
          a: "Divide by (1 + VAT rate). At 20%, 120 ÷ 1.2 = 100 net, and the VAT is 20. Subtracting 20% of 120 (giving 96) is a common mistake that understates the net price.",
        },
        {
          q: "I am not VAT-registered — how do I calculate margin?",
          a: "Use the full price you paid the supplier, VAT included, as your cost, because you cannot reclaim that VAT. Your selling price carries no VAT, so margin is simply (price − full cost) ÷ price.",
        },
        {
          q: "What is the difference between margin and markup?",
          a: "Both use the same profit, but margin divides it by the selling price and markup divides it by the cost. A 100% markup is a 50% margin. Margin can never reach 100%; markup can be any size.",
        },
      ],
      table: {
        title: "The gross-price shortcut: when it's right, when it lies",
        headers: ["Situation", "Gross shortcut", "Real margin", "Takeaway"],
        rows: [
          ["Both sides carry VAT, same rate", "Matches the %", "Same %", "Percentage is right; money profit is overstated by the VAT you owe"],
          ["Sell with VAT, buy from a non-VAT supplier", "Inflated", "~10 points lower", "Shortcut lies — compute on net figures"],
          ["Different VAT rates in and out", "Breaks", "Different", "Convert each side at its own rate, then compare"],
          ["You are not VAT-registered", "n/a", "Net price, full cost incl. VAT", "Supplier VAT is simply part of your cost"],
        ],
      },
      cta: "Calculate margin with VAT",
    },
    ru: {
      title: "Маржа считается с НДС или без НДС?",
      description:
        "От ответа зависит, сколько вы реально зарабатываете. Разбор на цифрах и калькулятор, который сам выделит НДС и покажет маржу, наценку и прибыль.",
      intro:
        "Короткий ответ: без НДС (посчитать свою можно сразу в [калькуляторе маржи с НДС](tools/margin-vat)). Маржа показывает, что остаётся бизнесу, а НДС вам не принадлежит — вы собираете его с покупателя для государства и перечисляете дальше за вычетом налога, который уже заплатили поставщику. Поэтому честная маржа всегда считается на цифрах без НДС. Интересно другое: когда расчёт по ценам с НДС даёт тот же ответ, а когда тихо и приятно врёт.",
      sections: [
        {
          h: "Почему НДС не входит в маржу",
          p: [
            "Продали товар за 2 440 рублей с НДС 22% — 440 из них принадлежат бюджету с момента оплаты. Купили его за 1 220 с НДС — 220 входного налога вернутся к вам вычетом из того, что вы должны. Ни то, ни другое не выручка и не себестоимость бизнеса: это деньги, которые проходят через вас транзитом.",
            "Поэтому бухгалтерия, банки и маркетплейсы смотрят маржу на цифрах без НДС: выручка без налога, себестоимость без налога. Формулы привычные:",
            [
              "Прибыль = цена без НДС − себестоимость без НДС",
              "Маржа % = прибыль ÷ цена без НДС × 100",
              "Наценка % = прибыль ÷ себестоимость без НДС × 100",
            ],
            "Чтобы получить сумму без НДС из суммы с НДС, делите на (1 + ставка): 2 440 ÷ 1,22 = 2 000. Не вычитайте 22% — выйдет 1 903, и цена без налога окажется заниженной.",
          ],
        },
        {
          h: "Пример расчёта",
          p: [
            "Закупка — 1 220 рублей с НДС 22%, продажа — 2 440 рублей с НДС. Ставка 22% действует в России с 2026 года; для своей ситуации подставьте актуальную.",
            [
              "Себестоимость без НДС: 1 220 ÷ 1,22 = 1 000",
              "Цена без НДС: 2 440 ÷ 1,22 = 2 000",
              "Прибыль: 2 000 − 1 000 = 1 000",
              "Маржа: 1 000 ÷ 2 000 = 50%; наценка: 1 000 ÷ 1 000 = 100%",
              "НДС к уплате: 440 начислено − 220 к вычету = 220",
            ],
            "Посмотрите на прибыль. Если вычесть «грязную» закупку из «грязной» цены, выйдет 1 220 с единицы, а на деле — 1 000. Лишние 220 — это НДС с добавленной вами стоимости, и бизнес, который планирует траты от «грязной» цифры, узнаёт об этом на ближайшей декларации.",
          ],
        },
        {
          h: "Когда расчёт с НДС случайно совпадает",
          p: [
            "Посчитаем тот же пример по ценам с НДС: (2 440 − 1 220) ÷ 2 440 = 50%. Процент тот же. Это не совпадение: если и цена, и закупка содержат НДС по одной ставке, деление обеих на 1,22 в отношении сокращается.",
            "Значит, упрощённый расчёт даёт верный процент маржи только при трёх условиях: вы плательщик НДС и принимаете входной налог к вычету, поставщик выставил вам НДС, и ставка с обеих сторон одинаковая. Прибыль в рублях при этом всё равно завышена на сумму налога — не используйте её для планирования денег, минимальной цены или точки безубыточности.",
          ],
        },
        {
          h: "Где смешение «с НДС» и «без НДС» завышает маржу",
          p: [
            "Дорогие ошибки случаются, когда на одной стороне НДС есть, а на другой нет. Самый частый случай: вы на общей системе и продаёте с НДС, а закупаетесь у поставщика на упрощёнке без НДС.",
            "Закупка 1 000 без НДС, продажа 2 440 с НДС 22%. Упрощённый расчёт даёт (2 440 − 1 000) ÷ 2 440 = 59%. Реальные цифры: цена без НДС 2 000, себестоимость 1 000, прибыль 1 000, маржа 50%. Девять пунктов маржи, которых не существует, — на каждой продаже, пока кто-нибудь не сверит учёт.",
            "Обратный случай — у продавцов на УСН без НДС. Входной налог к вычету вы не принимаете, поэтому для вас он просто часть себестоимости: берите закупочную цену целиком, с НДС, а цена продажи налога не содержит. Если «очистить» закупку от НДС, маржа окажется завышенной уже в другую сторону. Отдельно проверьте, не стали ли вы плательщиком НДС на упрощёнке из-за роста выручки: тогда на продажах появится налог по пониженной или обычной ставке, и маржу нужно пересчитать.",
          ],
        },
        {
          h: "Разные ставки на входе и выходе",
          p: [
            "Ставки могут различаться, даже когда налог есть с обеих сторон: товар закуплен по ставке 10%, а продаётся по основной, или в наборе смешаны позиции. Упрощённый расчёт снова ломается, потому что деления больше не сокращаются. Переведите каждую сторону в «без НДС» по своей ставке и считайте маржу на двух чистых цифрах.",
            "Ставки ещё и меняются. Когда основная ставка выросла, продавец, оставивший прежнюю цену на витрине, оплачивает повышение целиком из своей маржи. Пересчитайте в день вступления новой ставки, а не в конце квартала.",
          ],
        },
        {
          h: "Как пользоваться калькулятором",
          p: [
            "Введите закупку и цену продажи, укажите ставку НДС и поставьте галочку, если обе суммы с НДС. Калькулятор переведёт их в «без НДС» и покажет маржу, наценку, прибыль с единицы и НДС к уплате с разницы.",
            "Для смешанного случая — поставщик без НДС, продажа с НДС — сначала переведите цену продажи в «без НДС» сами (поделите на 1 + ставка), снимите галочку и введите обе суммы как чистые. Результатом можно поделиться ссылкой: партнёр или бухгалтер увидят те же цифры.",
          ],
        },
      ],
      faq: [
        {
          q: "Маржа считается с НДС или без?",
          a: "Без НДС. Налог собирается для бюджета и перечисляется дальше, поэтому это не ваша выручка и не ваша себестоимость. Маржа = (цена без НДС − себестоимость без НДС) ÷ цена без НДС.",
        },
        {
          q: "Почему маржа с НДС и без НДС получается одинаковой?",
          a: "Потому что если и цена, и закупка содержат НДС по одной ставке, деление обеих на (1 + ставка) в отношении сокращается. Процент совпадает, а прибыль в рублях — нет: «грязная» цифра завышена на сумму налога к уплате.",
        },
        {
          q: "Как выделить НДС из цены?",
          a: "Поделите сумму на (1 + ставка). При 22%: 2 440 ÷ 1,22 = 2 000 без НДС, налог — 440. Вычитать 22% от 2 440 (получится 1 903) — частая ошибка, занижающая цену без налога.",
        },
        {
          q: "Я на УСН без НДС — как считать маржу?",
          a: "Берите в себестоимость полную сумму, заплаченную поставщику, вместе с НДС: к вычету вы его не принимаете. Цена продажи налога не содержит, поэтому маржа = (цена − полная закупка) ÷ цена.",
        },
        {
          q: "Чем маржа отличается от наценки?",
          a: "Прибыль одна и та же, но маржа делит её на цену продажи, а наценка — на себестоимость. Наценка 100% — это маржа 50%. Маржа не может достичь 100%, наценка может быть любой.",
        },
      ],
      table: {
        title: "Упрощённый расчёт по ценам с НДС: когда верно, когда врёт",
        headers: ["Ситуация", "Расчёт «с НДС»", "Реальная маржа", "Вывод"],
        rows: [
          ["Обе стороны с НДС, одна ставка", "Совпадает по %", "Тот же %", "Процент верен, но прибыль в ₽ завышена на НДС к уплате"],
          ["Продажа с НДС, закупка у поставщика без НДС", "Завышает", "Ниже на ~9–10 пунктов", "Расчёт «с НДС» врёт — считайте на суммах без НДС"],
          ["Разные ставки на входе и выходе", "Ломается", "Другая", "Переведите каждую сторону по своей ставке"],
          ["Вы на УСН без НДС", "н/д", "Цена без НДС, закупка с НДС в себестоимости", "НДС поставщика — просто часть себестоимости"],
        ],
      },
      cta: "Рассчитать маржу с НДС",
    },
  },
};

const marketplaceTaxGuide: Guide = {
  slug: "marketplace-seller-taxes-usn-ausn-npd-2026",
  toolSlug: "marketplace-taxes",
  updated: "2026-10-08",
  content: {
    en: {
      title: "Marketplace seller taxes in 2026: УСН, АУСН or НПД",
      description:
        "Which tax regime a Russian marketplace seller should choose in 2026 — УСН, АУСН or НПД. Rates, limits, the 2026 VAT change and the mistakes that cost money. Free calculator included.",
      intro:
        "If you sell on Ozon, Wildberries or Yandex Market from Russia, your tax regime decides how much of the payout you actually keep. There are three realistic options — УСН, АУСН and НПД — and in 2026 the picture shifted: VAT now reaches some УСН sellers. This guide explains each regime, the limits that rule НПД out for most sellers, and how to compare them on your own numbers. It is an overview, not tax advice — confirm the specifics against the Tax Code (НК РФ) or an accountant.",
      sections: [
        {
          h: "The short version",
          p: [
            "Most marketplace sellers land on УСН, because НПД bans resale and АУСН is a regional experiment with its own trade-offs.",
            [
              "УСН «Income» (6%) — simplest; best when expenses are low and you can deduct insurance contributions",
              "УСН «Income − Expenses» (15%) — better when documented costs are a large share of revenue",
              "АУСН (8% / 20%) — no insurance contributions and no return, but higher rates and regional only",
              "НПД (4% / 6%) — only for goods you make yourself; reselling is not allowed and income is capped at ₽2.4M",
            ],
            "The honest way to choose is to run your real yearly income and expenses through all of them and compare the tax — which is exactly what the calculator does.",
          ],
        },
        {
          h: "УСН: 6% on income, or 15% on profit",
          p: [
            "УСН «Income» taxes your gross revenue at 6%. The key detail sellers forget: a sole trader (ИП) can reduce this tax by the insurance contributions they pay — down to zero if they have no employees, or by up to 50% with employees.",
            "УСН «Income − Expenses» taxes the difference at 15%, but with a floor: the minimum tax is 1% of income even in a loss-making year. It wins when documented costs (goods, logistics, marketplace commission) are a large share of revenue.",
            "Both rates are federal defaults. Regions can lower them — «Income» to as little as 1%, «Income − Expenses» to 5% — so check your region's rate before deciding. One more trap: your УСН income is the gross amount the marketplace reports, before it deducts commission and logistics, not the net payout that lands in your account.",
          ],
        },
        {
          h: "VAT on УСН from 2026 — the big change",
          p: [
            "Until recently, УСН sellers simply did not deal with VAT. From 2026 that changed: once your income passes the VAT-exemption threshold, a УСН seller also owes VAT. You then choose between special rates of 5% and 7% with no input-VAT deduction, or the general rate with deductions (the standard VAT rate is 22% in 2026).",
            "The threshold itself is where sources still disagree — the reform lowered it, and figures around ₽20M are quoted, though some materials still cite ₽60M. Treat the exact number as something to verify for your year, and watch your total turnover across all channels, not just one marketplace.",
            "The special rates are a multi-year commitment (not less than 12 quarters), so this is a decision to make deliberately, with an accountant, not a toggle to flip. The calculator flags when VAT likely applies but computes the УСН/АУСН tax only.",
          ],
        },
        {
          h: "АУСН: higher rates, no contributions, no return",
          p: [
            "АУСН («Income» 8% or «Income − Expenses» 20%, with a 3% minimum on the profit variant) trades a higher headline rate for two real conveniences: you pay no fixed insurance contributions, and you file no tax return — the tax office calculates the tax from your bank and marketplace data.",
            "It is a regional experiment, available only where the local law adopted it, with its own limits (income up to ₽60M and up to five employees). For a seller with few deductible costs and the paperwork savings in mind, АУСН «Income» at 8% can beat УСН «Income» at 6% once you account for the contributions you no longer pay — which is exactly the kind of comparison worth running on your numbers.",
          ],
        },
        {
          h: "НПД: why it rarely fits a marketplace",
          p: [
            "НПД (self-employed) has the lowest rates — 4% on sales to individuals, 6% to companies — and no contributions, so it looks attractive. But two rules rule it out for most marketplace sellers.",
            [
              "Resale is banned: НПД covers only goods you make yourself, not goods you buy and resell",
              "Income is capped at ₽2.4M per year — cross it and you lose the status",
              "You cannot sell goods that require mandatory labelling (Честный Знак), even if you made them",
            ],
            "So НПД works for a handmade-goods seller under the cap, and not for a classic reseller. The marketplace now reports self-employed sales to the tax office, and losing the status retroactively means back-taxed income — not a risk worth taking by stretching the rules.",
          ],
        },
        {
          h: "Common mistakes",
          p: [
            [
              "Forgetting that УСН «Income» tax can be cut by insurance contributions — many ИП overpay here",
              "Using the net payout instead of gross marketplace revenue as УСН income",
              "Assuming НПД allows reselling on a marketplace — it does not",
              "Ignoring the 2026 VAT threshold until turnover has already crossed it",
              "Taking a region's reduced УСН rate for granted without checking the local law",
            ],
          ],
        },
        {
          h: "Choosing with the calculator",
          p: [
            "Enter your yearly income and documented expenses, set the УСН rates for your region, and the calculator shows the tax and effective rate under every regime side by side, and highlights the cheapest. Use it to sanity-check before you register or before switching regimes at year-end.",
          ],
        },
      ],
      faq: [
        {
          q: "Which tax regime is best for a marketplace seller?",
          a: "For most sellers who buy and resell goods, УСН — «Income» at 6% when expenses are low, «Income − Expenses» at 15% when they are high. АУСН can win if you value no contributions and no return; НПД only suits handmade goods under ₽2.4M a year.",
        },
        {
          q: "Can a self-employed (НПД) person sell on Ozon or Wildberries?",
          a: "Only goods they make themselves. Buying goods to resell is not allowed under НПД, income is capped at ₽2.4M a year, and labelled goods are off-limits. A reseller needs ИП on УСН or АУСН.",
        },
        {
          q: "Do marketplace sellers pay VAT in 2026?",
          a: "УСН sellers above the VAT-exemption threshold do, from 2026 — either 5%/7% without deductions or the general rate with deductions. The threshold was lowered in the reform; verify the current figure for your year and track your total turnover.",
        },
        {
          q: "Is my УСН income the payout or the full price?",
          a: "The full gross revenue the marketplace reports, before it deducts commission and logistics — not the smaller payout that reaches your account. Tax is calculated on the gross figure.",
        },
        {
          q: "Can I reduce УСН tax with insurance contributions?",
          a: "On УСН «Income», yes — an ИП with no employees can reduce the tax by their contributions down to zero, or by up to 50% with employees. On «Income − Expenses» the contributions are counted inside expenses instead.",
        },
      ],
      cta: "Compare the regimes in the calculator",
    },
    ru: {
      title: "Налоги продавца маркетплейса в 2026: УСН, АУСН или НПД",
      description:
        "Какой налоговый режим выбрать продавцу на Ozon, Wildberries и Яндекс Маркете в 2026 году — УСН, АУСН или НПД. Ставки, лимиты, НДС с 2026 и частые ошибки. С бесплатным калькулятором.",
      intro:
        "Если вы продаёте на Ozon, Wildberries или Яндекс Маркете, налоговый режим определяет, сколько из выплаты реально остаётся у вас. Реалистичных вариантов три — УСН, АУСН и НПД, — и в 2026 году картина изменилась: НДС теперь дотягивается до части продавцов на УСН. В гайде разбираем каждый режим, лимиты, из-за которых НПД не подходит большинству, и как сравнить всё на своих цифрах. Это обзор, а не налоговая консультация — детали проверяйте по НК РФ или у бухгалтера.",
      sections: [
        {
          h: "Коротко: кому что подходит",
          p: [
            "Большинство продавцов приходят к УСН: на НПД запрещена перепродажа, а АУСН — региональный эксперимент со своими компромиссами.",
            [
              "УСН «Доходы» (6%) — проще всего; выгоден при небольших расходах и когда можно вычесть страховые взносы",
              "УСН «Доходы − Расходы» (15%) — выгоднее, когда подтверждённые затраты — большая доля выручки",
              "АУСН (8% / 20%) — без страховых взносов и без декларации, но ставки выше и только в своих регионах",
              "НПД (4% / 6%) — только для товаров собственного производства; перепродажа запрещена, лимит дохода 2,4 млн ₽",
            ],
            "Честный способ выбрать — прогнать свой годовой доход и расходы через все режимы и сравнить налог. Ровно это и делает калькулятор.",
          ],
        },
        {
          h: "УСН: 6% с дохода или 15% с прибыли",
          p: [
            "УСН «Доходы» облагает всю выручку по ставке 6%. Деталь, про которую часто забывают: ИП уменьшает этот налог на страховые взносы — вплоть до нуля без сотрудников или до 50% с сотрудниками.",
            "УСН «Доходы − Расходы» облагает разницу по ставке 15%, но с нижней границей: минимальный налог — 1% от дохода даже в убыточный год. Этот вариант выигрывает, когда подтверждённые затраты (товар, логистика, комиссия маркетплейса) — большая доля выручки.",
            "Обе ставки — федеральные по умолчанию. Регионы вправе их снижать: «Доходы» — вплоть до 1%, «Доходы − Расходы» — до 5%, поэтому перед решением проверьте ставку своего региона. Ещё одна ловушка: доход на УСН — это вся сумма, которую начисляет маркетплейс, ДО удержания комиссии и логистики, а не выплата, пришедшая на счёт.",
          ],
        },
        {
          h: "НДС на УСН с 2026 — главное изменение",
          p: [
            "Раньше продавцы на УСН с НДС просто не сталкивались. С 2026 года всё изменилось: как только доход превышает порог освобождения, продавец на УСН платит ещё и НДС. Дальше выбор между спецставками 5% и 7% без вычета входного НДС или общей ставкой с вычетами (основная ставка НДС в 2026 году — 22%).",
            "Сам порог — место, где источники расходятся: реформа его снизила, называют цифры около 20 млн ₽, хотя часть материалов всё ещё указывает 60 млн ₽. Относитесь к точному числу как к тому, что нужно проверить для своего года, и следите за общим оборотом по всем каналам, а не по одному маркетплейсу.",
            "Спецставки — обязательство на несколько лет (не менее 12 кварталов), так что это решение принимают взвешенно и с бухгалтером, а не переключают туда-сюда. Калькулятор предупреждает, когда НДС, вероятно, появляется, но считает только налог УСН/АУСН.",
          ],
        },
        {
          h: "АУСН: ставки выше, но без взносов и декларации",
          p: [
            "АУСН («Доходы» 8% или «Доходы − Расходы» 20%, с минимумом 3% на варианте с расходами) меняет более высокую ставку на два реальных удобства: вы не платите фиксированные страховые взносы и не сдаёте декларацию — налог считает инспекция по данным банка и маркетплейса.",
            "Это региональный эксперимент: доступен только там, где принят местный закон, со своими лимитами (доход до 60 млн ₽ и до пяти сотрудников). Для продавца с небольшими вычитаемыми расходами и с учётом экономии на отчётности АУСН «Доходы» 8% может оказаться выгоднее УСН «Доходы» 6%, если учесть взносы, которые больше не платятся, — как раз такое сравнение стоит прогнать на своих цифрах.",
          ],
        },
        {
          h: "НПД: почему он редко подходит маркетплейсу",
          p: [
            "У НПД (самозанятость) самые низкие ставки — 4% при продаже физлицам, 6% юрлицам — и нет взносов, поэтому он выглядит привлекательно. Но два правила выводят его из игры для большинства продавцов.",
            [
              "Перепродажа запрещена: НПД — только для товаров собственного производства, а не купленных для перепродажи",
              "Лимит дохода — 2,4 млн ₽ в год; превысили — теряете статус",
              "Нельзя продавать товары, подлежащие обязательной маркировке (Честный Знак), даже сделанные вами",
            ],
            "Поэтому НПД работает для продавца хендмейда в пределах лимита и не работает для классического реселлера. Маркетплейс теперь передаёт данные о продажах самозанятых в ФНС, а потеря статуса задним числом означает доначисление НДФЛ — не тот риск, ради которого стоит натягивать правила.",
          ],
        },
        {
          h: "Частые ошибки",
          p: [
            [
              "Забыть, что налог УСН «Доходы» уменьшается на страховые взносы — многие ИП здесь переплачивают",
              "Считать доходом на УСН выплату, а не всю выручку маркетплейса до удержаний",
              "Думать, что на НПД можно перепродавать на маркетплейсе — нельзя",
              "Игнорировать порог НДС-2026, пока оборот уже его не перешёл",
              "Считать пониженную региональную ставку УСН само собой разумеющейся, не проверив местный закон",
            ],
          ],
        },
        {
          h: "Как выбрать с калькулятором",
          p: [
            "Введите годовой доход и подтверждённые расходы, задайте ставки УСН для своего региона — калькулятор покажет налог и эффективную ставку по каждому режиму рядом и подсветит самый выгодный. Пользуйтесь им как проверкой перед регистрацией или перед сменой режима в конце года.",
          ],
        },
      ],
      faq: [
        {
          q: "Какой налоговый режим лучше для продавца маркетплейса?",
          a: "Для большинства, кто закупает и перепродаёт товар, — УСН: «Доходы» 6% при небольших расходах, «Доходы − Расходы» 15% при больших. АУСН выигрывает, если важны отсутствие взносов и декларации; НПД подходит только для хендмейда в пределах 2,4 млн ₽ в год.",
        },
        {
          q: "Может ли самозанятый (НПД) продавать на Ozon или Wildberries?",
          a: "Только товары собственного производства. Закупать для перепродажи на НПД нельзя, доход ограничен 2,4 млн ₽ в год, маркируемые товары под запретом. Реселлеру нужен ИП на УСН или АУСН.",
        },
        {
          q: "Платят ли продавцы маркетплейса НДС в 2026?",
          a: "Продавцы на УСН выше порога освобождения — да, с 2026: либо 5%/7% без вычетов, либо общая ставка с вычетами. Порог реформа снизила; проверьте актуальное значение для своего года и следите за общим оборотом.",
        },
        {
          q: "Доход на УСН — это выплата или полная цена?",
          a: "Вся выручка, которую начисляет маркетплейс, до удержания комиссии и логистики, — а не меньшая выплата на счёт. Налог считается с полной суммы.",
        },
        {
          q: "Можно ли уменьшить налог УСН на страховые взносы?",
          a: "На УСН «Доходы» — да: ИП без сотрудников уменьшает налог на взносы вплоть до нуля, с сотрудниками — до 50%. На «Доходы − Расходы» взносы вместо этого учитываются в расходах.",
        },
      ],
      cta: "Сравнить режимы в калькуляторе",
    },
  },
};

const inspectionReportGuide: Guide = {
  slug: "how-to-write-a-property-inspection-report",
  toolSlug: "inspection-report",
  updated: "2026-11-08",
  content: {
    en: {
      title: "Property Inspection Report Template (Free PDF): How to Write One",
      description:
        "Record a rental's condition room by room, with photos and dates, so the deposit is split fairly. What to include, how to word defects, and a free template.",
      intro:
        "A property inspection report is the dated record of what a rental looked like at a specific moment — usually when a tenant moves in and again when they leave. Its whole job is to settle one question later: which damage was already there, and which happened on this tenancy. Do it well and a deposit dispute takes five minutes; skip it and it becomes one person's word against another's. You can fill one out as you walk the property in our [inspection report generator](tools/inspection-report), but the method below matters more than the form.",
      sections: [
        {
          h: "Why the dated record is the point",
          p: [
            "Deposits are withheld for damage beyond fair wear and tear. Without a move-in baseline, a landlord cannot prove a stain or a crack is new, and a tenant cannot prove it was already there. The report is that baseline: a condition snapshot both sides sign and date, so the move-out comparison is factual rather than a memory contest.",
            "That is why the two inspections are a pair. A move-in report alone records the start; the move-out report measures the change against it. Keep the same structure for both so the comparison is line for line.",
          ],
        },
        {
          h: "What to include, room by room",
          p: [
            "Go room by room and record the condition of every surface and fixture, not just the obvious ones. A reader who never saw the property should be able to picture it from the report.",
            [
              "Walls, ceilings, floors and skirting — marks, cracks, stains, scuffs",
              "Doors, windows, locks and keys handed over",
              "Kitchen and bathroom fittings, taps, seals, appliances (and whether they work)",
              "Heating, smoke and CO alarms (tested), fuse board",
              "Furniture and white goods in a furnished let, with make and condition",
              "Meter readings (gas, electric, water) with the date — these settle the final bills, not just the deposit",
            ],
            "For each item note the condition in plain words and, wherever there is a defect, attach a photo. \"Good / fair / poor\" on its own is an opinion; \"2 cm chip, bottom-left of the oven door\" with a picture is a fact.",
          ],
        },
        {
          h: "Move-in vs move-out: the same form, used twice",
          p: [
            "At move-in, the tenant should check the report against the property and flag anything missing before signing — once signed, it is the agreed starting condition. At move-out, walk the same list and record only what changed, separating genuine damage from fair wear and tear (faded paint and lightly worn carpet after years of normal use are wear; a burn, a hole or a missing door are damage).",
          ],
        },
        {
          h: "How to word a defect so it holds up",
          p: [
            "Describe, locate, measure, date — and photograph. \"Scratch\" is weak; \"8 cm scratch on the left worktop, near the sink, photo 4, 14 Jan\" is strong. Avoid blame and adjectives (\"filthy\", \"destroyed\"); state the observable condition and let the photo carry the weight. Objective wording is what makes a report persuasive to a deposit scheme or a small-claims adjudicator.",
          ],
        },
        {
          h: "Photos, timestamps and signatures",
          p: [
            "Photos are the backbone of the report. Take wide shots of each room plus close-ups of every defect, and keep the original files — their embedded timestamps prove when the shot was taken. Number the photos and reference them in the text so each one maps to a line.",
            "Finish with the date, the property address, who inspected, and space for both signatures. A report both parties signed at move-in is near-unarguable later; one side's unsigned notes are not. Share a copy with the tenant the same day, so there is a single agreed version rather than two.",
          ],
        },
      ],
      table: {
        title: "Move-in vs move-out report",
        headers: ["", "Move-in", "Move-out"],
        rows: [
          ["Purpose", "Agree the starting condition", "Measure the change against move-in"],
          ["Who checks", "Tenant verifies before signing", "Landlord/agent, ideally with tenant present"],
          ["Focus", "Every item, full baseline", "Only what changed; wear vs damage"],
          ["Meters", "Opening readings", "Closing readings for final bills"],
        ],
      },
      faq: [
        {
          q: "Is a property inspection report legally required?",
          a: "It is rarely required by law, but deposit-protection schemes and small-claims adjudicators treat a dated, signed, photographed report as the main evidence. Without one, the party trying to withhold or recover a deposit usually loses by default.",
        },
        {
          q: "What's the difference between fair wear and tear and damage?",
          a: "Wear and tear is the gradual, expected decline from normal living — faded paint, lightly worn carpet, small scuffs over years. Damage is beyond that: burns, holes, breakages, stains or anything caused by neglect or misuse. Only damage can fairly be charged to a deposit.",
        },
        {
          q: "Do both parties have to sign it?",
          a: "Signatures make it far stronger, because a signed move-in report is an agreed fact rather than one side's claim. If the tenant can't sign in person, send it the same day and ask them to confirm or flag issues in writing within a set window.",
        },
        {
          q: "How many photos should I take?",
          a: "Enough that someone who never saw the property could picture every room: a wide shot of each space plus a close-up of each defect. Keep the originals — their timestamps are part of the evidence.",
        },
      ],
      cta: "Create an inspection report free",
    },
    ru: {
      title: "Акт осмотра помещения: как составить (приём-передача)",
      description:
        "Акт осмотра фиксирует состояние помещения по комнатам, с фото и датой, чтобы залог делился честно. Что включить, как формулировать дефекты, и бесплатный шаблон.",
      intro:
        "Акт осмотра — это датированная фиксация того, как выглядело помещение в конкретный момент: обычно при заселении и при выезде. Его задача — потом ответить на один вопрос: что из повреждений было до этого жильца, а что появилось при нём. Сделано хорошо — спор о залоге решается за пять минут; пропущено — остаётся слово против слова. Заполнить акт можно прямо при обходе в нашем [генераторе акта осмотра](tools/inspection-report), но важнее сам метод ниже.",
      sections: [
        {
          h: "Зачем нужна именно датированная фиксация",
          p: [
            "Залог удерживают за ущерб сверх естественного износа. Без исходного состояния арендодатель не докажет, что пятно или трещина новые, а арендатор — что они были и раньше. Акт и есть это исходное состояние: снимок, который обе стороны подписали и датировали, чтобы сравнение при выезде было фактом, а не состязанием памяти.",
            "Поэтому два осмотра — это пара. Акт при заселении фиксирует старт; акт при выезде измеряет изменение относительно него. Держите одинаковую структуру — тогда сравнение идёт строка в строку.",
          ],
        },
        {
          h: "Что включить, по комнатам",
          p: [
            "Идите по комнатам и фиксируйте состояние каждой поверхности и элемента, а не только очевидных. По акту человек, не видевший помещение, должен его представить.",
            [
              "Стены, потолки, полы, плинтусы — следы, трещины, пятна, потёртости",
              "Двери, окна, замки и переданные ключи",
              "Сантехника и кухня: краны, уплотнители, техника (и работает ли)",
              "Отопление, датчики дыма и CO (проверены), щиток",
              "Мебель и бытовая техника при меблированной сдаче — модель и состояние",
              "Показания счётчиков (газ, свет, вода) с датой — они закрывают финальные счета, не только залог",
            ],
            "По каждому пункту — состояние простыми словами, и при любом дефекте фото. «Хорошо / удовлетворительно / плохо» — это мнение; «скол 2 см в левом нижнем углу дверцы духовки» с фото — факт.",
          ],
        },
        {
          h: "Заселение и выезд: одна форма, дважды",
          p: [
            "При заселении арендатор сверяет акт с помещением и отмечает упущенное до подписи — после подписи это согласованное исходное состояние. При выезде проходите тот же список и фиксируете только изменения, отделяя реальный ущерб от естественного износа (выцветшая краска и слегка протёртый ковёр за годы обычной жизни — износ; прожог, дыра или снятая дверь — ущерб).",
          ],
        },
        {
          h: "Как сформулировать дефект, чтобы он «держался»",
          p: [
            "Опишите, локализуйте, измерьте, датируйте — и сфотографируйте. «Царапина» — слабо; «царапина 8 см на левой столешнице у мойки, фото 4, 14.01» — сильно. Без оценок и обвинений («грязно», «убито») — только наблюдаемое состояние, вес несёт фото. Объективная формулировка и делает акт убедительным для депозитной схемы или суда.",
          ],
        },
        {
          h: "Фото, отметки времени и подписи",
          p: [
            "Фото — основа акта. Снимайте каждую комнату общим планом плюс крупно каждый дефект, и храните оригиналы — их метки времени доказывают момент съёмки. Нумеруйте фото и ссылайтесь на них в тексте, чтобы каждое соответствовало строке.",
            "В конце — дата, адрес, кто осматривал, и место для двух подписей. Акт, подписанный обеими сторонами при заселении, потом почти неоспорим; односторонние неподписанные заметки — нет. Отдайте копию арендатору в тот же день, чтобы была одна согласованная версия, а не две.",
          ],
        },
      ],
      table: {
        title: "Акт при заселении и при выезде",
        headers: ["", "Заселение", "Выезд"],
        rows: [
          ["Цель", "Согласовать исходное состояние", "Измерить изменение относительно заселения"],
          ["Кто сверяет", "Арендатор до подписи", "Арендодатель/агент, лучше при арендаторе"],
          ["Фокус", "Все пункты, полный базис", "Только изменения; износ или ущерб"],
          ["Счётчики", "Начальные показания", "Конечные показания для финальных счетов"],
        ],
      },
      faq: [
        {
          q: "Акт осмотра обязателен по закону?",
          a: "Закон его требует редко, но для споров о залоге именно датированный, подписанный акт с фото — главное доказательство. Без него сторона, удерживающая или возвращающая залог, обычно проигрывает по умолчанию.",
        },
        {
          q: "Чем естественный износ отличается от ущерба?",
          a: "Износ — постепенное, ожидаемое старение от обычной жизни: выцветшая краска, слегка протёртый ковёр, мелкие потёртости за годы. Ущерб сверх этого: прожоги, дыры, поломки, пятна, последствия небрежности. На залог справедливо относить только ущерб.",
        },
        {
          q: "Обязательно ли подписывать обеим сторонам?",
          a: "Подписи делают акт намного сильнее: подписанный при заселении акт — согласованный факт, а не заявление одной стороны. Если арендатор не может подписать лично, отправьте акт в тот же день и попросите письменно подтвердить или возразить в оговорённый срок.",
        },
        {
          q: "Сколько делать фото?",
          a: "Столько, чтобы по ним можно было представить каждую комнату: общий план помещения плюс крупный план каждого дефекта. Храните оригиналы — их метки времени часть доказательства.",
        },
      ],
      cta: "Составить акт осмотра бесплатно",
    },
  },
};

const changeOrderGuide: Guide = {
  slug: "how-to-write-a-change-order",
  toolSlug: "change-order",
  updated: "2026-12-07",
  content: {
    en: {
      title: "How to write a change order (with a worked example)",
      description:
        "What to put on a construction or contract change order: scope, cost, schedule and signatures. A worked example, common mistakes and a free generator.",
      intro:
        "A change order is a short written amendment to a signed contract: it records what changes in the work, what that does to the price and the completion date, and that both sides agreed. Writing it before the extra work starts is what keeps a \"while you're here, could you also…\" from turning into an unpaid job. Here is what belongs on one; you can fill one out in the [change order generator](tools/change-order).",
      sections: [
        {
          h: "When you need a change order",
          p: [
            "Any time the work, the price or the schedule moves away from what the contract says. Typical triggers:",
            [
              "The client asks for extra work or a different material",
              "Something is removed from the scope and the price should drop",
              "Site conditions differ from what both sides assumed",
              "A delay outside your control moves the completion date",
            ],
            "A zero-cost change is still worth writing down: a swap of materials at the same price can matter later if someone disputes what was specified.",
          ],
        },
        {
          h: "What to put on a change order",
          p: [
            "Keep it to one page and make every number traceable:",
            [
              "Change order number and date",
              "Project name and address, and the original contract number",
              "Both parties: contractor and client",
              "Each change on its own line: what changes, why, and the cost (use a minus for credits)",
              "Original contract price, previously approved changes, this change, and the revised price",
              "Schedule impact in days and the new completion date",
              "Signature and date lines for both sides",
            ],
          ],
        },
        {
          h: "Worked example",
          p: [
            "A kitchen remodel is contracted at 18,000. One earlier change added 600. Now the client upgrades the countertop (+1,450) and drops the backsplash tiling (−700).",
            "This change order totals +750. The revised contract price is 18,000 + 600 + 750 = 19,350. If the new countertop has a longer lead time, the same document states the added days and the new completion date.",
          ],
        },
        {
          h: "Mistakes that cause disputes",
          p: [
            [
              "Starting the extra work before anyone signs",
              "Writing \"additional work as discussed\" instead of naming it",
              "Showing only the extra cost and not the new contract total",
              "Forgetting the schedule: no stated extension can be read as no extension",
              "Ignoring the contract's own change clause (notice period, who may approve)",
            ],
          ],
        },
        {
          h: "How to use the generator",
          p: [
            "Enter both parties, the contract number and the original price, add one line per change, set the schedule shift and download the PDF. The revised price and date are calculated for you; the document is built in your browser. It is a template, not legal advice.",
          ],
        },
      ],
      table: {
        title: "Change order vs related documents",
        headers: ["Document", "What it does", "When it is used"],
        rows: [
          ["Change order", "Changes scope, price or schedule of a signed contract", "During the project"],
          ["Quote or estimate", "Proposes a price before there is an agreement", "Before work starts"],
          ["Contract amendment", "Changes any term of the contract, not only the work", "When terms themselves change"],
          ["Invoice", "Asks for payment, including approved changes", "After work or at milestones"],
        ],
      },
      faq: [
        { q: "Does a change order have to be signed by both parties?", a: "To be useful as proof it should be. Many contracts say changes are only valid in writing and signed, so check your contract's change clause before starting the extra work." },
        { q: "Can a change order reduce the price?", a: "Yes. A deductive change order records removed work with a negative amount and shows the lower revised contract price." },
        { q: "Is a change order the same as a contract amendment?", a: "A change order is a kind of amendment used for changes in the work, price and schedule. Changes to other terms, such as payment conditions or liability, are usually written as a formal amendment." },
        { q: "How should change orders be numbered?", a: "Number them in sequence per project, for example CO-001, CO-002, so the running total of approved changes can be checked at any time." },
      ],
      cta: "Create a change order free",
    },
    ru: {
      title: "Как составить change order — изменение к договору (с примером)",
      description:
        "Что указать в изменении к договору подряда: объём, стоимость, сроки и подписи. Пример расчёта, частые ошибки и бесплатный генератор.",
      intro:
        "Change order — короткое письменное изменение к подписанному договору: что меняется в работах, как это сказывается на цене и сроке и что обе стороны согласны. Если оформить его до начала дополнительных работ, просьба «заодно сделайте ещё вот это» не превратится в неоплаченную работу. Ниже — что в нём должно быть; заполнить можно в [генераторе change order](tools/change-order).",
      sections: [
        {
          h: "Когда он нужен",
          p: [
            "Каждый раз, когда объём, цена или срок расходятся с договором:",
            [
              "Заказчик просит дополнительные работы или другой материал",
              "Часть работ исключают, и цена должна уменьшиться",
              "Условия на объекте оказались не такими, как ожидали",
              "Задержка не по вашей вине сдвигает срок сдачи",
            ],
            "Изменение без доплаты тоже стоит записать: замена материала за ту же цену может всплыть при споре о том, что было оговорено.",
          ],
        },
        {
          h: "Что указать",
          p: [
            "Одна страница, и каждая цифра проверяема:",
            [
              "Номер и дата изменения",
              "Объект, адрес и номер исходного договора",
              "Обе стороны: подрядчик и заказчик",
              "Каждое изменение отдельной строкой: что, почему и сколько (уменьшение со знаком минус)",
              "Исходная цена, ранее согласованные изменения, это изменение и новая цена",
              "Влияние на срок в днях и новая дата завершения",
              "Подписи и даты обеих сторон",
            ],
          ],
        },
        {
          h: "Пример расчёта",
          p: [
            "Ремонт кухни по договору стоит 18 000. Раньше согласовали доплату 600. Теперь заказчик выбирает другую столешницу (+1 450) и отказывается от плитки на фартуке (−700).",
            "Итог этого изменения +750. Новая цена договора: 18 000 + 600 + 750 = 19 350. Если столешницу ждать дольше, в том же документе указывают добавленные дни и новую дату сдачи.",
          ],
        },
        {
          h: "Ошибки, из-за которых спорят",
          p: [
            [
              "Начать дополнительные работы до подписи",
              "Написать «доп. работы по договорённости» вместо перечня",
              "Показать только доплату без новой общей цены",
              "Забыть про срок: отсутствие продления могут прочитать как отказ от него",
              "Не посмотреть порядок изменений в самом договоре (срок уведомления, кто согласует)",
            ],
          ],
        },
        {
          h: "Как пользоваться генератором",
          p: [
            "Впишите стороны, номер договора и исходную цену, добавьте по строке на каждое изменение, укажите сдвиг срока и скачайте PDF. Новая цена и дата считаются автоматически, документ собирается в браузере. Это шаблон, а не юридическая консультация. В российской практике такое изменение часто оформляют дополнительным соглашением к договору.",
          ],
        },
      ],
      table: {
        title: "Чем отличается от соседних документов",
        headers: ["Документ", "Что делает", "Когда нужен"],
        rows: [
          ["Change order", "Меняет объём, цену или срок по подписанному договору", "По ходу работ"],
          ["Смета или предложение", "Предлагает цену до заключения договора", "До начала работ"],
          ["Дополнительное соглашение", "Меняет любые условия договора", "Когда меняются сами условия"],
          ["Счёт", "Просит оплату, включая согласованные изменения", "После работ или по этапам"],
        ],
      },
      faq: [
        { q: "Обязательно ли подписывать обеим сторонам?", a: "Чтобы документ служил доказательством — да. Во многих договорах изменения действуют только в письменной форме с подписями, проверьте это до начала дополнительных работ." },
        { q: "Может ли изменение уменьшать цену?", a: "Да. Исключённые работы записывают отрицательной суммой и показывают новую, меньшую цену договора." },
        { q: "Это то же самое, что дополнительное соглашение?", a: "По смыслу близко. Change order обычно касается объёма, цены и срока работ; изменения прочих условий оформляют дополнительным соглашением." },
        { q: "Как нумеровать изменения?", a: "По порядку внутри проекта, например CO-001, CO-002, чтобы в любой момент проверить сумму согласованных изменений." },
      ],
      cta: "Составить change order бесплатно",
    },
  },
};

const purchaseOrderGuide: Guide = {
  slug: "how-to-write-a-purchase-order",
  toolSlug: "purchase-order",
  updated: "2026-11-16",
  content: {
    en: {
      title: "How to write a purchase order (with a free template)",
      description:
        "A purchase order is the buyer's offer to buy, with items, quantities and prices. What to put on one, how PO numbers work, PO vs invoice, and a free generator.",
      intro:
        "A purchase order (PO) is the document a buyer sends a supplier to order goods or services: it lists exactly what, how many, at what price, and on what terms. Once the supplier accepts it, the PO becomes a binding contract — which is why a clear, numbered PO prevents the disputes that loose email orders cause. Here is what belongs on one and how the flow works; you can fill one out in the [purchase order generator](tools/purchase-order).",
      sections: [
        {
          h: "What a purchase order is for",
          p: [
            "A PO turns a verbal or email agreement into a record both sides can point to. The buyer commits to buy named items at agreed prices; the supplier knows exactly what to ship and how to invoice it. For the buyer's accounting it is the control document: every invoice that arrives is checked against its PO before it is paid (the \"three-way match\" of PO, delivery note and invoice).",
            "Small businesses often skip POs and order by email, then argue later about quantity, price or delivery date. A one-page PO with a number removes that ambiguity for the cost of a minute.",
          ],
        },
        {
          h: "What to put on a purchase order",
          p: [
            "A complete PO carries the parties, a unique number, the line items, the money, and the terms:",
            [
              "Buyer and supplier — names, addresses, contacts",
              "PO number and date (see numbering below)",
              "Line items — description, SKU, quantity, unit price, line total",
              "Subtotal, tax/VAT, shipping, grand total",
              "Delivery address and required-by date",
              "Payment terms (e.g. net 30) and any reference",
            ],
            "Keep descriptions specific enough that the supplier cannot substitute a different item: model numbers, sizes and units matter more than a pretty layout.",
          ],
        },
        {
          h: "Purchase order vs invoice",
          p: [
            "They look similar but move in opposite directions. The buyer issues the purchase order first, to order; the supplier issues the invoice afterwards, to ask for payment for what was delivered. The PO says \"please supply these\"; the invoice says \"you received these, now pay\".",
            "That is why the PO number is quoted on the later invoice and delivery note — it ties the three documents together so accounts payable can match them and pay with confidence.",
          ],
        },
        {
          h: "How purchase order numbering works",
          p: [
            "Every PO needs a unique number so it can be referenced on invoices, delivery notes and in your books. A simple running sequence works — PO-2026-001, PO-2026-002 — optionally with a supplier or department code. The two rules that matter: never reuse a number, and never leave gaps you cannot explain, because auditors read gaps as missing documents.",
            "Pick a format and keep it. Switching numbering styles mid-year makes reconciliation harder than any benefit a cleverer scheme brings.",
          ],
        },
        {
          h: "The purchase order workflow",
          p: [
            "A PO moves through a short life: the buyer raises and approves it, sends it to the supplier, the supplier accepts (at which point it is binding), the goods arrive with a delivery note, and finally the invoice is matched to the PO and paid.",
            "Keep the accepted version — a PDF is enough for a small business. If quantities or prices change later, issue a revised PO or a change note rather than editing the original, so the trail stays intact.",
          ],
        },
        {
          h: "How to use the generator",
          p: [
            "Enter the buyer and supplier, add line items with quantities and unit prices, and set the tax rate and terms; the generator totals it and produces a clean PDF with your PO number. Reuse the same supplier details next time instead of retyping them.",
          ],
        },
      ],
      table: {
        title: "Purchase order fields at a glance",
        headers: ["Field", "What it is", "Why it matters"],
        rows: [
          ["PO number", "Unique reference for this order", "Ties the invoice and delivery note back to the order"],
          ["Line items", "Description, SKU, qty, unit price", "Defines exactly what the supplier must ship"],
          ["Delivery date", "When goods are required by", "Sets the supplier's obligation and your planning"],
          ["Payment terms", "e.g. net 30", "When the later invoice becomes due"],
          ["Grand total", "Subtotal + tax + shipping", "The amount the matched invoice must agree with"],
        ],
      },
      faq: [
        {
          q: "Is a purchase order legally binding?",
          a: "It becomes binding once the supplier accepts it — by confirming, shipping, or starting work. On its own, before acceptance, it is an offer to buy, not yet a contract.",
        },
        {
          q: "What is the difference between a purchase order and an invoice?",
          a: "The buyer sends the purchase order first to order goods; the supplier sends the invoice afterwards to request payment. The invoice quotes the PO number so the two can be matched.",
        },
        {
          q: "Do I need a purchase order as a small business?",
          a: "Not legally, but a numbered PO prevents disputes over quantity, price and delivery, and gives your bookkeeping a document to match incoming invoices against. For anything beyond a trivial order it pays for itself.",
        },
        {
          q: "How should I number purchase orders?",
          a: "Use a simple running sequence such as PO-2026-001, optionally with a supplier or department code. Never reuse a number and avoid unexplained gaps.",
        },
      ],
      cta: "Create a purchase order",
    },
    ru: {
      title: "Как составить заказ поставщику (с бесплатным шаблоном)",
      description:
        "Заказ поставщику (PO) — предложение покупателя купить: позиции, количества, цены, условия. Что в нём указать, как нумеровать, чем отличается от счёта, и генератор.",
      intro:
        "Заказ поставщику (purchase order, PO) — документ, которым покупатель заказывает у поставщика товары или услуги: что именно, сколько, по какой цене и на каких условиях. Как только поставщик его принимает, заказ становится обязывающим — поэтому аккуратный заказ с номером снимает споры, которые порождают заказы «на словах» или письмом. Ниже — что в нём должно быть и как устроен процесс; заполнить можно в [генераторе заказа поставщику](tools/purchase-order).",
      sections: [
        {
          h: "Зачем нужен заказ поставщику",
          p: [
            "Заказ превращает устную договорённость или переписку в документ, на который можно сослаться обеим сторонам. Покупатель фиксирует, что берёт названные позиции по согласованным ценам; поставщик точно знает, что отгрузить и как выставить счёт. Для учёта покупателя это контрольный документ: каждый пришедший счёт сверяется со своим заказом перед оплатой (сверка «заказ — накладная — счёт»).",
            "Малый бизнес часто обходится без заказа и шлёт заявку письмом, а потом спорит о количестве, цене или сроке. Одностраничный заказ с номером убирает эту неопределённость за минуту.",
          ],
        },
        {
          h: "Что указать в заказе поставщику",
          p: [
            "Полный заказ содержит стороны, уникальный номер, позиции, суммы и условия:",
            [
              "Покупатель и поставщик — названия, адреса, контакты",
              "Номер и дата заказа (о нумерации ниже)",
              "Позиции — наименование, артикул, количество, цена, сумма строки",
              "Итого, НДС/налог, доставка, общий итог",
              "Адрес доставки и требуемый срок",
              "Условия оплаты (например, 30 дней) и ссылка/основание",
            ],
            "Описания должны быть достаточно точными, чтобы поставщик не подменил позицию: модель, размер и единицы важнее красивой вёрстки.",
          ],
        },
        {
          h: "Заказ поставщику и счёт — в чём разница",
          p: [
            "Выглядят похоже, но движутся навстречу. Покупатель выставляет заказ первым — чтобы заказать; поставщик выставляет счёт потом — чтобы получить оплату за поставленное. Заказ говорит «поставьте вот это», счёт — «вы это получили, оплатите».",
            "Поэтому номер заказа указывают в последующем счёте и накладной — он связывает три документа, и бухгалтерия может их сверить и оплатить без сомнений.",
          ],
        },
        {
          h: "Как нумеровать заказы",
          p: [
            "Каждому заказу нужен уникальный номер, чтобы ссылаться на него в счетах, накладных и учёте. Подходит простая сквозная нумерация — ЗАКАЗ-2026-001, ЗАКАЗ-2026-002 — при желании с кодом поставщика или отдела. Два правила: номер не переиспользовать и не оставлять необъяснимых пропусков — пропуск аудитор читает как потерянный документ.",
            "Выберите формат и держитесь его. Смена схемы нумерации в середине года усложняет сверку сильнее, чем помогает любая «умная» система.",
          ],
        },
        {
          h: "Процесс работы с заказом",
          p: [
            "Заказ проходит короткий путь: покупатель создаёт и утверждает его, отправляет поставщику, поставщик принимает (с этого момента заказ обязывающий), товар приходит с накладной, и в конце счёт сверяется с заказом и оплачивается.",
            "Храните принятую версию — для малого бизнеса достаточно PDF. Если количества или цены потом меняются, выпускайте изменённый заказ или уведомление об изменении, а не правьте оригинал, чтобы цепочка осталась целой.",
          ],
        },
        {
          h: "Как пользоваться генератором",
          p: [
            "Введите покупателя и поставщика, добавьте позиции с количеством и ценой, задайте ставку налога и условия; генератор посчитает итог и выдаст аккуратный PDF с вашим номером заказа. В следующий раз переиспользуйте данные поставщика, а не вводите заново.",
          ],
        },
      ],
      table: {
        title: "Поля заказа поставщику — коротко",
        headers: ["Поле", "Что это", "Зачем"],
        rows: [
          ["Номер заказа", "Уникальная ссылка на этот заказ", "Связывает счёт и накладную с заказом"],
          ["Позиции", "Наименование, артикул, кол-во, цена", "Точно определяют, что обязан отгрузить поставщик"],
          ["Срок доставки", "К какой дате нужен товар", "Задаёт обязанность поставщика и ваше планирование"],
          ["Условия оплаты", "например, 30 дней", "Когда наступает срок по будущему счёту"],
          ["Общий итог", "Итого + налог + доставка", "Сумма, с которой должен совпасть сверяемый счёт"],
        ],
      },
      faq: [
        {
          q: "Заказ поставщику обязывает юридически?",
          a: "Он становится обязывающим, когда поставщик его принимает — подтверждением, отгрузкой или началом работ. Сам по себе, до принятия, это предложение купить, ещё не договор.",
        },
        {
          q: "Чем заказ поставщику отличается от счёта?",
          a: "Покупатель сначала шлёт заказ, чтобы заказать товар; поставщик потом выставляет счёт, чтобы получить оплату. В счёте указывают номер заказа, чтобы их сверить.",
        },
        {
          q: "Нужен ли заказ поставщику малому бизнесу?",
          a: "По закону нет, но заказ с номером снимает споры о количестве, цене и сроке и даёт бухгалтерии документ для сверки с входящими счетами. На любом заказе сложнее пустячного он себя окупает.",
        },
        {
          q: "Как нумеровать заказы поставщику?",
          a: "Используйте простую сквозную нумерацию вроде ЗАКАЗ-2026-001, при желании с кодом поставщика или отдела. Номер не переиспользуйте и не оставляйте необъяснимых пропусков.",
        },
      ],
      cta: "Создать заказ поставщику",
    },
  },
};

const ndaForContractorsGuide: Guide = {
  slug: "nda-for-contractors",
  toolSlug: "nda",
  updated: "2026-11-23",
  content: {
    en: {
      title: "NDA for contractors and freelancers (free template)",
      description:
        "When a freelancer or contractor needs an NDA, what it should cover (work product, client data, IP), one-way vs mutual, plus a free generator.",
      intro:
        "A contractor or freelancer NDA is a short confidentiality agreement signed before work starts, so a client can share briefs, data, code or customer lists without it leaking. It protects the client's secrets and reassures them enough to hand over what you need to do the job. Here is when you need one, what belongs in it for contract work, and how to make a signature-ready one in the [NDA generator](tools/nda).",
      sections: [
        {
          h: "When a contractor needs an NDA",
          p: [
            "Any time a client gives you something they would not want public: unreleased product plans, customer or financial data, source code, designs, or a strategy deck. For many clients the NDA is a gate — they will not send the brief until it is signed, so having a clean template ready wins you the work faster.",
            "As the freelancer you may also want confidentiality the other way: your rates, your process, or your own tools. That is when a mutual NDA fits (below).",
          ],
        },
        {
          h: "One-way or mutual for contract work",
          p: [
            "If only the client shares secrets and you just receive them, a one-way (unilateral) NDA is enough — it binds you, the contractor, to keep their information confidential. If both sides exchange sensitive information — you show your methods, they show their data — use a mutual NDA so the duty runs both ways.",
            "Most freelance engagements start one-way (the client protecting their side). Upgrade to mutual only when you genuinely have your own confidential material to protect; a mutual NDA you do not need just adds negotiation.",
          ],
        },
        {
          h: "What a contractor NDA should cover",
          p: [
            "Beyond the standard confidentiality clause, contract work has a few specifics worth naming:",
            [
              "The parties and the project it covers",
              "What counts as confidential (and the usual carve-outs: already public, already known, independently developed)",
              "That confidential info is used only for the engagement, not reused for other clients",
              "Who owns the work product and any IP you create (often assigned to the client on payment)",
              "Return or deletion of materials when the project ends",
              "How long the duty lasts after the work finishes (commonly 1–3 years)",
            ],
            "Keep it proportionate: a one-page NDA that a client signs beats a ten-page one their lawyer sits on for a week.",
          ],
        },
        {
          h: "How the NDA fits with your contract",
          p: [
            "The NDA covers confidentiality; it is not the whole deal. Scope, price, deadlines and IP assignment live in the services agreement, statement of work or quote. Sign the NDA first so you can discuss the brief freely, then the contract once the scope is clear.",
            "If your main contract already has a strong confidentiality clause, a separate NDA may be redundant — but a standalone NDA is useful at the pitch stage, before any contract exists.",
          ],
        },
        {
          h: "How to use the generator",
          p: [
            "Pick one-way or mutual, fill in the two parties and the purpose, set how long the confidentiality lasts, and the generator produces a clean, signature-ready PDF. Reuse it for the next client by changing the names.",
          ],
        },
      ],
      table: {
        title: "One-way vs mutual NDA for a freelancer",
        headers: ["", "One-way (unilateral)", "Mutual"],
        rows: [
          ["Who is bound", "Only you (the contractor)", "Both sides"],
          ["Use when", "Only the client shares secrets", "Both exchange sensitive info"],
          ["Typical case", "You receive a brief, data or code", "You also reveal your own methods/tools"],
          ["Negotiation", "Faster — client's standard form", "A little more back-and-forth"],
        ],
      },
      faq: [
        {
          q: "Do freelancers need an NDA?",
          a: "Not always, but many clients require one before sharing a brief or data. Having a clean template ready removes a blocker and signals you handle confidential work professionally.",
        },
        {
          q: "One-way or mutual NDA for contract work?",
          a: "One-way if only the client shares confidential information (it binds you to keep it secret). Mutual if both sides exchange sensitive material, so the duty runs both ways.",
        },
        {
          q: "Does an NDA transfer ownership of my work?",
          a: "No — an NDA is about confidentiality. Who owns the work product and IP is set in your services agreement or statement of work, usually assigned to the client on payment.",
        },
        {
          q: "How long should a contractor NDA last?",
          a: "The confidentiality duty commonly runs 1–3 years after the engagement ends. Match it to how long the information stays sensitive rather than picking an arbitrary long term.",
        },
      ],
      cta: "Create an NDA",
    },
    ru: {
      title: "NDA для подрядчика и фрилансера (бесплатный шаблон)",
      description:
        "Когда фрилансеру или подрядчику нужен NDA, что в нём прописать (результат работ, данные клиента, ИС), одностороннее или взаимное, плюс генератор.",
      intro:
        "NDA для подрядчика или фрилансера — короткое соглашение о конфиденциальности, которое подписывают до старта работ, чтобы клиент мог передать бриф, данные, код или списки клиентов без утечки. Оно защищает секреты клиента и даёт ему спокойно отдать то, что нужно для работы. Ниже — когда он нужен, что в нём прописать для подряда и как сделать готовый к подписи документ в [генераторе NDA](tools/nda).",
      sections: [
        {
          h: "Когда подрядчику нужен NDA",
          p: [
            "Всякий раз, когда клиент передаёт то, что не хотел бы делать публичным: планы по продукту, клиентские или финансовые данные, исходный код, дизайны, стратегию. Для многих клиентов NDA — это шлюз: бриф не пришлют, пока он не подписан, поэтому готовый шаблон помогает быстрее получить заказ.",
            "Как фрилансеру вам может понадобиться конфиденциальность и в обратную сторону: ваши ставки, процессы, собственные наработки. Тогда подходит взаимный NDA (ниже).",
          ],
        },
        {
          h: "Одностороннее или взаимное для подряда",
          p: [
            "Если секреты передаёт только клиент, а вы их получаете, достаточно одностороннего NDA — он обязывает хранить конфиденциальность вас, подрядчика. Если чувствительной информацией обмениваются обе стороны — вы показываете методы, клиент показывает данные — берите взаимный NDA, чтобы обязанность была обоюдной.",
            "Большинство фриланс-заказов начинаются с одностороннего (клиент защищает свою сторону). Переходите к взаимному, только когда у вас действительно есть что защищать; ненужный взаимный NDA лишь добавляет переговоров.",
          ],
        },
        {
          h: "Что прописать в NDA подрядчика",
          p: [
            "Помимо стандартного пункта о конфиденциальности, у подряда есть своя специфика:",
            [
              "Стороны и проект, которого касается",
              "Что считается конфиденциальным (и исключения: уже публичное, уже известное, разработанное независимо)",
              "Что информация используется только для этого заказа, а не для других клиентов",
              "Кому принадлежит результат работ и созданная ИС (часто переходит клиенту после оплаты)",
              "Возврат или удаление материалов по завершении проекта",
              "Срок действия обязанности после окончания работ (обычно 1–3 года)",
            ],
            "Держите соразмерно: одностраничный NDA, который клиент подписывает, лучше десятистраничного, над которым его юрист сидит неделю.",
          ],
        },
        {
          h: "Как NDA сочетается с договором",
          p: [
            "NDA покрывает конфиденциальность, но это не вся сделка. Объём, цена, сроки и передача прав — в договоре услуг, техзадании или КП. Сначала подпишите NDA, чтобы свободно обсудить бриф, потом договор, когда объём ясен.",
            "Если в основном договоре уже есть сильный пункт о конфиденциальности, отдельный NDA может быть лишним — но отдельный NDA полезен на этапе питча, когда договора ещё нет.",
          ],
        },
        {
          h: "Как пользоваться генератором",
          p: [
            "Выберите одностороннее или взаимное, впишите две стороны и цель, задайте срок конфиденциальности — генератор выдаст аккуратный готовый к подписи PDF. Для следующего клиента переиспользуйте, поменяв имена.",
          ],
        },
      ],
      table: {
        title: "Одностороннее и взаимное NDA для фрилансера",
        headers: ["", "Одностороннее", "Взаимное"],
        rows: [
          ["Кого обязывает", "Только вас (подрядчика)", "Обе стороны"],
          ["Когда брать", "Секреты передаёт только клиент", "Чувствительным обмениваются обе"],
          ["Типичный случай", "Вы получаете бриф, данные, код", "Вы тоже раскрываете свои методы"],
          ["Переговоры", "Быстрее — стандартная форма клиента", "Чуть больше согласований"],
        ],
      },
      faq: [
        {
          q: "Нужен ли фрилансеру NDA?",
          a: "Не всегда, но многие клиенты требуют его до передачи брифа или данных. Готовый шаблон снимает барьер и показывает, что вы профессионально работаете с конфиденциальным.",
        },
        {
          q: "Одностороннее или взаимное NDA для подряда?",
          a: "Одностороннее — если конфиденциальное передаёт только клиент (обязывает хранить тайну вас). Взаимное — если чувствительным обмениваются обе стороны, тогда обязанность обоюдна.",
        },
        {
          q: "Передаёт ли NDA права на мою работу?",
          a: "Нет — NDA про конфиденциальность. Кому принадлежит результат и ИС, определяет договор услуг или техзадание, обычно права переходят клиенту после оплаты.",
        },
        {
          q: "На какой срок заключать NDA подрядчика?",
          a: "Обязанность хранить тайну обычно действует 1–3 года после окончания работ. Привяжите срок к тому, как долго информация остаётся чувствительной, а не берите произвольно большой.",
        },
      ],
      cta: "Создать NDA",
    },
  },
};

export const GUIDES: Guide[] = [
  ...DOC_GUIDES,
  invoiceGuide,
  purchaseOrderGuide,
  changeOrderGuide,
  ndaForContractorsGuide,
  inspectionReportGuide,
  ndaGuide,
  unilateralNdaGuide,
  mutualNdaGuide,
  passwordGuide,
  freelanceTaxGuide,
  quoteGuide,
  jwtGuide,
  hashGuide,
  cronGuide,
  utmGuide,
  compoundGuide,
  rentalYieldGuide,
  unitEconomicsGuide,
  marketplaceUnitGuide,
  fboVsFbsGuide,
  vatGuide,
  marginVatGuide,
  hourlyRateGuide,
  marketplaceTaxGuide,
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

/** The guide (if any) that a given tool funnels from — for tool → guide links. */
export function getGuideForTool(toolSlug: string): Guide | undefined {
  return GUIDES.find((g) => g.toolSlug === toolSlug);
}

/**
 * Internal guide → guide links ("Related guides"), by topical cluster. One central
 * map so the interlinking is easy to see and keep sane; the page resolves slugs to
 * the current-locale title. Keep 2–3 per guide, same cluster.
 */
const RELATED: Record<string, string[]> = {
  "how-to-write-a-receipt": ["how-to-make-an-invoice", "how-to-write-a-quote"],
  "what-is-a-delivery-note": ["how-to-write-a-purchase-order", "torg-12-how-to-fill-in", "how-to-make-an-invoice"],
  "how-to-fill-in-a-timesheet": ["how-to-set-your-hourly-rate", "how-to-make-an-invoice"],
  "how-to-make-a-gift-certificate": ["how-to-write-a-receipt", "how-to-make-an-invoice"],
  "how-to-write-a-statement-of-work": ["how-to-write-a-change-order", "what-is-progress-invoicing", "how-to-write-a-quote"],
  "what-is-progress-invoicing": ["how-to-write-a-statement-of-work", "how-to-write-a-change-order", "how-to-make-an-invoice"],
  "how-to-fill-in-schet-faktura": ["what-is-upd", "torg-12-how-to-fill-in", "how-to-calculate-vat"],
  "what-is-upd": ["how-to-fill-in-schet-faktura", "torg-12-how-to-fill-in"],
  "torg-12-how-to-fill-in": ["what-is-upd", "how-to-fill-in-schet-faktura", "what-is-a-delivery-note"],
  "how-to-make-akt-sverki": ["how-to-fill-in-schet-faktura", "what-is-upd"],
  "how-to-write-a-change-order": ["how-to-write-a-purchase-order", "how-to-write-a-quote", "how-to-make-an-invoice"],
  // NDA cluster
  "one-way-vs-mutual-nda": ["what-is-a-unilateral-nda", "what-is-a-mutual-nda", "nda-for-contractors"],
  "nda-for-contractors": ["one-way-vs-mutual-nda", "how-to-write-a-quote", "how-to-write-a-purchase-order"],
  "what-is-a-unilateral-nda": ["one-way-vs-mutual-nda", "what-is-a-mutual-nda"],
  "what-is-a-mutual-nda": ["one-way-vs-mutual-nda", "what-is-a-unilateral-nda"],
  // Freelance / documents cluster
  "how-to-make-an-invoice": ["how-to-write-a-quote", "freelance-tax-explained", "how-to-calculate-vat"],
  "how-to-write-a-quote": ["how-to-make-an-invoice", "how-to-set-your-hourly-rate", "freelance-tax-explained"],
  "freelance-tax-explained": ["how-to-set-your-hourly-rate", "how-to-make-an-invoice", "marketplace-seller-taxes-usn-ausn-npd-2026"],
  "how-to-set-your-hourly-rate": ["freelance-tax-explained", "how-to-write-a-quote", "how-to-make-an-invoice"],
  "how-to-write-a-property-inspection-report": ["how-to-calculate-rental-yield", "how-to-make-an-invoice", "how-to-write-a-quote"],
  "how-to-write-a-purchase-order": ["how-to-make-an-invoice", "how-to-write-a-quote", "how-to-write-a-change-order"],
  // Dev cluster
  "what-is-a-jwt": ["what-is-hashing", "what-is-a-cron-expression"],
  "what-is-hashing": ["what-is-a-jwt", "what-is-a-cron-expression"],
  "what-is-a-cron-expression": ["what-is-a-jwt", "what-is-hashing"],
  "how-to-create-a-strong-password": ["what-is-hashing"],
  // Finance calculators
  "what-is-compound-interest": ["how-to-calculate-rental-yield", "how-to-calculate-vat"],
  "how-to-calculate-rental-yield": ["what-is-compound-interest"],
  "how-to-calculate-vat": ["margin-with-or-without-vat", "how-to-make-an-invoice"],
  "margin-with-or-without-vat": ["how-to-calculate-vat", "what-is-unit-economics"],
  "what-is-a-utm-parameter": ["what-is-unit-economics", "marketplace-unit-economics"],
  // Marketplace / e-commerce cluster
  "what-is-unit-economics": ["marketplace-unit-economics", "margin-with-or-without-vat", "how-to-calculate-vat"],
  "marketplace-unit-economics": ["fbo-vs-fbs", "what-is-unit-economics", "marketplace-seller-taxes-usn-ausn-npd-2026"],
  "fbo-vs-fbs": ["marketplace-unit-economics", "marketplace-seller-taxes-usn-ausn-npd-2026"],
  "marketplace-seller-taxes-usn-ausn-npd-2026": ["marketplace-unit-economics", "fbo-vs-fbs", "freelance-tax-explained"],
};

/** Related guides for a slug, resolved to {slug, title} in the given locale. */
export function getRelatedGuides(slug: string, locale: Locale): { slug: string; title: string }[] {
  return (RELATED[slug] ?? [])
    .map((s) => getGuide(s))
    .filter((g): g is Guide => Boolean(g))
    .map((g) => ({ slug: g.slug, title: g.content[locale].title }));
}
