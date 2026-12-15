import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Cpu, ShieldCheck } from "lucide-react";
import Reveal from "@/components/site/Reveal";

const OPTIONS = [
  {
    icon: BookOpen,
    title: "Start learning",
    meta: "6 lessons · about 35 min",
    detail: "The six-lesson path, in order — from \"what is this?\" to a plan for your first careful step.",
    to: "/learn/lessons",
  },
  {
    icon: ShieldCheck,
    title: "Take the safety tour",
    meta: "5 minutes",
    detail: "Scams, seed phrases and the mistakes that cost beginners most, in one pass.",
    to: "/safety",
  },
  {
    icon: Cpu,
    title: "Explore the advanced tech",
    meta: "7 modules",
    detail: "How a blockchain, consensus and mining actually work underneath it all.",
    to: "/learn/advanced",
  },
];

export default function NextSteps() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
      <Reveal>
        <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
          What people usually do next
        </h2>
        <p className="mt-2 max-w-xl text-base leading-relaxed text-muted-foreground">
          Three ways in. Pick whichever sounds least like homework.
        </p>
      </Reveal>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {OPTIONS.map((option, index) => (
          <Reveal key={option.title} delay={index * 70} className="h-full">
            <Link
              to={option.to}
              className="group flex h-full flex-col rounded-3xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_22px_44px_-30px_rgba(26,28,25,0.35)] sm:p-6"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-primary">
                <option.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="mt-4 block font-heading text-lg font-semibold leading-snug text-foreground">
                {option.title}
              </span>
              <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                {option.meta}
              </span>
              <span className="mt-2 flex-1 block text-sm leading-relaxed text-muted-foreground">
                {option.detail}
              </span>
              <span className="mt-4 flex items-center gap-1.5 text-sm font-medium text-primary">
                Open
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}