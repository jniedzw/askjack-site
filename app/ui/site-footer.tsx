import Image from "next/image";
import Link from "next/link";

import { email, manageSubscription, menu } from "./links";

const columns = [
  { heading: "Ask Jack", links: [...menu, { href: "/accountants", label: "For accountants" }] },
  {
    heading: "Help",
    links: [
      { href: "/guide", label: "Guide" },
      { href: "/login", label: "Log in" },
      { href: manageSubscription, label: "Manage subscription" },
      { href: `mailto:${email}`, label: email },
    ],
  },
  {
    heading: "Legal",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

// The footer on every page. The business details are all true today (ICO number as on /privacy).
export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-ink text-slate-400">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:px-6 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Link href="/" className="flex w-fit items-center gap-2.5">
            <Image src="/icon.svg" alt="" width={32} height={32} />
            <span className="text-lg font-extrabold tracking-tight text-white">Ask Jack</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6">
            The AI admin assistant for UK tradespeople. Missed calls, jobs, quotes and invoices, all on WhatsApp.
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.heading}>
            <h2 className="text-sm font-semibold text-white">{column.heading}</h2>
            <ul className="mt-4 space-y-1 text-sm">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-flex min-h-9 items-center transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto w-full max-w-6xl px-5 py-6 text-xs leading-5 sm:px-6">
          &copy; 2026 Ask Jack. Run by a sole trader based in Liverpool, UK: Level One, Basecamp Liverpool,
          49 Jamaica Street, Liverpool L1 0AH. Registered with the Information Commissioner&apos;s Office, number
          ZC288840.
        </p>
      </div>
    </footer>
  );
}
