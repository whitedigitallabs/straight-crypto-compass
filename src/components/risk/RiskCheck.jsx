import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CircleCheck, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RISK_QUESTIONS, readinessFor } from "@/lib/riskCheck";
import { cn } from "@/lib/utils";
import { CTA_PRIMARY, LESSON_ONE } from "@/lib/site";

const OPTIONS = [
  { value: "yes", label: "Yes" },
  { value: "unsure", label: "Not sure" },
  { value: "no", label: "No" },
];

export default function RiskCheck() {
  const [answers, setAnswers] = useState({});
  const { score, max, band, answeredCount } = readinessFor(answers);
  const complete = answeredCount === RISK_QUESTIONS.length;

  const answer = (id, value) => setAnswers((previous) => ({ ...previous, [id]: value }));

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {RISK_QUESTIONS.map((item, index) => {
          const value = answers[item.id];
          const showCaution = value === "no" || value === "unsure";

          return (
            <div key={item.id} className="rounded-3xl border border-border bg-card p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {index + 1}
                </span>
                <p className="font-heading text-base font-semibold leading-snug text-foreground sm:text-lg">
                  {item.question}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 pl-10">
                {OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => answer(item.id, option.value)}
                    aria-pressed={value === option.value}
                    className={cn(
                      "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                      value === option.value
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground",
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              {showCaution ? (
                <div className="mt-4 rounded-2xl bg-secondary/60 p-4 pl-4">
                  <p className="text-sm leading-relaxed text-secondary-foreground/90">{item.caution}</p>
                  <Link
                    to={item.link.to}
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    {item.link.label}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="rounded-3xl border border-primary/25 bg-secondary/60 p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            <CircleCheck className="h-4 w-4" aria-hidden="true" />
            {complete ? band.title : `Your answers so far — ${answeredCount} of ${RISK_QUESTIONS.length}`}
          </p>
          <p className="text-sm font-medium tabular-nums text-muted-foreground">
            {score} / {max}
          </p>
        </div>
        <p className="mt-3 text-base leading-relaxed text-foreground/85">
          {complete
            ? band.body
            : "Answer all six and this will tell you what, if anything, is worth sorting out before any money moves."}
        </p>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <Button asChild className="rounded-full px-6">
            <Link {...LESSON_ONE}>{CTA_PRIMARY}</Link>
          </Button>
          {answeredCount > 0 ? (
            <Button variant="ghost" className="rounded-full px-6" onClick={() => setAnswers({})}>
              <RotateCcw className="mr-2 h-4 w-4" aria-hidden="true" />
              Start again
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
}