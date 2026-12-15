import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import CampusHeroScene from "@/components/learn/campus/CampusHeroScene";
import ScrollCue from "@/components/home/ScrollCue";
import { Button } from "@/components/ui/button";
import { CTA_PRIMARY } from "@/lib/site";
import { LESSONS } from "@/lib/lessons";
import useLessonProgress from "@/lib/useLessonProgress";

// The campus door. One screen of night, the University naming itself, one line of
// what it is for — and, so the garden is never the only way in, the first lesson
// and the path sit right here under the title.
export default function UniversityOpening() {
  const { completed, ready } = useLessonProgress();
  const done = completed.filter((slug) => LESSONS.some((lesson) => lesson.slug === slug)).length;
  const next = LESSONS.find((lesson) => !completed.includes(lesson.slug)) ?? LESSONS[0];
  const ctaLabel =
    ready && done > 0 && done < LESSONS.length
      ? `Continue lesson ${next.number} — ${next.minutes} min`
      : ready && done >= LESSONS.length
        ? "Revisit the path"
        : CTA_PRIMARY;

  return (
    <section aria-labelledby="university-title" className="relative isolate overflow-hidden bg-night">
      <CampusHeroScene />

      <div className="intro3-vignette pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,transparent_22%,rgba(4,12,8,0.76)_100%)]" />
      <div className="ow-scrim pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh_-_5.5rem)] w-full max-w-4xl flex-col items-center justify-center px-5 pb-24 pt-14 text-center sm:px-8 sm:pb-28 sm:pt-16">
        <p
          className="ow-beat text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-gold sm:text-[0.72rem]"
          style={{ "--d": "280ms" }}
        >
          Education hub
        </p>

        <h1
          id="university-title"
          className="ow-beat mt-4 font-heading text-[clamp(2.2rem,6.6vw,4.9rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-parchment"
          style={{ "--d": "480ms" }}
        >
          <span className="shimmer-text">Crypto Sapling University</span>
        </h1>

        <p
          className="ow-beat mt-5 max-w-xl font-body text-[clamp(1.1rem,2.1vh,1.4rem)] font-medium leading-snug text-gold-light"
          style={{ "--d": "860ms" }}
        >
          From first seed to clear understanding.
        </p>

        <p className="ow-beat mt-6 text-sm text-parchment/60" style={{ "--d": "1060ms" }}>
          {ready ? `Your sapling · ${done} of ${LESSONS.length} lessons` : "Your sapling"}
        </p>

        <div
          className="ow-beat mt-7 flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row"
          style={{ "--d": "1240ms" }}
        >
          <Button
            asChild
            size="lg"
            className="h-12 rounded-full bg-gold px-7 text-base font-semibold text-night hover:bg-gold-light"
          >
            {done >= LESSONS.length ? (
              <Link to="/learn/lessons">
                {ctaLabel}
                <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Link>
            ) : (
              <Link to="/learn/$lessonId" params={{ lessonId: next.slug }}>
                {ctaLabel}
                <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </Button>

          <a
            href="#daily-path"
            className="text-sm font-medium text-parchment/75 underline decoration-parchment/25 underline-offset-4 transition-colors hover:text-parchment"
          >
            Today&apos;s path
          </a>
        </div>
      </div>

      <ScrollCue />
    </section>
  );
}