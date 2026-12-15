import { createFileRoute } from "@tanstack/react-router";
import { Layers } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import AdvancedModuleButton from "@/components/learn/AdvancedModuleButton";
import AdvancedProgression from "@/components/learn/AdvancedProgression";
import TopicFooter from "@/components/learn/TopicFooter";
import { ADVANCED_TOPICS } from "@/lib/advancedLessons";

export const Route = createFileRoute("/learn/advanced/")({
  head: () => ({
    meta: [
      { title: "Advanced learning — Crypto Sapling" },
      {
        name: "description",
        content:
          "Seven progressive modules on how crypto works underneath: cryptographic foundations, block structure, consensus, nodes and validation, smart contracts, scalability and optional deeper topics.",
      },
    ],
  }),
  component: AdvancedPage,
});

function AdvancedPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-5 pb-20 sm:px-8">
      <PageHeader
        eyebrow="Advanced learning"
        title="How blockchain actually works, in seven modules."
        intro="Each module assumes the one before it, so working down the list is the easiest way through. Start with the cryptography, end with the optional extras — or dip into consensus and mining on their own."
      />

      <div className="mb-8 flex items-start gap-3 rounded-3xl border border-primary/20 bg-secondary/60 p-5 sm:p-6">
        <Layers className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
        <div className="space-y-2">
          <p className="text-base leading-relaxed text-foreground/85">
            <span className="font-semibold text-foreground">Who this is for:</span> anyone curious about the
            machinery — no maths degree, no coding, no wallet needed.
          </p>
          <p className="text-base leading-relaxed text-foreground/85">
            Nothing here is needed to use crypto safely. This is the engineering, not the shopping: every module
            opens with what you'll learn and what it assumes you already know.
          </p>
        </div>
      </div>

      <AdvancedProgression />

      <div className="grid gap-3 sm:grid-cols-2">
        {ADVANCED_TOPICS.map((topic) => (
          <AdvancedModuleButton key={topic.slug} topic={topic} />
        ))}
      </div>

      <TopicFooter showAdvanced={false} />
    </div>
  );
}