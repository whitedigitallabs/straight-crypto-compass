import { useMemo, useState } from "react";
import { Check, ShieldAlert, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ScamOrSafe({ cards, onComplete }) {
  const [answers, setAnswers] = useState({});

  const answeredCount = Object.keys(answers).length;
  const complete = cards.length > 0 && answeredCount === cards.length;
  const correctCount = useMemo(
    () => cards.filter((card, index) => answers[index] === card.answer).length,
    [answers, cards]
  );

  const choose = (index, value) => {
    if (answers[index] != null) return;
    setAnswers((previous) => {
      const next = { ...previous, [index]: value };
      if (Object.keys(next).length === cards.length) {
        queueMicrotask(() => onComplete?.());
      }
      return next;
    });
  };

  return (
    <div className="space-y-4">
      <ol className="space-y-3">
        {cards.map((card, index) => {
          const chosen = answers[index];
          const answered = chosen != null;
          const correct = chosen === card.answer;

          return (
            <li
              key={card.id}
              className={cn(
                "rounded-2xl border p-4 transition-colors",
                answered
                  ? correct
                    ? "border-primary/40 bg-primary/5"
                    : "border-destructive/35 bg-destructive/5"
                  : "border-border bg-card"
              )}
            >
              <p className="text-sm font-medium leading-relaxed text-foreground">{card.prompt}</p>

              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={answered}
                  onClick={() => choose(index, "safe")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                    !answered && "border-border hover:border-primary/40 hover:bg-secondary/70",
                    answered && chosen === "safe" && correct && "border-primary bg-primary text-primary-foreground",
                    answered && chosen === "safe" && !correct && "border-destructive/50 bg-destructive/10",
                    answered && chosen !== "safe" && "border-border text-muted-foreground"
                  )}
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Safe
                </button>
                <button
                  type="button"
                  disabled={answered}
                  onClick={() => choose(index, "scam")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                    !answered && "border-border hover:border-primary/40 hover:bg-secondary/70",
                    answered && chosen === "scam" && correct && "border-primary bg-primary text-primary-foreground",
                    answered && chosen === "scam" && !correct && "border-destructive/50 bg-destructive/10",
                    answered && chosen !== "scam" && "border-border text-muted-foreground"
                  )}
                >
                  <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  Scam
                </button>
              </div>

              {answered ? (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {correct ? "Nice catch. " : "Worth remembering. "}
                  {card.why}
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>

      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        {complete ? (
          <>
            <Check className="h-4 w-4 text-primary" aria-hidden="true" />
            {correctCount} of {cards.length} spotted clearly. Practice step complete.
          </>
        ) : (
          `${answeredCount} of ${cards.length} answered`
        )}
      </p>
    </div>
  );
}
