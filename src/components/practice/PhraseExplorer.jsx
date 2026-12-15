import { useState } from "react";
import { RefreshCw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function PhraseExplorer({ phrase, onGenerate }) {
  const [selected, setSelected] = useState(null);
  const hasPhrase = phrase.length > 0;

  const note = !hasPhrase
    ? null
    : selected === null
      ? "Tap any word to see what it represents."
      : selected === phrase.length - 1
        ? "The final word is different: part of it carries a checksum. When a wallet is restored it recalculates that check, which is how it notices a word that was mistyped or moved."
        : "Each word is 11 bits of pure randomness. It has no meaning of its own, and it only works in this exact position — swap two words around and a real wallet rejects the whole phrase.";

  return (
    <section className="rounded-3xl border border-border bg-card p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Step 1</p>
          <h2 className="mt-1 font-heading text-xl font-semibold text-foreground sm:text-2xl">
            Generate a practice phrase
          </h2>
        </div>
        <span className="rounded-full border border-primary/30 bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
          Practice only
        </span>
      </div>

      {hasPhrase ? (
        <>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {phrase.map((word, index) => (
              <button
                key={word}
                type="button"
                onClick={() => setSelected(index)}
                aria-pressed={selected === index}
                className={cn(
                  "flex items-center gap-2 rounded-2xl border px-3 py-2.5 text-left text-sm transition",
                  selected === index
                    ? "border-primary bg-secondary text-foreground"
                    : "border-border bg-background text-foreground/80 hover:border-primary/40 hover:bg-secondary/40"
                )}
              >
                <span className="text-xs font-semibold tabular-nums text-muted-foreground">{index + 1}</span>
                <span className="font-medium">{word}</span>
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-2xl bg-muted px-4 py-3 text-sm leading-relaxed text-muted-foreground">
            {selected === null ? null : (
              <span className="mr-1 font-semibold text-foreground">
                Word {selected + 1} of {phrase.length}.
              </span>
            )}
            {note}
          </div>

          <Button variant="outline" onClick={onGenerate} className="mt-4 rounded-full px-5">
            <RefreshCw className="mr-2 h-4 w-4" aria-hidden="true" />
            Generate another
          </Button>
        </>
      ) : (
        <div className="mt-5 rounded-2xl border border-dashed border-border bg-background px-5 py-8 text-center">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Twelve pretend words will appear here. They are not a wallet, they are not connected to
            anything, and nothing is saved — refresh the page and they are gone.
          </p>
          <Button onClick={onGenerate} className="mt-4 rounded-full px-6">
            <Sparkles className="mr-2 h-4 w-4" aria-hidden="true" />
            Generate a practice phrase
          </Button>
        </div>
      )}
    </section>
  );
}