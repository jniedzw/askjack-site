"use client";

import { useSearchParams } from "next/navigation";
import { type FormEvent, type ReactNode, useEffect, useState } from "react";

// The Ask Jack app, which checks and saves the answers. Set NEXT_PUBLIC_API_URL to try it locally.
const API = process.env.NEXT_PUBLIC_API_URL ?? "https://trade-office.onrender.com";

type Status = "checking" | "bad-link" | "ready" | "sending" | "sent";

export default function SetupForm() {
  const code = useSearchParams().get("code") ?? "";
  const [status, setStatus] = useState<Status>("checking");
  const [alreadySent, setAlreadySent] = useState(false);
  const [plan, setPlan] = useState("");
  const [problem, setProblem] = useState("");

  // Check the link works before showing the form, so nobody fills it in for nothing.
  // A link with no code can't work, so that's decided while rendering, below, with no request.
  useEffect(() => {
    if (!code) return;
    fetch(`${API}/setup-form/${encodeURIComponent(code)}`)
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data: { sent: boolean }) => {
        setAlreadySent(data.sent);
        setStatus("ready");
      })
      .catch(() => setStatus("bad-link"));
  }, [code]);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProblem("");
    setStatus("sending");
    const formData = new FormData(event.currentTarget);
    // The ID photo goes on its own, first, as a file; everything else goes as text.
    const idPhoto = formData.get("id_photo");
    formData.delete("id_photo");
    const answers = Object.fromEntries(formData);
    try {
      if (idPhoto instanceof File && idPhoto.size > 0) {
        const upload = new FormData();
        upload.append("photo", idPhoto);
        const sent = await fetch(`${API}/setup-form/${encodeURIComponent(code)}/id`, { method: "POST", body: upload });
        if (!sent.ok) throw new Error((await sent.json()).error);
      }
      const response = await fetch(`${API}/setup-form/${encodeURIComponent(code)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setStatus("sent");
      window.scrollTo({ top: 0 });
    } catch (error) {
      const message = error instanceof Error && error.message ? error.message : "";
      setProblem(message || "Something went wrong sending the form. Please try again.");
      setStatus("ready");
    }
  }

  if (!code || status === "bad-link") {
    return (
      <Notice title="This link doesn't work">
        Please check you copied the whole link, or ask us for a new one at hello@askjack.uk.
      </Notice>
    );
  }
  if (status === "checking") return <p className="mt-10 text-muted">Loading…</p>;
  if (status === "sent") {
    return (
      <Notice title="Thanks, that's everything">
        We&apos;ve got your details. If you have a logo, or a photo of an old invoice or price list, send them to us on
        WhatsApp. Speak soon!
      </Notice>
    );
  }

  return (
    <form onSubmit={send} className="mt-8 space-y-10">
      {alreadySent && (
        <p className="rounded-xl bg-orange-50 px-4 py-3 text-sm leading-6 text-orange-900">
          You&apos;ve already sent this form. Sending it again replaces your earlier answers.
        </p>
      )}

      <Section title="About you">
        <Field name="your_name" label="Your first name" hint="Jack says “Morning Dave”." max={80} required />
        <Field name="business_name" label="Business name" hint="As your customers know it." max={80} required />
        <Field name="mobile" label="Your mobile" type="tel" placeholder="07700 900123" max={20} required />
        <Field name="email" label="Email" type="email" max={120} required />
        <Field name="network" label="Your mobile network" placeholder="EE, O2, Vodafone, Three, giffgaff…" max={40} required />
        <Choice name="phone" label="Your phone" options={["iPhone", "Android", "Other"]} />
      </Section>

      <Section title="Your plan">
        <Choice
          name="plan"
          label="Which plan?"
          options={["Starter", "Pro", "Pro Plus"]}
          hints={{
            Starter: "Missed calls only, £29 a month",
            Pro: "Jack on WhatsApp: jobs, quotes and invoices, £49 a month",
            "Pro Plus": "Pro, plus payment reminders, quote follow-ups, day-before reminders, review requests, yearly reminders and receipts, £65 a month",
          }}
          onChange={setPlan}
        />
      </Section>

      <Section title="Missed calls">
        <Field
          name="text_back"
          label="The text a missed caller gets"
          hint="Leave blank for: “Hi, it's [your business]. Sorry we missed your call. What can we help with? We'll call you back today.”"
          max={320}
          long
        />
        <Field
          name="family_numbers"
          label="Family and friends numbers"
          hint="These never get the text. Type a few here if you like, or skip it: you can share them with us on WhatsApp, or we'll go through them on our call."
          max={1000}
          long
        />
      </Section>

      <Section
        title="Your business number"
        intro="We get you a new UK mobile number for your missed calls. UK phone rules (from Ofcom) say every number must be registered to the business that uses it, so our phone provider, Twilio, needs a few details."
      >
        <Field
          name="id_address"
          label="Your address"
          hint="Where you live or work from. Only used to register your number, never shown to customers."
          max={300}
          long
          required
        />
        <Field
          name="public_page"
          label="A public page for your business"
          hint="Facebook, Instagram, Checkatrade, Google or your website. If you have one, that's usually all Twilio needs."
          placeholder="facebook.com/yourbusiness"
          max={300}
        />
        <label className="block">
          <span className="font-semibold">
            No page? A photo of your driving licence or passport
          </span>
          <span className="mt-0.5 block text-sm leading-6 text-muted">
            Only needed if you haven&apos;t got a page above. It goes straight to Twilio to register your number, and we
            delete our copy as soon as your number is set up (within 30 days at most).
          </span>
          <input
            name="id_photo"
            type="file"
            accept="image/jpeg,image/png,application/pdf"
            className="mt-2 block w-full text-sm text-muted file:mr-3 file:rounded-full file:border-0 file:bg-orange-50 file:px-4 file:py-2 file:font-semibold file:text-brand"
          />
        </label>
      </Section>

      {(plan === "Pro" || plan === "Pro Plus") && (
        <Section title="Quotes and invoices" intro="All optional. Skip any you like: once you're set up, you can add them yourself. Send Jack a photo of an old invoice with the word SETUP and he reads your details off it, or fill them in on the Settings tab of your page.">
          <Field name="legal_name" label="Legal name" placeholder="Dave Smith t/a Dave's Plumbing" max={120} />
          <Field name="address" label="Business address" max={300} long />
          <Field name="customer_contact" label="Phone or email for customers" hint="Shown on your quotes and invoices." max={120} />
          <Field name="bank_details" label="Bank details for invoices" hint="Account name, sort code and account number." max={300} long />
          <Field name="last_invoice" label="Your last invoice number" hint="So the new ones carry on from it." inputMode="numeric" max={12} />
          <Field name="payment_days" label="Days customers get to pay" placeholder="14" inputMode="numeric" max={3} />
          <Field name="colour" label="A colour you like" hint="For your quotes and invoices. You can pick it yourself later in Settings." placeholder="Navy blue" max={40} />
          <Field name="review_link" label="Your Google review link" hint="If you'd like customers asked for reviews. You can add it yourself later in Settings." type="url" placeholder="https://g.page/r/…" max={300} />
          <Field name="prices" label="Your prices" hint="A few common jobs and what you charge, one a line. Or add them yourself later: send Jack PRICES and your list, or a photo of it." max={2000} long />
        </Section>
      )}

      <Section title="Anything else?">
        <Field name="notes" label="Anything we should know" max={1000} long />
      </Section>

      {problem && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm leading-6 text-red-800">
          {problem}
        </p>
      )}
      <div>
        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full rounded-full bg-brand px-6 py-3 font-semibold text-white shadow-sm hover:opacity-90 disabled:opacity-60 sm:w-auto"
        >
          {status === "sending" ? "Sending…" : "Send my details"}
        </button>
        <p className="mt-3 text-sm leading-6 text-muted">
          We only use these to set up and run your Ask Jack service. See our{" "}
          <a href="/privacy" className="underline">
            privacy notice
          </a>
          .
        </p>
      </div>
    </form>
  );
}

function Notice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="mt-2 leading-7 text-muted">{children}</p>
    </div>
  );
}

function Section({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="text-xl font-bold">{title}</legend>
      {intro && <p className="mt-2 leading-7 text-muted">{intro}</p>}
      <div className="mt-4 space-y-5 rounded-2xl border border-slate-200 bg-white p-5">{children}</div>
    </fieldset>
  );
}

const inputClass =
  "mt-1.5 block w-full rounded-lg border border-slate-300 px-3 py-2 text-base text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

function Field({
  name,
  label,
  hint,
  max,
  required = false,
  long = false,
  type = "text",
  placeholder,
  inputMode,
}: {
  name: string;
  label: string;
  hint?: string;
  max: number;
  required?: boolean;
  long?: boolean;
  type?: string;
  placeholder?: string;
  inputMode?: "numeric";
}) {
  return (
    <label className="block">
      <span className="font-semibold">
        {label}
        {!required && <span className="font-normal text-muted"> (optional)</span>}
      </span>
      {hint && <span className="mt-0.5 block text-sm leading-6 text-muted">{hint}</span>}
      {long ? (
        <textarea name={name} maxLength={max} required={required} placeholder={placeholder} rows={3} className={inputClass} />
      ) : (
        <input
          name={name}
          type={type}
          maxLength={max}
          required={required}
          placeholder={placeholder}
          inputMode={inputMode}
          className={inputClass}
        />
      )}
    </label>
  );
}

function Choice({
  name,
  label,
  options,
  hints = {},
  onChange,
}: {
  name: string;
  label: string;
  options: string[];
  hints?: Record<string, string>;
  onChange?: (value: string) => void;
}) {
  return (
    <div role="radiogroup" aria-label={label}>
      <span className="font-semibold">{label}</span>
      <div className="mt-2 grid gap-2 sm:grid-cols-3">
        {options.map((option) => (
          <label
            key={option}
            className="flex cursor-pointer items-start gap-2 rounded-lg border border-slate-300 px-3 py-2 has-[:checked]:border-brand has-[:checked]:bg-orange-50"
          >
            <input
              type="radio"
              name={name}
              value={option}
              required
              onChange={() => onChange?.(option)}
              className="mt-1.5 accent-brand"
            />
            <span>
              <span className="font-medium">{option}</span>
              {hints[option] && <span className="block text-sm leading-5 text-muted">{hints[option]}</span>}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
