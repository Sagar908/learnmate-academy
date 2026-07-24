"use client";

import { useMemo, useState } from "react";
import { SearchIcon, MapPinIcon, StarIcon } from "@/components/ui/icons";
import { PhoneLink } from "@/components/common/PhoneLink";
import { CtaButton } from "@/components/common/CtaButton";
import { centres, searchCentres } from "@/lib/data/centres";
import { getCourse } from "@/lib/data/courses";
import { trackSearch } from "@/lib/tracking/events";

/** Find-a-Centre search with live filtering + trackSearch() on submit. */
export function FindCentreSearch() {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("");

  const results = useMemo(
    () => (submitted ? searchCentres(submitted) : centres),
    [submitted],
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = searchCentres(query);
    setSubmitted(query);
    trackSearch({
      query,
      resultsCount: found.length,
      location: "find-centre-page",
    });
  }

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="mx-auto flex max-w-2xl flex-col gap-3 sm:flex-row"
      >
        <div className="relative flex-1">
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by city, area or pincode…"
            aria-label="Search centres"
            className="w-full rounded-full border border-slate-300 bg-white py-3.5 pl-12 pr-4 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
          />
        </div>
        <CtaButton ctaText="Search Centre" location="find-centre" type="submit" size="lg">
          <SearchIcon className="h-5 w-5" />
          Search Centre
        </CtaButton>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        {submitted
          ? `${results.length} centre${results.length === 1 ? "" : "s"} found for “${submitted}”`
          : `Showing all ${results.length} centres`}
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((centre) => (
          <article
            key={centre.id}
            className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-bold text-slate-900">{centre.name}</h3>
              <span className="flex items-center gap-1 rounded-full bg-accent-500/10 px-2 py-1 text-xs font-semibold text-accent-600">
                <StarIcon className="h-3.5 w-3.5" />
                {centre.rating}
              </span>
            </div>
            <p className="mt-2 flex items-start gap-2 text-sm text-slate-600">
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              {centre.address}, {centre.city} {centre.pincode}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {centre.courses.map((slug) => (
                <span
                  key={slug}
                  className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700"
                >
                  {getCourse(slug)?.title ?? slug}
                </span>
              ))}
            </div>
            <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <PhoneLink
                location="find-centre-result"
                href={centre.phoneHref}
                display={centre.phoneDisplay}
                label="Call Now"
                className="text-sm font-semibold text-brand-700 hover:text-brand-800"
              />
              <CtaButton
                ctaText="Book Free Demo"
                location="find-centre-result"
                href={`/book-demo?centre=${centre.id}`}
                size="sm"
              >
                Book Demo
              </CtaButton>
            </div>
          </article>
        ))}

        {results.length === 0 && (
          <div className="col-span-full rounded-3xl border border-dashed border-slate-300 p-10 text-center">
            <p className="text-slate-600">
              No centres matched your search. Try a nearby city or{" "}
              <a href="/contact" className="font-semibold text-brand-600">
                contact us
              </a>{" "}
              — new centres open every month.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
