import type { Locale } from "@/lib/i18n/config";
import { formatMoney } from "@/lib/format";
import { computeHourly, type HourlyData } from "@/lib/tools/hourly/model";

/**
 * Worked examples shown on tool landing pages. Every number is produced by the
 * tool's own calculation function from the stated inputs, so the page can never
 * disagree with the calculator (tests/tool-examples.test.ts checks this). The inputs
 * are an illustration chosen for round numbers, not market data.
 */
export interface ToolExample {
  title: string;
  intro: string;
  inputs: { label: string; value: string }[];
  steps: { label: string; value: string }[];
  result: { label: string; value: string };
  note: string;
}

export const HOURLY_EXAMPLE_INPUT: HourlyData = {
  currency: "USD",
  desiredIncome: 60000,
  expenses: 6000,
  taxRate: 20,
  billableHoursPerWeek: 25,
  workWeeksPerYear: 46,
  profitMargin: 10,
};

/** Hours in a 40-hour, 52-week employee year, used only for the comparison line. */
export const EMPLOYEE_HOURS_PER_YEAR = 2080;

function hourlyExample(locale: Locale): ToolExample {
  const d = HOURLY_EXAMPLE_INPUT;
  const r = computeHourly(d);
  const m = (n: number) => formatMoney(n, d.currency);
  const salaryRate = d.desiredIncome / EMPLOYEE_HOURS_PER_YEAR;
  const ru = locale === "ru";
  return {
    title: ru ? "Пример расчёта по шагам" : "Worked example, step by step",
    intro: ru
      ? "Условный фрилансер хочет 60 000 $ на руки в год. Цифры взяты для круглого счёта, это иллюстрация, а не рыночные данные: подставьте свои в калькулятор выше."
      : "A freelancer wants $60,000 a year take-home. The inputs are picked for round numbers: an illustration, not market data. Put your own into the calculator above.",
    inputs: ru
      ? [
          { label: "Желаемый доход на руки", value: m(d.desiredIncome) },
          { label: "Расходы бизнеса в год", value: m(d.expenses) },
          { label: "Налог", value: `${d.taxRate}%` },
          { label: "Оплачиваемых часов в неделю", value: String(d.billableHoursPerWeek) },
          { label: "Рабочих недель в году", value: String(d.workWeeksPerYear) },
          { label: "Запас на прибыль", value: `${d.profitMargin}%` },
        ]
      : [
          { label: "Desired take-home income", value: m(d.desiredIncome) },
          { label: "Business expenses per year", value: m(d.expenses) },
          { label: "Tax rate", value: `${d.taxRate}%` },
          { label: "Billable hours per week", value: String(d.billableHoursPerWeek) },
          { label: "Working weeks per year", value: String(d.workWeeksPerYear) },
          { label: "Profit buffer", value: `${d.profitMargin}%` },
        ],
    steps: ru
      ? [
          { label: `Доход до налога: ${m(d.desiredIncome)} ÷ (1 − ${d.taxRate}%)`, value: m(r.preTaxIncome) },
          { label: `Плюс расходы ${m(d.expenses)}, затем запас: ÷ (1 − ${d.profitMargin}%)`, value: m(r.revenueNeeded) },
          { label: `Оплачиваемых часов в год: ${d.billableHoursPerWeek} × ${d.workWeeksPerYear}`, value: String(r.billableHoursPerYear) },
        ]
      : [
          { label: `Pre-tax income: ${m(d.desiredIncome)} ÷ (1 − ${d.taxRate}%)`, value: m(r.preTaxIncome) },
          { label: `Add expenses of ${m(d.expenses)}, then the buffer: ÷ (1 − ${d.profitMargin}%)`, value: m(r.revenueNeeded) },
          { label: `Billable hours a year: ${d.billableHoursPerWeek} × ${d.workWeeksPerYear}`, value: String(r.billableHoursPerYear) },
        ],
    result: {
      label: ru ? `Ставка: ${m(r.revenueNeeded)} ÷ ${r.billableHoursPerYear} ч` : `Hourly rate: ${m(r.revenueNeeded)} ÷ ${r.billableHoursPerYear} h`,
      value: m(r.hourlyRate),
    },
    note: ru
      ? `Для сравнения: те же 60 000 $, поделённые на ${EMPLOYEE_HOURS_PER_YEAR} часов найма (40 ч × 52 недели), дают ${m(salaryRate)} в час. Разница — налог, расходы, запас и неоплачиваемые часы, которые найм берёт на себя.`
      : `For comparison, the same $60,000 divided by ${EMPLOYEE_HOURS_PER_YEAR} employee hours (40 h × 52 weeks) is ${m(salaryRate)} an hour. The gap is tax, expenses, the buffer and the unbillable hours an employer absorbs.`,
  };
}

const BUILDERS: Record<string, (locale: Locale) => ToolExample> = {
  "hourly-rate": hourlyExample,
};

export function getToolExample(slug: string, locale: Locale): ToolExample | null {
  const b = BUILDERS[slug];
  return b ? b(locale) : null;
}
