import type { ReactNode } from "react";

import { Avatar } from "./bubble";

// A cropped app screen: a rounded card with no phone around it, so the chat is the focus.
// Every chat picture on the site uses it, so they all match. `tall` is for the hero.
export function Phone({ children, dark = false, tall = false, label }: { children: ReactNode; dark?: boolean; tall?: boolean; label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`mx-auto flex w-full max-w-[20rem] flex-col overflow-hidden rounded-3xl text-ink shadow-xl shadow-slate-900/15 ring-1 ring-slate-900/10 ${dark ? "bg-slate-800" : "bg-white"} ${tall ? "h-[28rem]" : "h-[22rem]"}`}
    >
      {children}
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
