import { Avatar, Bubble, Buttons } from "./bubble";

// Sits on the dark hero, so the chat sets its own dark text.
// An illustration of a quote on WhatsApp, with a made-up customer and job.
// The wording matches Jack's real reply in the app (whatsapp.py), so check it when that changes.
export default function WhatsAppPhone() {
  return (
    <figure className="mx-auto w-full max-w-xs">
      <div
        role="img"
        aria-label="A WhatsApp chat where a tradesperson asks Jack for a quote and gets a PDF back"
        className="overflow-hidden rounded-[2.5rem] border-8 border-slate-700 bg-[#efeae2] text-ink shadow-2xl shadow-black/50"
      >
        <div className="flex items-center gap-3 bg-[#075e54] px-4 pt-6 pb-3 text-white">
          <Avatar />
          <span>
            <span className="block text-sm font-semibold">Jack</span>
            <span className="block text-xs text-white/70">online</span>
          </span>
        </div>
        <div className="space-y-2 px-3 pt-4 pb-6 text-sm leading-6">
          <Bubble from="you" time="18:42">Quote Mrs Patel bathroom, 3 days, 650 materials</Bubble>
          <Bubble from="jack" time="18:42">
            <span className="mb-1.5 flex items-center gap-2 rounded-md bg-slate-100 px-2.5 py-2">
              <span className="rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white">PDF</span>
              <span className="truncate text-xs font-medium">Quote Q12.pdf</span>
            </span>
            Draft quote Q12 saved: Bathroom for Mrs Patel, <strong>£1,497.50</strong>, 3 lines of work. Check it, then send FINAL Q12 for the version to send.
          </Bubble>
          <Buttons labels={["Make final", "Change"]} />
        </div>
      </div>
      <figcaption className="mt-4 text-center text-sm text-slate-400">
        Priced from your rates. You check it first.
      </figcaption>
    </figure>
  );
}
