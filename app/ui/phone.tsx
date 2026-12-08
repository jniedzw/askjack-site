import type { ReactNode, Ref } from "react";

import { Avatar } from "./bubble";

// A cropped app screen: a rounded card with no phone around it, so the chat is the focus.
// Every chat picture on the site uses it, so they all match. `tall` is for the hero,
// `short` for the small feature cards.
export function Phone({
  children,
  dark = false,
  tall = false,
  short = false,
  label,
}: {
  children: ReactNode;
  dark?: boolean;
  tall?: boolean;
  short?: boolean;
  label: string;
}) {
  const height = tall ? "h-[30rem]" : short ? "h-auto" : "h-[27rem]";
  return (
    <div
      role="img"
      aria-label={label}
      className={`mx-auto flex w-full max-w-[21rem] flex-col overflow-hidden rounded-[1.75rem] text-ink shadow-2xl shadow-slate-900/20 ring-1 ring-slate-900/10 ${dark ? "bg-slate-800" : "bg-white"} ${height}`}
    >
      {children}
    </div>
  );
}

// The top of a WhatsApp chat with Jack.
// `small` is a slim one-line version for the feature cards.
export function WhatsAppHeader({ subtitle = "online", small = false }: { subtitle?: string; small?: boolean }) {
  if (small) {
    return (
      <div className="flex flex-none items-center gap-2 border-b border-slate-200 bg-[#f6f5f3] px-4 py-1.5">
        <Avatar size={24} />
        <span className="text-xs font-semibold">Jack</span>
      </div>
    );
  }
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

// WhatsApp's beige chat background, with room for the messages. The hero scrolls it (ref).
// `compact` is smaller text and less padding, for the feature cards.
export function WhatsAppScreen({ children, ref, compact = false }: { children: ReactNode; ref?: Ref<HTMLDivElement>; compact?: boolean }) {
  return (
    <div ref={ref} className={`flex-1 space-y-2 overflow-hidden bg-[#efeae2] px-3 ${compact ? "py-3 text-[13px] leading-5" : "py-4 text-sm leading-6"}`}>
      {children}
    </div>
  );
}
