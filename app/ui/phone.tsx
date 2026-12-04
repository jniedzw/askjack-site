import type { ReactNode } from "react";

import { Avatar } from "./bubble";

// A phone drawn in CSS: a dark frame, a camera pill and a status bar, with any screen inside.
// Every phone picture on the site uses it, so they all match. `tall` is for the hero.
export function Phone({ children, dark = false, tall = false, label }: { children: ReactNode; dark?: boolean; tall?: boolean; label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative mx-auto flex w-full max-w-[18rem] flex-col overflow-hidden rounded-[2.75rem] border-[10px] border-slate-800 ${dark ? "bg-slate-700" : "bg-white"} text-ink shadow-2xl shadow-slate-900/30 ring-1 ring-slate-900/10 ${tall ? "h-[34rem]" : "h-[26rem]"}`}
    >
      <StatusBar dark={dark} />
      {/* The camera pill, over the status bar like a real phone. */}
      <span aria-hidden="true" className="absolute left-1/2 top-2 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
      <div className="flex min-h-0 flex-1 flex-col">{children}</div>
    </div>
  );
}

function StatusBar({ dark }: { dark: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`flex h-9 flex-none items-center justify-between px-6 pt-1 text-[11px] font-semibold ${dark ? "bg-transparent text-white" : "bg-white text-ink"}`}
    >
      <span>10:01</span>
      <span className="flex items-center gap-1">
        {/* Signal bars and a battery. */}
        <span className="flex items-end gap-[2px]">
          <span className="h-1 w-[3px] rounded-sm bg-current" />
          <span className="h-1.5 w-[3px] rounded-sm bg-current" />
          <span className="h-2 w-[3px] rounded-sm bg-current" />
          <span className="h-2.5 w-[3px] rounded-sm bg-current" />
        </span>
        <span className="ml-1 h-2.5 w-5 rounded-[3px] border border-current p-[1px]">
          <span className="block h-full w-3/4 rounded-[1px] bg-current" />
        </span>
      </span>
    </div>
  );
}

// The top of a WhatsApp chat with Jack.
export function WhatsAppHeader({ subtitle = "online" }: { subtitle?: string }) {
  return (
    <div className="flex flex-none items-center gap-3 border-b border-slate-200 bg-[#f6f5f3] px-4 py-2.5">
      <span aria-hidden="true" className="text-xl leading-none text-[#027eb5]">&lsaquo;</span>
      <Avatar size={32} />
      <span>
        <span className="block text-sm font-semibold">Jack</span>
        <span className="block text-[11px] text-slate-500">{subtitle}</span>
      </span>
    </div>
  );
}

// WhatsApp's beige chat background, with room for the messages.
export function WhatsAppScreen({ children }: { children: ReactNode }) {
  return <div className="flex-1 space-y-2 overflow-hidden bg-[#efeae2] px-3 py-4 text-[13px] leading-5">{children}</div>;
}
