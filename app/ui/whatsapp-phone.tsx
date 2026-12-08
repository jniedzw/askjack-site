import { Bubble, Buttons } from "./bubble";
import { Phone, WhatsAppHeader, WhatsAppScreen } from "./phone";

// The hero picture: a quote on WhatsApp, with a made-up customer and job.
// The wording matches Jack's real reply in the app (whatsapp.py), so check it when that changes.
// It sits on the dark hero, so the caption is light.
export default function WhatsAppPhone() {
  return (
    <figure className="mx-auto w-full max-w-xs">
      <Phone tall label="A WhatsApp chat where a tradesperson asks Jack for a quote and gets a PDF back">
        <WhatsAppHeader />
        <WhatsAppScreen>
          <Bubble from="you" time="18:42">Quote Mrs Patel bathroom, 3 days, 650 materials</Bubble>
          <Bubble from="jack" time="18:42">
            <span className="mb-1.5 flex items-center gap-2 rounded-md bg-slate-100 px-2.5 py-2">
              <span className="rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white">PDF</span>
              <span className="truncate text-xs font-medium">Quote Q12.pdf</span>
            </span>
            Quote for Mrs Patel ready to check (Q12): Bathroom, <strong>£1,497.50</strong>, 3 lines of work. Check it, then tap Finish quote (or send FINAL Q12).
          </Bubble>
          <Buttons labels={["Finish quote", "Change"]} />
        </WhatsAppScreen>
      </Phone>
      <figcaption className="mt-4 text-center text-sm text-slate-400">
        Priced from your rates. You check it first.
      </figcaption>
    </figure>
  );
}
