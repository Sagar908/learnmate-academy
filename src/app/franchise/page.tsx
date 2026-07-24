import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { FranchiseForm } from "@/components/forms/FranchiseForm";
import { FaqAccordion } from "@/components/common/FaqAccordion";
import { TrophyIcon, UsersIcon, BookIcon, CheckCircleIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Franchise Opportunities",
  description:
    "Partner with LearnMate Academy. Join a proven education brand with 180+ centres, full training and marketing support, and strong unit economics.",
};

const benefits = [
  {
    icon: TrophyIcon,
    title: "Proven, profitable model",
    text: "A tried-and-tested curriculum and operations playbook with attractive unit economics.",
  },
  {
    icon: BookIcon,
    title: "End-to-end training",
    text: "Comprehensive onboarding for you and your tutors, plus ongoing academic support.",
  },
  {
    icon: UsersIcon,
    title: "Marketing that works",
    text: "National brand campaigns, lead generation and local marketing kits done for you.",
  },
];

const franchiseFaqs = [
  {
    question: "What investment is required?",
    answer:
      "Total investment typically ranges from ₹10–50 Lakhs depending on city, centre size and location. This covers setup, branding, training and initial working capital.",
  },
  {
    question: "Do I need a background in education?",
    answer:
      "No. Many of our most successful partners come from business backgrounds. What matters most is a passion for education and a commitment to quality.",
  },
  {
    question: "How long until a centre breaks even?",
    answer:
      "Most centres reach operational break-even within 8–14 months, depending on location and local demand.",
  },
  {
    question: "What ongoing support do you provide?",
    answer:
      "Curriculum updates, tutor training, marketing campaigns, a dedicated partner manager and access to our centre-management platform.",
  },
];

export default function FranchisePage() {
  return (
    <>
      <PageHeader
        eyebrow="Franchise with us"
        title="Build a business that changes lives"
        description="Join 180+ franchise partners running thriving LearnMate centres across India. Bring world-class learning to your community."
      />

      <Section>
        <SectionHeading
          eyebrow="Why partner with us"
          title="Everything you need to succeed"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 100}>
              <div className="h-full rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <b.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {b.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-slate-50">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <div>
              <SectionHeading
                align="left"
                eyebrow="Enquire now"
                title="Request franchise information"
                description="Fill in the form and our franchise team will get back to you within 48 hours with a detailed information pack."
              />
              <ul className="mt-8 space-y-3">
                {[
                  "Detailed franchise brochure & financials",
                  "Territory availability in your city",
                  "One-to-one call with our franchise team",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <FranchiseForm />
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="FAQ" title="Franchise questions, answered" />
        <div className="mt-12">
          <FaqAccordion items={franchiseFaqs} />
        </div>
      </Section>
    </>
  );
}
