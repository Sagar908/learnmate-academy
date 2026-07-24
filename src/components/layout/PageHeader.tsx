import { Container } from "@/components/ui/Container";

/** Consistent hero header for inner pages. */
export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-brand-50 to-white">
      <div className="pointer-events-none absolute -right-20 -top-16 h-64 w-64 rounded-full bg-brand-200/40 blur-3xl" />
      <Container className="relative py-16 text-center sm:py-20">
        <div className="mx-auto max-w-3xl animate-fade-up">
          {eyebrow && (
            <span className="mb-3 inline-block rounded-full bg-brand-100 px-4 py-1 text-sm font-semibold text-brand-700">
              {eyebrow}
            </span>
          )}
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              {description}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
