import { Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import useLessonProgress from "@/lib/useLessonProgress";
import { cn } from "@/lib/utils";

// The six beginner lessons as one continuous path: a pine spine joins the
// numbered markers, gold marks the start, moss marks what's been visited.
export default function LessonJourney({ lessons }) {
  const { completed, ready } = useLessonProgress();

  return (
    <ol className="mt-10 space-y-3">
      {lessons.map((lesson, index) => {
        const isStart = index === 0;
        const isVisited = ready && completed.includes(lesson.slug);
        const isLast = index === lessons.length - 1;

        return (
          <li key={lesson.slug} className="relative">
            <Reveal delay={index * 60}>
              <div className="flex items-start gap-4 sm:gap-5">
                <span
                  className={cn(
                    "relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-heading text-sm font-semibold",
                    isStart
                      ? "bg-gold text-ink shadow-[0_0_0_5px_hsl(var(--gold)/0.22)]"
                      : isVisited
                        ? "bg-moss text-background"
                        : "border border-pine/25 bg-card text-pine"
                  )}
                >
                  {String(lesson.number).padStart(2, "0")}
                </span>

                <Link
                  to="/learn/$lessonId"
                  params={{ lessonId: lesson.slug }}
                  className="group flex-1 rounded-2xl border border-border bg-card px-5 py-4 transition-colors hover:border-pine/40 hover:bg-card/80"
                >
                  <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <span className="font-heading text-base font-semibold leading-snug text-pine sm:text-lg">
                      {lesson.title}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-bark">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {lesson.minutes} min
                    </span>
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-bark">
                    {lesson.summary}
                  </span>
                  {isStart ? (
                    <span className="mt-2 block text-xs font-semibold uppercase tracking-[0.14em] text-pine">
                      Start here
                    </span>
                  ) : null}
                </Link>
              </div>
            </Reveal>

            {isLast ? null : (
              <span
                className="absolute left-[21px] top-11 -bottom-3 w-[2px] bg-pine/20"
                aria-hidden="true"
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}