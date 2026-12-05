import type { Metadata } from "next";
import { Suspense } from "react";

import SetupForm from "./setup-form";

export const metadata: Metadata = {
  title: "Your setup form | Ask Jack",
  description: "The details we need to set up Ask Jack for your business.",
  // Each customer gets their own private link, so search engines should leave it alone.
  robots: { index: false, follow: false },
};

export default function Setup() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-12">
      <p className="text-sm font-semibold text-brand">Ask Jack</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Let&apos;s get you set up</h1>
      <p className="mt-2 leading-7 text-muted">
        This takes about 5 minutes. Skip anything you haven&apos;t got to hand: we&apos;ll sort the rest on our call.
      </p>
      {/* The form reads its private code from the link, which only happens in the browser. */}
      <Suspense fallback={<p className="mt-10 text-muted">Loading…</p>}>
        <SetupForm />
      </Suspense>
    </main>
  );
}
