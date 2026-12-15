import { Compass, ShieldAlert, BookOpen } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import { RIGHT_PLACE } from "@/lib/site";

const icons = { Compass, ShieldAlert, BookOpen };

export default function RightPlace() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <Reveal className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">You're in the right place if…</p>
        <h2 className="mt-3 font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          You don't need to know anything yet.
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          If any of these sound like you, start at lesson one and go at your own pace.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {RIGHT_PLACE.map((item, index) => {
          const Icon = icons[item.icon];
          return (
            <Reveal key={item.title} delay={index * 90}>
              <div className="h-full rounded-3xl border border-border bg-card p-6 shadow-[0_18px_40px_-32px_rgba(26,28,25,0.35)] transition-shadow hover:shadow-[0_24px_50px_-30px_rgba(26,28,25,0.3)] sm:p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-heading text-lg font-semibold leading-snug text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}