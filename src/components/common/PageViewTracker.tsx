"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackPageView } from "@/lib/tracking/events";

/**
 * Fires trackPageView() on initial load and on every client-side route change.
 * Rendered once from the root layout.
 */
export function PageViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    trackPageView({
      path: pathname,
      title: typeof document !== "undefined" ? document.title : undefined,
    });
  }, [pathname]);

  return null;
}
