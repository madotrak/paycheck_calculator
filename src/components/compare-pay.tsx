import { useMemo, useState, type ReactNode } from "react";
import { ArrowLeftRight, ChevronDown } from "lucide-react";
import {
  calculatePaycheck,
  compareTakeHome,
  formatMoney,
  FREQUENCY,
  type PayFrequency,
  type PayResult,
} from "@/lib/paycheck/calculate";
import { type FilingStatus, type StateRule } from "@/lib/paycheck/tax";

const FIELD =
  "h-11 w-full rounded-lg border border-line bg-paper px-3 text-base text-ink outline-none tabular-nums focus-visible:ring-2 focus-visible:ring-accent/30";

const FILING: { id: FilingStatus; label: string }[] = [
  { id: "single", label: "Single" },
  { id: "mfj", label: "Married filing jointly" },
  { id: "mfs", label: "Married filing separately" },
  { id: "hoh", label: "Head of household" },
];

const FREQUENCIES = Object.keys(FREQUENCY) as PayFrequency[];

type OfferValues = {
  name: string;
  hourly: string;
  regularHours: string;
  overtimeHours: string;
  overtimeMultiplier: string;
  frequency: PayFrequency;
  stateId: string;
  retirementPct: string;
  health: string;
};

const OFFER_A: OfferValues = {
  name: "Job A",
  hourly: "20",
  regularHours: "40",
  overtimeHours: "0",
  overtimeMultiplier: "1.5",
  frequency: "weekly",
  stateId: "PA",
  retirementPct: "",
  health: "",
};

const OFFER_B: OfferValues = { ...OFFER_A, name: "Job B", hourly: "24" };

const wholeMoney = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function parseAmount(value: string): number {
  const cleaned = value.replace(/[^0-9.-]/g, "");
  if (cleaned === "" || cleaned === "-" || cleaned === ".") return 0;
  const number = Number(cleaned);
  return Number.isFinite(number) ? number : 0;
}

function formatAhead(value: number): string {
  return `+${wholeMoney.format(Math.abs(Math.round(value)))}`;
}

function offerResult(offer: OfferValues, filing: FilingStatus): PayResult {
  return calculatePaycheck({
    hourly: parseAmount(offer.hourly),
    regularHours: parseAmount(offer.regularHours),
    overtimeHours: parseAmount(offer.overtimeHours),
    overtimeMultiplier: offer.overtimeMultiplier.trim() === "" ? 1.5 : parseAmount(offer.overtimeMultiplier),
    frequency: offer.frequency,
    filing,
    stateId: offer.stateId,
    stateOverrideRate: null,
    retirementRate: parseAmount(offer.retirementPct) / 100,
    healthPerCheck: parseAmount(offer.health),
    localRate: 0,
    extraFederalPerCheck: 0,
    postTaxPerCheck: 0,
  });
}

export function ComparePromo({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="flex w-full flex-col gap-3 rounded-3xl border border-line bg-card p-4 text-left focus-visible:ring-2 focus-visible:ring-accent/30"
    >
      <span className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-base font-semibold text-ink">
          <ArrowLeftRight className="size-5" aria-hidden="true" />
          Compare pay
        </span>
        <span className="rounded-full bg-inset px-2.5 py-1 text-xs font-semibold text-muted">New feature</span>
      </span>
      <span className="max-w-prose text-sm font-normal text-muted">
        Compare two jobs, hourly rates, or overtime scenarios to see which puts more money in your pocket.
      </span>
      <span className="compare-cta text-sm">Compare two paychecks →</span>
    </button>
  );
}

export function CompareMode({ states, onBack }: { states: StateRule[]; onBack: () => void }) {
  const [filing, setFiling] = useState<FilingStatus>("single");
  const [offerA, setOfferA] = useState<OfferValues>(OFFER_A);
  const [offerB, setOfferB] = useState<OfferValues>(OFFER_B);
  const resultA = useMemo(() => offerResult(offerA, filing), [offerA, filing]);
  const resultB = useMemo(() => offerResult(offerB, filing), [offerB, filing]);
  const gap = useMemo(() => compareTakeHome(resultA, resultB), [resultA, resultB]);
  const nameA = offerA.name.trim() || "Job A";
  const nameB = offerB.name.trim() || "Job B";
  const winnerName = gap.winner === "a" ? nameA : nameB;
  const headline = gap.winner === "tie" ? "These pay about the same" : `${winnerName} pays more`;
  const weekLabel = gap.winner === "tie" ? "$0/week" : `${formatAhead(gap.weekly)}/week`;

  return (
    <>
      <div className="flex flex-col gap-4">
        <button
          type="button"
          className="h-11 self-start text-sm font-medium text-muted underline decoration-line underline-offset-2"
          onClick={onBack}
        >
          Back to calculator
        </button>
        <header>
          <p className="text-sm font-medium text-muted">Two offers</p>
          <h2 className="font-display text-title font-semibold tracking-tight">Compare pay</h2>
        </header>
        <Field label="Filing status" htmlFor="compare-filing">
          <Select id="compare-filing" value={filing} onChange={(value) => setFiling(value as FilingStatus)}>
            {FILING.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </Select>
        </Field>
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <OfferCard title="Job A" values={offerA} states={states} onChange={setOfferA} />
          <OfferCard title="Job B" values={offerB} states={states} onChange={setOfferB} />
        </div>
        <section className="flex flex-col rounded-3xl border border-line bg-card p-4 lg:p-6" aria-live="polite">
          <h2 className="text-sm font-medium text-muted">Comparison results</h2>
          <p className={`mt-3 text-sm font-bold tracking-wide uppercase ${gap.winner === "tie" ? "text-ink" : "takehome"}`}>
            {headline}
          </p>
          <p className={`font-display text-display font-bold leading-none tracking-tight tabular-nums ${gap.winner === "tie" ? "text-ink" : "takehome"}`}>
            {weekLabel}
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <SidePay name={nameA} result={resultA} />
            <SidePay name={nameB} result={resultB} />
          </div>
          <div className="mt-4 border-t border-line">
            <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
              <span>Monthly difference</span>
              <span className="font-semibold tabular-nums">{gap.winner === "tie" ? "$0" : formatAhead(gap.monthly)}</span>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
              <span>Annual difference</span>
              <span className="font-semibold tabular-nums">{gap.winner === "tie" ? "$0" : formatAhead(gap.annual)}</span>
            </div>
          </div>
          <p className="mt-3 text-sm text-faint">
            Estimated take-home after 2027 federal and payroll taxes, plus a simplified state estimate. Weekly and monthly figures split the yearly gap evenly.
            Not a pay stub and not a job offer.
          </p>
        </section>
      </div>
      <div className="pay-dock fixed inset-x-0 bottom-0 z-10 border-t border-line bg-card px-4 pt-3 lg:hidden">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-muted">{gap.winner === "tie" ? "About the same" : `${winnerName} pays more`}</p>
            <p className="takehome font-display text-2xl font-bold tabular-nums tracking-tight">{weekLabel}</p>
          </div>
        </div>
      </div>
    </>
  );
}

function SidePay({ name, result }: { name: string; result: PayResult }) {
  return (
    <div className="rounded-2xl bg-inset px-3 py-2">
      <p className="text-xs font-medium text-muted">{name}</p>
      <p className="font-semibold tabular-nums">{result.empty ? "$0.00" : formatMoney(result.takeHomePerCheck)}</p>
      <p className="text-xs text-faint tabular-nums">
        {result.empty ? "Add hours" : `${formatMoney(result.takeHomeAnnual)} a year · ${result.checkLabel}`}
      </p>
    </div>
  );
}

function OfferCard({
  title,
  values,
  states,
  onChange,
}: {
  title: string;
  values: OfferValues;
  states: StateRule[];
  onChange: (next: OfferValues) => void;
}) {
  const set = (patch: Partial<OfferValues>) => onChange({ ...values, ...patch });
  const id = title.replace(/\s+/g, "-").toLowerCase();
  return (
    <div className="flex flex-col gap-3 rounded-3xl border border-line bg-card p-4">
      <h3 className="font-display text-xl font-semibold tracking-tight">{title}</h3>
      <Field label="Name" htmlFor={`${id}-name`}>
        <input id={`${id}-name`} className={FIELD} value={values.name} onChange={(event) => set({ name: event.target.value })} />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Hourly wage" htmlFor={`${id}-hourly`}>
          <div className="relative">
            <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted">$</span>
            <input
              id={`${id}-hourly`}
              className={`${FIELD} pl-7`}
              inputMode="decimal"
              value={values.hourly}
              onChange={(event) => set({ hourly: event.target.value })}
            />
          </div>
        </Field>
        <Field label="Hours this paycheck" htmlFor={`${id}-hours`}>
          <input
            id={`${id}-hours`}
            className={FIELD}
            inputMode="decimal"
            value={values.regularHours}
            onChange={(event) => set({ regularHours: event.target.value })}
          />
        </Field>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Overtime hours" htmlFor={`${id}-ot`}>
          <input
            id={`${id}-ot`}
            className={FIELD}
            inputMode="decimal"
            value={values.overtimeHours}
            onChange={(event) => set({ overtimeHours: event.target.value })}
          />
        </Field>
        <Field label="OT rate" htmlFor={`${id}-rate`}>
          <input
            id={`${id}-rate`}
            className={FIELD}
            inputMode="decimal"
            value={values.overtimeMultiplier}
            onChange={(event) => set({ overtimeMultiplier: event.target.value })}
          />
        </Field>
      </div>
      <Field label="Pay frequency" htmlFor={`${id}-frequency`}>
        <Select id={`${id}-frequency`} value={values.frequency} onChange={(frequency) => set({ frequency: frequency as PayFrequency })}>
          {FREQUENCIES.map((frequency) => (
            <option key={frequency} value={frequency}>
              {FREQUENCY[frequency].label}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="State" htmlFor={`${id}-state`}>
        <Select id={`${id}-state`} value={values.stateId} onChange={(stateId) => set({ stateId })}>
          {states.map((state) => (
            <option key={state.id} value={state.id}>
              {state.name}
              {state.kind === "none" ? " — no wage tax" : ""}
            </option>
          ))}
        </Select>
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="401(k) percent" htmlFor={`${id}-retire`}>
          <input
            id={`${id}-retire`}
            className={FIELD}
            inputMode="decimal"
            placeholder="0"
            value={values.retirementPct}
            onChange={(event) => set({ retirementPct: event.target.value })}
          />
        </Field>
        <Field label="Health per check" htmlFor={`${id}-health`}>
          <input
            id={`${id}-health`}
            className={FIELD}
            inputMode="decimal"
            placeholder="0"
            value={values.health}
            onChange={(event) => set({ health: event.target.value })}
          />
        </Field>
      </div>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="flex flex-col gap-1.5 text-sm font-medium text-muted">
      {label}
      {children}
    </label>
  );
}

function Select({
  id,
  value,
  onChange,
  children,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <div className="relative">
      <select id={id} className={`${FIELD} appearance-none pr-9`} value={value} onChange={(event) => onChange(event.target.value)}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
    </div>
  );
}
