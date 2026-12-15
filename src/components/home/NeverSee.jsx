import { X } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import { NEVER_SEE } from "@/lib/site";

export default function NeverSee() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <div className="rounded-[2rem] border border-primary/20 bg-surface p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                What you'll never see here
              </p>
              <h2 className="mt-3 font-heading text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                The red flags other sites use.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-bark">
                We'd rather be boring than persuasive. If you ever see one of these here, it isn't us —
                tell us and we'll remove it.
              </p>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {NEVER_SEE.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-primary/15 bg-card px-4 py-3.5"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-relaxed text-ink">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}