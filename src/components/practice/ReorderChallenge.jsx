import { useState } from "react";
import { CheckCircle2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { shuffle } from "@/components/practice/practiceWords";

export default function ReorderChallenge({ phrase }) {
  const [bank, setBank] = useState(() => shuffle(phrase));
  const [placed, setPlaced] = useState(() => Array(phrase.length).fill(null));
  const [checked, setChecked] = useState(false);

  const place = (word, bankIndex) => {
    const nextEmpty = placed.findIndex((slot) => slot === null);
    if (nextEmpty === -1) return;
    const nextPlaced = [...placed];
    nextPlaced[nextEmpty] = word;
    setPlaced(nextPlaced);
    setBank(bank.filter((_, index) => index !== bankIndex));
    setChecked(false);
  };

  const remove = (slotIndex) => {
    const word = placed[slotIndex];
    if (!word) return;
    const nextPlaced = [...placed];
    nextPlaced[slotIndex] = null;
    setPlaced(nextPlaced);
    setBank([...bank, word]);
    setChecked(false);
  };

  const reset = () => {
    setBank(shuffle(phrase));
    setPlaced(Array(phrase.length).fill(null));
    setChecked(false);
  };

  const correctCount = placed.filter((word, index) => word === phrase[index]).length;
  const allPlaced = placed.every((word) => word !== null);
  const complete = checked && correctCount === phrase.length;

  if (!phrase.length) {
    return (
      <section className="rounded-3xl border border-border bg-card p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Step 2</p>
        <h2 className="mt-1 font-heading text-xl font-semibold text-foreground sm:text-2xl">
          Rebuild it from a scrambled backup
        </h2>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          Generate a phrase above and it will appear here in the wrong order, ready to put back together.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-3xl border border-border bg-card p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Step 2</p>
      <h2 className="mt-1 font-heading text-xl font-semibold text-foreground sm:text-2xl">
        Rebuild it from a scrambled backup
      </h2>
      <p className="mt-3 text-base leading-relaxed text-muted-foreground">
        This is the skill that matters on the worst day: a wallet is restored by entering the words in
        their exact order. Put the phrase back together below.
      </p>

      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {placed.map((word, index) => {
          const isRight = checked && word === phrase[index];
          const isWrong = checked && word !== null && word !== phrase[index];
          return (
            <button
              key={index}
              type="button"
              onClick={() => remove(index)}
              disabled={!word}
              className={cn(
                "flex min-h-[3.25rem] items-center gap-2 rounded-2xl border px-3 py-2.5 text-left text-sm transition",
                !word && "border-dashed border-border bg-background text-muted-foreground",
                word && !checked && "border-primary/30 bg-secondary/60 text-foreground hover:border-primary/60",
                isRight && "border-primary bg-primary/10 text-foreground",
                isWrong && "border-destructive/50 bg-destructive/10 text-foreground"
              )}
            >
              <span className="text-xs font-semibold tabular-nums text-muted-foreground">{index + 1}</span>
              <span className="font-medium">{word ?? "empty"}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Your scrambled backup
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {bank.length === 0 ? (
            <p className="text-sm text-muted-foreground">Every word is placed.</p>
          ) : (
            bank.map((word, index) => (
              <button
                key={`${word}-${index}`}
                type="button"
                onClick={() => place(word, index)}
                className="rounded-full border border-border bg-background px-3.5 py-1.5 text-sm font-medium text-foreground transition hover:border-primary/50 hover:bg-secondary/50"
              >
                {word}
              </button>
            ))
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Button onClick={() => setChecked(true)} disabled={!allPlaced} className="rounded-full px-6">
          Check the order
        </Button>
        <Button variant="ghost" onClick={reset} className="rounded-full px-5">
          <RotateCcw className="mr-2 h-4 w-4" aria-hidden="true" />
          Scramble again
        </Button>
      </div>

      {checked ? (
        <div
          className={cn(
            "mt-4 flex items-start gap-2 rounded-2xl px-4 py-3 text-sm leading-relaxed",
            complete ? "bg-secondary text-foreground" : "bg-destructive/10 text-foreground"
          )}
        >
          {complete ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          ) : null}
          <p>
            {complete
              ? "That is the phrase, word for word. In a real wallet this is what a successful restore looks like — and the checksum in the last word is what catches any mistake."
              : `${correctCount} of ${phrase.length} words are in the right place. Positions matter: on a real wallet, one word out of order means the restore fails and the funds look gone.`}
          </p>
        </div>
      ) : null}
    </section>
  );
}