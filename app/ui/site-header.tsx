"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { menu, trialLink } from "./links";

// The sticky bar at the top of every page. On phones the links fold into a menu button.
// `minimal` is for the private setup form: just the logo, nothing to sell.
export default function SiteHeader({ minimal = false }: { minimal?: boolean }) {
  const [open, setOpen] = useState(false);

  // Close the phone menu with Escape, like any other menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 rounded-lg" onClick={close}>
          <Image src="/icon.svg" alt="" width={34} height={34} priority />
          <span className="whitespace-nowrap text-lg font-extrabold tracking-tight">Ask Jack</span>
        </Link>

        {!minimal && (
          <>
            <nav aria-label="Main" className="ml-8 hidden items-center gap-1 text-sm font-medium text-slate-700 lg:flex">
              {menu.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-full px-3.5 py-2 transition hover:bg-slate-100 hover:text-ink">
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="ml-auto flex items-center gap-2">
              <Link href="/login" className="hidden rounded-full px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-ink sm:inline-flex">
                Log in
              </Link>
              <Link
                href={trialLink}
                onClick={close}
                className="inline-flex h-10 items-center whitespace-nowrap rounded-full bg-brand px-3 text-sm min-[360px]:px-4 font-semibold text-white shadow-sm shadow-orange-700/25 transition hover:bg-[#bf3900]"
              >
                {/* The shortest phones only have room for "Free trial" beside the name. */}
                <span className="hidden min-[360px]:inline">Start free trial</span>
                <span className="min-[360px]:hidden">Free trial</span>
              </Link>
              <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-controls="phone-menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-slate-100 lg:hidden"
              >
                <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true" className="h-6 w-6">
                  {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
                </svg>
              </button>
            </div>
          </>
        )}
      </div>

      {open && (
        <nav id="phone-menu" aria-label="Phone menu" className="border-t border-slate-200 bg-white px-5 pb-5 pt-2 lg:hidden">
          <ul className="divide-y divide-slate-100">
            {[...menu, { href: "/login", label: "Log in" }, { href: "/guide", label: "Guide" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={close} className="flex h-12 items-center justify-between text-base font-semibold text-ink">
                  {item.label}
                  <span aria-hidden="true" className="text-slate-400">&rsaquo;</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
