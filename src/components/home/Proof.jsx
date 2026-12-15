import { Quote } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import { LEARNER_NOTES, STATS } from "@/lib/site";

export default function Proof() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 60}>
            <div className="rounded-2xl border border-border bg-card px-5 py-5 text-center">
              <p className="font-heading text-3xl font-semibold tracking-tight text-primary">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Illustrative learner notes
        </p>
        <h2 className="mt-3 font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          The win is feeling calm, not clever.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          These aren't quotes from named customers. They're composite notes written to show the kind of
          progress the lessons are built for — illustrations, not reviews.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {LEARNER_NOTES.map((item, index) => (
          <Reveal key={item.detail} delay={index * 90}>
            <figure className="flex h-full flex-col rounded-3xl border border-border bg-card p-6">
              <div className="flex items-center justify-between gap-3">
                <Quote className="h-5 w-5 text-primary/50" aria-hidden="true" />
                <span className="rounded-full border border-border px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Illustrative
                </span>
              </div>
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-foreground">
                {item.quote}
              </blockquote>
              <figcaption className="mt-5 border-t border-border pt-4 text-sm text-muted-foreground">
                {item.detail}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}