import { getLlcState, type LlcState } from "./states";

/**
 * LLC cost model (F4) — turns one state's verified fee data plus the user's
 * choices into a first-year and an ongoing yearly cost. Pure function: no
 * network, no state beyond the dataset. The calculator page (F5) calls it.
 *
 * Honesty rules baked in:
 *  - A figure that is `null` in the data is never guessed: it goes to `missing`
 *    and `complete` becomes false, so the UI says "not verified yet".
 *  - Fees that may or may not fall in the first year ("partial") are reported
 *    separately in `maybeFirstYear`, never silently added or dropped.
 *  - Registered-agent cost and newspaper-publication cost are USER inputs (market
 *    prices, not state fees); they default to 0 and are shown as the user's own.
 */
export interface CostInput {
  stateCode: string;
  /** Pay the paper fee instead of the online one (only where the state differs). */
  paper?: boolean;
  /** Label of the chosen expedite option, or null/undefined for standard processing. */
  expedite?: string | null;
  /** User's registered agent price per year, USD (a market price, not state data). */
  registeredAgentPerYear?: number;
  /** User's newspaper publication cost, USD (NY/NE/… — the state doesn't publish it). */
  publicationCost?: number;
}

export interface CostLine {
  label: string;
  amount: number;
}

export interface CostResult {
  state: LlcState;
  /** Costs certain to fall in year one. */
  firstYear: number;
  /** Recurring yearly cost from year two (biennial fees are halved). */
  yearlyAfter: number;
  /** Fees that fall in year one only for some formation dates. */
  maybeFirstYear: number;
  firstYearLines: CostLine[];
  yearlyLines: CostLine[];
  /** Human-readable names of data the state record does not have yet. */
  missing: string[];
  complete: boolean;
}

const round2 = (n: number) => Math.round(n * 100) / 100;

export function computeLlcCost(input: CostInput): CostResult | null {
  const state = getLlcState(input.stateCode);
  if (!state) return null;

  const firstYearLines: CostLine[] = [];
  const yearlyLines: CostLine[] = [];
  const missing: string[] = [];
  let maybeFirstYear = 0;

  // Formation fee (online unless the user asks for paper and the state has a paper fee).
  if (state.formation === null) {
    missing.push("state filing fee");
  } else {
    const fee = input.paper && state.formationPaper !== undefined ? state.formationPaper : state.formation;
    firstYearLines.push({ label: "State filing fee", amount: fee });
  }

  // Expedite (extra, on top of the filing fee).
  if (input.expedite) {
    const opt = state.expedite.find((e) => e.speed === input.expedite);
    if (opt) firstYearLines.push({ label: `Expedite: ${opt.speed}`, amount: opt.fee });
  }

  // Periodic report / renewal.
  const p = state.periodic;
  if (p.amount === null || p.freq === null) {
    missing.push("annual / periodic report fee");
  } else if (p.freq !== "none" && p.amount > 0) {
    const perYear = p.freq === "biennial" ? p.amount / 2 : p.amount;
    yearlyLines.push({
      label: p.freq === "biennial" ? "Biennial report (averaged per year)" : "Annual report",
      amount: round2(perYear),
    });
    if (state.firstYear === "yes") {
      firstYearLines.push({ label: "First periodic report", amount: p.amount });
    } else if (state.firstYear === "partial" || state.firstYear === null) {
      maybeFirstYear += p.amount;
    }
  }

  // Fixed-dollar tax (e.g. Delaware's annual LLC tax).
  if (state.fixedTax) {
    if (state.fixedTax.amount === null) {
      missing.push("annual state tax / fee (see the note on the state)");
    } else {
      yearlyLines.push({ label: "State LLC tax / fee", amount: state.fixedTax.amount });
      if (state.firstYear === "yes") {
        firstYearLines.push({ label: "First-year state LLC tax / fee", amount: state.fixedTax.amount });
      } else if (state.firstYear === "partial" || state.firstYear === null) {
        maybeFirstYear += state.fixedTax.amount;
      }
    }
  }

  // Publication (cost is the user's input; the state only says whether it's required).
  if (state.publication.required === null) {
    missing.push("newspaper publication rule");
  } else if (state.publication.required) {
    const c = input.publicationCost ?? 0;
    firstYearLines.push({ label: "Newspaper publication (your estimate)", amount: c });
    if (c === 0) missing.push("publication cost (enter your local quote)");
  }

  // Registered agent: a user input, recurring every year including the first.
  const ra = input.registeredAgentPerYear ?? 0;
  if (ra > 0) {
    firstYearLines.push({ label: "Registered agent (your price)", amount: ra });
    yearlyLines.push({ label: "Registered agent (your price)", amount: ra });
  }

  const sum = (ls: CostLine[]) => round2(ls.reduce((a, l) => a + l.amount, 0));
  return {
    state,
    firstYear: sum(firstYearLines),
    yearlyAfter: sum(yearlyLines),
    maybeFirstYear: round2(maybeFirstYear),
    firstYearLines,
    yearlyLines,
    missing,
    complete: missing.length === 0,
  };
}
