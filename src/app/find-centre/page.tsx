import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { FindCentreSearch } from "@/components/forms/FindCentreSearch";
import { CtaBand } from "@/components/common/CtaBand";

export const metadata: Metadata = {
  title: "Find a Centre",
  description:
    "Find your nearest LearnMate Academy centre. Search 180+ locations across India by city, area or pincode.",
};

export default function FindCentrePage() {
  return (
    <>
      <PageHeader
        eyebrow="180+ centres nationwide"
        title="Find your nearest centre"
        description="Search by city, area or pincode to find a LearnMate Academy centre near you."
      />
      <Section>
        <FindCentreSearch />
      </Section>
      <CtaBand
        location="find-centre-cta"
        title="Can't find a centre near you?"
        description="New centres open every month. Book a demo and we'll notify you the moment one launches nearby."
      />
    </>
  );
}
