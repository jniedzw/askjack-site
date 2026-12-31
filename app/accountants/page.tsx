import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { Bubble } from "../ui/bubble";
import { accountantLogin, accountantTerms, email } from "../ui/links";
import PageShell from "../ui/page-shell";
import { Phone, WhatsAppHeader, WhatsAppScreen } from "../ui/phone";
import TryForm from "./try-form";

export const metadata: Metadata = {
  title: "Ask Jack for accountants | Client receipts on WhatsApp",
  description:
    "Your clients send Jack a photo of each receipt on WhatsApp. You check them and download a spreadsheet with the photos. Try it free for 60 days with 3 clients, then from £15 a month.",
};

const steps = [
  { title: "Send each client a link", body: "Add their name and you get a link to send them. It opens WhatsApp, where Jack asks them to agree first. There's no app or password for them." },
  { title: "They send photos", body: "Jack reads the shop, date, total and VAT, and tells them it's saved. No photo? They can type it instead." },
  { title: "You check and download", body: "See who's sent what, check anything Jack wasn't sure of against the photo, then download a spreadsheet, with or without the photos." },
];

const details = [
  "Pick a tax quarter or a whole tax year",
  "Download one client, or everyone at once",
  "Possible duplicates and unclear photos are marked for you to check",
  "Correct a receipt yourself, next to its photo",
  "Works for any client, not only tradespeople",
  "Works on any computer, tablet or phone",
];

// The same packages as FIRM_PACKAGES in the app's billing.py, and in Stripe. Change all three together.
const packages = [
  { clients: 5, price: 15 },
  { clients: 10, price: 25 },
  { clients: 25, price: 59 },
  { clients: 50, price: 99 },
  { clients: 100, price: 169 },
];

const safety = [
  { title: "Where receipts are kept", body: "On servers in the EU. Everything is encrypted on its way there, and so are our backups." },
  { title: "Who can see them", body: "Your firm, and no other firm. We only look if something needs fixing. You log in with a code we text to your mobile." },
  { title: "What the AI does", body: "It reads each photo to fill in the figures. The AI company, Anthropic, doesn't train its models on them, and normally deletes them within 30 days." },
  { title: "How they're deleted", body: "Delete a receipt or a client whenever you like. If you leave, you have 30 days to download everything, then we delete it." },
];

const questions = [
  { question: "What happens after the 60 days?", answer: "You pick a package to carry on. If you don't, your clients can't send any more receipts, but you can still log in and download what they've sent. You're never charged unless you choose a package." },
  { question: "When do the 60 days start?", answer: "The first time you log in and agree to the terms, not when you fill in the form." },
  { question: "Does it connect to my accounting software?", answer: "Not at the moment. You download an Excel spreadsheet with the date, shop, category, total and VAT for each receipt." },
  { question: "Can Jack get a receipt wrong?", answer: "Yes. AI reads the photos, so check the figures before you use them. Every photo stays next to its figures, and Jack marks the ones he isn't sure about." },
  { question: "Does Jack give tax advice or send anything to HMRC?", answer: "No. He only collects and reads the receipts. The rest stays with you." },
  { question: "What if a client wants to stop?", answer: "They send LEAVE and Jack stops taking receipts from them. You keep what they've already sent, and can delete it if they ask." },
  { question: "Is there a contract?", answer: "There are terms to agree to when you first log in, including the data protection contract you need with us. You can cancel any time." },
];

function MainButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand px-6 text-center font-semibold text-white shadow-sm shadow-orange-700/25 transition hover:bg-[#bf3900]">
      {children}
    </a>
  );
}

export default function Accountants() {
  return (
    <PageShell
      eyebrow="For accountants"
      title="Your clients send receipts on WhatsApp"
      intro={
        <>
          <p>They send a photo and Jack reads it. You check it, then download the lot in a spreadsheet.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-base">
            <MainButton href="#try">Try it free for 60 days</MainButton>
            <a href={accountantLogin} className="inline-flex min-h-11 items-center font-semibold text-white underline underline-offset-4">Log in</a>
          </div>
          <p className="mt-3 text-base">Up to 3 clients. No card needed.</p>
        </>
      }
    >
      <section className="mt-10">
        <h2 className="text-2xl font-extrabold tracking-tight">How it works</h2>
        <ol className="mt-5 grid gap-5 sm:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink font-bold text-white">{index + 1}</span>
              <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
              <p className="mt-2 leading-7 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-extrabold tracking-tight">What your client does</h2>
        <p className="mt-2 leading-7 text-muted">They take a photo and press send. That&apos;s it.</p>
        <div className="mt-6 grid items-center gap-8 rounded-3xl bg-slate-50 p-6 sm:grid-cols-2 sm:p-8">
          <Phone short label="A WhatsApp chat: a client sends Jack two receipts, and he saves each one">
            <WhatsAppHeader />
            <WhatsAppScreen>
              <Bubble from="you" time="12:04">📷 Photo</Bubble>
              <Bubble from="jack" time="12:04">Saved: 14 Dec, Screwfix, £42.50, Materials.</Bubble>
              <Bubble from="you" time="17:31">Shell 60.00 fuel</Bubble>
              <Bubble from="jack" time="17:31">{"Saved: 20 Dec, Shell, £60.00, Van and travel. No photo with that one, so keep the receipt if you have it. Wrong? Send UNDO."}</Bubble>
              <Bubble from="you" time="17:32">DONE</Bubble>
              <Bubble from="jack" time="17:32">{"Great, I've told Bright Books that's everything for now."}</Bubble>
            </WhatsAppScreen>
          </Phone>
          <ul className="space-y-3 leading-7">
            {["Nothing to install", "Jack only messages clients who've agreed", "They can take back a mistake by sending UNDO", "They send DONE when that's everything, and you can see they have"].map((item) => (
              <li key={item} className="flex gap-3"><span aria-hidden="true" className="font-bold text-brand">✓</span>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-extrabold tracking-tight">What you see</h2>
        <p className="mt-2 leading-7 text-muted">Everyone in one list, with what needs a look marked for you. The names here are made up.</p>
        <div className="mt-6 grid items-start gap-6 sm:grid-cols-[1.25fr_1fr]">
          <figure>
            <Image src="/accountant-clients.jpg" width={932} height={1124} sizes="(min-width: 640px) 26rem, 90vw"
              alt="An accountant's list of clients: one tradesperson using Ask Jack, up to date, and three clients who send receipts, one with a receipt to check"
              className="w-full rounded-2xl shadow-lg ring-1 ring-slate-900/10" />
            <figcaption className="mt-3 text-sm text-muted">Your clients, and what each has sent</figcaption>
          </figure>
          <figure>
            <Image src="/accountant-receipt.jpg" width={676} height={820} sizes="(min-width: 640px) 20rem, 90vw"
              alt="A Screwfix receipt for £42.50 marked Might be a duplicate, with its photo underneath"
              className="w-full rounded-2xl shadow-lg ring-1 ring-slate-900/10" />
            <figcaption className="mt-3 text-sm text-muted">A receipt to check, with its photo</figcaption>
          </figure>
        </div>
        <ul className="mt-8 grid gap-x-8 gap-y-3 leading-7 sm:grid-cols-2">
          {details.map((item) => (
            <li key={item} className="flex gap-3"><span aria-hidden="true" className="font-bold text-brand">✓</span>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-14" id="price">
        <h2 className="text-2xl font-extrabold tracking-tight">What it costs</h2>
        <p className="mt-2 leading-7 text-muted">Your first 60 days are free with up to 3 clients, and we don&apos;t ask for a card. To carry on, pick a package on your own page after you log in. Your clients pay nothing.</p>
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {packages.map((item) => (
            <li key={item.clients} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm last:col-span-2 sm:last:col-span-1">
              <h3 className="text-sm font-bold">Up to {item.clients} clients</h3>
              <p className="mt-2"><span className="text-3xl font-extrabold tracking-tight">£{item.price}</span> <span className="block text-sm text-muted">a month</span></p>
            </li>
          ))}
        </ul>
        <p className="mt-4 leading-7 text-muted">
          No VAT to add. Change package or cancel any time. Need more than 100?{" "}
          <a href={`mailto:${email}`} className="font-semibold text-ink underline">Email us</a>.
        </p>
        <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="font-bold">Tradespeople on Ask Jack Pro Plus are free for you</h3>
          <p className="mt-2 leading-7 text-muted">
            They already pay for <Link href="/#pricing" className="font-semibold text-ink underline">Ask Jack</Link>. If they choose to connect to you, you see their money in, money out and receipts.
          </p>
        </div>
      </section>

      <section className="mt-14" id="safety">
        <h2 className="text-2xl font-extrabold tracking-tight">How we keep receipts safe</h2>
        <dl className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {safety.map((item) => (
            <div key={item.title}>
              <dt className="font-bold">{item.title}</dt>
              <dd className="mt-1 leading-7 text-muted">{item.body}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 leading-7 text-muted">
          We&apos;re registered with the Information Commissioner&apos;s Office, number ZC288840. The{" "}
          <Link href="/privacy" className="font-semibold text-ink underline">privacy page</Link> has the full details.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-extrabold tracking-tight">Questions</h2>
        <dl className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm">
          {questions.map((item) => (
            <div key={item.question} className="px-5 py-4">
              <dt className="font-semibold">{item.question}</dt>
              <dd className="mt-1 leading-7 text-muted">{item.answer}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 leading-7 text-muted">
          Read the <a href={accountantTerms} className="font-semibold text-ink underline">terms for accountants</a> and our{" "}
          <Link href="/privacy" className="font-semibold text-ink underline">privacy page</Link>.
        </p>
      </section>

      <section id="try" className="relative mt-14 scroll-mt-24 rounded-3xl bg-ink p-5 text-white sm:p-9">
        <h2 className="text-2xl font-extrabold tracking-tight">Try it free for 60 days</h2>
        <p className="mt-2 leading-7 text-slate-300">
          Up to 3 clients, and no card needed. Tell us who you are and we&apos;ll send you a login. Rather email? It&apos;s{" "}
          <a href={`mailto:${email}`} className="font-semibold text-white underline">{email}</a>.
        </p>
        <TryForm />
      </section>
    </PageShell>
  );
}
