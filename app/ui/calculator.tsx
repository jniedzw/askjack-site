"use client";

import { useId, useState } from "react";

// A cautious guess: about 1 in 5 missed calls would have turned into a job.
const JOBS_PER_CALL = 0.2;
const WEEKS_PER_YEAR = 52;
// The Pro plan's monthly price, for "pays for itself".
const PRO_PRICE = 49;

function toNumber(value: string) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : 0;
}

const pounds = (amount: number) => `£${Math.round(amount).toLocaleString("en-GB")}`;

// One input: a slider for thumbs, and a box for typing an exact number.
function Field({ label, prefix, value, max, step, onChange }: { label: string; prefix?: string; value: string; max: number; step: number; onChange: (value: string) => void }) {
  const id = useId();
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={id} className="font-semibold">{label}</label>
        <div className="flex h-11 w-28 items-center rounded-xl border border-slate-300 bg-white px-3 focus-within:border-brand focus-within:ring-2 focus-within:ring-orange-200">
          {prefix && <span className="text-muted">{prefix}</span>}
          <input
            id={id}
            type="number"
            min="0"
            inputMode="numeric"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            className="w-full bg-transparent text-right text-lg font-semibold outline-none"
          />
        </div>
      </div>
      <input
        type="range"
        min="0"
        max={max}
        step={step}
        value={Math.min(toNumber(value), max)}
        onChange={(event) => onChange(event.target.value)}
        aria-label={label}
        className="mt-4 h-2 w-full cursor-pointer accent-[#d64000]"
      />
    </div>
  );
}

export default function Calculator() {
  const [calls, setCalls] = useState("5");
  const [jobValue, setJobValue] = useState("150");

  const callsAYear = toNumber(calls) * WEEKS_PER_YEAR;
  const jobs = callsAYear * JOBS_PER_CALL;
  const value = toNumber(jobValue);
  const yearly = jobs * value;
  // How many saved jobs a month cover the Pro plan, rounded up.
  const jobsToCover = value > 0 ? Math.ceil(PRO_PRICE / value) : 0;

  return (
    <div className="grid overflow-hidden rounded-3xl bg-white text-ink shadow-2xl shadow-black/20 lg:grid-cols-[1fr_1.1fr]">
      <div className="space-y-8 p-6 sm:p-8">
        <Field label="Missed calls a week" value={calls} max={30} step={1} onChange={setCalls} />
        <Field label="Average job value" prefix="£" value={jobValue} max={2000} step={10} onChange={setJobValue} />
        <div className="rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-muted">
          <p className="font-semibold text-ink">How we work it out</p>
          <ul className="mt-1 list-disc space-y-0.5 pl-5">
            <li>{Math.round(callsAYear).toLocaleString("en-GB")} missed calls a year ({calls || 0} a week &times; {WEEKS_PER_YEAR} weeks)</li>
            <li>We guess 1 in 5 of those would have become a job</li>
            <li>So about {Math.round(jobs).toLocaleString("en-GB")} jobs at {pounds(value)} each</li>
          </ul>
        </div>
      </div>
      <div aria-live="polite" className="flex flex-col justify-center bg-orange-50 p-6 sm:p-8">
        <p className="font-medium text-muted">Work you could be missing each year</p>
        <p className="mt-2 text-5xl font-extrabold tracking-tight sm:text-6xl">{pounds(yearly)}</p>
        <p className="mt-4 text-sm leading-6 text-muted">
          An estimate, not a promise. Your results will vary, and nothing here is guaranteed.
        </p>
        {jobsToCover > 0 && (
          <p className="mt-6 border-t border-orange-200 pt-5 font-semibold leading-7">
            {jobsToCover === 1
              ? `Save just one ${pounds(value)} job a month, and Pro (£${PRO_PRICE}) pays for itself.`
              : `Save ${jobsToCover} jobs like that a month, and Pro (£${PRO_PRICE}) pays for itself.`}
          </p>
        )}
      </div>
    </div>
  );
}
