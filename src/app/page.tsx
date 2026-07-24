import { Hero } from "@/components/home/Hero";
import { StatsBand } from "@/components/common/StatsBand";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CourseCard } from "@/components/common/CourseCard";
import { Testimonials } from "@/components/common/Testimonials";
import { FaqAccordion } from "@/components/common/FaqAccordion";
import { Newsletter } from "@/components/common/Newsletter";
import { CtaBand } from "@/components/common/CtaBand";
import { DownloadBrochureButton } from "@/components/common/DownloadBrochureButton";
import { UsersIcon, TrophyIcon, BookIcon, CheckCircleIcon } from "@/components/ui/icons";
import { courses } from "@/lib/data/courses";
import { faqs } from "@/lib/data/faqs";

const features = [
  {
    icon: BookIcon,
    title: "Level-based curriculum",
    description:
      "Every child starts exactly where they are and progresses at their own pace through structured levels.",
  },
  {
    icon: UsersIcon,
    title: "Expert, caring tutors",
    description:
      "Small groups and one-to-one feedback from trained educators who genuinely care about progress.",
  },
  {
    icon: TrophyIcon,
    title: "Proven results",
    description:
      "An average two-level grade jump and thousands of confident, exam-ready learners.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBand />

      {/* Features */}
      <Section>
        <SectionHeading
          eyebrow="Why LearnMate"
          title="A smarter way to learn"
          description="Everything we do is built around one goal: turning effort into confidence."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 100}>
              <div className="h-full rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-md">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <f.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {f.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Courses */}
      <Section className="bg-slate-50">
        <SectionHeading
          eyebrow="Our Programmes"
          title="Courses that build confidence"
          description="Two flagship programmes designed for every stage of your child's journey."
        />
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {courses.map((course, i) => (
            <Reveal key={course.slug} delay={i * 100}>
              <CourseCard course={course} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <DownloadBrochureButton location="home-courses" />
        </div>
      </Section>

      {/* How it works */}
      <Section>
        <SectionHeading
          eyebrow="How it works"
          title="Get started in three simple steps"
        />
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "Book a free demo",
              text: "Choose a course, centre and time that suits you.",
            },
            {
              step: "02",
              title: "Free assessment",
              text: "We assess your child's level and design a personalised plan.",
            },
            {
              step: "03",
              title: "Start learning",
              text: "Begin regular sessions and watch confidence grow week on week.",
            },
          ].map((s, i) => (
            <Reveal key={s.step} delay={i * 100}>
              <div className="relative rounded-3xl bg-gradient-to-br from-brand-50 to-white p-8">
                <span className="text-5xl font-extrabold text-brand-200">
                  {s.step}
                </span>
                <h3 className="mt-4 flex items-center gap-2 text-lg font-bold text-slate-900">
                  <CheckCircleIcon className="h-5 w-5 text-brand-600" />
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="bg-slate-50">
        <SectionHeading
          eyebrow="Loved by parents"
          title="What families say about us"
        />
        <div className="mt-12">
          <Testimonials />
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <SectionHeading
          eyebrow="FAQ"
          title="Questions, answered"
          description="Everything you need to know before booking your free demo."
        />
        <div className="mt-12">
          <FaqAccordion items={faqs} />
        </div>
      </Section>

      <CtaBand location="home-cta" />

      {/* Newsletter */}
      <Section className="bg-slate-950">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-white">
            Get study tips in your inbox
          </h2>
          <p className="mt-3 text-slate-400">
            Monthly learning tips, offers and parenting insights. No spam, ever.
          </p>
          <div className="mt-8">
            <Newsletter location="home-newsletter" compact />
          </div>
        </div>
      </Section>
    </>
  );
}
