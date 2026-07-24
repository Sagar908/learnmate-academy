"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { CtaButton } from "@/components/common/CtaButton";
import { PhoneLink } from "@/components/common/PhoneLink";
import { MenuIcon, CloseIcon, BookIcon } from "@/components/ui/icons";
import { navLinks } from "@/lib/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-slate-200 bg-white/90 backdrop-blur-md shadow-sm"
          : "bg-white/70 backdrop-blur-sm",
      )}
    >
      <Container>
        <nav className="flex h-16 items-center justify-between lg:h-20">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-md shadow-brand-600/30">
              <BookIcon className="h-5 w-5" />
            </span>
            <span className="text-xl tracking-tight text-slate-900">
              LearnMate
              <span className="text-brand-600"> Academy</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-brand-50 text-brand-700"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <PhoneLink
              location="navbar"
              className="text-sm font-semibold text-slate-700 hover:text-brand-600"
            />
            <CtaButton
              ctaText="Book Free Demo"
              location="navbar"
              href="/book-demo"
              size="sm"
            >
              Book Free Demo
            </CtaButton>
          </div>

          <button
            className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? (
              <CloseIcon className="h-6 w-6" />
            ) : (
              <MenuIcon className="h-6 w-6" />
            )}
          </button>
        </nav>
      </Container>

      {open && (
        <div className="border-t border-slate-200 bg-white lg:hidden animate-fade-in">
          <Container className="py-4">
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block rounded-lg px-4 py-3 text-base font-medium text-slate-700 hover:bg-slate-100"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-col gap-3">
              <PhoneLink
                location="mobile-nav"
                className="justify-center rounded-full border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700"
              />
              <CtaButton
                ctaText="Book Free Demo"
                location="mobile-nav"
                href="/book-demo"
                className="w-full"
              >
                Book Free Demo
              </CtaButton>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
