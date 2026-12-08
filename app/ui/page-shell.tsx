import type { ReactNode } from "react";

import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";

// The look shared by the inner pages (guide, privacy, terms, log in, setup): the site's header,
// a dark title band like the home page's hero, the page's own words on white, then the footer.
export default function PageShell({
  eyebrow,
  title,
  intro,
  minimal = false,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  minimal?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader minimal={minimal} />
      <div className="relative overflow-hidden bg-night text-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-brand/25 blur-3xl" />
        <div className="relative mx-auto w-full max-w-3xl px-5 py-14 sm:px-6 sm:py-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-light">{eyebrow}</p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-balance sm:text-5xl">{title}</h1>
          {intro && <div className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">{intro}</div>}
        </div>
      </div>
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 pb-20 pt-4 sm:px-6">{children}</main>
      {!minimal && <SiteFooter />}
    </div>
  );
}
