"use client";

import { Button, type ButtonProps } from "@/components/ui/Button";
import { trackCtaClick } from "@/lib/tracking/events";

/**
 * A Button that fires trackCtaClick() before navigating. Use this for primary
 * calls-to-action such as "Book Free Demo", "Become Franchise", "Contact Us".
 */
export function CtaButton({
  ctaText,
  location = "unknown",
  onClick,
  ...props
}: ButtonProps & { ctaText: string; location?: string }) {
  const href = "href" in props ? props.href : undefined;

  return (
    <Button
      {...(props as ButtonProps)}
      onClick={(e: React.MouseEvent<HTMLElement>) => {
        trackCtaClick({ ctaText, location, href });
        onClick?.(e as never);
      }}
    />
  );
}
