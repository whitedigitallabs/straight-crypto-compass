import { useState } from "react";
import { ArrowDown } from "lucide-react";
import CampusScene from "@/components/learn/campus/CampusScene";
import CampusList from "@/components/learn/campus/CampusList";
import LandmarkCard from "@/components/learn/campus/LandmarkCard";
import { CAMPUS, DEFAULT_PLACE, isCampusRecommended } from "@/components/learn/campus/campusMap";
import { LESSONS } from "@/lib/lessons";
import useLessonProgress from "@/lib/useLessonProgress";

// The garden band, directly under the opening world and still in the same night.
// On a wide screen it is one scene you can wander, with the preview kept beside it
// so a choice always answers in view; below that it becomes the same ten places as
// cards. Either way the six lessons stay the front door, never one door of ten.
export default function CampusGarden() {
  const [activeId, setActiveId] = useState(null);
  const { completed, ready } = useLessonProgress();
  const doneCount = completed.filter((slug) => LESSONS.some((lesson) => lesson.slug === slug)).length;
  const active = CAMPUS.find((place) => place.id === activeId) ?? DEFAULT_PLACE;
  const recommended = ready && isCampusRecommended(active, doneCount);

  return (
    <section
      id="campus"
      aria-labelledby="campus-title"
      className="relative isolate overflow-hidden bg-night pb-16 pt-12 sm:pb-20 sm:pt-16"
    >
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-gold">The campus garden</p>
            <h2
              id="campus-title"
              className="mt-3 font-heading text-[clamp(1.7rem,3.6vw,2.5rem)] font-semibold leading-tight tracking-[-0.02em] text-parchment"
            >
              Wander the grounds.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-parchment/65">
              Click a plant to peek inside. Soft gold marks places that fit where you are on the path — nothing is
              locked. Hover and the leaves move in the breeze.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 self-start sm:self-auto">
            <a
              href="#daily-path"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-4 py-2 text-sm font-medium text-gold transition-colors hover:border-gold/60 hover:bg-gold/15"
            >
              Today&apos;s path
            </a>
            <a
              href="#path"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-parchment/20 px-4 py-2 text-sm font-medium text-parchment/75 transition-colors hover:border-gold/50 hover:text-parchment"
            >
              The six-lesson path
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 hidden lg:grid lg:grid-cols-[minmax(0,2.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-6">
          <div className="aspect-[16/9] w-full">
            <CampusScene activeId={activeId} onSelect={setActiveId} doneCount={ready ? doneCount : 0} />
          </div>
          <div aria-live="polite">
            <LandmarkCard place={active} recommended={recommended} />
          </div>
        </div>

        <div className="mt-7 lg:hidden">
          <CampusList doneCount={ready ? doneCount : 0} />
        </div>
      </div>
    </section>
  );
}