"use client";

import Link from "next/link";
import { useState } from "react";

import { founding } from "./founding";

// Short answers: the Guide has the detail. The first few show until someone asks for more or searches.
const questions = [
  { question: "Do I need an app?", answer: "No. It all works in WhatsApp, plus a private web page for your jobs and money." },
  { question: "Do I keep my phone number?", answer: "Yes. Only the calls you don't answer go to Jack." },
  { question: "Does Jack set my prices?", answer: "Never. He uses your prices, and you check every quote before it's sent." },
  { question: "Can quotes and invoices look like mine?", answer: "Yes: your logo, your colours, and your invoice numbers carry on from your last one." },
  { question: "Will it text my family and friends?", answer: "No. Numbers on your family and friends list never get a text." },
  { question: "What does it cost to start?", answer: "Nothing for 30 days. Cancel before then and you pay nothing." },
  ...(founding.open
    ? [{ question: "What's the founding offer?", answer: `${founding.percentOff}% off for our first 10 customers, on any plan, for as long as you stay on it. The discount's added for you at checkout. Once the 10 places have gone, new customers pay the normal price.` }]
    : []),
  { question: "Can I stop any time?", answer: "Yes. There's no contract, and you can cancel online in a couple of taps." },
  { question: "What about my data?", answer: "It's yours. Download it all any time, and it's never sold." },
  { question: "Can I send quotes and invoices myself?", answer: "Yes. Every quote and invoice comes to you as a PDF, so you can forward it on WhatsApp or by email, or let Jack text it to the customer for you. You can also save it from your own page." },
  { question: "Customers message me on my own WhatsApp. Can Jack help?", answer: "Yes, on Pro. Forward their messages, photos and contact card to Jack and he turns them into a new job, so nothing gets lost in your chats." },
  { question: "Can customers book themselves in?", answer: "They can ask, on Pro. Your job request page lets them send you the job, photos and the days that suit. You decide what gets booked, so nobody fills your diary for you." },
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
  { question: "What do I need to sign up?", answer: "Just a few details, like your business name and mobile network. It's a 5-minute form, and we sort out your Ask Jack number for you." },
  { question: "Can I change plans?", answer: "Yes, any time. Switch between Starter, Pro and Pro Plus online where you manage your payments, or email us and we'll do it." },
  { question: "Is VAT added to the price?", answer: "No. The price you see is the price you pay." },
  { question: "What's the difference between the plans?", answer: "Starter texts back missed calls. Pro adds jobs, quotes and invoices on WhatsApp. Pro Plus has Jack follow up by himself: a reminder about invoices a week overdue, a nudge on quotes gone quiet, a reminder the day before each job, a review request after it, and a reminder when a yearly check or service is due. It also keeps your receipts and expenses for tax, and shares them with your accountant by private link." },
  { question: "How do I give Jack my prices?", answer: "Type them, paste a list, or send a photo of a price list or an old invoice." },
  { question: "How do customers accept a quote?", answer: "They get a link to view it and tap Accept, and Jack tells you straight away." },
  { question: "How do customers pay me?", answer: "Straight to your bank, using the details on your invoice. Jack never touches your money." },
  { question: "What if the caller withheld their number?", answer: "There's no number to text, but you still get an alert about the call." },
  { question: "Will someone who rings twice get two texts?", answer: "No. A caller gets one text back a day, however often they ring." },
  { question: "Can I see everything on a computer?", answer: "Yes. Your private page works on any phone, tablet or computer." },
  { question: "I'm not great with tech. Is that a problem?", answer: "Not at all. If you can send a WhatsApp, you can use Jack, and we set it up with you." },
];

const SHOWN_AT_FIRST = founding.open ? 9 : 8;

// Little words that don't say what someone's asking about, so searching ignores them.
const IGNORED = new Set(
  "a an and are be can could do does for get got how i if im is it its me my of on or the to what whats when where which who will with would you your".split(" "),
);

// Words people might use for the same thing. Each group counts as one word when searching.
const SAME_MEANING = [
  ["cost", "price", "fee", "charge", "much", "expensive", "cheap", "monthly", "subscription", "discount", "offer", "founding"],
  ["pay", "paid", "payment", "money", "bank"],
  ["cancel", "stop", "quit", "leave", "end", "contract", "tie"],
  ["holiday", "away", "pause", "vacation", "break"],
  ["phone", "mobile", "number", "iphone", "android", "sim"],
  ["text", "sms", "message", "messages"],
  ["call", "ring", "rang", "missed", "divert", "forward", "forwarding"],
  ["data", "privacy", "gdpr", "information", "secure", "safe"],
  ["app", "download", "install"],
  ["mistake", "wrong", "undo", "error", "fix"],
  ["customer", "client", "caller"],
  ["vat", "tax"],
  ["quote", "estimate", "quotes"],
  ["invoice", "bill", "invoices"],
  ["tech", "technical", "computer", "laptop", "tablet", "easy", "hard"],
  ["trial", "free", "start", "try"],
  ["plan", "plans", "starter", "pro", "upgrade"],
];

// Cut word endings, so "costs", "costing" and "cost" all match.
function stem(word: string) {
  return word.replace(/(ing|ed|s)$/, "") || word;
}


function wordsIn(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter((word) => word && !IGNORED.has(word));
}

// True if two words are the same apart from one letter, so a small typo still matches.
function nearlySame(a: string, b: string) {
  if (a === b) return true;
  // Short words and groups must match exactly: "#1" isn't a typo for "#2".
  if (a.startsWith("#") || b.startsWith("#")) return false;
  if (Math.abs(a.length - b.length) > 1 || Math.min(a.length, b.length) < 4) return false;
  let i = 0;
  let j = 0;
  let differences = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
      continue;
    }
    if (++differences > 1) return false;
    if (a.length > b.length) i++;
    else if (b.length > a.length) j++;
    else {
      i++;
      j++;
    }
  }
  return differences + (a.length - i) + (b.length - j) <= 1;
}

// The group a word belongs to (like "#0"), or the word's own stem. A small typo still finds its group.
function meaning(word: string) {
  const stemmed = stem(word);
  const group = SAME_MEANING.findIndex((words) => words.some((w) => nearlySame(stem(w), stemmed)));
  return group >= 0 ? `#${group}` : stemmed;
}

// How well a question matches the search: each searched word found counts, more in the question than the answer.
function score(item: { question: string; answer: string }, searched: string[]) {
  const inQuestion = wordsIn(item.question).map(meaning);
  const inAnswer = wordsIn(item.answer).map(meaning);
  let total = 0;
  for (const word of searched) {
    const found = (words: string[]) => words.some((w) => nearlySame(w, word));
    if (found(inQuestion)) total += 2;
    else if (found(inAnswer)) total += 1;
  }
  return total;
}

export default function Questions() {
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);
  const words = search.trim().toLowerCase();

  // Best matches first. Words like "how" and "do" are ignored, so they don't match everything.
  const searched = wordsIn(words).map(meaning);
  const matching = searched.length
    ? questions
        .map((item) => ({ item, points: score(item, searched) }))
        .filter(({ points }) => points > 0)
        .sort((a, b) => b.points - a.points)
        // Drop weak matches when there are strong ones, so the list stays short.
        .filter(({ points }, _, list) => points * 2 >= list[0].points)
        .map(({ item }) => item)
    : words
      ? []
      : questions;
  const shown = words || showAll ? matching : matching.slice(0, SHOWN_AT_FIRST);

  return (
    <div className="mt-10">
      <div className="relative">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search questions, like holiday or VAT"
          aria-label="Search questions"
          className="h-14 w-full rounded-2xl border border-slate-300 bg-white pl-12 pr-4 text-base shadow-sm outline-none transition focus:border-brand focus:ring-4 focus:ring-orange-100"
        />
      </div>

      {shown.length > 0 ? (
        <div className="mt-4 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {shown.map((item) => (
            // Opened when searching, so the answer shows straight away.
            <details key={item.question} open={Boolean(words)} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold transition hover:bg-slate-50 [&::-webkit-details-marker]:hidden">
                {item.question}
                <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="h-5 w-5 flex-none text-brand transition group-open:rotate-180">
                  <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                </svg>
              </summary>
              <p className="-mt-1 px-5 pb-5 leading-7 text-muted">{item.answer}</p>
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
          className="mt-4 inline-flex min-h-11 items-center rounded-full px-1 font-semibold text-ink hover:text-brand"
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
