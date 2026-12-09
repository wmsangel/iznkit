/** Statement of Work model. Money math in integer minor units (no 0.1+0.2 errors). */

export interface SowDeliverable {
  name: string;
  description: string;
  /** ISO yyyy-mm-dd or "". */
  due: string;
}

export interface SowMilestone {
  name: string;
  /** ISO yyyy-mm-dd or "". */
  date: string;
  /** Payment due at this milestone, major currency units. */
  amount: number;
}

export interface SowData {
  theme: string;
  logo: string | null;
  number: string;
  date: string;
  projectTitle: string;
  clientName: string;
  clientDetails: string;
  providerName: string;
  providerDetails: string;
  currency: string;
  startDate: string;
  endDate: string;
  background: string;
  objectives: string;
  deliverables: SowDeliverable[];
  outOfScope: string;
  acceptance: string;
  assumptions: string;
  milestones: SowMilestone[];
  paymentTerms: string;
  /** Adds the standard "changes only by signed change order" clause. */
  includeChangeClause: boolean;
}

export interface SowTotals {
  total: number;
  /** Share of the total per milestone, 0–100 with one decimal; 0 when total is 0. */
  shares: number[];
}

function toMinor(n: number): number {
  return Math.round((Number(n) || 0) * 100);
}

export function milestoneAmount(m: SowMilestone): number {
  return toMinor(m.amount) / 100;
}

export function sowTotals(data: SowData): SowTotals {
  const minors = data.milestones.map((m) => toMinor(m.amount));
  const sum = minors.reduce((a, b) => a + b, 0);
  return {
    total: sum / 100,
    shares: minors.map((m) => (sum > 0 ? Math.round((m / sum) * 1000) / 10 : 0)),
  };
}

/** Project length in calendar days between start and end (inclusive), or null if unset/invalid. */
export function durationDays(start: string, end: string): number | null {
  const iso = /^\d{4}-\d{2}-\d{2}$/;
  if (!iso.test(start) || !iso.test(end)) return null;
  const a = new Date(`${start}T12:00:00Z`).getTime();
  const b = new Date(`${end}T12:00:00Z`).getTime();
  if (Number.isNaN(a) || Number.isNaN(b) || b < a) return null;
  return Math.round((b - a) / 86_400_000) + 1;
}

export function emptySow(): SowData {
  const today = new Date().toISOString().slice(0, 10);
  return {
    theme: "indigo",
    logo: null,
    number: "SOW-001",
    date: today,
    projectTitle: "",
    clientName: "",
    clientDetails: "",
    providerName: "",
    providerDetails: "",
    currency: "USD",
    startDate: "",
    endDate: "",
    background: "",
    objectives: "",
    deliverables: [{ name: "", description: "", due: "" }],
    outOfScope: "",
    acceptance: "",
    assumptions: "",
    milestones: [{ name: "", date: "", amount: 0 }],
    paymentTerms: "",
    includeChangeClause: true,
  };
}
