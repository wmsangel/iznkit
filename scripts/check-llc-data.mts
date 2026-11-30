// Self-checking validation of the LLC cost dataset (F4). Run:
//   source ~/.nvm/nvm.sh && nvm use 22 && node --import ./scripts/register-ts.mjs --experimental-strip-types --no-warnings scripts/check-llc-data.mts
import { LLC_STATES, LLC_DATA_CHECKED, stateCoverage } from "../src/lib/llc/states";
import { computeLlcCost } from "../src/lib/llc/cost";

let fails = 0;
const fail = (m: string) => { fails++; console.error("FAIL:", m); };
const eq = (name: string, got: unknown, want: unknown) => {
  if (JSON.stringify(got) !== JSON.stringify(want)) fail(`${name}: got ${JSON.stringify(got)} want ${JSON.stringify(want)}`);
};

// 1) 50 states + DC, unique codes
eq("count", LLC_STATES.length, 51);
eq("unique codes", new Set(LLC_STATES.map((s) => s.code)).size, 51);
if (!/^\d{4}-\d{2}-\d{2}$/.test(LLC_DATA_CHECKED)) fail("LLC_DATA_CHECKED must be ISO date");

for (const s of LLC_STATES) {
  const urls = Object.values(s.sources).filter(Boolean) as string[];
  for (const u of [...urls, s.homepage]) if (!u.startsWith("https://")) fail(`${s.code}: non-https url ${u}`);
  if (s.checked !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(s.checked)) fail(`${s.code}: bad checked date`);
  // 2) every number needs an official source
  if (s.formation !== null && !s.sources.formation) fail(`${s.code}: formation fee without source`);
  if (s.periodic.amount !== null && s.periodic.freq !== "none" && !s.sources.periodic) fail(`${s.code}: periodic fee without source`);
  if (s.periodic.freq === "none" && !s.sources.periodic) fail(`${s.code}: 'no periodic report' claim without source`);
  if (s.fixedTax && s.fixedTax.amount !== null && !(s.sources.fixedTax ?? s.sources.periodic)) fail(`${s.code}: fixed tax without source`);
  if (s.expedite.length > 0 && !s.sources.expedite) fail(`${s.code}: expedite fees without source`);
  if (s.publication.required === true && !s.sources.publication) fail(`${s.code}: publication claim without source`);
  // 3) no negative / NaN amounts
  const nums = [s.formation, s.formationPaper, s.periodic.amount, s.fixedTax?.amount, ...s.expedite.map((e) => e.fee)];
  for (const n of nums) if (n !== null && n !== undefined && !(Number.isFinite(n) && n >= 0)) fail(`${s.code}: bad number ${n}`);
  // 4) pending states hold no numbers
  if (stateCoverage(s) === "pending" && nums.some((n) => n !== null && n !== undefined)) fail(`${s.code}: pending state has numbers`);
}

// 5) cost model spot checks
const de = computeLlcCost({ stateCode: "DE" })!;
eq("DE firstYear", de.firstYear, 110);
eq("DE yearly (tax 400)", de.yearlyAfter, 400);
eq("DE maybe-first (tax may fall in yr1)", de.maybeFirstYear, 400);
const fl = computeLlcCost({ stateCode: "FL", registeredAgentPerYear: 100 })!;
eq("FL firstYear (125+RA)", fl.firstYear, 225);
eq("FL yearly (138.75+RA)", fl.yearlyAfter, 238.75);
const ny = computeLlcCost({ stateCode: "NY", publicationCost: 1200, expedite: "24 hours" })!;
eq("NY firstYear (200+25+pub1200)", ny.firstYear, 1425);
eq("NY biennial averaged", ny.yearlyAfter, 4.5);
if (ny.complete) fail("NY must be incomplete (fixed tax unverified)");
const mo = computeLlcCost({ stateCode: "MO", paper: true })!;
eq("MO paper", mo.firstYear, 105);
eq("MO yearly none", mo.yearlyAfter, 0);
const ca = computeLlcCost({ stateCode: "CA" })!;
eq("CA first year = 70 + SOI 20 + annual tax 800", ca.firstYear, 890);
eq("CA yearly = SOI/2 + 800", ca.yearlyAfter, 810);
const tx = computeLlcCost({ stateCode: "TX" })!;
eq("TX first year (formation only)", tx.firstYear, 300);
eq("TX yearly (below franchise threshold)", tx.yearlyAfter, 0);
const mn = computeLlcCost({ stateCode: "MN", paper: true })!;
eq("MN paper formation", mn.firstYear, 135);
const ma = computeLlcCost({ stateCode: "MA" })!;
eq("MA formation + yearly", [ma.firstYear, ma.yearlyAfter], [500, 500]);
const ak = computeLlcCost({ stateCode: "AK" })!;
if (ak.complete || ak.missing.length < 2) fail("pending state must report missing data");
if (computeLlcCost({ stateCode: "ZZ" }) !== null) fail("unknown state must return null");

const cov = { verified: 0, partial: 0, pending: 0 };
for (const s of LLC_STATES) cov[stateCoverage(s)]++;
console.log("coverage:", cov, "checked", LLC_DATA_CHECKED);
if (fails) { console.error(`${fails} check(s) failed`); process.exit(1); }
console.log("OK: llc data checks passed");
