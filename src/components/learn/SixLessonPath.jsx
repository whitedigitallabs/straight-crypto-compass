import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import GrowthMeter from "@/components/learn/growth/GrowthMeter";
import { Button } from "@/components/ui/button";
import { CTA_PRIMARY } from "@/lib/site";
import { LESSONS } from "@/lib/lessons";
import useLessonProgress from "@/lib/useLessonProgress";
import { cn } from "@/lib/utils";

function LessonChip({ lesson, completed }) {
  return (
    <Link
      to="/learn/$lessonId"
      params={{ lessonId: lesson.slug }}
      className="group flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3.5 transition-colors hover:border-primary/40 hover:bg-secondary/60"
    >
      <span
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-heading text-xs font-semibold",
          completed ? "border-primary bg-primary text-primary-foreground" : "border-primary/25 text-primary"
        )}
      >
        {completed ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : String(lesson.number).padStart(2, "0")}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-heading text-[0.95rem] font-semibold leading-snug text-foreground">
          {lesson.title}
        </span>
        <span className="mt-0.5 block text-xs text-muted-foreground">
          {lesson.minutes} min · {lesson.level}
        </span>
      </span>
      <ArrowRight
        className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
        aria-hidden="true"
      />
    </Link>
  );
}

// The core curriculum, right under the garden. The sapling shows how far you have
// come, the button is the one obvious next step, and the six lessons sit beneath
// it in order for anyone who would rather see the whole road first.
export default function SixLessonPath() {
  const { completed, ready } = useLessonProgress();
  const doneCount = completed.filter((slug) => LESSONS.some((lesson) => lesson.slug === slug)).length;

  return (
    <section id="path" aria-labelledby="path-title" className="mx-auto w-full max-w-5xl scroll-mt-24 px-5 sm:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">The academic path</p>
      <h2
        id="path-title"
        className="mt-3 font-heading text-[clamp(1.75rem,3.6vw,2.4rem)] font-semibold leading-tight tracking-[-0.02em] text-foreground"
      >
        Six lessons, in one calm order.
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Start at the top and work down. Each lesson takes five or six minutes and explains one idea properly — no
        jargon, no price talk, nothing to buy.
      </p>

      <GrowthMeter doneCount={doneCount} total={LESSONS.length} ready={ready} className="mt-7" />

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button asChild size="lg" className="h-12 rounded-full px-7 text-base font-semibold">
          <Link to="/learn/$lessonId" params={{ lessonId: LESSONS[0].slug }}>
            {CTA_PRIMARY}
            <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
        <p className="text-sm text-muted-foreground">Free, no account, and your progress stays in this browser.</p>
      </div>

      <ol className="mt-7 grid gap-2.5 sm:grid-cols-2">
        {LESSONS.map((lesson) => (
          <li key={lesson.slug}>
            <LessonChip lesson={lesson} completed={ready && completed.includes(lesson.slug)} />
          </li>
        ))}
      </ol>
    </section>
  );
}