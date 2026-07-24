"use client";

import { useState } from "react";
import { CheckCircleIcon, MailIcon } from "@/components/ui/icons";
import { trackNewsletterSignup } from "@/lib/tracking/events";
import { cn } from "@/lib/utils";

/** Newsletter signup form. Fires trackNewsletterSignup() on submit. */
export function Newsletter({
  location = "unknown",
  compact = false,
}: {
  location?: string;
  compact?: boolean;
}) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    trackNewsletterSignup({ email, location });
    setDone(true);
    setEmail("");
  }

  if (done) {
    return (
      <p
        className={cn(
          "flex items-center gap-2 text-sm font-medium",
          compact ? "text-brand-300" : "text-brand-700",
        )}
      >
        <CheckCircleIcon className="h-5 w-5" />
        You&apos;re subscribed — thank you!
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-3 sm:flex-row">
      <div className="relative flex-1">
        <MailIcon
          className={cn(
            "pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2",
            compact ? "text-slate-500" : "text-slate-400",
          )}
        />
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          aria-label="Email address"
          className={cn(
            "w-full rounded-full border py-3 pl-10 pr-4 text-sm outline-none transition focus:ring-2 focus:ring-brand-500",
            compact
              ? "border-slate-700 bg-slate-900 text-white placeholder:text-slate-500"
              : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400",
          )}
        />
      </div>
      <button
        type="submit"
        className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 active:scale-[0.98]"
      >
        Subscribe
      </button>
    </form>
  );
}
