import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/site/Reveal";
import LessonJourney from "@/components/home/LessonJourney";
import { LESSONS } from "@/lib/lessons";
import { CTA_PRIMARY, LESSON_ONE } from "@/lib/site";

export default function PathPreview() {
  return (
    <section id="explore" className="border-y border-border bg-surface">
      <div className="mx-auto w-full max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-moss">
            The beginner path
          </p>
          <h2 className="mt-3 font-heading text-3xl font-medium tracking-tight sm:text-4xl">
            Six short lessons, in the order that makes sense.
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-bark">
            About 35 minutes in total. No sign-up, no exam — just a clear path from "what is this?"
            to "I know what I'm doing next".
          </p>
        </Reveal>

        <LessonJourney lessons={LESSONS} />

        <Reveal className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <Button
            asChild
            size="lg"
            className="w-full rounded-full bg-primary px-7 py-6 text-base font-semibold text-primary-foreground shadow-[0_18px_40px_-20px_hsl(var(--primary)/0.85)] transition-shadow hover:bg-primary/90 hover:shadow-[0_22px_50px_-20px_hsl(var(--primary)/0.95)] sm:w-auto"
          >
            <Link {...LESSON_ONE}>
              {CTA_PRIMARY}
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
          <p className="text-sm text-bark">All six are free, and no account is needed.</p>
        </Reveal>
      </div>
    </section>
  );
}