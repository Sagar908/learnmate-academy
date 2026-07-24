import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { BookDemoForm } from "@/components/forms/BookDemoForm";

export const metadata: Metadata = {
  title: "Book a Free Demo",
  description:
    "Book your child's free demo class at LearnMate Academy in four quick steps: choose a course, pick a centre, add student details and confirm.",
};

export default async function BookDemoPage({
  searchParams,
}: {
  searchParams: Promise<{ course?: string; centre?: string }>;
}) {
  const params = await searchParams;

  return (
    <>
      <PageHeader
        eyebrow="Free • No obligation"
        title="Book your free demo class"
        description="It takes less than 2 minutes. Choose a course and centre, tell us about the student, and we'll take care of the rest."
      />
      <Section>
        <BookDemoForm
          initialCourse={params.course ?? ""}
          initialCentre={params.centre ?? ""}
        />
      </Section>
    </>
  );
}
