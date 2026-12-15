import { Link } from "@tanstack/react-router";
import { Check, Clock, ArrowRight } from "lucide-react";

export default function LessonRow({ lesson, completed }) {
  return (
    <Link
      to="/learn/$lessonId"
      params={{ lessonId: lesson.slug }}
      className="group flex items-start gap-4 rounded-3xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_22px_44px_-30px_rgba(26,28,25,0.35)] sm:p-6"
    >
      <span
        className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border font-heading text-sm font-semibold ${
          completed
            ? "border-primary bg-primary text-primary-foreground"
            : "border-primary/25 bg-background text-primary"
        }`}
      >
        {completed ? <Check className="h-4 w-4" aria-hidden="true" /> : String(lesson.number).padStart(2, "0")}
      </span>

      <span className="flex-1">
        <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
          <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
            {lesson.level}
          </span>
          <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {lesson.minutes} min
          </span>
          {completed ? <span className="text-xs font-semibold text-primary">Completed</span> : null}
        </span>

        <span className="mt-2 block font-heading text-lg font-semibold leading-snug text-foreground">
          {lesson.title}
        </span>
        <span className="mt-1.5 block text-base leading-relaxed text-foreground/85">
          <span className="font-semibold text-primary">You'll understand </span>
          {lesson.outcome}
        </span>
        <span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">{lesson.summary}</span>
      </span>

      <ArrowRight
        className="mt-3 hidden h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary sm:block"
        aria-hidden="true"
      />
    </Link>
  );
}