import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/forms/ContactForm";
import { PhoneLink } from "@/components/common/PhoneLink";
import { MapPinIcon, MailIcon, PhoneIcon } from "@/components/ui/icons";
import { site } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with LearnMate Academy. Call, email or send us a message and we'll respond within one business day.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title="We'd love to hear from you"
        description="Questions about courses, fees or centres? Reach out — our team is here to help."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-slate-900">
              Contact details
            </h2>
            <p className="mt-2 text-slate-600">
              Prefer to talk? Call us directly and we&apos;ll point you to your
              nearest centre.
            </p>

            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <PhoneIcon className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-sm font-medium text-slate-500">Call us</p>
                  <PhoneLink
                    location="contact-details"
                    label="Call Now"
                    showIcon={false}
                    className="text-lg font-bold text-slate-900 hover:text-brand-600"
                  />
                  <p className="text-sm text-slate-500">{site.phoneDisplay}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <MailIcon className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-sm font-medium text-slate-500">Email us</p>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-lg font-bold text-slate-900 hover:text-brand-600"
                  >
                    {site.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <MapPinIcon className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Head office
                  </p>
                  <p className="text-slate-900">{site.address}</p>
                  <p className="mt-1 text-sm text-slate-500">{site.hours}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
