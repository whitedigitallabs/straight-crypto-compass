import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import { Input } from "@/components/ui/input";
import { GLOSSARY, GLOSSARY_CATEGORIES } from "@/lib/glossary";

export const Route = createFileRoute("/glossary")({
  head: () => ({
    meta: [
      { title: "Crypto glossary — Crypto Sapling" },
      {
        name: "description",
        content:
          "Every crypto word you'll meet, explained in one plain-English sentence. No jargon defined with more jargon.",
      },
    ],
  }),
  component: GlossaryPage,
});

function GlossaryPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const search = query.trim().toLowerCase();
  const terms = GLOSSARY.filter((entry) => {
    const matchesCategory = category === "All" || entry.category === category;
    const matchesQuery =
      !search ||
      entry.term.toLowerCase().includes(search) ||
      entry.definition.toLowerCase().includes(search);
    return matchesCategory && matchesQuery;
  }).sort((a, b) => a.term.localeCompare(b.term));

  return (
    <div className="mx-auto w-full max-w-4xl px-5 pb-20 sm:px-8">
      <PageHeader
        eyebrow="Glossary"
        title="The words, in plain English."
        intro="If a term appears anywhere on this site, it's here — defined in a sentence, without using three other words you'd have to look up."
      />

      <div className="sticky top-[6.4rem] z-20 -mx-1 bg-background/95 px-1 py-3 backdrop-blur">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search a word — e.g. seed phrase, gas fee"
            aria-label="Search the glossary"
            className="h-12 rounded-full border-border bg-card pl-11 text-base"
          />
        </div>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {GLOSSARY_CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                category === item
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-2 text-sm text-muted-foreground">
        {terms.length} {terms.length === 1 ? "term" : "terms"}
      </p>

      <dl className="mt-4 grid gap-3 sm:grid-cols-2">
        {terms.map((entry) => (
          <div key={entry.term} className="rounded-2xl border border-border bg-card p-5">
            <dt className="font-heading text-base font-semibold text-foreground">{entry.term}</dt>
            <dd className="mt-1.5 text-base leading-relaxed text-muted-foreground">{entry.definition}</dd>
            <dd className="mt-3 text-xs font-medium uppercase tracking-[0.12em] text-primary/80">{entry.category}</dd>
          </div>
        ))}
      </dl>

      {terms.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-border p-10 text-center">
          <p className="font-heading text-lg font-semibold text-foreground">No match for "{query}"</p>
          <p className="mt-2 text-base text-muted-foreground">
            Try a simpler word, or clear the search to see everything.
          </p>
        </div>
      ) : null}
    </div>
  );
}