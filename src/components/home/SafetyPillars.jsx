import { Eye, Wallet, Unlock, GraduationCap, ShieldCheck } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import { SAFETY_PILLARS } from "@/lib/site";

const icons = { Eye, Wallet, Unlock, GraduationCap };

export default function SafetyPillars() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <div className="rounded-[2rem] border border-border bg-secondary px-6 py-10 sm:px-10 sm:py-14">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              How we keep you safe
            </p>
            <h2 className="mt-3 font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              Nothing here can take your money.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-secondary-foreground/80">
              We're a reading room, not a shop. That's the whole safety model.
            </p>
          </div>

          <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {SAFETY_PILLARS.map((pillar, index) => {
              const Icon = icons[pillar.icon];
              return (
                <Reveal key={pillar.title} delay={index * 70}>
                  <div className="flex gap-4">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-card text-primary shadow-sm">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-semibold text-foreground">{pillar.title}</h3>
                      <p className="mt-1.5 text-base leading-relaxed text-secondary-foreground/80">{pillar.body}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <p className="mt-10 rounded-2xl bg-card/80 px-5 py-4 text-sm leading-relaxed text-muted-foreground">
            <strong className="font-semibold text-foreground">This is not financial advice.</strong> We
            explain how things work. What you do with that understanding is your decision, and crypto
            assets can lose value quickly.
          </p>
        </div>
      </Reveal>
    </section>
  );
}