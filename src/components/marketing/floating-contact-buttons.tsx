"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  HiOutlineChatBubbleOvalLeftEllipsis,
  HiOutlineEnvelope,
  HiOutlinePhone,
  HiXMark,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";
import { SITE_CONTACT, whatsappGreeting, whatsappLink, telLink } from "@/lib/site-contact";

type Channel = {
  key: string;
  label: string;
  href: string;
  external?: boolean;
  icon: typeof HiOutlineEnvelope;
  className: string;
};

/**
 * Floating contact widget, bottom-right on every marketing page. A round button
 * expands to show the contact channels that are configured in SITE_CONTACT.
 * Email is always shown; call and WhatsApp appear once their numbers are set.
 */
export function FloatingContactButtons() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const channels: Channel[] = [];
  if (SITE_CONTACT.whatsapp) {
    channels.push({
      key: "whatsapp",
      label: "Chat on WhatsApp",
      href: whatsappLink(
        SITE_CONTACT.whatsapp,
        whatsappGreeting(pathname),
      ),
      external: true,
      icon: FaWhatsapp,
      className: "bg-[#25D366] hover:bg-[#1ebe5a]",
    });
  }
  if (SITE_CONTACT.phone) {
    channels.push({
      key: "call",
      label: "Call us",
      href: telLink(SITE_CONTACT.phone),
      icon: HiOutlinePhone,
      className: "bg-blue-600 hover:bg-blue-700",
    });
  }
  channels.push({
    key: "email",
    label: "Email us",
    href: `mailto:${SITE_CONTACT.email}`,
    icon: HiOutlineEnvelope,
    className:
      "bg-gradient-to-r from-pink-600 via-fuchsia-600 to-violet-600 hover:opacity-95",
  });

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3 print:hidden">
      <ul
        className={`flex flex-col items-end gap-2.5 transition-all duration-200 ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        {channels.map((c) => {
          const Icon = c.icon;
          return (
            <li key={c.key}>
              <a
                href={c.href}
                {...(c.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                aria-label={c.label}
                className={`flex items-center gap-2.5 rounded-full py-2.5 pl-4 pr-3 text-[13.5px] font-semibold text-white shadow-lg shadow-black/15 transition ${c.className}`}
              >
                <span>{c.label}</span>
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close contact options" : "Open contact options"}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-pink-600 via-fuchsia-600 to-violet-600 text-white shadow-xl shadow-fuchsia-900/25 transition hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 focus-visible:ring-offset-2"
      >
        {open ? (
          <HiXMark className="h-7 w-7" aria-hidden="true" />
        ) : (
          <HiOutlineChatBubbleOvalLeftEllipsis className="h-7 w-7" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
