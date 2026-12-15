import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import TopicFooter from "@/components/learn/TopicFooter";
import PhraseExplorer from "@/components/practice/PhraseExplorer";
import BitsCard from "@/components/practice/BitsCard";
import ReorderChallenge from "@/components/practice/ReorderChallenge";
import SeedRules from "@/components/practice/SeedRules";
import { generatePracticePhrase } from "@/components/practice/practiceWords";

export const Route = createFileRoute("/learn/seed-phrase")({
  head: () => ({
    meta: [
      { title: "Seed phrase practice — Crypto Sapling" },
      {
        name: "description",
        content:
          "Generate a pretend seed phrase, see what each word represents, and rebuild one from a scrambled backup. Practice only: nothing leaves your browser and no real wallet is involved.",
      },
    ],
  }),
  component: SeedPhrasePractice,
});

const SAFETY_POINTS = [
  "Nothing is sent anywhere. There are no accounts, no saves and no network calls — the words exist only on this page until you refresh.",
  "The words are deliberately not real wallet words, so a phrase made here can never be restored or funded by accident.",
  "Never write down, screenshot or reuse a phrase you have seen on a screen — including this one.",
];

function SeedPhrasePractice() {
  const [phrase, setPhrase] = useState([]);
  const generate = () => setPhrase(generatePracticePhrase());

  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-20 sm:px-8">
      <PageHeader
        eyebrow="Practice · Seed phrases"
        title="Practise a seed phrase with nothing at risk"
        intro="The words in a seed phrase are the money itself, which makes them a bad thing to learn on. This is a sandbox: generate a pretend phrase, see what each word really represents, and rebuild one from a scrambled backup."
      />

      <section className="mb-6 rounded-3xl border border-primary/30 bg-secondary/60 p-6 sm:p-8">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2 className="font-heading text-lg font-semibold text-foreground">This is practice, not a wallet</h2>
        </div>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
          {SAFETY_POINTS.map((point) => (
            <li key={point} className="flex gap-2">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="space-y-6">
        <PhraseExplorer phrase={phrase} onGenerate={generate} />
        <BitsCard />
        <ReorderChallenge key={phrase.join("|")} phrase={phrase} />
        <SeedRules />
      </div>

      <TopicFooter />
    </div>
  );
}