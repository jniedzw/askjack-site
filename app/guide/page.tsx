import type { Metadata } from "next";

import PageShell from "../ui/page-shell";

export const metadata: Metadata = {
  title: "How to use Ask Jack | Ask Jack",
  description: "A simple guide to Ask Jack: missed calls, jobs, quotes, invoices and your own page.",
};

type Row = [string, string];

const sections: { heading: string; intro?: string; rows: Row[]; plan?: string }[] = [
  {
    heading: "1. Missed calls",
    intro: "This happens on its own once we've set up your phone.",
    rows: [
      ["You miss a call", "Your phone sends it to the number we set up for you."],
      ["Jack texts them back", "Your caller gets a text from your business within seconds."],
      ["You get told", "An alert on WhatsApp (or by text) says who rang, and any reply they send comes to you."],
      ["Family and friends", "Numbers on your list never get the text. You still hear that they rang."],
      ["Switch it off", "Dial ##002# and press call. Missed calls then ring out as normal. Your network can turn your old voicemail back on."],
    ],
  },
  {
    heading: "2. Talk to Jack on WhatsApp",
    plan: "Pro",
    intro: "Say \"hi\" to Jack. You'll get your day at a glance and three buttons: Jobs, Money and More. Or just write what you want in your own words.",
    rows: [
      ["Log a job", "Who it's for, where, their number and the work, however you like to write it."],
      ["Customer enquiries", "A customer messaged your own WhatsApp? Forward their messages, photos and contact card to Jack. He saves it all as a new job and asks for anything missing."],
      ["Job requests", "Send REQUESTS ON for your own page where customers tell you about a job, add photos and say when suits them. Put the link on your website, Google profile or Facebook. Each request comes straight to you, and nothing is booked until you say. Send REQUESTS to see what's waiting, or REQUESTS OFF to take the page down."],
      ["Book a job", "The job and when, like \"Mrs Jones, boiler service, Tuesday 9am\". When a customer accepts a quote, tap Book it in and Jack just asks when."],
      ["What's on", "Your jobs for the next 7 days. You also get a week ahead every Sunday evening."],
      ["Your month", "On the 1st, Jack sends a round-up of last month: missed calls caught, quotes and money. Send MONTH any time for this month so far."],
      ["Repeat visits", "Book them in one go, like \"Mrs Jones, wasp nest, tomorrow 9am and again in 2 weeks\"."],
      ["Move or cancel", "MOVE J4 Thursday 2pm, or CANCEL J4. You can use the customer's name instead of J4."],
      ["Reminders (Pro Plus)", "The day before a booked job, Jack texts the customer when you're coming. Send REMINDERS OFF to stop them."],
      ["Yearly checks (Pro Plus)", "Gas safety checks, boiler services and EICRs come round every year. When you mark one done, Jack offers to remember it, or send YEARLY J4 gas. A month before the next one is due, Jack asks if you want the customer reminded, and only texts them if you say yes and they agreed. Send DUE to see what's coming up."],
      ["Job done", "Tell Jack a job's finished, and he'll offer to invoice it."],
      ["Undo", "Send UNDO and Jack puts back the last thing he did."],
      ["Not sure what he meant?", "Ask \"why?\" and Jack explains his last reply, and what to send if he got it wrong."],
      ["Two customers, same name", "Jack asks if it's the same person. If not, he keeps them apart, like Mrs Jones (Bootle). Customers only ever see their own name."],
    ],
  },
  {
    heading: "3. Quotes and invoices",
    plan: "Pro",
    intro: "Send the job and the price by typing, a voice note, or a photo of your notes with a caption.",
    rows: [
      ["New quote", "Jack sends back a draft PDF for you to check. Tap Change to fix anything in your own words."],
      ["Finish quote", "When it's right, tap Finish quote for the clean version, ready to go. Forward the PDF yourself on WhatsApp or email, or let Jack send it."],
      ["Send to customer", "Tap Send to customer, or reply SEND, and Jack texts them a link where they can see and accept it. You're told when they do. If Jack asks for their mobile, type it or share their contact."],
      ["Ask for a deposit", "Say it with the quote, like \"with a 200 deposit\", or send DEPOSIT Q12 200 (or 20%). The customer sees how to pay it when they accept. When it arrives, send DEPOSIT Q12 PAID and it comes off the invoice. The money goes straight to your bank."],
      ["Chase a quote", "Send NUDGE Q12 and Jack sends the customer one friendly follow-up. On Pro Plus, he also asks you about quotes with no answer after 3 days."],
      ["Make invoice", "Turns the quote into an invoice with your bank details. Tap Make an invoice in the Money menu and pick the quote, accepted ones first."],
      ["Quick setup", "Send a photo of one of your old invoices with the caption SETUP. Jack reads your details and bank details off it, and your invoice numbers carry on. Nothing is saved until you reply YES."],
      ["Your prices", "Save them once, like \"PRICE boiler service 85\", and Jack uses them in quotes. Send PRICES with a list, one a line, or photos of your price list or old invoices, to save lots at once. Sending several photos? Send them, then reply PRICES."],
    ],
  },
  {
    heading: "4. Money",
    plan: "Pro",
    rows: [
      ["Who owes me", "Unpaid invoices, oldest first, with how overdue each one is."],
      ["Send reminders", "Tap it under Who owes me, and Jack texts overdue customers a polite reminder. To chase one customer, even before it's due, send REMIND and their name, or just say \"Dan hasn't paid\"."],
      ["Payment reminders (Pro Plus)", "Turn it on in Settings on My page, and Jack texts one polite reminder when an invoice you've sent is a week overdue."],
      ["Mark as paid", "Tell Jack which invoice has been paid."],
      ["My quotes", "Your open quotes: drafts to check, ones ready to send, and ones waiting for an answer."],
      ["Receipts (Pro Plus)", "Send a photo of a receipt with the caption RECEIPT, or tap Add a receipt in the Money menu. Jack reads the shop, date, total and VAT and saves it when you reply YES. Or type it, like EXPENSE Screwfix 42.50 materials. Send TAX for this tax quarter's money in and out. Jack doesn't send anything to HMRC."],
      ["Your accountant (Pro Plus)", "Send ACCOUNTANT for a private link to forward to them, or tap For your accountant in Money on My page. They see your money in, money out and receipts for that tax quarter and can download them, with no login. They don't see your customers' phone numbers, addresses or your notes. Send ACCOUNTANT LAST for last quarter or ACCOUNTANT YEAR for the tax year. Links stop after 30 days, and you can turn one off sooner on My page. If your accountant uses Ask Jack too, they can send you a link to connect. Say YES and they can see the same records any time, until you send DISCONNECT ACCOUNTANT."],
      ["Reviews (Pro Plus)", "If a customer ticked the box when they accepted, Jack asks them for a review the day after the job."],
    ],
  },
  {
    heading: "5. Your own page",
    plan: "Pro",
    intro: "Tap My page in Jack's More menu for a private link. It works once, so don't forward it. You stay logged in as long as you use it at least once a month. To open it like an app, add it to your home screen: on an iPhone in Safari, tap Share then Add to Home Screen; on Android in Chrome, tap ⋮ then Add to Home screen.",
    rows: [
      ["Today", "New job requests, anything overdue, missed calls from the last 24 hours with a Call back button, today's jobs with Call and Directions, and what you're owed."],
      ["Jobs", "Your week, or every job. Change the details or the booking, add photos, mark it done, or cancel it. Tap a free day to book a new job in."],
      ["Customers", "Everyone you've worked for, with their history and your notes, like a gate code. If a customer asks you to remove their details, you can delete them here."],
      ["Money", "What you're owed and how much of it is overdue, then your unpaid invoices (overdue ones first), paid ones and open quotes. Send, Mark as paid, or open the PDF."],
      ["Settings", "Your details, bank details and logo for quotes and invoices, your next invoice and quote numbers, your prices, and your job request page's link. Paste in a whole price list at once."],
    ],
  },
];

const goodToKnow = [
  "Jack never makes up a price. Prices come from you or your saved list, and you check every quote before it goes.",
  "Send EXPORT any time for all your jobs, quotes and invoices as a spreadsheet. For your job photos too, tap Download in Settings on My page.",
  "Jack only texts your customers about their own job. No marketing, ever.",
  "Stuck? Send HELP to Jack, or email hello@askjack.uk.",
  "To update your card, download receipts or cancel, use Manage subscription at the bottom of askjack.uk.",
];

export default function Guide() {
  return (
    <PageShell
      eyebrow="Guide"
      title="How to use Ask Jack"
      intro="Everything in one place. No app to learn: it all happens on your phone and in WhatsApp."
    >

      {sections.map((section) => (
        <section key={section.heading} className="mt-10">
          <h2 className="flex items-center gap-3 text-xl font-bold">
            {section.heading}
            {section.plan && (
              <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-semibold text-orange-800">
                {section.plan}
              </span>
            )}
          </h2>
          {section.intro && <p className="mt-2 leading-7 text-muted">{section.intro}</p>}
          <dl className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm">
            {section.rows.map(([title, text]) => (
              <div key={title} className="grid gap-1 px-5 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
                <dt className="font-semibold">{title}</dt>
                <dd className="leading-7 text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}

      <section className="mt-10">
        <h2 className="text-xl font-bold">Good to know</h2>
        <ul className="mt-4 space-y-2">
          {goodToKnow.map((item) => (
            <li key={item} className="flex gap-2 leading-7 text-muted">
              <span className="text-brand" aria-hidden="true">•</span>
              {item}
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
