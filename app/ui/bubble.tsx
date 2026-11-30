import Image from "next/image";
import type { ReactNode } from "react";

// One WhatsApp message: green on the right from the tradesperson, white on the left from Jack.
// It hugs its text like the real thing, with the time (and blue ticks on your own messages).
export function Bubble({ from, time, children }: { from: "you" | "jack"; time: string; children: ReactNode }) {
  const you = from === "you";
  return (
    <div
      className={`w-fit max-w-[85%] rounded-lg px-2.5 pt-1.5 pb-1 shadow-sm ${
        you ? "ml-auto rounded-tr-none bg-[#d9fdd3]" : "rounded-tl-none bg-white"
      }`}
    >
      <div className="whitespace-pre-line">{children}</div>
      <div className="mt-0.5 text-right text-[10px] leading-none text-slate-600">
        {time}
        {you && <span className="ml-1 text-[#53bdeb]" aria-hidden="true">✓✓</span>}
      </div>
    </div>
  );
}

// The tap-to-reply buttons WhatsApp shows under one of Jack's messages.
export function Buttons({ labels }: { labels: string[] }) {
  return (
    <div className="grid max-w-[85%] gap-1" style={{ gridTemplateColumns: `repeat(${labels.length}, 1fr)` }}>
      {labels.map((label) => (
        <span key={label} className="rounded-lg bg-white px-2 py-2 text-center text-xs font-semibold text-[#027eb5] shadow-sm">
          {label}
        </span>
      ))}
    </div>
  );
}

// Jack's profile picture: the Ask Jack logo, cropped to a circle like WhatsApp does.
export function Avatar({ size = 36 }: { size?: number }) {
  return <Image src="/icon.svg" alt="" width={size} height={size} className="flex-none rounded-full" />;
}
