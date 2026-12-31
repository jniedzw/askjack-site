"use client";

import { type FormEvent, useState } from "react";

import { email } from "../ui/links";

// The Ask Jack app, which checks the answers, adds them to our list and tells us. Set NEXT_PUBLIC_API_URL to try it locally.
const API = process.env.NEXT_PUBLIC_API_URL ?? "https://trade-office.onrender.com";

const boxClass =
  "mt-1.5 block min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3 text-base text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40";

/** Three questions, enough for us to set an accountant up with their free trial. */
export default function TryForm() {
  const [status, setStatus] = useState<"ready" | "sending" | "sent">("ready");
  const [problem, setProblem] = useState("");

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProblem("");
    setStatus("sending");
    const answers = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const response = await fetch(`${API}/accountant-enquiry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
      });
      const data = await response.json();
      if (response.ok) return setStatus("sent");
      setProblem(data.error || `That didn't send. Please try again, or email ${email}.`);
    } catch {
      // No answer at all, or one we can't read.
      setProblem(`That didn't send. Please try again, or email ${email}.`);
    }
    setStatus("ready");
  }

  if (status === "sent") {
    return (
      <div role="status" className="mt-6 rounded-2xl bg-white p-6 text-ink">
        <h3 className="text-lg font-bold">Thanks, we&apos;ve got that</h3>
        <p className="mt-1 leading-7 text-muted">We&apos;ll check your details and message you with how to log in.</p>
      </div>
    );
  }

  return (
    <form onSubmit={send} className="mt-6 rounded-2xl bg-white p-5 text-ink sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block font-semibold sm:col-span-2">
          Your firm
          <input name="firm" maxLength={80} required autoComplete="organization" className={boxClass} />
        </label>
        <label className="block font-semibold">
          Your name
          <input name="name" maxLength={60} required autoComplete="name" className={boxClass} />
        </label>
        <label className="block font-semibold">
          Your mobile
          <input name="mobile" type="tel" maxLength={20} required autoComplete="tel" placeholder="07700 900123" aria-describedby="mobile-hint" className={boxClass} />
          <span id="mobile-hint" className="mt-1.5 block text-sm font-normal text-muted">We text your login codes to it.</span>
        </label>
      </div>
      {/* People never see this box. Programs that fill in every box do, which is how we spot them. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label>Fax<input name="company_fax" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {problem && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 leading-6 text-red-800">{problem}</p>}
      <button type="submit" disabled={status === "sending"} className="mt-5 min-h-12 w-full rounded-full bg-brand px-6 font-semibold text-white transition hover:bg-[#bf3900] disabled:opacity-60 sm:w-auto">
        {status === "sending" ? "Sending…" : "Ask to try it"}
      </button>
      <p className="mt-3 text-sm leading-6 text-muted">
        We only use this to set you up. See our <a href="/privacy" className="underline">privacy page</a>.
      </p>
    </form>
  );
}
