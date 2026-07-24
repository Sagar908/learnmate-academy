import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { stats } from "@/lib/data/site";

/** Row of headline statistics. */
export function StatsBand() {
  return (
    <section className="border-y border-slate-200 bg-white">
      <Container className="py-12">
        <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 80} className="text-center">
              <dt className="text-3xl font-extrabold text-brand-600 sm:text-4xl">
                {stat.value}
              </dt>
              <dd className="mt-1 text-sm font-medium text-slate-500">
                {stat.label}
              </dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}
