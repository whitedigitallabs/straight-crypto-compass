import { createFileRoute } from "@tanstack/react-router";
import UniversityOpening from "@/components/learn/campus/UniversityOpening";
import CampusGarden from "@/components/learn/campus/CampusGarden";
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
          "A calm campus for learning crypto: six short beginner lessons, then ten garden topics — safety, Bitcoin, self-custody, choosing coins, stablecoins, DeFi, selling, UK tax and advanced learning. Free, no account needed.",
      },
    ],
  }),
  component: LearnPage,
});

// The campus door, the garden you can wander, and then the plain road: the six
// lessons, the topics in writing, and the two rooms off the side.
function LearnPage() {
  return (
    <div className="w-full">
      <UniversityOpening />
      <CampusGarden />

      <div className="relative w-full bg-background pb-20 pt-14 sm:pt-16">
        <SixLessonPath />
        <DeeperStudies />
        <SecondaryStudy />
      </div>
    </div>
  );
}