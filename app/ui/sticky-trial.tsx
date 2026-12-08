"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { trialLink } from "./links";

// On phones: a trial button pinned to the bottom of the screen once the hero has scrolled away.
// It steps aside while a section with its own trial button (marked data-has-trial) is on screen.
export default function StickyTrial() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const visible = new Set<Element>();
    let pastHero = false;
    const update = () => setShow(pastHero && visible.size === 0);

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      update();
    });
    document.querySelectorAll("[data-has-trial]").forEach((element) => observer.observe(element));

    const onScroll = () => {
      pastHero = window.scrollY > 640;
      update();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur transition duration-300 sm:hidden ${show ? "translate-y-0" : "pointer-events-none translate-y-full"}`}
    >
      <Link
        href={trialLink}
        tabIndex={show ? 0 : -1}
        className="flex h-12 w-full items-center justify-center rounded-full bg-brand font-semibold text-white shadow-sm shadow-orange-700/25"
      >
        Start your 30-day free trial
      </Link>
    </div>
  );
}
