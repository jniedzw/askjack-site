import Image from "next/image";
import Link from "next/link";

import Calculator from "./ui/calculator";
import Questions from "./ui/questions";
import WhatsAppPhone from "./ui/whatsapp-phone";
import { Phone, WhatsAppHeader, WhatsAppScreen } from "./ui/phone";
import { Bubble, Buttons } from "./ui/bubble";

// Switch to true once the business address is in Stripe. The plan buttons then go straight to
// Stripe's payment pages: 30 days free, card taken, nothing charged until the trial ends.
const PAYMENTS_LIVE = false;

const plans = [
  {
    key: "pro",
    name: "Pro",
    price: 99,
    tag: "Recommended",
    stripe: "https://buy.stripe.com/cNi8wQ7HydNz78C6sg8ww01",
    email: "mailto:hello@askjack.uk?subject=Starting%20Ask%20Jack%20Pro",
    features: [
      "Everything in Starter",
      "Jobs and bookings on WhatsApp",
      "Quotes from a message, voice note or photo",
      "Invoices, who owes you, and reminders",
      "Review requests after the job",
      "Your own page with jobs and customers",
    ],
  },
  {
    key: "starter",
    name: "Starter",
    price: 49,
    tag: "Missed calls only",
    stripe: "https://buy.stripe.com/5kQ8wQ0f64cZeB49Es8ww00",
    email: "mailto:hello@askjack.uk?subject=Starting%20Ask%20Jack%20Starter",
    features: [
      "Your own business number",
      "A text back to callers you miss",
      "An alert for every missed call",
      "Customers' replies sent to you",
      "Family and friends never texted",
    ],
  },
];

// Simple line icons for the feature cards.
const icons: Record<string, string> = {
  CHAT: "M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z",
  DOC: "M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z",
  POUND: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm2.5-12.25a2.25 2.25 0 0 0-4.25 1v5.75m-2-3h4.5m-4.5 3h7",
  PHONE: "M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z",
  MONITOR: "M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25",
  STAR: "M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z",
};

// Made-up examples, written the way Jack really replies. Check them against whatsapp.py when replies change.
const examples = [
  {
    heading: "Jobs and your diary",
    blurb: "Log and book jobs with a message or a voice note. Customers get a reminder the day before.",
    icon: "CHAT",
    title: "Booking a job",
    you: "Book Mrs Jones, boiler service, Tuesday 9am",
    time: "07:15",
    jack: "Booked: Mrs Jones, boiler service, Tue 10 Nov, 9am.",
  },
  {
    heading: "Quotes and invoices",
    blurb: "From a message or a photo, priced from your rates, with your logo. Customers accept with a tap.",
    icon: "DOC",
    title: "Finishing a job",
    you: "Done J4",
    time: "11:32",
    jack: "Done: Mrs Jones, boiler service. Nice one. Tap Make invoice to bill Mrs Jones.",
    buttons: ["Make invoice"],
  },
  {
    heading: "Get paid",
    blurb: "See who owes you at a glance, and send polite reminders in one tap.",
    icon: "POUND",
    title: "Who owes you",
    you: "Who owes me?",
    time: "19:05",
    jack: "Who owes you:\nINV-0002: Mrs Patel, £1,497.50, 6 days overdue\nINV-0003: Mr Smith, £85.00\nTotal: £1,582.50\n\nTap Send reminders to text everyone overdue a polite reminder, or send REMIND INV-0002 for one.",
    buttons: ["Send reminders"],
  },
];

// The missed-call flow, with a made-up business and an Ofcom drama number (07700 900xxx).
// The wording matches the app (admin.py's default text, the missed_call_alert WhatsApp template, and
// main.py's forward, which comes by text from their Ask Jack number), so check it when those change.
const missedCall = {
  business: "Dave's Plumbing",
  caller: "+447700900123",
  textBack: "Hi, it's Dave's Plumbing. Sorry we missed your call. What can we help with? We'll call you back today.",
  reply: "Leaking tap under the sink. Any chance of tomorrow?",
};

const extras = [
  { title: "Your own page", body: "Today's jobs, missed calls, customers and money, on any phone or computer. Add it to your home screen and it opens like an app.", icon: "MONITOR" },
  { title: "More reviews", body: "Jack asks happy customers for a Google review.", icon: "STAR" },
];

const starting = [
  { title: "Pick a plan", body: "30 days free. Cancel before then and you pay nothing." },
  { title: "We set it up with you", body: "Your number, your wording and a test call, usually within a day." },
  { title: "Say hi to Jack", body: "On WhatsApp. That's it." },
];


// Real customers only, with their permission. This section stays hidden while empty.
const testimonials: { quote: string; name: string; trade: string }[] = [];

// Under the plans: the things a careful buyer checks. All true today (ICO number on /privacy).
const trust = ["UK based", "Registered with the ICO", "UK GDPR", "Your data is never sold", "Set up with you, by a person"];

const ticks = ["Works in WhatsApp", "30 days free", "No contract"];

// Stripe's customer portal: customers enter their email and get a one-time login link.
const manageSubscription = "https://billing.stripe.com/p/login/5kQ8wQ0f64cZeB49Es8ww00";

// The menu links: dark, bold and on a light pill, so they read as buttons to tap.
const navLink = "rounded-full px-3.5 py-2 transition hover:bg-orange-50 hover:text-brand";
const phoneLink = "whitespace-nowrap rounded-full bg-slate-100 px-2.5 py-1.5 transition active:bg-orange-100 hover:text-brand";

function Icon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" className="h-6 w-6">
      <path strokeLinecap="round" strokeLinejoin="round" d={path} />
    </svg>
  );
}

function Tick({ light = false }: { light?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={`h-5 w-5 flex-none ${light ? "text-brand-light" : "text-brand"}`}>
      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
    </svg>
  );
}

// A made-up WhatsApp chat with Jack, on a phone.
function Chat({ title, you, jack, time, buttons = [] }: { title: string; you: string; jack: string; time: string; buttons?: string[] }) {
  return (
    <Phone label={`A WhatsApp chat with Jack: ${title.toLowerCase()}`}>
      <WhatsAppHeader />
      <WhatsAppScreen>
        <Bubble from="you" time={time}>{you}</Bubble>
        <Bubble from="jack" time={time}>{jack}</Bubble>
        {buttons.length > 0 && <Buttons labels={buttons} />}
      </WhatsAppScreen>
    </Phone>
  );
}

// A text message as the caller sees it: grey on the left from the business, blue on the right from them.
function Sms({ from, children }: { from: "business" | "caller"; children: React.ReactNode }) {
  const caller = from === "caller";
  return (
    <div className={`w-fit max-w-[80%] rounded-2xl px-3 py-1.5 ${caller ? "ml-auto bg-[#34c759] text-white" : "bg-[#e9e9eb]"}`}>
      {children}
    </div>
  );
}

function Step({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
  return (
    <li className={`flex flex-col ${swipeCard}`}>
      <p className="flex items-center gap-3 font-bold">
        <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-brand text-sm text-white">{number}</span>
        {title}
      </p>
      <div className="mt-6">{children}</div>
    </li>
  );
}

// On phones, a row of cards scrolls sideways (the next card peeks in, so it's clear you can swipe).
// From the sm breakpoint up it's a normal three-column grid.
const swipeRow = "-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0";
const swipeCard = "w-[85%] flex-none snap-center sm:w-auto";

const PHONE_ICON = "M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1Z";
const TEXT_ICON = "M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.5 3.4 6L4.5 21l4.3-2.4c1 .3 2.1.4 3.2.4 5.5 0 10-3.6 10-8s-4.5-8-10-8Z";

// A phone's lock screen on a Thursday morning, with notifications on it.
function LockScreen({ time, label, footer, children }: { time: string; label: string; footer: string; children: React.ReactNode }) {
  return (
    <Phone dark label={label}>
      <div className="flex flex-1 flex-col bg-gradient-to-b from-slate-700 via-slate-800 to-slate-950 px-4 pt-8 text-white">
        <p className="text-center text-sm font-medium text-white/80">Thursday</p>
        <p className="text-center text-6xl font-semibold tracking-tight">{time}</p>
        <div className="mt-8 space-y-2">{children}</div>
        <p className="mt-auto pb-6 text-center text-xs text-white/60">{footer}</p>
      </div>
    </Phone>
  );
}

function Notification({ app, colour, icon, title, when = "now", children }: { app: string; colour: string; icon: string; title: string; when?: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-white/15 p-3 text-[13px] backdrop-blur">
      <p className="flex items-center justify-between text-[11px] text-white/70">
        <span className="flex items-center gap-1.5">
          <span className={`flex h-4 w-4 items-center justify-center rounded ${colour}`}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-2.5 w-2.5"><path d={icon} /></svg>
          </span>
          {app}
        </span>
        {when}
      </p>
      <p className="mt-1.5 font-semibold">{title}</p>
      <p className="leading-5 text-white/80">{children}</p>
    </div>
  );
}

// The missed-call text-back, start to finish: the call, the caller's text, and your alert.
function MissedCall() {
  return (
    <ol className={`mt-10 ${swipeRow}`}>
      <Step number={1} title="You can't get to the phone">
        <LockScreen time="10:01" label="A phone's lock screen showing a missed call" footer="Up a ladder, under a sink, or driving.">
          <Notification app="PHONE" colour="bg-[#34c759]" icon={PHONE_ICON} title="Missed Call">+44 7700 900123</Notification>
        </LockScreen>
      </Step>
      <Step number={2} title="They get a text in seconds">
        <Phone label="The caller's phone, with a text from the business and their reply">
          <div className="flex flex-none flex-col items-center border-b border-slate-200 bg-[#f6f6f6] pb-2 pt-1">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-b from-slate-400 to-slate-500 text-xs font-semibold text-white">DP</span>
            <span className="mt-1 text-[11px] font-medium">{missedCall.business}</span>
          </div>
          <div className="flex-1 space-y-2 bg-white px-3 py-3 text-sm leading-6">
            <p className="text-center text-[10px] text-slate-400">Text Message · Today 10:01</p>
            <Sms from="business">{missedCall.textBack}</Sms>
            <Sms from="caller">{missedCall.reply}</Sms>
          </div>
        </Phone>
      </Step>
      <Step number={3} title="You hear about it straight away">
        <LockScreen time="10:04" label="Your lock screen: Jack's missed-call alert on WhatsApp, and the caller's reply by text" footer="The alert comes on WhatsApp. Their reply comes by text.">
          <Notification app="MESSAGES" colour="bg-[#34c759]" icon={TEXT_ICON} title="Ask Jack" when="now">
            From {missedCall.caller}: {missedCall.reply}
          </Notification>
          <Notification app="WHATSAPP" colour="bg-[#25d366]" icon={TEXT_ICON} title="Jack" when="3m ago">
            Missed call from {missedCall.caller}. Status: we texted them back. Sent by Ask Jack.
          </Notification>
        </LockScreen>
      </Step>
    </ol>
  );
}

function Button({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={href}
      className={`inline-flex h-12 items-center justify-center whitespace-nowrap rounded-full bg-brand px-6 font-semibold text-white shadow-sm shadow-orange-600/30 transition hover:bg-brand-light ${className}`}
    >
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="sticky top-0 z-10 border-b border-slate-200/70 bg-white/85 backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center gap-3 px-6 py-4">
          <Image src="/icon.svg" alt="" width={36} height={36} priority />
          <span className="whitespace-nowrap text-xl font-extrabold tracking-tight">Ask Jack</span>
          <nav className="ml-auto hidden items-center gap-1 text-sm font-semibold text-ink sm:flex">
            <a href="#how" className={navLink}>How it works</a>
            <a href="#pricing" className={navLink}>Pricing</a>
            <a href="#questions" className={navLink}>Questions</a>
            <Link href="/guide" className={navLink}>Guide</Link>
          </nav>
          <Button href="#pricing" className="ml-auto h-10 px-4 text-sm sm:ml-6">
            Start free
          </Button>
        </div>
        {/* On phones the menu above is hidden, so the same links sit in a row under the header. */}
        <nav className="flex justify-between gap-1.5 overflow-x-auto px-3 pb-3 text-sm font-semibold text-ink sm:hidden">
          <a href="#how" className={phoneLink}>How it works</a>
          <a href="#pricing" className={phoneLink}>Pricing</a>
          <a href="#questions" className={phoneLink}>Questions</a>
          <Link href="/guide" className={phoneLink}>Guide</Link>
        </nav>
      </header>

      <main className="flex flex-1 flex-col">
        <section className="relative overflow-hidden bg-ink text-white">
          {/* A soft orange glow behind the phone. */}
          <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-brand/30 blur-3xl" />
          <div className="relative mx-auto grid w-full max-w-5xl items-center gap-12 px-6 py-16 sm:py-24 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-light">For UK tradespeople</p>
              <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">
                Your admin, done on <span className="text-brand-light">WhatsApp.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                Jack is an AI assistant for tradespeople. He books your jobs, writes your quotes and
                invoices, and texts back the calls you miss.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href="#pricing">Start your free month</Button>
                <a href="#how" className="text-center font-semibold text-white hover:text-brand-light sm:px-4">
                  See how it works &rarr;
                </a>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-200">
                {ticks.map((tick) => (
                  <li key={tick} className="flex items-center gap-1.5">
                    <Tick light /> {tick}
                  </li>
                ))}
              </ul>
            </div>
            <WhatsAppPhone />
          </div>
        </section>

        <section id="how" className="scroll-mt-24">
          <div className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-24">
            <h2 className="text-3xl font-extrabold tracking-tight">Never lose a missed call</h2>
            <p className="mt-3 max-w-xl leading-7 text-muted">
              On both plans. Calls ring you as normal first. Only the ones you don&apos;t answer come to Jack.
            </p>
            <MissedCall />
          </div>
        </section>

        <section className="bg-slate-50">
          <div className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-24">
            <h2 className="text-3xl font-extrabold tracking-tight">Then just message Jack</h2>
            <p className="mt-3 max-w-xl leading-7 text-muted">
              On Pro, Jack does the rest of your admin too. Say it the way you&apos;d say it to a mate, and you check everything before it reaches a customer.
            </p>
            {/* Each column shares the grid's rows (subgrid), so icons, headings, text and chats all line up. */}
            <div className={`mt-10 ${swipeRow} sm:gap-y-0`}>
              {examples.map(({ heading, blurb, icon, ...chat }) => (
                <div key={heading} className={`grid grid-rows-[auto_auto_1fr_auto] sm:row-span-4 sm:grid-rows-subgrid ${swipeCard}`}>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-brand">
                    <Icon path={icons[icon]} />
                  </span>
                  <h3 className="mt-4 font-bold">{heading}</h3>
                  <p className="mt-1 mb-5 leading-7 text-muted">{blurb}</p>
                  <Chat {...chat} />
                </div>
              ))}
            </div>
            {/* My page beside the extras: a real screenshot, with made-up customers and Ofcom drama numbers. */}
            <div className="mt-12 grid items-center gap-10 border-t border-slate-200 pt-10 sm:grid-cols-2">
              <div className="grid gap-6">
                {extras.map((extra) => (
                  <div key={extra.title} className="flex gap-4">
                    <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-orange-100 text-brand">
                      <Icon path={icons[extra.icon]} />
                    </span>
                    <div>
                      <h3 className="font-bold">{extra.title}</h3>
                      <p className="mt-1 leading-7 text-muted">{extra.body}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Image
                src="/my-page-today.jpg"
                alt="Ask Jack's own page on a phone: an overdue invoice, a missed call with a Call back button, and today's jobs with Call, Directions and Done"
                width={780}
                height={1250}
                className="mx-auto w-full max-w-[20rem] rounded-3xl shadow-xl shadow-slate-900/15 ring-1 ring-slate-900/10"
              />
            </div>
          </div>
        </section>

        <section className="bg-brand">
          <div className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-24">
            <h2 className="text-3xl font-extrabold tracking-tight text-white">What are missed calls costing you?</h2>
            <Calculator />
          </div>
        </section>

        {testimonials.length > 0 && (
          <section>
            <div className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-24">
              <h2 className="text-3xl font-extrabold tracking-tight">What trades say</h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {testimonials.map((testimonial) => (
                  <figure key={testimonial.name} className="rounded-2xl border border-slate-200 bg-white p-6">
                    <blockquote className="leading-7">&ldquo;{testimonial.quote}&rdquo;</blockquote>
                    <figcaption className="mt-4 text-sm text-muted">
                      {testimonial.name}, {testimonial.trade}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="pricing" className="scroll-mt-24">
          <div className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-24">
            <h2 className="text-3xl font-extrabold tracking-tight">Simple pricing</h2>
            <p className="mt-3 text-muted">30 days free on either plan. No contract. No VAT on top.</p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {plans.map((plan) => {
                const main = plan.key === "pro";
                return (
                  <div
                    key={plan.key}
                    className={`flex flex-col rounded-2xl bg-white p-8 ${main ? "border-2 border-brand shadow-lg shadow-orange-600/10" : "border border-slate-200"}`}
                  >
                    <span className={`w-fit rounded-full px-2.5 py-0.5 text-xs font-semibold ${main ? "bg-orange-100 text-orange-800" : "bg-slate-100 text-muted"}`}>
                      {plan.tag}
                    </span>
                    <h3 className="mt-4 text-lg font-bold">{plan.name}</h3>
                    <p className="mt-1 text-4xl font-extrabold tracking-tight">
                      &pound;{plan.price}<span className="text-lg font-medium text-muted"> a month</span>
                    </p>
                    <ul className="mt-6 flex-1 space-y-3">
                      {plan.features.map((item) => (
                        <li key={item} className="flex gap-2"><Tick /> {item}</li>
                      ))}
                    </ul>
                    <a
                      href={PAYMENTS_LIVE ? plan.stripe : plan.email}
                      className={`mt-8 inline-flex h-12 items-center justify-center rounded-full px-6 font-semibold transition ${main ? "bg-brand text-white hover:bg-brand-light" : "border border-slate-300 hover:border-brand hover:text-brand"}`}
                    >
                      Start your free month
                    </a>
                    <p className="mt-3 text-center text-sm text-muted">
                      {PAYMENTS_LIVE
                        ? `Nothing to pay for 30 days, then \u00a3${plan.price} a month. Cancel any time.`
                        : "We'll be in touch within one working day."}
                    </p>
                  </div>
                );
              })}
            </div>

            <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted">
              {trust.map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <Tick /> {item}
                </li>
              ))}
            </ul>

            <ol className="mt-12 grid gap-6 border-t border-slate-200 pt-10 sm:grid-cols-3">
              {starting.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-ink text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <span>
                    <span className="block font-bold">{step.title}</span>
                    <span className="mt-1 block leading-7 text-muted">{step.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="questions" className="scroll-mt-24 bg-slate-50">
          <div className="mx-auto w-full max-w-3xl px-6 py-16 sm:py-24">
            <h2 className="text-3xl font-extrabold tracking-tight">Questions</h2>
            <Questions />
          </div>
        </section>

        <section className="bg-ink">
          <div className="mx-auto flex w-full max-w-5xl flex-col items-start gap-6 px-6 py-16 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-white">Get your evenings back.</h2>
              <p className="mt-2 text-slate-300">30 days free. No app, no contract.</p>
            </div>
            <Button href="#pricing">Start your free month</Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-6 py-6 text-sm text-muted sm:flex-row sm:justify-between">
          <span>&copy; 2026 Ask Jack · Liverpool, UK</span>
          {/* Wraps onto a second line on phones, with each link kept whole. */}
          <span className="flex flex-wrap gap-x-4 gap-y-2 [&>*]:whitespace-nowrap">
            <Link href="/guide" className="hover:text-ink">
              Guide
            </Link>
            <Link href="/privacy" className="hover:text-ink">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-ink">
              Terms
            </Link>
            <a href={manageSubscription} className="hover:text-ink">
              Manage subscription
            </a>
            <a href="mailto:hello@askjack.uk" className="hover:text-ink">
              hello@askjack.uk
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
