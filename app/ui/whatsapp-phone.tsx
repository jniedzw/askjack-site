"use client";

import { useEffect, useRef, useState } from "react";

import { Bubble, Buttons } from "./bubble";
import { Phone, WhatsAppHeader, WhatsAppScreen } from "./phone";

// The hero picture: Jack catches a missed call, the quote gets made and sent, and the job is booked.
// Made-up customer, an Ofcom drama number (07700 900xxx), and Jack's real wording: the
// missed_call_alert template, whatsapp.py's draft, final and send replies, the quote-accepted
// template, and the booking reply (diary.py's dates). Check it when those change.
type Step = { from: "you" | "jack"; time: string; text: React.ReactNode; pdf?: string; buttons?: string[] };

const steps: Step[] = [
  { from: "jack", time: "10:01", text: "Missed call from +447700900456. Status: we texted them back. Sent by Ask Jack." },
  { from: "you", time: "18:42", text: "Quote Mrs Patel bathroom, 3 days, 650 materials" },
  {
    from: "jack",
    time: "18:42",
    pdf: "Quote Q12.pdf",
    text: (
      <>
        Quote for Mrs Patel ready to check (Q12): Bathroom, <strong>£1,497.50</strong>, 3 lines of work. Check it, then tap Finish quote (or send FINAL Q12).
      </>
    ),
    buttons: ["Finish quote", "Change"],
  },
  { from: "you", time: "18:43", text: "Finish quote" },
  {
    from: "jack",
    time: "18:43",
    text: "Mrs Patel's quote is finished (Q12). Tap Send to customer to text it to them, or forward this PDF yourself.",
    buttons: ["Send to customer"],
  },
  { from: "you", time: "18:43", text: "Send to customer" },
  { from: "jack", time: "18:43", text: "Sent Mrs Patel their quote (+447700900456). I'll text you if they accept." },
  {
    from: "jack",
    time: "20:15",
    text: "Good news: Mrs Patel accepted quote Q12 for £1,497.50. Tap below to book it in.",
    buttons: ["Book it in"],
  },
  { from: "jack", time: "20:16", text: "When's Mrs Patel's job? Like: Monday 9am, or Mon to Fri for a longer job." },
  { from: "you", time: "20:16", text: "Mon to Wed, 8am" },
  { from: "jack", time: "20:16", text: "Booked: Mrs Patel, Bathroom, Mon 16 Nov to Wed 18 Nov, 8am." },
];

// A moment between messages, like a real chat, and a longer rest on the booking before it starts again.
const PAUSE_MS = 1800;
const REST_MS = 9000;

export default function WhatsAppPhone() {
  // The whole chat is in the page for search engines, no-JS and reduced motion. With JS it plays through.
  const [shown, setShown] = useState(steps.length);
  const screen = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let count = 1;
    let timer: ReturnType<typeof setTimeout>;
    const next = () => {
      count = count >= steps.length ? 1 : count + 1;
      setShown(count);
      timer = setTimeout(next, count >= steps.length ? REST_MS : PAUSE_MS);
    };
    // Start from the first message on the next tick, not during the effect itself.
    timer = setTimeout(() => {
      setShown(count);
      timer = setTimeout(next, PAUSE_MS);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Keep the newest message in view, like WhatsApp does. Only the chat scrolls, never the page.
  useEffect(() => {
    const element = screen.current;
    if (element) element.scrollTo({ top: element.scrollHeight, behavior: shown === 1 ? "auto" : "smooth" });
  }, [shown]);

  return (
    <figure className="relative mx-auto w-full max-w-[21rem]">
      <Phone tall label="A WhatsApp chat with Jack: a missed call is texted back, a quote is made and sent, the customer accepts, and the job is booked in">
        <WhatsAppHeader />
        <WhatsAppScreen ref={screen}>
          {steps.slice(0, shown).map((step, index) => (
            <div key={index} className="animate-message space-y-1">
              <Bubble from={step.from} time={step.time}>
                {step.pdf && (
                  <span className="mb-1.5 flex items-center gap-2 rounded-md bg-slate-100 px-2.5 py-2">
                    <span className="rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white">PDF</span>
                    <span className="truncate text-xs font-medium">{step.pdf}</span>
                  </span>
                )}
                {step.text}
              </Bubble>
              {step.buttons && <Buttons labels={step.buttons} />}
            </div>
          ))}
        </WhatsAppScreen>
      </Phone>
      <figcaption className="mt-4 text-center text-sm text-slate-400">
        A made-up example, in Jack&apos;s real words. You check every quote first.
      </figcaption>
    </figure>
  );
}
