import { createFileRoute } from "@tanstack/react-router";
import OpeningWorld from "@/components/home/OpeningWorld";
import PathPreview from "@/components/home/PathPreview";
import NextSteps from "@/components/home/NextSteps";
import SafetyNote from "@/components/home/SafetyNote";
import ClosingCta from "@/components/home/ClosingCta";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Crypto Sapling — learn crypto calmly, step by step" },
      {
        name: "description",
        content:
          "Start with crypto the safe way. Free, plain-English lessons for complete beginners, with scam awareness built in. No account needed, no hype, not financial advice.",
      },
    ],
  }),
  component: HomePage,
});

// The homepage is a door, not a brochure: the opening grove, the six-lesson
// path, three ways in, one line about safety, then the closing call.
function HomePage() {
  return (
    <>
      <OpeningWorld />
      <PathPreview />
      <NextSteps />
      <SafetyNote />
      <ClosingCta />
    </>
  );
}