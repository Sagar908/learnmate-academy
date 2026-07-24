import Image from "next/image";
import { StarIcon } from "@/components/ui/icons";
import { testimonials } from "@/lib/data/testimonials";
import { cn } from "@/lib/utils";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon
          key={i}
          className={cn(
            "h-4 w-4",
            i < rating ? "text-accent-500" : "text-slate-200",
          )}
        />
      ))}
    </div>
  );
}

/** Grid of parent/student testimonials. */
export function Testimonials() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {testimonials.map((t) => (
        <figure
          key={t.id}
          className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
        >
          <Stars rating={t.rating} />
          <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
            “{t.quote}”
          </blockquote>
          <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
            <Image
              src={t.avatar}
              alt={t.name}
              width={44}
              height={44}
              className="h-11 w-11 rounded-full object-cover"
            />
            <div>
              <p className="text-sm font-semibold text-slate-900">{t.name}</p>
              <p className="text-xs text-slate-500">{t.role}</p>
            </div>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
