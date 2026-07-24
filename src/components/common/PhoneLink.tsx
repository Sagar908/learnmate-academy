"use client";

import { site } from "@/lib/data/site";
import { trackPhoneClick } from "@/lib/tracking/events";
import { cn } from "@/lib/utils";
import { PhoneIcon } from "@/components/ui/icons";

/**
 * "Call Now" phone link. Uses a real `tel:` href and fires trackPhoneClick().
 */
export function PhoneLink({
  className,
  location = "unknown",
  label,
  href = site.phoneHref,
  display = site.phoneDisplay,
  showIcon = true,
}: {
  className?: string;
  location?: string;
  label?: string;
  href?: string;
  display?: string;
  showIcon?: boolean;
}) {
  const number = href.replace("tel:", "");
  return (
    <a
      href={href}
      onClick={() =>
        trackPhoneClick({ phoneNumber: number, location, label: label ?? display })
      }
      className={cn("inline-flex items-center gap-2", className)}
    >
      {showIcon && <PhoneIcon className="h-4 w-4" />}
      <span>{label ?? display}</span>
    </a>
  );
}
