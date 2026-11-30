"use client";

import Link from "next/link";
import { useState } from "react";

// Short answers: the Guide has the detail. The first eight show until someone asks for more or searches.
const questions = [
  { question: "Do I need an app?", answer: "No. It all works in WhatsApp, plus a private web page for your jobs and money." },
  { question: "Do I keep my phone number?", answer: "Yes. Only the calls you don't answer go to Jack." },
  { question: "Does Jack set my prices?", answer: "Never. He uses your prices, and you check every quote before it's sent." },
  { question: "Can quotes and invoices look like mine?", answer: "Yes: your logo, your colours, and your invoice numbers carry on from your last one." },
  { question: "Will it text my family and friends?", answer: "No. Numbers on your family and friends list never get a text." },
  { question: "What does it cost to start?", answer: "Nothing for 30 days. Cancel before then and you pay nothing." },
  { question: "Can I stop any time?", answer: "Yes. There's no contract, and you can cancel online in a couple of taps." },
  { question: "What about my data?", answer: "It's yours. Download it all any time, and it's never sold." },
  { question: "Is it a real person texting my customers?", answer: "No. It's an automatic text in your business name, in wording you agree." },
  { question: "Do my customers see Ask Jack?", answer: "Texts come from your business, and quotes carry your name, logo and colours." },
  { question: "Can I send a voice note or a photo?", answer: "Yes. Jack turns voice notes into text and reads photos of notes, price lists and old invoices." },
  { question: "What if I make a mistake?", answer: "Send UNDO and Jack puts back the last thing he did, or fix it on your own page." },
  { question: "Will it work with my phone?", answer: "It works with most UK mobiles. We set it up with you and make a test call." },
  { question: "Does it work for WhatsApp calls?", answer: "No. Only normal phone calls can be diverted." },
  { question: "Does diverting calls cost me anything?", answer: "It depends on your tariff, but it's usually included. Worth a quick check." },
  { question: "What if a customer doesn't want the texts?", answer: "They reply STOP and never get another. We never send marketing." },
  { question: "What if something goes wrong?", answer: "Alerts fall back to a normal text, and we're told straight away." },
  { question: "What if I go on holiday?", answer: "Tell us and we'll pause it, or change the text while you're away." },
  { question: "Can I change plans?", answer: "Yes. Email us and we'll move you between Starter and Pro." },
  { question: "Is VAT added to the price?", answer: "No. The price you see is the price you pay." },
];

const SHOWN_AT_FIRST = 8;

export default function Questions() {
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);
  const words = search.trim().toLowerCase();

  const matching = words
    ? questions.filter((item) => `${item.question} ${item.answer}`.toLowerCase().includes(words))
    : questions;
  const shown = words || showAll ? matching : matching.slice(0, SHOWN_AT_FIRST);

  return (
    <div className="mt-8">
      <input
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search questions, like holiday or VAT"
        aria-label="Search questions"
        className="h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-base outline-none transition focus:border-brand focus:ring-2 focus:ring-orange-200"
      />

      {shown.length > 0 ? (
        <div className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {shown.map((item) => (
            // Opened when searching, so the answer shows straight away.
            <details key={item.question} open={Boolean(words)} className="group px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {item.question}
                <span className="text-xl text-brand transition group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-2 leading-7 text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      ) : (
        <p className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-muted">
          Nothing on that yet. Email{" "}
          <a href="mailto:hello@askjack.uk" className="font-semibold text-ink underline">hello@askjack.uk</a>{" "}
          and we&apos;ll answer.
        </p>
      )}

      {!words && !showAll && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="mt-4 font-semibold text-ink hover:text-brand"
        >
          Show all {questions.length} questions &darr;
        </button>
      )}

      <p className="mt-6 text-muted">
        More detail in the <Link href="/guide" className="font-semibold text-ink underline">guide</Link>, or email{" "}
        <a href="mailto:hello@askjack.uk" className="font-semibold text-ink underline">hello@askjack.uk</a>.
      </p>
    </div>
  );
}
