import { Container } from "@/components/ui/Container";
import { CtaButton } from "@/components/common/CtaButton";
import { PhoneLink } from "@/components/common/PhoneLink";

/** Reusable full-width call-to-action band used across pages. */
export function CtaBand({
  title = "Ready to see the difference?",
  description = "Book a free, no-obligation demo class and watch your child's confidence grow.",
  location = "cta-band",
}: {
  title?: string;
  description?: string;
  location?: string;
}) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-600 to-brand-800 px-6 py-14 text-center shadow-2xl sm:px-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-accent-500/20 blur-2xl" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{title}</h2>
            <p className="mt-4 text-lg text-brand-100">{description}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <CtaButton
                ctaText="Book Free Demo"
                location={location}
                href="/book-demo"
                variant="accent"
                size="lg"
              >
                Book Free Demo
              </CtaButton>
              <PhoneLink
                location={location}
                label="Call Now"
                className="rounded-full border-2 border-white/40 px-7 py-3.5 text-base font-semibold text-white transition hover:bg-white/10"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
