import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CourseCard } from "@/components/common/CourseCard";
import { FaqAccordion } from "@/components/common/FaqAccordion";
import { CtaBand } from "@/components/common/CtaBand";
import { DownloadBrochureButton } from "@/components/common/DownloadBrochureButton";
import { CtaButton } from "@/components/common/CtaButton";
import { courses } from "@/lib/data/courses";
import { faqs } from "@/lib/data/faqs";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Explore LearnMate Academy's level-based Maths and English programmes for ages 4–16. Personalised, structured and results-driven.",
};

export default function CoursesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Programmes"
        title="Courses designed to build confidence"
        description="Structured, level-based learning in Maths and English for every stage of school — from first steps to exam success."
      >
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CtaButton ctaText="Book Free Demo" location="courses-header" href="/book-demo" size="lg">
            Book Free Demo
          </CtaButton>
          <DownloadBrochureButton location="courses-header" />
        </div>
      </PageHeader>

      <Section>
        <div className="grid gap-8 md:grid-cols-2">
          {courses.map((course, i) => (
            <Reveal key={course.slug} delay={i * 100}>
              <CourseCard course={course} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-slate-50">
        <SectionHeading eyebrow="FAQ" title="Course questions, answered" />
        <div className="mt-12">
          <FaqAccordion items={faqs} />
        </div>
      </Section>

      <CtaBand location="courses-cta" />
    </>
  );
}
