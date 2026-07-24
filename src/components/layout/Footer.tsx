import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PhoneLink } from "@/components/common/PhoneLink";
import { Newsletter } from "@/components/common/Newsletter";
import { MapPinIcon, MailIcon, BookIcon } from "@/components/ui/icons";
import { site, navLinks } from "@/lib/data/site";
import { courses } from "@/lib/data/courses";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-slate-950 text-slate-300">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
                <BookIcon className="h-5 w-5" />
              </span>
              <span className="text-xl text-white">
                LearnMate<span className="text-brand-400"> Academy</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {site.tagline} Premium Maths & English coaching for ages 4–16
              across 180+ centres in India.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Programmes
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {courses.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/courses/${c.slug}`}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {c.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/book-demo"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Book a Free Demo
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Stay in the loop
            </h3>
            <p className="mt-4 text-sm text-slate-400">
              Study tips, offers and parenting insights — once a month.
            </p>
            <div className="mt-4">
              <Newsletter location="footer" compact />
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-6 border-t border-slate-800 pt-8 text-sm sm:grid-cols-3">
          <p className="flex items-start gap-3">
            <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" />
            <span className="text-slate-400">{site.address}</span>
          </p>
          <p className="flex items-center gap-3">
            <MailIcon className="h-5 w-5 shrink-0 text-brand-400" />
            <a
              href={`mailto:${site.email}`}
              className="text-slate-400 hover:text-white"
            >
              {site.email}
            </a>
          </p>
          <PhoneLink
            location="footer"
            className="text-slate-400 hover:text-white"
          />
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-sm text-slate-500 sm:flex-row">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="text-slate-600">
            Built as a demo for learning GTM, GA4 &amp; Looker Studio.
          </p>
        </div>
      </Container>
    </footer>
  );
}
