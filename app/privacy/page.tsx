import type { Metadata } from "next";
import PageShell from "../ui/page-shell";

export const metadata: Metadata = {
  title: "Privacy policy | Ask Jack",
  description: "How Ask Jack uses and protects personal information.",
};

const sections = [
  {
    heading: "Who we are",
    body: [
      "Ask Jack is run by James Niedzwiecki, a sole trader based in Liverpool, UK. Our business address is Level One, Basecamp Liverpool, 49 Jamaica Street, Liverpool L1 0AH. You can contact us at hello@askjack.uk.",
      "We're registered with the Information Commissioner's Office (ICO), the UK's data protection regulator. Our registration number is ZC288840.",
      "Ask Jack provides missed-call text-back and admin tools for tradespeople. If you ring a tradesperson who uses Ask Jack, that tradesperson decides how your details are used for their business, and we handle them on their behalf. If your accountant asked you to send your receipts to Jack, your accountant decides how they're used, and we handle them on your accountant's behalf. For tradespeople who use our service, and people who contact us directly, we decide how the information is used.",
    ],
  },
  {
    heading: "What we collect",
    body: [
      "If you call or text a tradesperson who uses Ask Jack: your phone number, the time of your call, whether we texted you back, and any text messages you send.",
      "If a tradesperson uses Ask Jack for your job: your name, address and phone number, details of the work, the quotes, invoices, bookings and payments for it, and any notes the tradesperson keeps to help with the job, such as how to get in or where to park. If the tradesperson adds photos to your job, like before and after shots of the work, we keep those too. We make them smaller and remove hidden details from them, such as where they were taken.",
      "If you fill in a tradesperson's job request page: your name, phone number and address, what you need doing, when suits you, and any photos you add. We make the photos smaller and remove hidden details from them, such as where they were taken. To stop spam, we count how many requests come from each internet connection for up to an hour, but we never save it.",
      "If you are a tradesperson using Ask Jack: your name, business name, business address, mobile number, bank details for your invoices, your prices, the messages you send to Jack, and any receipts and expenses you save with him.",
      "If you send receipts to Jack for your accountant: the name your accountant gave us for you, your mobile number, your messages, and photos of your receipts with what they say. We make the photos smaller and remove hidden details from them, such as where they were taken. If you tap your accountant's link but don't say yes, we forget your number within two days.",
      "If you are an accountant using Ask Jack: your name, your firm's name, the mobile number you log in with, and a cookie that keeps you logged in. If you fill in our form to try it: your name, your firm's name and your mobile number. To stop spam, we count how many forms come from each internet connection for up to an hour, but we never save it.",
      "If you fill in our setup form before you start: the details above, plus your email address, your mobile network and type of phone, any family and friends numbers you want left out of missed-call texts, and when you'd like to be set up. We delete the form once your details are set up.",
      "If you log in to your Ask Jack page: one cookie that keeps you logged in. We don't use advertising or tracking cookies.",
      "If you visit askjack.uk: we count visits with Cloudflare Web Analytics, which shows us totals like pages viewed, country and device type. It uses no cookies and doesn't identify you.",
      "If you email us: your email address and what you send us.",
    ],
  },
  {
    heading: "Why we use it",
    body: [
      "To text you back about your enquiry, tell the tradesperson you called, and pass on your replies. Our lawful basis is legitimate interests: making sure enquiries aren't missed.",
      "To help the tradesperson run their business: logging and booking their jobs, writing their quotes and invoices, and keeping track of payments. We do this on the tradesperson's behalf.",
      "To provide our service to tradespeople and accountants, under our contract with them, to set up accountants who ask to try it, and to reply to emails.",
      "To collect receipts for your accountant, if you've said yes: reading them with AI, passing them on, and reminding you if we haven't had any for a while. We do this on your accountant's behalf. You can send STOP to turn off reminders, or LEAVE to stop sharing.",
      "To improve Jack: when he can't understand a tradesperson's message, we keep it for 30 days so we can teach him to understand messages like it. We take out phone numbers and other long numbers first. Our lawful basis is legitimate interests: making the service work better for the tradespeople who use it.",
      "We use AI to turn a tradesperson's messages, photos and voice notes into draft quotes, jobs and bookings. The tradesperson checks every quote before it's sent, and the AI never sets a price: prices come from the tradesperson.",
      "If a tradesperson sends you a quote through Ask Jack, we text you a link to it from their business number, and tell them if you accept it. If an invoice isn't paid, they can ask us to text you a polite reminder, or have us send one automatically when it's a week overdue.",
      "If you ask for a visit on a tradesperson's job request page, we pass your request to them and save it as a job. If they ask us to, we text you when your visit is booked, moved or called off. You can reply STOP at any time.",
      "If you haven't replied to a quote, the tradesperson can ask us to text you one friendly follow-up about it. If you're booked in, we text you a reminder the day before.",
      "If you tick the box when you accept a quote, we text you once after the job to ask for a review. We only do this if you tick the box, and you can reply STOP at any time.",
      "If you agree to yearly reminders, by ticking the box when you accept a quote or by telling the tradesperson, we text you once when your next gas safety check, service or other yearly job is nearly due, and only if the tradesperson says yes. You can reply STOP at any time.",
      "Otherwise we only text you about your own enquiry or job. We don't send marketing texts, and we never sell your information.",
    ],
  },
  {
    heading: "Who we share it with",
    body: [
      "The tradesperson you contacted.",
      "The tradesperson's accountant, if the tradesperson sends them a private link to their records. It shows customers' names and what they paid, but not phone numbers, addresses or notes, and it stops working after 30 days.",
      "The tradesperson's accountant, if the tradesperson chooses to connect to them. Their accountant can then see the same things any time, until the tradesperson disconnects.",
      "Your accountant, if you send Jack receipts for them.",
      "Twilio, who carry our calls and text messages. Twilio may process data outside the UK, using legal safeguards.",
      "Render, who host our service on servers in the EU. Render's own suppliers may process data outside the UK, using legal safeguards.",
      "Meta, who run WhatsApp, which tradespeople use to message Jack. Meta may process data outside the UK, using legal safeguards.",
      "Anthropic, who provide our AI. When a tradesperson messages Jack about a job, or someone sends a receipt, it's sent to Anthropic to be read. Anthropic doesn't use it to train AI models, and deletes it within 30 days, except where needed to stop misuse of its service or by law. Anthropic processes data outside the UK, mainly in the US, under standard contractual clauses with the UK's approved addendum.",
      "Stripe, who take card payments from the tradespeople and accountants who pay us. They keep your card details, and we never see your full card number. Stripe may process data outside the UK, using legal safeguards.",
      "Cloudflare, who host this website and count its visits anonymously. Cloudflare may process data outside the UK, using legal safeguards.",
      "AssemblyAI, who turn voice notes a tradesperson sends to Jack into text. The audio is processed in the EU and isn't kept afterwards, and AssemblyAI doesn't use it to train its models. AssemblyAI's account systems are in the US, covered by the UK's approved data transfer safeguards.",
    ],
  },
  {
    heading: "How long we keep it",
    body: [
      "We keep call and message records for up to 12 months, then delete them. Deleted records may remain in our providers' backups for up to 30 more days, and in our own encrypted backups for up to four weeks. If you reply STOP, we keep your number on a do-not-text list so that we can respect your choice. Messages to Jack that he couldn't understand are deleted after 30 days.",
      "We keep job, quote, invoice, booking, payment and expense records, and the tradesperson's notes, job photos and receipt photos, while the tradesperson uses Ask Jack, because they're the tradesperson's business records. Deleting a job photo, a job or a customer deletes the photos with it. When a tradesperson leaves, we give them a copy and delete the records within 30 days.",
      "If you send receipts for your accountant, we keep them until your accountant deletes them or stops using Ask Jack, then delete them within 60 days. If you send LEAVE, your accountant keeps what you've already sent, and you can ask them to delete it. We delete our phone provider Twilio's copy of each photo as soon as Jack has dealt with it.",
      "If you're an accountant using Ask Jack, we keep your details while you use it. When you stop, you have 30 days to download what you need, then we delete your account, your clients and their receipts. If you ask to try it but don't start, we delete your details within 90 days.",
      "If you're a tradesperson using Ask Jack, we keep our signed agreement with you and our billing records for 6 years after you leave, because the law requires us to keep business and tax records, and in case of a dispute. For accountants who pay us, we keep our billing records for the same 6 years. They're kept privately and securely, then deleted.",
    ],
  },
  {
    heading: "Your rights",
    body: [
      "Reply STOP to any text and we won't text you again.",
      "You can ask to see, correct or delete your information, or object to how we use it, by emailing hello@askjack.uk.",
      "If you're unhappy, please tell us first. You can also complain to the Information Commissioner's Office at ico.org.uk.",
    ],
  },
];

export default function Privacy() {
  return (
    <PageShell eyebrow="Legal" title="Privacy policy" intro={<p className="text-base">Last updated: 30 December 2026</p>}>
      {sections.map((section) => (
        <section key={section.heading} className="mt-8">
          <h2 className="text-lg font-bold">{section.heading}</h2>
          {section.body.map((paragraph) => (
            <p key={paragraph} className="mt-2 leading-7 text-muted">
              {paragraph}
            </p>
          ))}
        </section>
      ))}
    </PageShell>
  );
}
