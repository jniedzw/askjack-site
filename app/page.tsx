import Image from "next/image";
import Link from "next/link";

import Calculator from "./ui/calculator";
import Questions from "./ui/questions";
import SiteFooter from "./ui/site-footer";
import SiteHeader from "./ui/site-header";
import StickyTrial from "./ui/sticky-trial";
import WhatsAppPhone from "./ui/whatsapp-phone";
import { founding } from "./ui/founding";
import { email, trialLink } from "./ui/links";
import { Phone, WhatsAppHeader, WhatsAppScreen } from "./ui/phone";
import { Bubble, Buttons } from "./ui/bubble";

// The plan buttons go straight to Stripe's payment pages: 30 days free, card taken, nothing charged
// until the trial ends. Set to false to send people to email instead.
const PAYMENTS_LIVE = true;

// For anyone not ready to pay yet. It opens an email with the first line started for them.
const askJames = `mailto:${email}?subject=${encodeURIComponent("Is Ask Jack right for me?")}&body=${encodeURIComponent(
  "Hi James,\n\nI'm a [your trade] and I'd like to know: ",
)}`;

const plans = [
  {
    key: "starter",
    name: "Starter",
    price: 29,
    founding: { price: 17, code: "FOUNDING17" },
    tag: "Missed calls only",
    blurb: "Never lose a job to a missed call.",
    stripe: "https://buy.stripe.com/9B600kbXO4cZeB4aIw8ww04",
    email: "mailto:hello@askjack.uk?subject=Starting%20Ask%20Jack%20Starter",
    features: [
      "Your own business number",
      "A text back to callers you miss",
      "An alert for every missed call",
      "Customers' replies sent to you",
      "Family and friends never texted",
    ],
  },
  {
    key: "pro",
    name: "Pro",
    price: 49,
    founding: { price: 29, code: "FOUNDING29" },
    tag: "Recommended",
    blurb: "Jack runs your admin, start to finish.",
    stripe: "https://buy.stripe.com/4gMcN68LC6l7boS7wk8ww03",
    email: "mailto:hello@askjack.uk?subject=Starting%20Ask%20Jack%20Pro",
    features: [
      "Everything in Starter",
      "Quotes written for you: tell Jack the job and he writes the quote from your prices",
      "A job request page: customers send you the job, photos and when suits them",
      "Invoices in one tap: Jack turns the quote into an invoice",
      "Get paid: ask for a deposit, see who owes you and remind them in one tap",
      "Your own page: today's jobs, customers and money on any phone",
      "Jobs and bookings: log and book jobs by message or voice note",
      "No lost enquiries: forward a customer's WhatsApp and Jack saves it as a job",
    ],
  },
  {
    key: "plus",
    name: "Pro Plus",
    price: 65,
    founding: { price: 39, code: "FOUNDING39" },
    tag: "Jack brings in more work",
    blurb: "More work and money in, with less chasing.",
    stripe: "https://buy.stripe.com/5kQ00ke5W38V64y6sg8ww05",
    email: "mailto:hello@askjack.uk?subject=Starting%20Ask%20Jack%20Pro%20Plus",
    features: [
      "Everything in Pro",
      "Get paid sooner: Jack chases invoices a week overdue",
      "Win more quotes: Jack spots the ones gone quiet and offers to chase",
      "Repeat work every year: Jack reminds customers when their gas check, boiler service or EICR is due",
      "Tax time sorted: snap a receipt, then send your accountant one private link with the lot",
      "More Google reviews: Jack asks customers for one after the job, if they agreed",
      "Fewer no-shows: customers get a reminder the day before",
      "No extra work: it all runs by itself, and you can switch any of it off",
    ],
  },
];

// Simple line icons.
const icons = {
  CHAT: "M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z",
  DOC: "M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z",
  POUND: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm2.5-12.25a2.25 2.25 0 0 0-4.25 1v5.75m-2-3h4.5m-4.5 3h7",
  PHONE: "M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z",
  MONITOR: "M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25",
  STAR: "M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z",
  CALENDAR: "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5",
  RECEIPT: "M9 14.25l6-6m4.5-3.493V21.75l-3.75-1.5-3.75 1.5-3.75-1.5-3.75 1.5V4.757c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0c1.1.128 1.907 1.077 1.907 2.185ZM9.75 9h.008v.008H9.75V9Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm4.125 4.5h.008v.008h-.008V13.5Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z",
  SHIELD: "M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z",
  MAP: "M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z",
  LOCK: "M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z",
  USER: "M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z",
  BADGE: "M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
};
type IconName = keyof typeof icons;

// The missed-call text-back, with a made-up business. The wording matches admin.py's default text,
// so check it when that changes.
const missedCall = {
  business: "Dave's Plumbing",
  textBack: "Hi, it's Dave's Plumbing. Sorry we missed your call. What can we help with? We'll call you back today.",
  reply: "Leaking tap under the sink. Any chance of tomorrow?",
};

const starting = [
  { title: "Pick a plan and start your free trial", body: "30 days free. Cancel before then and you pay nothing." },
  { title: "We set Jack up around your business", body: "Your number, your wording and a test call, usually within a day." },
  { title: "Start messaging Jack", body: "Say hi on WhatsApp. That's it." },
];

// Real customers only, with their permission. This section stays hidden while empty.
const testimonials: { quote: string; name: string; trade: string }[] = [];

// The things a careful buyer checks. All true today (ICO number on /privacy).
const trust: { label: string; icon: IconName }[] = [
  { label: "UK based", icon: "MAP" },
  { label: "ICO registered", icon: "BADGE" },
  { label: "UK GDPR", icon: "SHIELD" },
  { label: "Your data is never sold", icon: "LOCK" },
  { label: "Set up with you, by a person", icon: "USER" },
];

const ticks = ["Works through WhatsApp", "30 days free", "No contracts"];

function Icon({ name, className = "h-6 w-6" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d={icons[name]} />
    </svg>
  );
}

function Tick({ className = "text-brand" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={`h-5 w-5 flex-none ${className}`}>
      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
    </svg>
  );
}

function Button({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`inline-flex h-13 items-center justify-center rounded-full bg-brand px-7 text-center font-semibold text-white shadow-lg shadow-orange-700/25 transition hover:-translate-y-px hover:bg-[#bf3900] ${className}`}
    >
      {children}
    </Link>
  );
}

// A section's small orange label, big heading and intro, the same everywhere.
function Heading({ eyebrow, title, children, light = false, center = false }: { eyebrow: string; title: string; children?: React.ReactNode; light?: boolean; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`text-sm font-semibold uppercase tracking-widest ${light ? "text-brand-light" : "text-brand"}`}>{eyebrow}</p>
      <h2 className={`mt-3 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl ${light ? "text-white" : ""}`}>{title}</h2>
      {children && <p className={`mt-4 text-lg leading-8 ${light ? "text-slate-300" : "text-muted"}`}>{children}</p>}
    </div>
  );
}

// A small WhatsApp chat for the feature cards: no phone frame, just the chat.
function MiniChat({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Phone short label={label}>
      <WhatsAppHeader small />
      <WhatsAppScreen compact>{children}</WhatsAppScreen>
    </Phone>
  );
}

// A text message as the caller sees it: grey on the left from the business, green on the right from them.
function Sms({ from, children }: { from: "business" | "caller"; children: React.ReactNode }) {
  const caller = from === "caller";
  return (
    <div className={`w-fit max-w-[85%] whitespace-pre-line rounded-2xl px-3 py-1.5 ${caller ? "ml-auto bg-[#34c759] text-white" : "bg-[#e9e9eb]"}`}>
      {children}
    </div>
  );
}

// The caller's phone: a text thread with the business.
function TextThread({ initials, name, when, label, children }: { initials: string; name: string; when: string; label: string; children: React.ReactNode }) {
  return (
    <Phone short label={label}>
      <div className="flex flex-none items-center gap-2 border-b border-slate-200 bg-[#f6f6f6] px-4 py-1.5">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-b from-slate-400 to-slate-500 text-[10px] font-semibold text-white">{initials}</span>
        <span className="text-xs font-medium">{name}</span>
      </div>
      <div className="flex-1 space-y-2 bg-white px-3 py-3 text-[13px] leading-5">
        <p className="text-center text-[10px] text-slate-500">Text Message · {when}</p>
        {children}
      </div>
    </Phone>
  );
}

// A made-up quote, the way Ask Jack's PDF lays it out: the trade's name and logo, the lines, the total.
function QuotePaper() {
  return (
    <div role="img" aria-label="A quote PDF with the business's name, the work and the total, and an Accept button for the customer" className="mx-auto w-full max-w-[21rem] rounded-2xl bg-white p-4 text-sm shadow-xl shadow-slate-900/15 ring-1 ring-slate-900/10">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-bold">Dave&apos;s Plumbing</p>
          <p className="text-xs text-slate-500">Quote Q12 · for Mrs Patel</p>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-700 text-xs font-bold text-white">DP</span>
      </div>
      <div className="mt-3 space-y-2 border-y border-slate-100 py-2.5">
        {["w-3/4", "w-1/2"].map((width) => (
          <div key={width} className="flex items-center justify-between gap-4">
            <span className={`h-2 rounded-full bg-slate-200 ${width}`} />
            <span className="h-2 w-10 rounded-full bg-slate-200" />
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-slate-500">Bathroom</span>
        <span className="text-lg font-extrabold">£1,497.50</span>
      </div>
      <span className="mt-3 flex h-9 items-center justify-center rounded-lg bg-[#16a34a] font-semibold text-white">Accept</span>
    </div>
  );
}

// On phones each feature card takes most of the screen width, so the next one peeks in.
const swipeCard = "w-[85%] flex-none snap-center md:w-auto";

// One feature: icon, heading, a line of text, and a real-looking picture of it working.
function Feature({ icon, title, plan, body, children, className = "" }: { icon: IconName; title: string; plan: string; body: string; children: React.ReactNode; className?: string }) {
  return (
    <article className={`${swipeCard} flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md ${className}`}>
      <div className="p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-brand">
            <Icon name={icon} />
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">{plan}</span>
        </div>
        <h3 className="mt-4 text-xl font-bold tracking-tight">{title}</h3>
        <p className="mt-2 leading-7 text-muted">{body}</p>
      </div>
      {/* The picture sits on a soft panel at the bottom of the card. */}
      <div className="mt-auto flex flex-1 items-end bg-gradient-to-b from-slate-50 to-slate-100 px-5 py-5 sm:px-6">
        <div className="w-full">{children}</div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />

      <main className="flex flex-1 flex-col">
        {/* The founding offer, first thing on the page. Goes when founding.open is false. */}
        {founding.open && (
          <Link href="/#pricing" className="bg-brand px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#bf3900] sm:text-base">
            Founding offer: {founding.percentOff}% off for life for our first 10 customers.{" "}
            <span className="whitespace-nowrap underline underline-offset-4">See prices</span>
          </Link>
        )}

        {/* Hero */}
        <section data-has-trial className="relative overflow-hidden bg-night text-white">
          {/* A faint grid and a soft orange glow behind the phone. */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-10 h-[32rem] w-[32rem] rounded-full bg-brand/30 blur-3xl" />
          <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.1fr_1fr]">
            <div>
              {/* Who this page is for, and the way out for accountants, at the top where both will see it. */}
              <div className="flex flex-wrap items-center gap-2 text-sm sm:gap-3">
                <p className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 sm:px-4 font-medium text-slate-200">
                  <span className="hidden h-2 w-2 rounded-full bg-[#25d366] sm:block" aria-hidden="true" />
                  For UK tradespeople
                </p>
                <Link href="/accountants" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-3 font-semibold text-ink sm:px-4 shadow-sm transition hover:bg-orange-100">
                  I&apos;m an accountant <span aria-hidden="true" className="hidden sm:inline">→</span>
                </Link>
              </div>
              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-balance sm:text-6xl">
                Your business admin. <span className="text-brand-light">Sorted by Jack.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                Your AI assistant for missed calls, bookings, quotes and invoices. All through WhatsApp.
                So you can spend less time on paperwork and more time doing the work.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href={trialLink}>Start your 30-day free trial</Button>
                <Link
                  href="#how"
                  className="inline-flex h-13 items-center justify-center rounded-full border border-white/20 px-7 font-semibold text-white transition hover:bg-white/10"
                >
                  See how Jack works
                </Link>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-200">
                {ticks.map((tick) => (
                  <li key={tick} className="flex items-center gap-1.5">
                    <Tick className="text-brand-light" /> {tick}
                  </li>
                ))}
              </ul>
            </div>
            <WhatsAppPhone />
          </div>
        </section>

        {/* Trust strip */}
        <section aria-label="Why you can trust Ask Jack" className="border-b border-slate-200 bg-white">
          <ul className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-x-4 gap-y-4 px-5 py-6 text-sm font-medium text-slate-700 sm:px-6 md:flex md:flex-wrap md:justify-between">
            {trust.map((item) => (
              <li key={item.label} className="flex items-center gap-2 last:col-span-2">
                <Icon name={item.icon} className="h-5 w-5 flex-none text-brand" />
                {item.label}
              </li>
            ))}
          </ul>
        </section>

        {/* How it works */}
        <section id="how" className="bg-white">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
            <Heading eyebrow="How it works" title="Up and running in three steps" center>
              No app to install. If you can send a WhatsApp, you can use Jack.
            </Heading>
            <ol className="mt-10 grid gap-5 md:grid-cols-3">
              {starting.map((step, index) => (
                <li key={step.title} className="relative rounded-3xl border border-slate-200 bg-slate-50 p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-lg font-bold text-white">{index + 1}</span>
                  <h3 className="mt-6 text-lg font-bold">{step.title}</h3>
                  <p className="mt-2 leading-7 text-muted">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="bg-slate-50">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
            <Heading eyebrow="Features" title="Everything off your plate, from the first call to getting paid">
              Message Jack the way you&apos;d say it to a mate, by text, voice note or photo. You check everything before it reaches a customer.
            </Heading>

            <p className="mt-8 text-sm font-medium text-muted md:hidden">Swipe to see them all &rarr;</p>
            {/* On phones the cards swipe sideways in their own row, so the page stays short. The page itself never scrolls sideways. */}
            <div className="-mx-5 mt-4 flex items-start snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:mt-10 md:grid md:items-stretch md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-6">
              {/* My page: a real screenshot, with made-up customers and Ofcom drama numbers. */}
              <article className={`${swipeCard} grid overflow-hidden rounded-3xl bg-ink text-white shadow-sm md:col-span-2 md:grid-cols-2 lg:col-span-4`}>
                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-brand-light">
                      <Icon name="MONITOR" />
                    </span>
                    <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-slate-200">Pro</span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold tracking-tight">Your own page</h3>
                  <p className="mt-2 leading-7 text-slate-300">
                    Today&apos;s jobs, missed calls, customers and money, on any phone or computer. Add it to your home screen and it opens like an app.
                  </p>
                  <ul className="mt-5 space-y-2 text-sm text-slate-200">
                    {["Call back missed calls in one tap", "Directions to today's jobs", "Download all your data any time"].map((item) => (
                      <li key={item} className="flex gap-2"><Tick className="text-brand-light" /> {item}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center justify-center px-6 pb-8 pt-2 sm:px-8 lg:py-8">
                  <Image
                    src="/my-page-today.jpg"
                    alt="Ask Jack's own page on a phone: an overdue invoice, a new job request, and today's jobs with Call, Directions and Done"
                    width={780}
                    height={1400}
                    sizes="(min-width: 1024px) 18rem, 80vw"
                    className="w-full max-w-[15rem] rounded-3xl shadow-2xl shadow-black/40 ring-1 ring-white/10"
                  />
                </div>
              </article>

              <Feature
                className="lg:col-span-2"
                icon="PHONE"
                plan="Every plan"
                title="Missed calls, texted back"
                body="Calls ring you as normal first. The ones you can't answer get a text from your business in seconds, and you get an alert."
              >
                <TextThread initials="DP" name={missedCall.business} when="Today 10:01" label="A text from the business to a caller they missed, and the caller's reply">
                  <Sms from="business">{missedCall.textBack}</Sms>
                  <Sms from="caller">{missedCall.reply}</Sms>
                </TextThread>
              </Feature>

              <Feature
                className="lg:col-span-2"
                icon="DOC"
                plan="Pro"
                title="Quotes written for you"
                body="Tell Jack the job in a message or voice note. Jack writes a professional quote with your logo, prices it from your rates, and texts it to the customer when you're happy, or you forward the PDF yourself. They accept with a tap."
              >
                <QuotePaper />
              </Feature>

              <Feature
                className="lg:col-span-2"
                icon="RECEIPT"
                plan="Pro"
                title="Invoices in one tap"
                body="Tell Jack a job's done and he makes the invoice from the quote, with your bank details and your own invoice numbers. No typing it all out again."
              >
                <MiniChat label="A WhatsApp chat with Jack: finishing a job and making the invoice">
                  <Bubble from="you" time="11:32">Done J4</Bubble>
                  <Bubble from="jack" time="11:32">Done: Mrs Jones, boiler service. Nice one. Tap Make invoice to bill Mrs Jones.</Bubble>
                  <Buttons labels={["Make invoice"]} />
                </MiniChat>
              </Feature>

              <Feature
                className="lg:col-span-2"
                icon="POUND"
                plan="Pro"
                title="Get paid"
                body="Ask for a deposit on a quote, see who owes you at a glance, and send polite reminders in one tap. Customers pay straight to your bank."
              >
                <MiniChat label="A WhatsApp chat with Jack: who owes you">
                  <Bubble from="jack" time="19:05">{"Who owes you:\nINV-0002: Mrs Patel, £1,497.50, 6 days overdue\nINV-0003: Mr Smith, £85.00\nTotal: £1,582.50"}</Bubble>
                  <Buttons labels={["Send reminders"]} />
                </MiniChat>
              </Feature>

              <Feature
                className="lg:col-span-3"
                icon="CALENDAR"
                plan="Pro"
                title="Jobs and your diary"
                body="Log and book jobs with a message or a voice note. On Pro Plus, customers get a reminder the day before."
              >
                <MiniChat label="A WhatsApp chat with Jack: booking a job">
                  <Bubble from="you" time="07:15">Book Mrs Jones, boiler service, Tuesday 9am</Bubble>
                  <Bubble from="jack" time="07:15">Booked: Mrs Jones, boiler service, Tue 10 Nov, 9am.</Bubble>
                </MiniChat>
              </Feature>

              <Feature
                className="lg:col-span-3"
                icon="STAR"
                plan="Pro Plus"
                title="Jack follows up for you"
                body="Invoices a week overdue get a polite reminder, quotes gone quiet get chased, customers get a reminder the day before their job, and those who agreed are asked for a Google review. It all happens by itself, and you can switch each one off."
              >
                <TextThread initials="DP" name={missedCall.business} when="Mon 23 Nov 09:30" label="A polite payment reminder from the business, and the customer paying">
                  <Sms from="business">
                    Hi Mrs Jones, a quick reminder from {missedCall.business} that invoice INV-0244 for £450.00 is now due. You can see it here: <span className="text-[#027eb5] underline">app.askjack.uk/invoices/…</span>
                  </Sms>
                  <Sms from="caller">So sorry, slipped my mind! Just paid it now.</Sms>
                </TextThread>
              </Feature>

              <Feature
                className="lg:col-span-3"
                icon="BADGE"
                plan="Pro Plus"
                title="Repeat work, every year"
                body="Gas safety checks, boiler services and EICRs come round every year. A month before each one is due, Jack asks if you want the customer reminded, and texts them when you say yes. Only customers who've agreed, and only once."
              >
                <TextThread initials="DP" name={missedCall.business} when="Mon 7 Dec 10:00" label="A yearly reminder from the business about a gas safety check, and the customer booking it in">
                  <Sms from="business">{`Hi Mrs Jones, it's ${missedCall.business}. Your gas safety check is due on 12 January 2027. Reply to this text if you'd like to book it in.\nReply STOP to opt out.`}</Sms>
                  <Sms from="caller">Yes please! Any morning next week is fine.</Sms>
                </TextThread>
              </Feature>

              <Feature
                className="lg:col-span-3"
                icon="RECEIPT"
                plan="Pro Plus"
                title="Receipts sorted for tax"
                body="Snap a receipt and Jack reads the shop, total and VAT. Send TAX to see each quarter's money in and out, then share it all with your accountant by private link. No shoebox of receipts in the van."
              >
                <MiniChat label="A WhatsApp chat with Jack: saving a receipt from a photo">
                  <Bubble from="you" time="16:48">📷 Photo · RECEIPT</Bubble>
                  <Bubble from="jack" time="16:48">{"I read this receipt:\nShop: Screwfix\nTotal: £42.50\nVAT: £7.08\nFor: Materials\n\nReply YES to save it."}</Bubble>
                  <Bubble from="you" time="16:49">YES</Bubble>
                </MiniChat>
              </Feature>
            </div>
          </div>
        </section>

        {/* Calculator */}
        <section className="relative overflow-hidden bg-ink">
          <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-brand/25 blur-3xl" />
          <div className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
            <Heading eyebrow="Missed-call calculator" title="What are missed calls costing you?" light>
              Move the sliders or type your own numbers.
            </Heading>
            <div className="mt-10">
              <Calculator />
            </div>
          </div>
        </section>

        {testimonials.length > 0 && (
          <section>
            <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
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

        {/* Pricing */}
        <section id="pricing" data-has-trial className="bg-white">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
            <Heading eyebrow="Pricing" title="Simple pricing" center>
              30 days free on any plan. No contract. No VAT on top.
            </Heading>
            {founding.open && (
              <div className="mx-auto mt-8 max-w-2xl rounded-2xl border-2 border-brand bg-orange-50 px-6 py-5 text-center text-ink">
                <p className="text-balance text-xl font-extrabold tracking-tight sm:text-2xl">Founding offer: {founding.percentOff}% off for life</p>
                <p className="mt-1.5">
                  For our first 10 customers, on any plan. You keep your price for as long as you stay on your plan, and the discount&apos;s added for you at checkout.
                </p>
              </div>
            )}
            <div className="mt-10 grid items-stretch gap-6 md:grid-cols-3">
              {plans.map((plan) => {
                const main = plan.key === "pro";
                // Pro Plus gets a warm tint, so it reads as the step up rather than a plain extra.
                const plus = plan.key === "plus";
                const price = founding.open ? plan.founding.price : plan.price;
                // Stripe fills the discount code in by itself when it's on the end of the payment link.
                const pay = founding.open ? `${plan.stripe}?prefilled_promo_code=${plan.founding.code}` : plan.stripe;
                return (
                  <div
                    key={plan.key}
                    className={`relative flex flex-col rounded-3xl p-8 ${main ? "order-first bg-ink text-white shadow-2xl shadow-slate-900/25 ring-2 ring-brand md:order-none" : plus ? "border-2 border-orange-200 bg-gradient-to-b from-orange-50 to-white" : "border border-slate-200 bg-white"}`}
                  >
                    <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${main ? "bg-brand text-white" : plus ? "bg-orange-100 text-brand" : "bg-slate-100 text-slate-600"}`}>
                      {plan.tag}
                    </span>
                    <h3 className="mt-5 text-xl font-bold">{plan.name}</h3>
                    <p className={`mt-1 ${main ? "text-slate-300" : "text-muted"}`}>{plan.blurb}</p>
                    <p className="mt-6 text-5xl font-extrabold tracking-tight">
                      &pound;{price}<span className={`text-lg font-medium ${main ? "text-slate-300" : "text-muted"}`}> a month</span>
                    </p>
                    {founding.open && (
                      <p className={`mt-2 text-sm font-semibold ${main ? "text-brand-light" : "text-brand"}`}>
                        Founding price, {founding.percentOff}% off for life.{" "}
                        <span className={`whitespace-nowrap font-medium ${main ? "text-slate-300" : "text-muted"}`}>Normal price &pound;{plan.price}.</span>
                      </p>
                    )}
                    <ul className={`mt-8 flex-1 space-y-3 border-t pt-8 ${main ? "border-white/10" : "border-slate-200"}`}>
                      {plan.features.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <Tick className={main ? "text-brand-light" : "text-brand"} />
                          <span>
                            {item.includes(": ") ? (
                              <>
                                <strong className="font-semibold">{item.split(": ")[0]}:</strong> {item.split(": ").slice(1).join(": ")}
                              </>
                            ) : (
                              item
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={PAYMENTS_LIVE ? pay : plan.email}
                      className={`mt-10 inline-flex h-13 items-center justify-center rounded-full px-6 text-center font-semibold transition ${main ? "bg-brand text-white shadow-lg shadow-orange-700/30 hover:bg-[#bf3900]" : "border border-slate-300 hover:border-brand hover:text-brand"}`}
                    >
                      Start your 30-day free trial
                    </a>
                    <p className={`mt-3 text-center text-sm ${main ? "text-slate-300" : "text-muted"}`}>
                      {PAYMENTS_LIVE
                        ? `Your 30 free days start when Jack is set up and working, not when you pay. Then £${price} a month. Cancel any time.`
                        : "We'll be in touch within one working day."}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-2xl border border-slate-200 bg-slate-50 px-6 py-6 text-center sm:flex-row sm:text-left">
              <div>
                <p className="text-lg font-bold">Not sure if it&apos;s right for you?</p>
                <p className="mt-1 text-muted">
                  Ask James, who sets every customer up. Email <a href={askJames} className="font-semibold text-ink underline">{email}</a> and say what you do.
                </p>
              </div>
              <a
                href={askJames}
                className="inline-flex h-13 shrink-0 items-center justify-center rounded-full bg-ink px-7 text-center font-semibold text-white transition hover:bg-slate-700"
              >
                Message James
              </a>
            </div>
          </div>
        </section>

        {/* Accountants: a different customer, so it's one card that leads to their own page. */}
        <section id="accountants" className="border-t border-slate-200 bg-white">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
            <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-slate-100 px-6 pt-8 sm:px-10 sm:pt-10 md:grid-cols-[1.1fr_1fr]">
              <div className="md:pb-10">
                <Heading eyebrow="For accountants" title="Your clients send receipts on WhatsApp">
                  They send a photo and Jack reads it. You check it, then download the lot in a spreadsheet.
                </Heading>
                <p className="mt-4 leading-7">Free for 60 days with up to 3 clients. Then from £15 a month for up to 5.</p>
                <Link
                  href="/accountants"
                  className="mt-7 inline-flex h-13 items-center justify-center rounded-full bg-ink px-7 text-center font-semibold text-white transition hover:bg-slate-700"
                >
                  See the accountants page
                </Link>
              </div>
              {/* The top of the real page. The rest of the picture runs off the bottom of the card. */}
              <div className="mx-auto h-72 w-full max-w-md overflow-hidden rounded-t-2xl border border-b-0 border-slate-200 bg-white shadow-xl sm:h-96">
                <Image src="/accountant-clients.jpg" width={932} height={1124} sizes="(min-width: 768px) 28rem, 90vw" className="w-full"
                  alt="An accountant's list of clients, showing who has sent receipts. The names are made up." />
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section id="questions" className="bg-slate-50">
          <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-6 sm:py-20">
            <Heading eyebrow="FAQs" title="Questions, answered" center />
            <Questions />
            <div data-has-trial className="mt-10 flex flex-col items-center gap-3 rounded-3xl border border-slate-200 bg-white p-8 text-center">
              <p className="text-lg font-bold">Still deciding? Try Jack free for 30 days.</p>
              <Button href={trialLink}>Start your 30-day free trial</Button>
            </div>
          </div>
        </section>

        {/* Closing */}
        <section data-has-trial className="relative overflow-hidden bg-night">
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-brand/25 blur-3xl" />
          <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center px-5 py-16 text-center sm:px-6 sm:py-20">
            <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">Get your evenings back.</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
              Let Jack handle the admin while you focus on running your business.
            </p>
            <Button href={trialLink} className="mt-9">Start your 30-day free trial</Button>
            <p className="mt-5 text-sm font-medium text-slate-400">No app. No contract. No hassle.</p>
          </div>
        </section>
      </main>

      <SiteFooter />
      <StickyTrial />
    </div>
  );
}
