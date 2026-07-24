"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[app error]", error);
  }, [error]);

  return (
    <Container className="py-24">
      <div className="mx-auto max-w-lg text-center">
        <p className="text-6xl">😕</p>
        <h1 className="mt-6 text-3xl font-bold text-slate-900">
          Something went wrong
        </h1>
        <p className="mt-3 text-slate-600">
          We hit an unexpected error. Please try again — if it keeps happening,
          get in touch and we&apos;ll sort it out.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button onClick={reset}>Try again</Button>
          <Button href="/contact" variant="outline">
            Contact support
          </Button>
        </div>
      </div>
    </Container>
  );
}
