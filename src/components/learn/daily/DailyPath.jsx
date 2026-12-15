import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Droplets, Leaf, Sparkles } from "lucide-react";
import ScamOrSafe from "@/components/learn/daily/ScamOrSafe";
import GrowthMeter from "@/components/learn/growth/GrowthMeter";
import { Button } from "@/components/ui/button";
import { buildDailyPath } from "@/lib/dailyPath";
import useDailyPath from "@/lib/useDailyPath";
import useLessonProgress from "@/lib/useLessonProgress";
import { LESSONS } from "@/lib/lessons";
import { cn } from "@/lib/utils";

function StepShell({ step, index, done, active, children }) {
  return (
    <article
      className={cn(
        "rounded-[1.6rem] border p-5 transition-colors sm:p-6",
        done
          ? "border-primary/35 bg-primary/[0.06]"
          : active
            ? "border-primary/45 bg-card shadow-[0_18px_40px_-28px_rgba(31,77,58,0.55)]"
            : "border-border bg-card/80"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-primary">
            {step.eyebrow}
          </p>
          <h3 className="mt-2 font-heading text-lg font-semibold leading-snug text-foreground">
            {step.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
        </div>
        <span
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
            done ? "border-primary bg-primary text-primary-foreground" : "border-primary/25 text-primary"
          )}
          aria-hidden="true"
        >
          {done ? <Check className="h-3.5 w-3.5" /> : index + 1}
        </span>
      </div>
      <div className="mt-5">{children}</div>
    </article>
  );
}

// Today's short path: learn → practice → water. Built to feel like a gentle habit,
// not a streak threat. Progress is browser-local, same as the lessons.
export default function DailyPath() {
  const { completed, ready: lessonsReady } = useLessonProgress();
  const {
    learn,
    practice,
    grow,
    ready: dailyReady,
    mark,
  } = useDailyPath();
  const [practiceOpen, setPracticeOpen] = useState(false);
  const [justWatered, setJustWatered] = useState(false);

  const path = useMemo(() => buildDailyPath(completed), [completed]);
  const doneCount = completed.filter((slug) => LESSONS.some((lesson) => lesson.slug === slug)).length;
  const lessonDone = lessonsReady && completed.includes(path.lesson.slug);
  const learnDone = learn || lessonDone;
  const practiceDone = practice;
  const growDone = grow;
  const finishedToday = learnDone && practiceDone && growDone;

  useEffect(() => {
    if (lessonDone && dailyReady && !learn) mark("learn");
  }, [lessonDone, dailyReady, learn, mark]);

  const water = () => {
    if (!learnDone || !practiceDone || growDone) return;
    mark("grow");
    setJustWatered(true);
  };

  return (
    <section
      id="daily-path"
      aria-labelledby="daily-path-title"
      className="relative w-full scroll-mt-24 bg-background px-5 pb-4 pt-14 sm:px-8 sm:pt-16"
    >
      <div className="mx-auto w-full max-w-5xl">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Today&apos;s path</p>
            <h2
              id="daily-path-title"
              className="mt-3 font-heading text-[clamp(1.75rem,3.6vw,2.4rem)] font-semibold leading-tight tracking-[-0.02em] text-foreground"
            >
              Three careful steps. Then stop if you want.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              A short daily loop for Crypto Sapling University — learn a little, practise spotting trouble, then water
              your sapling. No streak punishment. No account.
            </p>
          </div>

          <GrowthMeter
            doneCount={doneCount}
            total={LESSONS.length}
            ready={lessonsReady}
            glint={justWatered || growDone}
            className="w-full max-w-md lg:max-w-sm"
          />
        </div>

        {finishedToday ? (
          <div className="mt-8 flex items-start gap-3 rounded-[1.6rem] border border-primary/30 bg-primary/[0.07] p-5 sm:p-6">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <p className="font-heading text-lg font-semibold text-foreground">Today&apos;s path is watered.</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Come back tomorrow for a fresh practice set — or wander the campus garden whenever you like.
              </p>
              <a
                href="#campus"
                className="mt-3 inline-flex text-sm font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
              >
                Explore the campus garden
              </a>
            </div>
          </div>
        ) : null}

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          <StepShell step={path.steps[0]} index={0} done={learnDone} active={!learnDone}>
            <Button asChild className="h-11 w-full rounded-full text-sm font-semibold sm:w-auto">
              <Link to="/learn/$lessonId" params={{ lessonId: path.lesson.slug }}>
                {path.mode === "review" ? "Open the lesson" : `Open lesson ${path.lesson.number}`}
                <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            {learnDone ? (
              <p className="mt-3 flex items-center gap-2 text-sm text-primary">
                <Leaf className="h-4 w-4" aria-hidden="true" />
                Learn step complete
              </p>
            ) : (
              <p className="mt-3 text-xs text-muted-foreground">
                Mark the lesson complete at the bottom of the page — this step updates automatically.
              </p>
            )}
          </StepShell>

          <StepShell
            step={path.steps[1]}
            index={1}
            done={practiceDone}
            active={learnDone && !practiceDone}
          >
            {practiceDone ? (
              <p className="flex items-center gap-2 text-sm text-primary">
                <Check className="h-4 w-4" aria-hidden="true" />
                Practice complete for today
              </p>
            ) : practiceOpen ? (
              <ScamOrSafe cards={path.practice} onComplete={() => mark("practice")} />
            ) : (
              <Button
                type="button"
                variant={learnDone ? "default" : "outline"}
                disabled={!learnDone}
                onClick={() => setPracticeOpen(true)}
                className="h-11 w-full rounded-full text-sm font-semibold sm:w-auto"
              >
                Start today&apos;s practice
              </Button>
            )}
            {!learnDone && !practiceOpen ? (
              <p className="mt-3 text-xs text-muted-foreground">Finish the learn step first — then this unlocks.</p>
            ) : null}
          </StepShell>

          <StepShell
            step={path.steps[2]}
            index={2}
            done={growDone}
            active={learnDone && practiceDone && !growDone}
          >
            <Button
              type="button"
              disabled={!learnDone || !practiceDone || growDone}
              onClick={water}
              className="h-11 w-full rounded-full text-sm font-semibold sm:w-auto"
            >
              <Droplets className="mr-1.5 h-4 w-4" aria-hidden="true" />
              {growDone ? "Already watered" : "Water your sapling"}
            </Button>
            {!growDone ? (
              <p className="mt-3 text-xs text-muted-foreground">
                Unlocks after learn + practice. No streak to protect — just a quiet finish.
              </p>
            ) : null}
          </StepShell>
        </div>
      </div>
    </section>
  );
}
