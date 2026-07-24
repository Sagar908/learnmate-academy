"use client";

import { WhatsAppIcon } from "@/components/ui/icons";
import { site } from "@/lib/data/site";
import { trackCtaClick } from "@/lib/tracking/events";

/** Floating WhatsApp contact button, fixed to the bottom-right of every page. */
export function WhatsAppButton() {
  return (
    <a
      href={site.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackCtaClick({
          ctaText: "WhatsApp",
          location: "floating-button",
          href: site.whatsappHref,
        })
      }
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-[#25D366] py-3 pl-3 pr-4 text-white shadow-xl shadow-black/20 transition-transform hover:scale-105 sm:bottom-6 sm:right-6"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-40" />
      <WhatsAppIcon className="relative h-6 w-6" />
      <span className="relative hidden text-sm font-semibold sm:inline">
        Chat with us
      </span>
    </a>
  );
}
