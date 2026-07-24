import Image from "next/image";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { FaqAccordion } from "@/components/common/FaqAccordion";
import { CtaBand } from "@/components/common/CtaBand";
import { CtaButton } from "@/components/common/CtaButton";
import { DownloadBrochureButton } from "@/components/common/DownloadBrochureButton";
import { WatchVideoButton } from "@/components/common/WatchVideoButton";
import { PhoneLink } from "@/components/common/PhoneLink";
import { CheckIcon } from "@/components/ui/icons";
import { faqs } from "@/lib/data/faqs";
import type { Course } from "@/lib/data/courses";

export function CourseDetail({ course }: { course: Course }) {
  return (
    <>
      <PageHeader
        eyebrow={course.ageRange}
        title={course.title}
        description={course.subtitle}
      >
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CtaButton
            ctaText="Book Free Demo"
            location={`course-${course.slug}-header`}
            href={`/book-demo?course=${course.slug}`}
            size="lg"
          >
            Book Free Demo
          </CtaButton>
          <PhoneLink
            location={`course-${course.slug}-header`}
            label="Call Now"
            className="rounded-full border-2 border-brand-600 px-7 py-3.5 text-base font-semibold text-brand-700 transition hover:bg-brand-50"
          />
        </div>
      </PageHeader>

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
              <Image
                src={course.image}
                alt={course.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div>
              <h2 className="text-3xl font-bold text-slate-900">
                What&apos;s included
              </h2>
              <p className="mt-3 text-slate-600">{course.summary}</p>
              <ul className="mt-6 space-y-3">
                {course.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                      <CheckIcon className="h-4 w-4" />
                    </span>
                    <span className="text-slate-700">{h}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div className="rounded-2xl bg-brand-50 px-5 py-3">
                  <p className="text-xs text-slate-500">Starts from</p>
                  <p className="text-xl font-bold text-brand-700">
                    {course.priceFrom}
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-50 px-5 py-3">
                  <p className="text-xs text-slate-500">Structure</p>
                  <p className="text-xl font-bold text-slate-900">
                    {course.levels}
                  </p>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <DownloadBrochureButton location={`course-${course.slug}`} />
                <WatchVideoButton
                  location={`course-${course.slug}`}
                  videoTitle={`${course.title} — Programme overview`}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-slate-50">
        <SectionHeading
          eyebrow="Curriculum"
          title="The learning journey"
          description="A clear, level-based path that grows with your child."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {course.modules.map((m, i) => (
            <Reveal key={m.title} delay={i * 80}>
              <div className="flex gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-600 font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-bold text-slate-900">{m.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{m.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
        <div className="mt-12">
          <FaqAccordion items={faqs} />
        </div>
      </Section>

      <CtaBand
        location={`course-${course.slug}-cta`}
        title={`Ready to try ${course.title}?`}
      />
    </>
  );
}
