import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Clock, Lightbulb, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import LessonQuiz from "@/components/learn/LessonQuiz";
import SaplingCompanion from "@/components/learn/SaplingCompanion";
import SaplingFigure from "@/components/learn/sapling/SaplingFigure";
import SaplingGrowth from "@/components/learn/growth/SaplingGrowth";
import { GROWTH_STAGES, growthStageFor } from "@/lib/growthStage";
import { LESSONS, getLesson, getLessonNeighbours } from "@/lib/lessons";
import useLessonProgress from "@/lib/useLessonProgress";

export const Route = createFileRoute("/learn/$lessonId")({
  head: ({ params }) => {
    const lesson = getLesson(params?.lessonId);
    return {
      meta: [
        { title: lesson ? `${lesson.title} — Crypto Sapling` : "The beginner path — Crypto Sapling" },
        {
          name: "description",
          content: lesson ? lesson.summary : "Free, plain-English crypto lessons for complete beginners.",
        },
      ],
    };
  },
  component: LessonPage,
});

function LessonPage() {
  const { lessonId } = Route.useParams();
  const lesson = getLesson(lessonId);
  const { completed, ready, toggle } = useLessonProgress();
  const [quizDone, setQuizDone] = useState(false);
  const [glint, setGlint] = useState(false);
  const glintTimer = useRef(0);

  useEffect(() => {
    setQuizDone(false);
  }, [lessonId]);

  useEffect(() => () => window.clearTimeout(glintTimer.current), []);

  if (!lesson) {
    return (
      <div className="mx-auto w-full max-w-2xl px-5 py-24 text-center sm:px-8">
        <h1 className="font-heading text-3xl font-medium tracking-tight">We couldn't find that lesson</h1>
        <p className="mt-3 text-lg text-muted-foreground">The beginner path has six lessons — pick one from the list.</p>
        <Button asChild className="mt-6 rounded-full px-6">
          <Link to="/learn">Back to the path</Link>
        </Button>
      </div>
    );
  }

  const { previous, next } = getLessonNeighbours(lesson.slug);
  const nextTarget = next
    ? { to: "/learn/$lessonId", params: { lessonId: next.slug } }
    : { to: "/learn/advanced" };
  const isDone = ready && completed.includes(lesson.slug);
  const doneCount = completed.filter((slug) => LESSONS.some((item) => item.slug === slug)).length;
  const stage = growthStageFor(doneCount);

  const handleToggle = () => {
    const before = growthStageFor(doneCount);
    const after = growthStageFor(doneCount + (isDone ? -1 : 1));
    toggle(lesson.slug);
    if (after > before) {
      setGlint(true);
      window.clearTimeout(glintTimer.current);
      glintTimer.current = window.setTimeout(() => setGlint(false), 1600);
    }
  };

  return (
    <article className="mx-auto w-full max-w-3xl px-5 pb-20 pt-8 sm:px-8 sm:pt-12">
      <Link
        to="/learn"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Education hub
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-2.5 text-sm">
        <span className="rounded-full bg-secondary px-3 py-1 font-medium text-secondary-foreground">
          Lesson {lesson.number} of {LESSONS.length}
        </span>
        <span className="rounded-full border border-border px-3 py-1 text-muted-foreground">{lesson.level}</span>
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <Clock className="h-4 w-4" aria-hidden="true" />
          {lesson.minutes} min read
        </span>
        {ready && doneCount > 0 ? (
          <span className="flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 font-medium text-pine">
            <SaplingFigure className="h-4 w-3.5" />
            {doneCount} of {LESSONS.length} complete
          </span>
        ) : null}
      </div>

      <h1 className="mt-4 font-heading text-[2.1rem] font-medium leading-[1.12] tracking-tight text-foreground sm:text-4xl">
        {lesson.title}
      </h1>
      <p className="mt-3 text-lg leading-relaxed text-muted-foreground sm:text-xl">{lesson.summary}</p>

      <div className="mt-10 space-y-9">
        {lesson.sections.map((section, index) => (
          <section
            key={section.heading}
            data-sapling-section={index}
            className="scroll-mt-24"
          >
            <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-4">
              {section.body.map((paragraph) => (
                <p key={paragraph} className="text-lg leading-[1.65] text-foreground/85">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-10 rounded-3xl border border-border bg-secondary/60 p-6 sm:p-7">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          <Lightbulb className="h-4 w-4" aria-hidden="true" />
          You now understand
        </p>
        <ul className="mt-4 space-y-3">
          {lesson.takeaways.map((takeaway) => (
            <li key={takeaway} className="flex items-start gap-3 text-base leading-relaxed text-foreground">
              <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              {takeaway}
            </li>
          ))}
        </ul>
      </div>

      <LessonQuiz key={lesson.slug} slug={lesson.slug} onComplete={() => setQuizDone(true)} />

      <div
        data-sapling-done
        className="mt-8 flex scroll-mt-24 flex-col items-start gap-3 rounded-3xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
      >
        <div className="flex items-start gap-4">
          <div className="h-16 w-14 shrink-0">
            <SaplingGrowth stage={stage} glint={glint} />
          </div>
          <div>
            <p className="font-heading text-base font-semibold text-foreground">
              {isDone ? "You've marked this lesson complete." : "Finished this lesson?"}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {isDone
                ? `${GROWTH_STAGES[stage].label} · ${doneCount} of ${LESSONS.length} lessons complete. ${GROWTH_STAGES[stage].note}`
                : "Mark it complete and your sapling grows a little. Saved in this browser only — no account needed."}
            </p>
          </div>
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
          {isDone ? (
            <Button asChild className="rounded-full px-6">
              <Link {...nextTarget}>
                {next ? "Next lesson" : "Advanced modules"}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          ) : null}
          <Button
            onClick={handleToggle}
            variant={isDone ? "outline" : "default"}
            className="w-full rounded-full px-6 sm:w-auto"
          >
            {isDone ? (
              <>
                <Check className="mr-2 h-4 w-4" aria-hidden="true" />
                Completed
              </>
            ) : (
              <>
                <Circle className="mr-2 h-4 w-4" aria-hidden="true" />
                Mark as complete
              </>
            )}
          </Button>
        </div>
      </div>

      <nav className="mt-10 border-t border-border pt-8" aria-label="Lesson navigation">
        {next ? (
          <Link
            to="/learn/$lessonId"
            params={{ lessonId: next.slug }}
            className="group flex items-center justify-between gap-4 rounded-3xl border border-primary/25 bg-secondary/50 p-6 transition-colors hover:border-primary/50"
          >
            <span>
              <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                Next lesson · {next.minutes} min
              </span>
              <span className="mt-2 block font-heading text-xl font-semibold leading-snug text-foreground">
                {next.title}
              </span>
              <span className="mt-1 block text-sm text-muted-foreground">{next.summary}</span>
            </span>
            <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:translate-x-0.5 sm:flex">
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </span>
          </Link>
        ) : (
          <Link
            to="/learn/advanced"
            className="group flex items-center justify-between gap-4 rounded-3xl border border-primary/25 bg-secondary/50 p-6 transition-colors hover:border-primary/50"
          >
            <span>
              <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                You've finished the six lessons
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="mt-2 block font-heading text-xl font-semibold leading-snug text-foreground">
                Next: how blockchain actually works
              </span>
              <span className="mt-1 block text-sm text-muted-foreground">
                Seven advanced modules — the engineering underneath, at your own pace.
              </span>
            </span>
            <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:translate-x-0.5 sm:flex">
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </span>
          </Link>
        )}

        {previous ? (
          <Link
            to="/learn/$lessonId"
            params={{ lessonId: previous.slug }}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Previous: {previous.title}
          </Link>
        ) : null}
      </nav>

      <SaplingCompanion
        key={lesson.slug}
        lesson={lesson}
        next={next}
        ready={ready}
        isComplete={isDone}
        quizDone={quizDone}
      />
    </article>
  );
}