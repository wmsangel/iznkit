/** Money math in integer minor units to avoid 0.1+0.2 class errors. */

export interface CoLine {
  description: string;
  reason: string;
  /** Signed amount in major currency units (negative = credit / reduction). */
  amount: number;
}

export interface CoData {
  theme: string;
  logo: string | null;
  number: string;
  date: string;
  projectName: string;
  projectAddress: string;
  contractorName: string;
  contractorDetails: string;
  ownerName: string;
  ownerDetails: string;
  contractNumber: string;
  /** Original signed contract price (major units). */
  originalContractPrice: number;
  /** Sum of previously approved change orders (major units). */
  previousChangesTotal: number;
  /** Current contract completion date before this CO. */
  currentCompletionDate: string;
  /** Signed schedule change in calendar days (+ delay, − acceleration). */
  scheduleDaysChange: number;
  currency: string;
  lines: CoLine[];
  notes: string;
}

export interface CoTotals {
  /** Net amount of this change order. */
  changeTotal: number;
  /** original + previous + this CO. */
  revisedContractPrice: number;
  /** Completion date after applying scheduleDaysChange (ISO yyyy-mm-dd or ""). */
  revisedCompletionDate: string;
}

function toMinor(n: number): number {
  return Math.round((Number(n) || 0) * 100);
}

function fromMinor(cents: number): number {
  return cents / 100;
}

export function lineAmount(line: CoLine): number {
  return fromMinor(toMinor(line.amount));
}

export function addDaysIso(iso: string, days: number): string {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return "";
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return "";
  d.setUTCDate(d.getUTCDate() + (Number(days) || 0));
  return d.toISOString().slice(0, 10);
}

export function coTotals(data: CoData): CoTotals {
  const changeMinor = data.lines.reduce((s, line) => s + toMinor(line.amount), 0);
  const revisedMinor =
    toMinor(data.originalContractPrice) + toMinor(data.previousChangesTotal) + changeMinor;
  return {
    changeTotal: fromMinor(changeMinor),
    revisedContractPrice: fromMinor(revisedMinor),
    revisedCompletionDate: addDaysIso(data.currentCompletionDate, data.scheduleDaysChange),
  };
}

export function emptyCo(): CoData {
  const today = new Date();
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  const completion = new Date(today.getTime() + 90 * 24 * 60 * 60 * 1000);
  return {
    theme: "indigo",
    logo: null,
    number: "CO-0001",
    date: iso(today),
    projectName: "",
    projectAddress: "",
    contractorName: "",
    contractorDetails: "",
    ownerName: "",
    ownerDetails: "",
    contractNumber: "",
    originalContractPrice: 0,
    previousChangesTotal: 0,
    currentCompletionDate: iso(completion),
    scheduleDaysChange: 0,
    currency: "USD",
    lines: [{ description: "", reason: "", amount: 0 }],
    notes: "",
  };
}
