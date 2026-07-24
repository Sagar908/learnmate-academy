import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { CtaButton } from "@/components/common/CtaButton";
import { WatchVideoButton } from "@/components/common/WatchVideoButton";
import { StarIcon, CheckCircleIcon } from "@/components/ui/icons";

/** Home page hero banner. */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-brand-200/50 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-accent-400/20 blur-3xl" />

      <Container className="relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1.5 text-sm font-semibold text-brand-700 shadow-sm">
            <span className="flex h-2 w-2 rounded-full bg-green-500" />
            Now enrolling for the new term
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Coaching that makes
            <span className="bg-gradient-to-r from-brand-600 to-accent-500 bg-clip-text text-transparent">
              {" "}
              Maths &amp; English{" "}
            </span>
            click.
          </h1>

          <p className="mt-6 max-w-xl text-lg text-slate-600">
            Personalised, level-based learning for ages 4–16. Our expert tutors
            build confidence, sharpen skills and turn &ldquo;I can&apos;t&rdquo;
            into &ldquo;I can&rdquo; — one worksheet at a time.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <CtaButton
              ctaText="Book Free Demo"
              location="hero"
              href="/book-demo"
              size="lg"
            >
              Book Free Demo
            </CtaButton>
            <WatchVideoButton location="hero" />
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="h-4 w-4 text-accent-500" />
                ))}
              </div>
              <span className="text-sm font-medium text-slate-600">
                4.9/5 from 3,200+ parents
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <CheckCircleIcon className="h-5 w-5 text-green-500" />
              No lock-in contracts
            </div>
          </div>
        </div>

        <div className="relative animate-fade-in">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl sm:aspect-[4/3] lg:aspect-[4/5]">
            <Image
              src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80"
              alt="A tutor helping a student with a worksheet"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl animate-float sm:-left-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-2xl">
              🎓
            </span>
            <div>
              <p className="text-lg font-bold text-slate-900">25,000+</p>
              <p className="text-xs text-slate-500">students enrolled</p>
            </div>
          </div>

          <div className="absolute -right-2 top-8 rounded-2xl bg-white p-4 shadow-xl sm:-right-6">
            <p className="text-xs text-slate-500">Avg. grade jump</p>
            <p className="text-lg font-bold text-brand-600">+2 levels</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
