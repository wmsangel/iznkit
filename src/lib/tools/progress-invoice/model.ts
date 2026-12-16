/**
 * Progress invoice model: bill a fixed-price contract by percent complete.
 * All money math runs in integer minor units, so 0.1 + 0.2 style errors cannot appear.
 */

export interface ProgressLine {
  description: string;
  /** Contract (scheduled) value of this line, major currency units. */
  contractAmount: number;
  /** Percent already billed on earlier invoices, 0–100. */
  percentPrevious: number;
  /** Percent complete to date, including this invoice, 0–100. */
  percentToDate: number;
}

export interface ProgressInvoiceData {
  theme: string;
  logo: string | null;
  number: string;
  date: string;
  dueDate: string;
  /** Work is billed through this date. */
  periodEnd: string;
  projectTitle: string;
  contractRef: string;
  clientName: string;
  clientDetails: string;
  providerName: string;
  providerDetails: string;
  currency: string;
  lines: ProgressLine[];
  /** Percent of this invoice's work held back until completion, 0–100. */
  retainageRate: number;
  /** Tax percent applied to this invoice's work (before retainage), 0–100. */
  taxRate: number;
  paymentTerms: string;
  notes: string;
}

export interface LineResult {
  contract: number;
  previouslyBilled: number;
  completedToDate: number;
  thisInvoice: number;
  /** True when percent to date is below percent previously billed. */
  regress: boolean;
}

export interface ProgressTotals {
  lines: LineResult[];
  contractTotal: number;
  previouslyBilled: number;
  completedToDate: number;
  thisInvoice: number;
  retainage: number;
  tax: number;
  totalDue: number;
  balanceToFinish: number;
}

const minor = (n: number): number => Math.round((Number(n) || 0) * 100);
const clampPct = (n: number): number => Math.min(100, Math.max(0, Number(n) || 0));

export function computeProgress(d: ProgressInvoiceData): ProgressTotals {
  const raw: LineResult[] = d.lines.map((l) => {
    const contract = minor(l.contractAmount);
    const prevPct = clampPct(l.percentPrevious);
    const toDatePct = clampPct(l.percentToDate);
    const previouslyBilled = Math.round((contract * prevPct) / 100);
    const completedToDate = Math.round((contract * toDatePct) / 100);
    return {
      contract,
      previouslyBilled,
      completedToDate,
      thisInvoice: completedToDate - previouslyBilled,
      regress: toDatePct < prevPct,
    };
  });
  const sum = (f: (l: LineResult) => number) => raw.reduce((a, l) => a + f(l), 0);
  const lines: LineResult[] = raw.map((l) => ({
    contract: l.contract / 100,
    previouslyBilled: l.previouslyBilled / 100,
    completedToDate: l.completedToDate / 100,
    thisInvoice: l.thisInvoice / 100,
    regress: l.regress,
  }));
  const contractTotal = sum((l) => l.contract);
  const completedToDate = sum((l) => l.completedToDate);
  const thisInvoice = sum((l) => l.thisInvoice);
  const retainage = Math.round((thisInvoice * clampPct(d.retainageRate)) / 100);
  const tax = Math.round((thisInvoice * clampPct(d.taxRate)) / 100);
  return {
    lines,
    contractTotal: contractTotal / 100,
    previouslyBilled: sum((l) => l.previouslyBilled) / 100,
    completedToDate: completedToDate / 100,
    thisInvoice: thisInvoice / 100,
    retainage: retainage / 100,
    tax: tax / 100,
    totalDue: (thisInvoice - retainage + tax) / 100,
    balanceToFinish: (contractTotal - completedToDate) / 100,
  };
}

export function emptyProgressInvoice(): ProgressInvoiceData {
  const today = new Date().toISOString().slice(0, 10);
  return {
    theme: "indigo",
    logo: null,
    number: "PI-001",
    date: today,
    dueDate: "",
    periodEnd: "",
    projectTitle: "",
    contractRef: "",
    clientName: "",
    clientDetails: "",
    providerName: "",
    providerDetails: "",
    currency: "USD",
    lines: [{ description: "", contractAmount: 0, percentPrevious: 0, percentToDate: 0 }],
    retainageRate: 0,
    taxRate: 0,
    paymentTerms: "",
    notes: "",
  };
}
