import { createFileRoute } from "@tanstack/react-router";
import UniversityOpening from "@/components/learn/campus/UniversityOpening";
import CampusGarden from "@/components/learn/campus/CampusGarden";
import DailyPath from "@/components/learn/daily/DailyPath";
import SixLessonPath from "@/components/learn/SixLessonPath";
import DeeperStudies from "@/components/learn/DeeperStudies";
import SecondaryStudy from "@/components/learn/SecondaryStudy";

export const Route = createFileRoute("/learn/")({
  head: () => ({
    meta: [
      { title: "Crypto Sapling University — the education hub" },
      {
        name: "description",
        content:
          "A calm campus for learning crypto: today's short path, an interactive garden, six beginner lessons, then deeper topics. Free, no account needed.",
      },
    ],
  }),
  component: LearnPage,
});

// The campus door, today's short habit loop, the garden you can wander, then the
// plain road: six lessons, deeper topics, and the rooms off the side.
function LearnPage() {
  return (
    <div className="w-full">
      <UniversityOpening />
      <DailyPath />
      <CampusGarden />

      <div className="relative w-full bg-background pb-20 pt-14 sm:pt-16">
        <SixLessonPath />
        <DeeperStudies />
        <SecondaryStudy />
      </div>
    </div>
  );
}