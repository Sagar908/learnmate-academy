import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";
import type { Course } from "@/lib/data/courses";
import { cn } from "@/lib/utils";

/** Reusable course card used on Home and the Courses listing page. */
export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={course.image}
          alt={course.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-t opacity-80 mix-blend-multiply",
            course.color,
          )}
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-900 backdrop-blur">
          {course.ageRange}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-slate-900">{course.title}</h3>
        <p className="mt-1 text-sm font-medium text-brand-600">
          {course.subtitle}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
          {course.summary}
        </p>

        <ul className="mt-4 space-y-2">
          {course.highlights.slice(0, 3).map((h) => (
            <li key={h} className="flex items-start gap-2 text-sm text-slate-700">
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
          <div>
            <span className="text-xs text-slate-500">From</span>
            <p className="text-lg font-bold text-slate-900">
              {course.priceFrom}
            </p>
          </div>
          <Link
            href={`/courses/${course.slug}`}
            className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white"
          >
            Explore
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
