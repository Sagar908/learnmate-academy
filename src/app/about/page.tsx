import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { StatsBand } from "@/components/common/StatsBand";
import { Testimonials } from "@/components/common/Testimonials";
import { CtaBand } from "@/components/common/CtaBand";
import { CheckCircleIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about LearnMate Academy — our mission, our method and the team helping 25,000+ students build confidence in Maths and English.",
};

const values = [
  {
    title: "Every child can shine",
    text: "We meet learners where they are and build a personalised path to success.",
  },
  {
    title: "Confidence before content",
    text: "Real progress starts with self-belief. We celebrate small wins that add up.",
  },
  {
    title: "Partnership with parents",
    text: "Transparent progress reports and regular reviews keep families in the loop.",
  },
];

const team = [
  {
    name: "Dr. Anjali Menon",
    role: "Founder & Head of Curriculum",
    avatar: "https://i.pravatar.cc/240?img=45",
  },
  {
    name: "Rohit Deshpande",
    role: "Director of Operations",
    avatar: "https://i.pravatar.cc/240?img=15",
  },
  {
    name: "Sara Thomas",
    role: "Head of English",
    avatar: "https://i.pravatar.cc/240?img=5",
  },
  {
    name: "Vikram Nair",
    role: "Head of Maths",
    avatar: "https://i.pravatar.cc/240?img=33",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title="Helping every child love learning"
        description="Since 2011, LearnMate Academy has helped thousands of students turn struggle into confidence — one worksheet, one milestone, one smile at a time."
      />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1200&q=80"
                alt="Students learning together"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Our mission</h2>
              <p className="mt-4 text-slate-600">
                We believe learning should build confidence, not anxiety. Our
                level-based method lets every child start at the right point and
                make steady, visible progress — so they arrive at school ready,
                capable and self-assured.
              </p>
              <p className="mt-4 text-slate-600">
                From a single centre in 2011 to 180+ locations today, our promise
                has never changed: personalised attention, structured
                curriculum, and tutors who truly care.
              </p>
              <ul className="mt-6 space-y-3">
                {values.map((v) => (
                  <li key={v.title} className="flex items-start gap-3">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                    <span>
                      <span className="font-semibold text-slate-900">
                        {v.title}.
                      </span>{" "}
                      <span className="text-slate-600">{v.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      <StatsBand />

      <Section>
        <SectionHeading
          eyebrow="Our Team"
          title="Meet the people behind LearnMate"
          description="Educators, operators and dreamers united by a love of learning."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={i * 80}>
              <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm">
                <Image
                  src={member.avatar}
                  alt={member.name}
                  width={96}
                  height={96}
                  className="mx-auto h-24 w-24 rounded-full object-cover"
                />
                <h3 className="mt-4 font-bold text-slate-900">{member.name}</h3>
                <p className="text-sm text-brand-600">{member.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-slate-50">
        <SectionHeading eyebrow="Testimonials" title="Trusted by thousands of families" />
        <div className="mt-12">
          <Testimonials />
        </div>
      </Section>

      <CtaBand location="about-cta" />
    </>
  );
}
