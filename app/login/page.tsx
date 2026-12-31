import type { Metadata } from "next";
import Link from "next/link";

import PageShell from "../ui/page-shell";
import { accountantLogin, email, manageSubscription } from "../ui/links";

export const metadata: Metadata = {
  title: "Log in | Ask Jack",
  description: "How to get into My page, your private Ask Jack page, and how to manage your subscription.",
};

// There's no password to remember: My page opens from a private one-time link that Jack sends.
const ways = [
  {
    title: "Message Jack “My page”",
    body: "On WhatsApp, send Jack “My page”, or tap My page in his More menu. He replies with a private link that works once, so don't forward it.",
  },
  {
    title: "Or tap the Ask Jack icon",
    body: "If you've added My page to your home screen, tap the Ask Jack icon and it opens like an app. You stay logged in as long as you use it at least once a month.",
  },
];

export default function Login() {
  return (
    <PageShell eyebrow="Log in" title="Getting into My page" intro="No password to remember. Jack sends you a private link instead.">
      <ol className="mt-10 grid gap-5 sm:grid-cols-2">
        {ways.map((way, index) => (
          <li key={way.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink font-bold text-white">{index + 1}</span>
            <h2 className="mt-5 text-lg font-bold">{way.title}</h2>
            <p className="mt-2 leading-7 text-muted">{way.body}</p>
          </li>
        ))}
      </ol>

      <section className="mt-6 rounded-3xl bg-slate-50 p-7">
        <h2 className="text-lg font-bold">Your subscription</h2>
        <p className="mt-2 leading-7 text-muted">
          To update your card, download receipts or cancel, enter your email on Stripe and you&apos;ll get a one-time login link.
        </p>
        <a
          href={manageSubscription}
          className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-brand px-6 font-semibold text-white shadow-sm shadow-orange-700/25 transition hover:bg-[#bf3900]"
        >
          Manage subscription
        </a>
      </section>

      <section className="mt-6 rounded-3xl bg-slate-50 p-7">
        <h2 className="text-lg font-bold">Are you an accountant?</h2>
        <p className="mt-2 leading-7 text-muted">
          Log in with your mobile and we&apos;ll text you a code. Not using Ask Jack yet?{" "}
          <Link href="/accountants" className="font-semibold text-ink underline">See how it works</Link>.
        </p>
        <a
          href={accountantLogin}
          className="mt-5 inline-flex h-12 items-center justify-center rounded-full border border-slate-300 bg-white px-6 font-semibold text-ink transition hover:bg-slate-100"
        >
          Accountant login
        </a>
      </section>

      <p className="mt-8 leading-7 text-muted">
        Stuck? Send HELP to Jack, read the <Link href="/guide" className="font-semibold text-ink underline">guide</Link>, or email{" "}
        <a href={`mailto:${email}`} className="font-semibold text-ink underline">{email}</a>.
      </p>
    </PageShell>
  );
}
