/**
 * LLC cost by state — data layer (F4).
 *
 * RULE: every number here was read on an OFFICIAL state site (Secretary of State,
 * Department of Revenue, …) and carries its source URL. Nothing is filled from
 * memory or from formation-service sites. Where a figure could not be read it is
 * `null` and the state is marked partial/pending — the calculator must show
 * "not verified yet" instead of a guess. State fees change every year: the
 * `LLC_DATA_CHECKED` date is shown on the page, and the check is repeated.
 *
 * Registered-agent cost is NOT state data (it's a market price) — it is a user
 * input in the calculator, never stored here.
 */
export const LLC_DATA_CHECKED = "2026-11-29";

/**
 * Publication switch for the public calculator page. Published 2026-12-07: states
 * whose official pages could not be read stay "not verified yet" with the check date
 * (decision relayed 2026-12-04); no figure is ever guessed.
 */
export const LLC_PUBLISHED = true;

export type Freq = "annual" | "biennial" | "none";

export interface Expedite {
  speed: string;
  /** Extra fee on top of the filing fee, USD. */
  fee: number;
}

export interface LlcState {
  code: string;
  name: string;
  /** Official filing-office site (to link "check the official source"). */
  homepage: string;
  /** Standard state filing fee for a domestic LLC (online fee when it differs), USD. */
  formation: number | null;
  /** Paper fee, only when it differs from the online one. */
  formationPaper?: number;
  /** Periodic report / annual renewal fee to stay in good standing. null = not read. */
  periodic: { amount: number | null; freq: Freq | null; due?: string };
  /** Fixed-dollar LLC tax/fee separate from the report (null amount = exists but unverified). */
  fixedTax: { amount: number | null; note: string } | null;
  /** Is the periodic fee/tax payable within ~12 months of forming? null = not read. */
  firstYear: "yes" | "no" | "partial" | null;
  /** Newspaper publication of the formation notice. required null = not read. */
  publication: { required: boolean | null; note?: string };
  expedite: Expedite[];
  sources: {
    formation?: string;
    periodic?: string;
    /** Page where the fixed LLC tax/fee amount was read (may differ from the SoS). */
    fixedTax?: string;
    expedite?: string;
    publication?: string;
  };
  confidence: "high" | "medium" | "low";
  /** ISO date the figures were last read on the official site (default: LLC_DATA_CHECKED). */
  checked?: string;
  note?: string;
}

const pending = (code: string, name: string, homepage: string, note?: string): LlcState => ({
  code,
  name,
  homepage,
  formation: null,
  periodic: { amount: null, freq: null },
  fixedTax: null,
  firstYear: null,
  publication: { required: null },
  expedite: [],
  sources: {},
  confidence: "low",
  note: note ?? "Fees not yet verified from the official site.",
});

export const LLC_STATES: LlcState[] = [
  {
    code: "AL", checked: "2026-11-30", name: "Alabama", homepage: "https://www.sos.alabama.gov/business-entities/llcs",
    formation: 200,
    periodic: { amount: null, freq: null },
    fixedTax: { amount: null, note: "Alabama business privilege tax / annual report (Dept. of Revenue) not yet verified." },
    firstYear: null, publication: { required: null }, expedite: [],
    sources: { formation: "https://www.sos.alabama.gov/business-entities/llcs" },
    confidence: "medium",
    note: "Secretary of State fee schedule (rev. 2023): domestic LLC Certificate of Formation $200; it lists no annual report for LLCs (the $10 business annual report is for corporations). A county probate-court fee and the Department of Revenue business privilege tax apply — not verified.",
  },
  pending("AK", "Alaska", "https://www.commerce.alaska.gov/web/cbpl/corporations"),
  {
    code: "AZ", checked: "2026-12-29", name: "Arizona", homepage: "https://azcc.gov/corporations/home",
    formation: 50,
    periodic: { amount: null, freq: null },
    fixedTax: null,
    firstYear: null, publication: { required: null }, expedite: [],
    sources: {
      formation: "https://www.azleg.gov/ars/29/03213.htm",
    },
    confidence: "medium",
    note: "Articles of organization $50 (A.R.S. 29-3213). Expedited processing is extra and not listed here. Whether an annual report is required was not confirmed on an official page.",
  },
  {
    code: "AR", name: "Arkansas", homepage: "https://www.sos.arkansas.gov/business-commercial-services-bcs/forms-fees/llc",
    formation: 45, formationPaper: 50,
    periodic: { amount: 150, freq: "annual", due: "Annual LLC franchise tax report — due date not verified" },
    fixedTax: null, firstYear: null, publication: { required: null }, expedite: [],
    sources: {
      formation: "https://www.sos.arkansas.gov/business-commercial-services-bcs/forms-fees/llc",
      periodic: "https://www.sos.arkansas.gov/business-commercial-services-bcs/franchise-tax-report-forms/",
    },
    confidence: "medium",
    note: "$45 online / $50 paper; $5 online card processing fee on the franchise-tax filing.",
  },
  {
    code: "CA", checked: "2026-11-30", name: "California", homepage: "https://www.sos.ca.gov/business-programs/business-entities",
    formation: 70,
    periodic: { amount: 20, freq: "biennial", due: "Statement of Information: within 90 days of registration, then every two years" },
    fixedTax: { amount: 800, note: "Annual LLC tax $800 (Franchise Tax Board), due with form FTB 3522. The first-year exemption applied only to tax years beginning 2021–2023, so it is due from year one: by the 15th day of the 4th month after the Secretary of State filing date. LLCs with more than $250,000 of California income also owe a fee ($900 – $11,790 by income band) — not included." },
    firstYear: "yes", publication: { required: null },
    expedite: [
      { speed: "24 hours", fee: 350 },
      { speed: "Same day", fee: 750 },
      { speed: "4 hours (Sacramento drop-off, precleared only)", fee: 500 },
    ],
    sources: {
      formation: "https://www.sos.ca.gov/business-programs/business-entities/forms/limited-liability-companies-california-domestic",
      periodic: "https://www.sos.ca.gov/business-programs/business-entities/forms/limited-liability-companies-california-domestic",
      fixedTax: "https://www.ftb.ca.gov/file/business/types/limited-liability-company/index.html",
      expedite: "https://www.sos.ca.gov/business-programs/business-entities/service-options/",
    },
    confidence: "medium",
    note: "Preclearance is a separate $500 service and is not counted as expedite.",
  },
  {
    code: "CO", name: "Colorado", homepage: "https://www.coloradosos.gov/pubs/info_center/fees/business.html",
    formation: 50,
    periodic: { amount: 25, freq: "annual" },
    fixedTax: null, firstYear: null, publication: { required: null }, expedite: [],
    sources: {
      formation: "https://www.coloradosos.gov/pubs/info_center/fees/business.html",
      periodic: "https://www.coloradosos.gov/pubs/info_center/fees/business.html",
    },
    confidence: "medium",
    note: "Fee schedule shows a $150 3-business-day expedite surcharge for some filings; whether it applies to LLC formation is not clear, so it is not listed.",
  },
  {
    code: "CT", name: "Connecticut", homepage: "https://business.ct.gov/",
    formation: 120,
    periodic: { amount: 80, freq: "annual", due: "Online, January 1 – March 31" },
    fixedTax: null, firstYear: "partial", publication: { required: null },
    expedite: [{ speed: "Expedited (online only)", fee: 50 }],
    sources: {
      formation: "https://business.ct.gov/knowledge-base/articles/domestic-limited-liability-companies-forms-and-fees",
      periodic: "https://business.ct.gov/knowledge-base/articles/domestic-limited-liability-companies-forms-and-fees",
      expedite: "https://business.ct.gov/knowledge-base/articles/expedited-services",
    },
    confidence: "medium",
    note: "The state pages read are dated 2021 — re-check before relying.",
  },
  {
    code: "DE", name: "Delaware", homepage: "https://corp.delaware.gov/",
    formation: 110,
    periodic: { amount: 0, freq: "none", due: "No annual report for LLCs; the annual LLC tax is under fixed tax" },
    fixedTax: { amount: 400, note: "Annual LLC tax, due June 1 (penalty $200 plus 1.5% interest per month). An older How-to-Form page still says $300; the current tax page says $400." },
    firstYear: "partial",
    publication: { required: null },
    expedite: [
      { speed: "24 hours", fee: 50 },
      { speed: "Same day", fee: 100 },
      { speed: "2 hours", fee: 500 },
      { speed: "1 hour", fee: 1000 },
    ],
    sources: {
      formation: "https://corpfiles.delaware.gov/Fee_Schedule/AugustFee2026.pdf",
      periodic: "https://corp.delaware.gov/alt-entitytaxinstructions/",
      fixedTax: "https://corp.delaware.gov/alt-entitytaxinstructions/",
      expedite: "https://corp.delaware.gov/expserv/",
    },
    confidence: "high",
    note: "Formation and expedite fees from the Division of Corporations fee schedule, revised August 1, 2026.",
  },
  {
    code: "DC", name: "District of Columbia", homepage: "https://dlcp.dc.gov/",
    formation: 99,
    periodic: { amount: 300, freq: "biennial", due: "Late fee $100 after April 1 of the year due" },
    fixedTax: null, firstYear: "partial", publication: { required: null },
    expedite: [
      { speed: "Same day", fee: 100 },
      { speed: "3 days", fee: 50 },
    ],
    sources: {
      formation: "https://dlcp.dc.gov/node/1621921",
      periodic: "https://dlcp.dc.gov/node/1621921",
      expedite: "https://dlcp.dc.gov/node/1621901",
    },
    confidence: "medium",
    note: "Expedite may be limited or unavailable for mailed filings.",
  },
  {
    code: "FL", name: "Florida", homepage: "https://dos.fl.gov/sunbiz/",
    formation: 125,
    periodic: { amount: 138.75, freq: "annual", due: "Annual report, January 1 – May 1; $400 late fee after May 1" },
    fixedTax: null, firstYear: null, publication: { required: null }, expedite: [],
    sources: {
      formation: "https://dos.fl.gov/sunbiz/forms/fees/llc-fees/",
      periodic: "https://dos.fl.gov/sunbiz/forms/fees/llc-fees/",
    },
    confidence: "high",
    note: "The $125 is the $100 filing fee plus the $25 registered-agent designation fee.",
  },
  {
    code: "GA", checked: "2026-12-07", name: "Georgia", homepage: "https://sos.ga.gov/",
    formation: 110,
    periodic: { amount: 60, freq: "annual", due: "Annual registration" },
    fixedTax: null, firstYear: null, publication: { required: null },
    expedite: [
      { speed: "Two business days", fee: 120 },
      { speed: "Same day", fee: 275 },
      { speed: "One hour", fee: 1200 },
    ],
    sources: {
      formation: "https://sos.ga.gov/how-to-guide/how-guide-register-domestic-entity",
      periodic: "https://sos.ga.gov/how-to-guide/how-file-annual-registration",
      expedite: "https://sos.ga.gov/how-to-guide/filing-fees-and-expedited-processing-document-filings",
    },
    confidence: "medium",
    note: "The $110 online filing fee is $100 plus a $10 service charge. The date the first annual registration falls due was not verified.",
  },
  {
    code: "HI", name: "Hawaii", homepage: "https://cca.hawaii.gov/breg/",
    formation: 50,
    periodic: { amount: null, freq: null },
    fixedTax: null, firstYear: null, publication: { required: null },
    expedite: [{ speed: "Expedited review", fee: 25 }],
    sources: {
      formation: "https://cca.hawaii.gov/breg/registration/dllc/",
      expedite: "https://cca.hawaii.gov/breg/registration/dllc/",
    },
    confidence: "medium",
    note: "A further $1 State Archives fee applies. The Business Registration Division notice says expedited handling is unavailable during its July 2026 portal transition. Annual report fee not yet verified.",
  },
  {
    code: "ID", checked: "2026-12-29", name: "Idaho", homepage: "https://sos.idaho.gov/",
    formation: 100,
    formationPaper: 120,
    periodic: { amount: null, freq: null },
    fixedTax: null,
    firstYear: null, publication: { required: null }, expedite: [],
    sources: {
      formation: "https://sos.idaho.gov/business-forms/",
    },
    confidence: "medium",
    note: "Certificate of Organization $100; $120 with manual processing (typed paper form). The annual report fee was not read on an official page.",
  },
  pending("IL", "Illinois", "https://www.ilsos.gov/departments/business_services/", "The state site blocked automated reading; fees not yet verified."),
  pending("IN", "Indiana", "https://www.in.gov/sos/business/"),
  {
    code: "IA", checked: "2026-12-29", name: "Iowa", homepage: "https://sos.iowa.gov/business-services",
    formation: 50,
    periodic: { amount: 30, freq: "biennial", due: "Between January 1 and April 1 of each odd-numbered year" },
    fixedTax: null,
    firstYear: null, publication: { required: null }, expedite: [],
    sources: {
      formation: "https://www.legis.iowa.gov/docs/code/489.122.pdf",
      periodic: "https://www.legis.iowa.gov/docs/iac/chapter/09-02-2026.721.40.pdf",
    },
    confidence: "medium",
    note: "Certificate of organization $50 (Iowa Code 489.122). Biennial report $30 filed online, $45 on paper (rule 721—40.7).",
  },
  {
    code: "KS", name: "Kansas", homepage: "https://www.sos.ks.gov/businesses/register-a-business.html",
    formation: 85, formationPaper: 90,
    periodic: { amount: null, freq: null, due: "Information report due April 15; fee not yet verified" },
    fixedTax: null, firstYear: null, publication: { required: null }, expedite: [],
    sources: {
      formation: "https://www.sos.ks.gov/forms/business_services/DL.pdf",
      periodic: "https://www.sos.ks.gov/businesses/information-reports.html",
    },
    confidence: "medium",
    note: "Articles of Organization: $85 online, $90 paper (form DL, rev. 2/27/26).",
  },
  {
    code: "KY", name: "Kentucky", homepage: "https://www.sos.ky.gov/bus/business-filings/",
    formation: 40,
    periodic: { amount: 15, freq: "annual", due: "June 30 each year after the year the entity is formed" },
    fixedTax: null, firstYear: "partial", publication: { required: null }, expedite: [],
    sources: {
      formation: "https://www.sos.ky.gov/bus/business-filings/Pages/Fees.aspx",
      periodic: "https://www.sos.ky.gov/bus/business-filings/Pages/Fees.aspx",
    },
    confidence: "medium",
  },
  {
    code: "LA", checked: "2026-12-29", name: "Louisiana", homepage: "https://www.sos.la.gov/",
    formation: 125,
    periodic: { amount: 35, freq: "annual" },
    fixedTax: null,
    firstYear: null, publication: { required: null }, expedite: [],
    sources: {
      formation: "https://static.sos.la.gov/shared/fee_changes_2026.pdf",
      periodic: "https://static.sos.la.gov/shared/fee_changes_2026.pdf",
    },
    confidence: "medium",
    note: "Secretary of State fee changes effective 10/1/26: articles of organization $125, annual report $35. Card payments carry an additional convenience fee.",
  },
  {
    code: "ME", checked: "2026-12-29", name: "Maine", homepage: "https://www.maine.gov/sos/cec/corp/",
    formation: 175,
    periodic: { amount: 85, freq: "annual", due: "By June 1" },
    fixedTax: null,
    firstYear: null, publication: { required: null }, expedite: [],
    sources: {
      formation: "https://legislature.maine.gov/statutes/31/title31sec1680.html",
      periodic: "https://legislature.maine.gov/statutes/31/title31sec1680.html",
    },
    confidence: "medium",
    note: "Certificate of formation $175, annual report $85 (31 M.R.S. §1680).",
  },
  {
    code: "MD", checked: "2026-12-29", name: "Maryland", homepage: "https://dat.maryland.gov/businesses/",
    formation: 100,
    periodic: { amount: 300, freq: "annual", due: "By April 15" },
    fixedTax: null,
    firstYear: null, publication: { required: null }, expedite: [],
    sources: {
      formation: "https://mgaleg.maryland.gov/mgawebsite/laws/StatuteText?article=gca&section=1-203",
      periodic: "https://mgaleg.maryland.gov/mgawebsite/laws/StatuteText?article=gca&section=1-203",
    },
    confidence: "medium",
    note: "Articles of organization $100 processing fee, annual report $300 (Corps. & Assns. §1-203). Expedited handling costs extra.",
  },
    {
    code: "MA", checked: "2026-11-30", name: "Massachusetts", homepage: "https://www.sec.state.ma.us/cor/",
    formation: 500,
    periodic: { amount: 500, freq: "annual" },
    fixedTax: null, firstYear: null, publication: { required: null }, expedite: [],
    sources: {
      formation: "https://www.sec.state.ma.us/divisions/corporations/general-information/corporations-filing-fees.htm",
      periodic: "https://www.sec.state.ma.us/divisions/corporations/general-information/corporations-filing-fees.htm",
    },
    confidence: "medium",
    note: "Limited Liability Companies: Certificate of Registration $500, Annual Report $500. The same page shows another annual-report row as '$500; $450 if filed electronically' without naming the entity — confirm the electronic discount for LLCs before relying.",
  },
  pending("MI", "Michigan", "https://www.michigan.gov/lara/bureau-list/cscl"),
    {
    code: "MN", checked: "2026-11-30", name: "Minnesota", homepage: "https://www.sos.mn.gov/business-liens/",
    formation: 155, formationPaper: 135,
    periodic: { amount: 0, freq: "annual", due: "Annual renewal is required but carries no fee" },
    fixedTax: null, firstYear: null, publication: { required: null }, expedite: [],
    sources: {
      formation: "https://sos.mn.gov/business-liens/business-filing-and-certification-fee-schedule/",
      periodic: "https://sos.mn.gov/business-liens/business-filing-and-certification-fee-schedule/",
    },
    confidence: "high",
    note: "Articles of Organization: $135 by mail, $155 online or in person (Chapter 322C).",
  },
  {
    code: "MS", checked: "2026-12-29", name: "Mississippi", homepage: "https://www.sos.ms.gov/business-services",
    formation: 50,
    periodic: { amount: 0, freq: "annual", due: "By April 15 (no fee for a domestic LLC)" },
    fixedTax: null,
    firstYear: null, publication: { required: null }, expedite: [],
    sources: {
      formation: "https://www.sos.ms.gov/content/documents/Business/Services%20&%20Fees%20Document.pdf",
      periodic: "https://www.sos.ms.gov/content/documents/Business/Services%20&%20Fees%20Document.pdf",
    },
    confidence: "medium",
    note: "Certificate of formation $50; the annual report of a Mississippi LLC has no fee.",
  },
  {
    code: "MO", name: "Missouri", homepage: "https://www.sos.mo.gov/business/corporations",
    formation: 50, formationPaper: 105,
    periodic: { amount: 0, freq: "none", due: "The fee schedule lists no annual report for LLCs" },
    fixedTax: null, firstYear: "no", publication: { required: null }, expedite: [],
    sources: {
      formation: "https://www.sos.mo.gov/CMSImages/Business/fees.pdf",
      periodic: "https://www.sos.mo.gov/CMSImages/Business/fees.pdf",
    },
    confidence: "medium",
    note: "Certificate of LLC: $50 online, $105 paper (Chapter 347 fees, schedule rev. 01/2025). 'No annual report' is read from the absence of an LLC report fee on that schedule.",
  },
  {
    code: "MT", checked: "2026-12-29", name: "Montana", homepage: "https://sosmt.gov/business/",
    formation: 35,
    periodic: { amount: 20, freq: "annual", due: "Between January 1 and April 15" },
    fixedTax: null,
    firstYear: null, publication: { required: null }, expedite: [],
    sources: {
      formation: "https://rules.mt.gov/browse/collections/aec52c46-128e-4279-9068-8af5d5432d74/policies/ac22d93f-ba57-4f55-b472-55c9da5854f8",
      periodic: "https://rules.mt.gov/browse/collections/aec52c46-128e-4279-9068-8af5d5432d74/policies/ac22d93f-ba57-4f55-b472-55c9da5854f8",
    },
    confidence: "medium",
    note: "ARM 44.5.115 (effective 11/11/2026): articles of organization $35; annual report $20 by April 15, $35 after. A separate rule (ARM 44.5.303) waives the on-time fee for reports filed January 1 – April 15, 2027.",
  },
  {
    code: "NE", checked: "2026-12-29", name: "Nebraska", homepage: "https://sos.nebraska.gov/business-services",
    formation: 100,
    formationPaper: 110,
    periodic: { amount: null, freq: null },
    fixedTax: null,
    firstYear: null, publication: { required: true, note: "Nebraska requires publishing a notice of organization (§21-193); the newspaper charge is separate." }, expedite: [],
    sources: {
      formation: "https://sos.nebraska.gov/sites/default/files/doc/business-services/Corporations/Forms/CertificateOfOrganization.pdf",
      publication: "https://sos.nebraska.gov/business-services/select-limited-liability-company-statutes",
    },
    confidence: "medium",
    note: "Certificate of organization $100 online, $110 in office. A biennial report is due in odd-numbered years; its current fee was not confirmed.",
  },
  {
    code: "NV", checked: "2026-12-29", name: "Nevada", homepage: "https://www.nvsos.gov/sos/businesses",
    formation: 425,
    periodic: { amount: 150, freq: "annual", due: "Annual list, before the renewal date" },
    fixedTax: { amount: 200, note: "State Business License, $200 every year." },
    firstYear: "no", publication: { required: null }, expedite: [],
    sources: {
      formation: "https://bizhub.nv.gov/cms-webhook-bff/uploads/bizhub/LLC_Formation_V4_1_9e5c396592.pdf",
      periodic: "https://bizhub.nv.gov/cms-webhook-bff/uploads/bizhub/Annual_List_and_State_Business_License_Non_Corps_Final_6904713d13.pdf",
      fixedTax: "https://bizhub.nv.gov/cms-webhook-bff/uploads/bizhub/Annual_List_and_State_Business_License_Non_Corps_Final_6904713d13.pdf",
    },
    confidence: "medium",
    note: "$425 at formation: articles $75 plus the initial list ($150) and State Business License ($200). Then $150 annual list and $200 license each year.",
  },
  pending("NH", "New Hampshire", "https://www.sos.nh.gov/corporations-division"),
  {
    code: "NJ", name: "New Jersey", homepage: "https://www.nj.gov/treasury/revenue/",
    formation: 100,
    periodic: { amount: 75, freq: "annual" },
    fixedTax: null, firstYear: null,
    publication: { required: false, note: "No publication requirement indicated on the pages read." },
    expedite: [
      { speed: "Over-the-counter, per filing", fee: 25 },
      { speed: "Same day (fax filing only)", fee: 50 },
      { speed: "2 hours", fee: 500 },
      { speed: "1 hour", fee: 1000 },
    ],
    sources: {
      formation: "https://www.nj.gov/treasury/revenue/fees.shtml",
      periodic: "https://www.nj.gov/treasury/revenue/fees.shtml",
      expedite: "https://www.nj.gov/treasury/revenue/fees.shtml",
    },
    confidence: "medium",
    note: "Fee schedule last updated 07/01/26. The state announced a new law reducing formation fees for certain businesses — verify before relying.",
  },
  pending("NM", "New Mexico", "https://www.sos.nm.gov/business-services/", "All filings are online-only; the fee schedule was not found on the pages read."),
  {
    code: "NY", name: "New York", homepage: "https://dos.ny.gov/",
    formation: 200,
    periodic: { amount: 9, freq: "biennial", due: "Biennial statement, in the month the Articles were filed, every two years" },
    fixedTax: { amount: null, note: "New York also charges an annual LLC filing fee by gross income (Dept. of Taxation) — not yet verified, NOT included." },
    firstYear: "no",
    publication: {
      required: true,
      note: "Publish in two newspapers for six consecutive weeks and file a Certificate of Publication ($50) within 120 days, or authority to do business is suspended. Newspaper cost is not published by the state and varies by county.",
    },
    expedite: [
      { speed: "24 hours", fee: 25 },
      { speed: "Same day", fee: 75 },
      { speed: "2 hours", fee: 150 },
    ],
    sources: {
      formation: "https://dos.ny.gov/articles-organization-domestic-limited-liability-company-0",
      periodic: "https://dos.ny.gov/articles-organization-domestic-limited-liability-company-0",
      expedite: "https://dos.ny.gov/fee-schedules",
      publication: "https://dos.ny.gov/articles-organization-domestic-limited-liability-company-0",
    },
    confidence: "high",
    note: "The state fee schedule page read is marked Rev. 3/16 — re-check before relying.",
  },
  {
    code: "NC", name: "North Carolina", homepage: "https://www.sosnc.gov/",
    formation: 125,
    periodic: { amount: 200, freq: "annual", due: "April 15 each year after the year of creation" },
    fixedTax: null, firstYear: "partial",
    publication: { required: false, note: "No publication requirement indicated on the pages read." },
    expedite: [
      { speed: "Within 24 hours", fee: 100 },
      { speed: "Same business day (received by noon ET)", fee: 200 },
    ],
    sources: {
      formation: "https://www.sosnc.gov/fees/by_title/_Business_Registration",
      periodic: "https://www.sosnc.gov/divisions/business_registration/annual_report_due_dates",
      expedite: "https://www.sosnc.gov/fees/by_title/_Business_Registration",
    },
    confidence: "high",
    note: "Online card payments add a $3 electronic filing fee.",
  },
  {
    code: "ND", name: "North Dakota", homepage: "https://sos.nd.gov/business",
    formation: 135,
    periodic: { amount: 50, freq: "annual", due: "November 15" },
    fixedTax: null, firstYear: null,
    publication: { required: false, note: "No publication requirement indicated on the pages read." },
    expedite: [],
    sources: {
      formation: "https://sos.nd.gov/business/business-services/business-structures/limited-liability-company-llc",
      periodic: "https://sos.nd.gov/business/business-services/business-structures/limited-liability-company-llc",
    },
    confidence: "high",
  },
  pending("OH", "Ohio", "https://www.ohiosos.gov/businesses/", "The fee schedule page was read but listed no fee amounts; not yet verified."),
  {
    code: "OK", name: "Oklahoma", homepage: "https://oklahoma.gov/sos/businesses.html",
    formation: 100,
    periodic: { amount: 25, freq: "annual", due: "On the formation anniversary; 60-day grace period" },
    fixedTax: { amount: null, note: "The fee table also lists a $40 Annual Agent Fee (18 OS 2055); when it applies is not verified, so it is NOT included." },
    firstYear: "partial",
    publication: { required: false, note: "No publication requirement indicated on the pages read." },
    expedite: [],
    sources: {
      formation: "https://oklahoma.gov/sos/businesses/business-services/fees.html",
      periodic: "https://oklahoma.gov/sos/businesses/business-services/fees.html",
    },
    confidence: "high",
    note: "Fee table last modified Oct 7, 2026; no expedite fee listed.",
  },
  {
    code: "OR", name: "Oregon", homepage: "https://sos.oregon.gov/business/",
    formation: 100,
    periodic: { amount: 100, freq: "annual" },
    fixedTax: null, firstYear: null, publication: { required: null }, expedite: [],
    sources: {
      formation: "https://sos.oregon.gov/business/Documents/business-registry-forms/br-fee-schedule.pdf",
      periodic: "https://sos.oregon.gov/business/Documents/business-registry-forms/br-fee-schedule.pdf",
    },
    confidence: "medium",
    note: "The fee schedule PDF is marked revision 07/13 — re-check against the current fee page before relying.",
  },
  {
    code: "PA", name: "Pennsylvania", homepage: "https://www.pa.gov/en/agencies/dos/programs/business",
    formation: 125,
    periodic: { amount: 7, freq: "annual", due: "January 1 – September 30, starting the year after formation" },
    fixedTax: null, firstYear: "partial",
    publication: { required: false, note: "No publication requirement indicated on the pages read." },
    expedite: [
      { speed: "Same day (received before 10:00 a.m.)", fee: 100 },
      { speed: "3 hours (received before 2:00 p.m.)", fee: 300 },
      { speed: "1 hour (received before 4:00 p.m.)", fee: 1000 },
    ],
    sources: {
      formation: "https://www.pa.gov/en/agencies/dos/programs/business/fees-and-payments.html",
      periodic: "https://www.pa.gov/en/agencies/dos/programs/business/types-of-filings-and-registrations/annual-reports.html",
      expedite: "https://www.pa.gov/en/agencies/dos/programs/business/fees-and-payments.html",
    },
    confidence: "high",
    note: "Expedite applies to filings, not to annual reports.",
  },
  {
    code: "RI", name: "Rhode Island", homepage: "https://www.sos.ri.gov/divisions/business-services",
    formation: 150,
    periodic: { amount: 50, freq: "annual", due: "February 1 – May 1; online filing adds $3" },
    fixedTax: { amount: null, note: "The state page cites a $400 minimum tax for incorporated businesses; whether it applies to LLCs is not verified, so it is NOT included." },
    firstYear: "partial",
    publication: { required: false, note: "No publication requirement indicated on the pages read." },
    expedite: [],
    sources: {
      formation: "https://www.sos.ri.gov/divisions/business-services/ri-business/start-your-rhode-island-business",
      periodic: "https://www.sos.ri.gov/divisions/business-services/ri-business/file-your-annual-report",
    },
    confidence: "medium",
  },
  {
    code: "SC", checked: "2026-12-29", name: "South Carolina", homepage: "https://sos.sc.gov/business-filings",
    formation: 110,
    periodic: { amount: 0, freq: "none", due: "No annual report for an LLC not taxed as a corporation" },
    fixedTax: null,
    firstYear: null, publication: { required: null }, expedite: [],
    sources: {
      formation: "https://www.scstatehouse.gov/code/t33c044.php",
      periodic: "https://dor.sc.gov/business-income-taxes/corporate/corporate-faqs",
    },
    confidence: "medium",
    note: "Articles of organization $110 (S.C. Code 33-44-1204). An LLC taxed as a corporation files annual reports and pays a license fee with the Department of Revenue — not modelled.",
  },
  {
    code: "SD", name: "South Dakota", homepage: "https://sdsos.gov/business-services/",
    formation: 150, formationPaper: 165,
    periodic: { amount: 55, freq: "annual", due: "Due date available through the state's search tool; frequency inferred from the 'Annual Report' name" },
    fixedTax: null, firstYear: null, publication: { required: null },
    expedite: [{ speed: "Expedited (faster than normal course of business)", fee: 50 }],
    sources: {
      formation: "https://sdsos.gov/general-information/filing-fees.aspx",
      periodic: "https://sdsos.gov/general-information/filing-fees.aspx",
      expedite: "https://sdsos.gov/general-information/filing-fees.aspx",
    },
    confidence: "medium",
    note: "The fee page header reads 'Effective July 1, 2016' and the late-fee amounts are stated inconsistently — re-check before relying. Paper: $165 formation, $70 annual report.",
  },
    {
    code: "TN", checked: "2026-11-30", name: "Tennessee", homepage: "https://sos.tn.gov/businesses",
    formation: 300,
    periodic: { amount: null, freq: null },
    fixedTax: { amount: null, note: "Tennessee annual report fee and the franchise & excise tax are not yet verified." },
    firstYear: null, publication: { required: null }, expedite: [],
    sources: { formation: "https://sos.tn.gov/businesses/services/business-forms-fees" },
    confidence: "low",
    note: "The forms-and-fees page lists the LLC Articles of Organization (SS-4270) as '$300*'. The meaning of the asterisk (the fee may scale with the number of members) was not read, so treat $300 as a minimum.",
  },
  {
    code: "TX", checked: "2026-11-30", name: "Texas", homepage: "https://www.sos.texas.gov/",
    formation: 300,
    periodic: { amount: 0, freq: "none", due: "No Secretary of State annual report found; the annual franchise tax report is filed with the Comptroller" },
    fixedTax: { amount: 0, note: "Texas franchise tax is $0 below the no-tax-due threshold of $2,650,000 annualized total revenue (Comptroller, report years 2024 and later); above it a revenue-based tax applies, which this calculator does not model. A franchise-tax report / Public Information Report is still filed — its details are not verified here." },
    firstYear: null, publication: { required: null }, expedite: [],
    sources: {
      formation: "https://www.sos.texas.gov/business/form-205-instructions",
      periodic: "https://comptroller.texas.gov/taxes/franchise/",
      fixedTax: "https://comptroller.texas.gov/taxes/franchise/",
    },
    confidence: "medium",
    note: "Form 205 instructions (rev. 09/26): $300 filing fee; online card payment adds $0.25 plus 2.25%. The SOS site moved to sos.texas.gov; source link updated and re-read 28 Dec 2026.",
  },
  pending("UT", "Utah", "https://corporations.utah.gov/"),
  {
    code: "VT", checked: "2026-12-29", name: "Vermont", homepage: "https://sos.vermont.gov/corporations/",
    formation: 155,
    periodic: { amount: 45, freq: "annual", due: "Within three months after the fiscal year ends" },
    fixedTax: { amount: null, note: "Vermont charges a $250 annual tax on entities taxed as partnerships (32 V.S.A. §5921); whether a single-member LLC owes it was not confirmed, so it is not added." },
    firstYear: null, publication: { required: null }, expedite: [],
    sources: {
      formation: "https://legislature.vermont.gov/statutes/section/11/025/04012",
      periodic: "https://legislature.vermont.gov/statutes/section/11/025/04012",
      fixedTax: "https://legislature.vermont.gov/statutes/section/32/151/05921",
    },
    confidence: "medium",
    note: "Articles of organization $155, annual report $45 (11 V.S.A. §4012).",
  },
  {
    code: "VA", checked: "2026-12-29", name: "Virginia", homepage: "https://www.scc.virginia.gov/businesses/",
    formation: 100,
    periodic: { amount: 50, freq: "annual", due: "By the last day of the anniversary month" },
    fixedTax: null,
    firstYear: null, publication: { required: null }, expedite: [],
    sources: {
      formation: "https://law.lis.virginia.gov/vacode/title13.1/chapter12/section13.1-1005/",
      periodic: "https://law.lis.virginia.gov/vacode/title13.1/chapter12/section13.1-1062/",
    },
    confidence: "medium",
    note: "Articles of organization $100 and a $50 annual registration fee (Code of Virginia §13.1-1005, §13.1-1062).",
  },
  {
    code: "WA", checked: "2026-12-07", name: "Washington", homepage: "https://www.sos.wa.gov/corporations-charities",
    formation: 180,
    periodic: { amount: 70, freq: "annual", due: "Annual report by the last day of the month in which the LLC was formed" },
    fixedTax: null, firstYear: "partial", publication: { required: null },
    expedite: [
      { speed: "Expedited (about 3 working days)", fee: 100 },
      { speed: "Same day", fee: 150 },
    ],
    sources: {
      formation: "https://www.sos.wa.gov/corporations-charities/business-entities/business-entities-filings-forms-information",
      periodic: "https://www.sos.wa.gov/corporations-charities/business-entities/business-entities-filings-forms-information",
      expedite: "https://www.sos.wa.gov/corporations-charities/business-entities/business-entities-filings-forms-information",
    },
    confidence: "medium",
    note: "An initial report is due within 120 days: free if filed with the formation document, $10 if filed separately later. Washington business taxes are not included.",
  },
  {
    code: "WV", checked: "2026-12-29", name: "West Virginia", homepage: "https://sos.wv.gov/business/",
    formation: 100,
    periodic: { amount: 25, freq: "annual", due: "By June 30" },
    fixedTax: null,
    firstYear: null, publication: { required: null }, expedite: [],
    sources: {
      formation: "https://sos.wv.gov/register-new-wv-business",
      periodic: "https://www.wvlegislature.gov/Bill_Text_HTML/2024_SESSIONS/RS/bills/sb142%20enr.pdf",
    },
    confidence: "medium",
    note: "LLC filing $100 (online filings add a $1 processing fee); annual report fee $25.",
  },
  {
    code: "WI", checked: "2026-12-29", name: "Wisconsin", homepage: "https://dfi.wi.gov/Pages/BusinessServices/default.aspx",
    formation: 130,
    formationPaper: 170,
    periodic: { amount: 25, freq: "annual", due: "In the calendar quarter of the anniversary" },
    fixedTax: null,
    firstYear: null, publication: { required: null }, expedite: [],
    sources: {
      formation: "https://dfi.wi.gov/Pages/BusinessServices/BusinessEntities/Fees.aspx",
      periodic: "https://dfi.wi.gov/Documents/BusinessServices/BusinessEntities/Forms/CORP5i.pdf",
    },
    confidence: "medium",
    note: "Articles of organization $130 online, $170 on paper; annual report $25 (paper filing costs more).",
  },
  {
    code: "WY", checked: "2026-12-29", name: "Wyoming", homepage: "https://sos.wyo.gov/Business/Default.aspx",
    formation: 100,
    periodic: { amount: 60, freq: "annual", due: "By the first day of the month of organization" },
    fixedTax: null,
    firstYear: null, publication: { required: null }, expedite: [],
    sources: {
      formation: "https://wyoleg.gov/statutes/compress/title17.pdf",
      periodic: "https://wyoleg.gov/statutes/compress/title17.pdf",
    },
    confidence: "medium",
    note: "Articles of organization $100. The annual report license tax is $60 or $.0002 per dollar of assets located and employed in Wyoming, whichever is greater (W.S. 17-29-209); the calculator shows the $60 minimum.",
  },
];

/** Which fields are known for a state — drives the "verified / partial / pending" badge. */
export function stateCoverage(s: LlcState): "verified" | "partial" | "pending" {
  const hasFormation = s.formation !== null;
  const hasPeriodic = s.periodic.amount !== null && s.periodic.freq !== null;
  // A known-but-unverified fixed tax (CA, NY, …) keeps the state at "partial":
  // showing "verified" there would overstate what we actually checked.
  const fixedOk = s.fixedTax === null || s.fixedTax.amount !== null;
  if (hasFormation && hasPeriodic && fixedOk) return "verified";
  if (hasFormation || s.expedite.length > 0) return "partial";
  return "pending";
}

export function checkedOn(s: LlcState): string {
  return s.checked ?? LLC_DATA_CHECKED;
}

export function getLlcState(code: string): LlcState | undefined {
  return LLC_STATES.find((s) => s.code === code.toUpperCase());
}
