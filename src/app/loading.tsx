import { Container } from "@/components/ui/Container";

export default function Loading() {
  return (
    <Container className="py-24">
      <div className="flex flex-col items-center justify-center gap-6 text-center">
        <span className="h-12 w-12 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" />
        <p className="text-sm font-medium text-slate-500">
          Loading LearnMate Academy…
        </p>
      </div>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="h-64 animate-pulse rounded-3xl bg-slate-100"
          />
        ))}
      </div>
    </Container>
  );
}
