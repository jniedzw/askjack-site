import type { Metadata } from "next";
import { Suspense } from "react";

import PageShell from "../ui/page-shell";
import SetupForm from "./setup-form";

export const metadata: Metadata = {
  title: "Your setup form | Ask Jack",
  description: "The details we need to set up Ask Jack for your business.",
  // Each customer gets their own private link, so search engines should leave it alone.
  robots: { index: false, follow: false },
};

export default function Setup() {
  return (
    <PageShell
      minimal
      eyebrow="Ask Jack"
      title="Let's get you set up"
      intro="This takes about 5 minutes. Skip anything you haven't got to hand: we'll sort the rest on our call."
    >
      {/* The form reads its private code from the link, which only happens in the browser. */}
      <Suspense fallback={<p className="mt-10 text-muted">Loading…</p>}>
        <SetupForm />
      </Suspense>
    </PageShell>
  );
}
