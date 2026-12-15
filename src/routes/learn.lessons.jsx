import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import LessonRow from "@/components/learn/LessonRow";
import GrowthMeter from "@/components/learn/growth/GrowthMeter";
import TopicFooter from "@/components/learn/TopicFooter";
import { LESSONS } from "@/lib/lessons";
import useLessonProgress from "@/lib/useLessonProgress";

export const Route = createFileRoute("/learn/lessons")({
  head: () => ({
    meta: [
      { title: "The six beginner lessons — Crypto Sapling" },
      {
        name: "description",
        content:
          "Six short, plain-English lessons that take you from \"what is crypto?\" to your first careful steps. Free, no account needed.",
      },
    ],
  }),
  component: LessonsPage,
});

function LessonsPage() {
  const { completed, ready } = useLessonProgress();
  const doneCount = completed.filter((slug) => LESSONS.some((lesson) => lesson.slug === slug)).length;

  return (
    <div className="mx-auto w-full max-w-4xl px-5 pb-20 sm:px-8">
      <PageHeader
        eyebrow="Education hub"
        title="Six lessons. One calm path."
        intro="Start at the top and work down. Each lesson takes five or six minutes and explains one idea properly — no jargon, no price talk, nothing to buy."
      />

      <GrowthMeter doneCount={doneCount} total={LESSONS.length} ready={ready} />

      <ol className="mt-8 space-y-3">
        {LESSONS.map((lesson) => (
          <li key={lesson.slug}>
            <LessonRow lesson={lesson} completed={ready && completed.includes(lesson.slug)} />
          </li>
        ))}
      </ol>

      <TopicFooter />
    </div>
  );
}