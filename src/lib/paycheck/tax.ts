/**
 * 2027 U.S. paycheck tax constants.
 * Federal brackets and the standard deduction are the tax-year 2027 rate
 * tables in Revenue Procedure 2026-35. They match the income-tax side of
 * IRS Publication 15-T (2027) withholding for a Form W-4 with Step 2 unchecked.
 * Social Security wage base: $192,300 (employee OASDI 6.2%).
 * State figures are simplified estimates — not 2027 withholding tables.
 */

export type FilingStatus = "single" | "mfj" | "mfs" | "hoh";

export type Bracket = readonly [floor: number, rate: number];

export const STANDARD_DEDUCTION: Record<FilingStatus, number> = {
  single: 16_600,
  mfs: 16_600,
  mfj: 33_200,
  hoh: 24_925,
};

/** Lower bounds of each marginal rate, from Rev. Proc. 2026-35. */
export const FEDERAL_BRACKETS: Record<FilingStatus, readonly Bracket[]> = {
  single: [
    [0, 0.1],
    [12_800, 0.12],
    [52_025, 0.22],
    [109_125, 0.24],
    [208_325, 0.32],
    [264_550, 0.35],
    [661_375, 0.37],
  ],
  mfs: [
    [0, 0.1],
    [12_800, 0.12],
    [52_025, 0.22],
    [109_125, 0.24],
    [208_325, 0.32],
    [264_550, 0.35],
    [396_825, 0.37],
  ],
  mfj: [
    [0, 0.1],
    [25_600, 0.12],
    [104_050, 0.22],
    [218_250, 0.24],
    [416_650, 0.32],
    [529_100, 0.35],
    [793_650, 0.37],
  ],
  hoh: [
    [0, 0.1],
    [18_250, 0.12],
    [69_650, 0.22],
    [109_100, 0.24],
    [208_300, 0.32],
    [264_550, 0.35],
    [661_350, 0.37],
  ],
};

export const SOCIAL_SECURITY_RATE = 0.062;
export const SOCIAL_SECURITY_WAGE_BASE = 192_300;
export const MEDICARE_RATE = 0.0145;
export const ADDITIONAL_MEDICARE_RATE = 0.009;

/** Additional Medicare tax owed above these wages (not the employer's $200k withholding trigger). */
export const ADDITIONAL_MEDICARE_THRESHOLD: Record<FilingStatus, number> = {
  single: 200_000,
  hoh: 200_000,
  mfj: 250_000,
  mfs: 125_000,
};

/** Qualified overtime premium deduction. The half of time-and-a-half only. Still in effect for 2027. */
export const OVERTIME_DEDUCTION_CAP: Record<FilingStatus, number> = {
  single: 12_500,
  mfs: 12_500,
  hoh: 12_500,
  mfj: 25_000,
};

export const OVERTIME_DEDUCTION_PHASEOUT: Record<FilingStatus, number> = {
  single: 150_000,
  mfs: 150_000,
  hoh: 150_000,
  mfj: 300_000,
};

/**
 * Deduction for the FLSA premium (the "half" in time-and-a-half) under IRC §225.
 * Capped, then reduced by $100 for each full $1,000 of MAGI over the threshold.
 * Married filing separately cannot claim it. It lowers federal income tax only.
 * Social Security, Medicare, and this estimate's state tax still apply.
 */
export function qualifiedOvertimeDeduction(annualPremium: number, magi: number, filing: FilingStatus): number {
  if (filing === "mfs") return 0;
  const base = Math.min(OVERTIME_DEDUCTION_CAP[filing], Math.max(0, annualPremium));
  const steps = Math.floor(Math.max(0, magi - OVERTIME_DEDUCTION_PHASEOUT[filing]) / 1_000);
  return Math.max(0, base - steps * 100);
}

export type StateKind = "none" | "flat" | "graduated";

export type StateRule = {
  id: string;
  name: string;
  kind: StateKind;
  /** Flat rate, or ignored for graduated / none. */
  rate: number;
  /** Single-filer deduction. Doubled for married filing jointly. */
  deduction: number;
  /** Bottom of the published range. Marginal rate starts here. */
  low: number;
  /** Rate a typical full-time worker approaches — not the millionaire bracket. */
  high: number;
  /** Taxable income over which the marginal rate rises from `low` to `high`. */
  span: number;
  /** Traditional 401(k) deferrals reduce this state's wage base. Pennsylvania does not. */
  retirementDeductible: boolean;
};

const g = (
  id: string,
  name: string,
  low: number,
  high: number,
  span: number,
  deduction: number,
): StateRule => ({
  id,
  name,
  kind: "graduated",
  rate: high,
  deduction,
  low,
  high,
  span,
  retirementDeductible: true,
});

const f = (id: string, name: string, rate: number, deduction = 0): StateRule => ({
  id,
  name,
  kind: "flat",
  rate,
  deduction,
  low: rate,
  high: rate,
  span: 1,
  retirementDeductible: true,
});

const none = (id: string, name: string): StateRule => ({
  id,
  name,
  kind: "none",
  rate: 0,
  deduction: 0,
  low: 0,
  high: 0,
  span: 1,
  retirementDeductible: true,
});

export const STATES: readonly StateRule[] = [
  g("AL", "Alabama", 0.02, 0.05, 8_000, 3_000),
  none("AK", "Alaska"),
  f("AZ", "Arizona", 0.025, 16_100),
  g("AR", "Arkansas", 0, 0.037, 50_000, 2_470),
  g("CA", "California", 0.01, 0.093, 80_000, 5_900),
  f("CO", "Colorado", 0.044, 16_100),
  g("CT", "Connecticut", 0.02, 0.0699, 150_000, 0),
  g("DE", "Delaware", 0, 0.066, 80_000, 3_250),
  g("DC", "District of Columbia", 0.04, 0.085, 150_000, 15_000),
  none("FL", "Florida"),
  f("GA", "Georgia", 0.0499, 15_000),
  g("HI", "Hawaii", 0.014, 0.088, 120_000, 8_000),
  f("ID", "Idaho", 0.053, 16_100),
  f("IL", "Illinois", 0.0495, 0),
  f("IN", "Indiana", 0.0295, 0),
  f("IA", "Iowa", 0.038, 16_100),
  g("KS", "Kansas", 0.052, 0.0558, 40_000, 3_605),
  f("KY", "Kentucky", 0.035, 3_360),
  f("LA", "Louisiana", 0.03, 12_875),
  g("ME", "Maine", 0.058, 0.0715, 120_000, 15_700),
  g("MD", "Maryland", 0.02, 0.055, 150_000, 3_400),
  f("MA", "Massachusetts", 0.05, 0),
  f("MI", "Michigan", 0.0425, 0),
  g("MN", "Minnesota", 0.0535, 0.0785, 180_000, 15_300),
  f("MS", "Mississippi", 0.04, 2_300),
  g("MO", "Missouri", 0, 0.047, 10_000, 16_100),
  g("MT", "Montana", 0.047, 0.0565, 40_000, 16_100),
  g("NE", "Nebraska", 0.0246, 0.0455, 80_000, 8_850),
  none("NV", "Nevada"),
  none("NH", "New Hampshire"),
  g("NJ", "New Jersey", 0.014, 0.0637, 150_000, 0),
  g("NM", "New Mexico", 0.015, 0.049, 100_000, 16_100),
  g("NY", "New York", 0.039, 0.0685, 140_000, 8_000),
  f("NC", "North Carolina", 0.0399, 12_750),
  g("ND", "North Dakota", 0, 0.025, 150_000, 16_100),
  f("OH", "Ohio", 0.0275, 0),
  g("OK", "Oklahoma", 0, 0.045, 20_000, 6_350),
  g("OR", "Oregon", 0.0475, 0.088, 150_000, 2_910),
  {
    ...f("PA", "Pennsylvania", 0.0307, 0),
    retirementDeductible: false,
  },
  g("RI", "Rhode Island", 0.0375, 0.0599, 150_000, 11_200),
  g("SC", "South Carolina", 0.0199, 0.0521, 20_000, 15_000),
  none("SD", "South Dakota"),
  none("TN", "Tennessee"),
  none("TX", "Texas"),
  f("UT", "Utah", 0.0445, 0),
  g("VT", "Vermont", 0.0335, 0.066, 150_000, 7_850),
  g("VA", "Virginia", 0.02, 0.0575, 20_000, 8_750),
  none("WA", "Washington"),
  g("WV", "West Virginia", 0.0211, 0.0458, 50_000, 0),
  g("WI", "Wisconsin", 0.035, 0.053, 40_000, 13_960),
  none("WY", "Wyoming"),
];

const STATE_BY_ID = new Map(STATES.map((state) => [state.id, state]));

export function getState(id: string): StateRule {
  return STATE_BY_ID.get(id) ?? STATE_BY_ID.get("PA")!;
}

export function statesAlphabetical(): StateRule[] {
  return [...STATES].sort((a, b) => a.name.localeCompare(b.name));
}

export function taxFromBrackets(taxable: number, brackets: readonly Bracket[]): number {
  if (taxable <= 0) return 0;
  let tax = 0;
  for (let i = 0; i < brackets.length; i++) {
    const floor = brackets[i][0];
    const rate = brackets[i][1];
    const ceiling = i + 1 < brackets.length ? brackets[i + 1][0] : Number.POSITIVE_INFINITY;
    if (taxable <= floor) break;
    tax += (Math.min(taxable, ceiling) - floor) * rate;
  }
  return tax;
}

/** Rate that applies to the last dollar of taxable income. Zero when nothing is taxable. */
export function marginalRate(taxable: number, brackets: readonly Bracket[]): number {
  if (taxable <= 0) return 0;
  let rate = brackets[0][1];
  for (let i = 1; i < brackets.length; i++) {
    if (taxable > brackets[i][0]) rate = brackets[i][1];
  }
  return rate;
}

export function federalIncomeTax(taxableWages: number, filing: FilingStatus): number {
  const taxable = Math.max(0, taxableWages - STANDARD_DEDUCTION[filing]);
  return taxFromBrackets(taxable, FEDERAL_BRACKETS[filing]);
}

export function federalMarginalRate(taxableWages: number, filing: FilingStatus): number {
  const taxable = Math.max(0, taxableWages - STANDARD_DEDUCTION[filing]);
  return marginalRate(taxable, FEDERAL_BRACKETS[filing]);
}

function filingScale(filing: FilingStatus): number {
  return filing === "mfj" ? 2 : 1;
}

/** State income tax on `wages` (already reduced for deductible pre-tax items). */
export function stateIncomeTax(wages: number, filing: FilingStatus, state: StateRule, overrideRate: number | null): number {
  const base = Math.max(0, wages);
  if (overrideRate != null) return base * overrideRate;
  if (state.kind === "none") return 0;
  const scale = filingScale(filing);
  const deduction = state.deduction * scale;
  const taxable = Math.max(0, base - deduction);
  if (state.kind === "flat") return taxable * state.rate;
  const span = Math.max(1, state.span * scale);
  const rise = Math.max(0, state.high - state.low);
  if (taxable <= span) {
    return state.low * taxable + (rise * taxable * taxable) / (2 * span);
  }
  const atSpan = state.low * span + (rise * span) / 2;
  return atSpan + state.high * (taxable - span);
}
