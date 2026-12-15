import { useEffect, useRef, useState } from "react";
import { Check, CircleHelp, RotateCcw, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LESSON_QUIZZES } from "@/lib/lessonQuizzes";
import { cn } from "@/lib/utils";

export default function LessonQuiz({ slug, onComplete }) {
  const questions = LESSON_QUIZZES[slug] || [];
  const [answers, setAnswers] = useState({});
  const notified = useRef(false);

  const answeredCount = Object.keys(answers).length;
  const complete = questions.length > 0 && answeredCount === questions.length;

  // Tells the Sapling the quick check is finished — once per completion.
  useEffect(() => {
    if (complete && !notified.current) {
      notified.current = true;
      onComplete?.();
    }
    if (!complete) notified.current = false;
  }, [complete, onComplete]);

  if (questions.length === 0) return null;

  const correctCount = questions.filter((question, index) => answers[index] === question.answer).length;

  return (
    <section
      data-sapling-quiz
      className="mt-10 scroll-mt-24 rounded-3xl border border-border bg-card p-6 sm:p-7"
      aria-label="Knowledge check"
    >
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
        <CircleHelp className="h-4 w-4" aria-hidden="true" />
        Quick check — three questions
      </p>
      <h2 className="mt-2 font-heading text-xl font-semibold text-foreground">
        Did that stick?
      </h2>

      <ol className="mt-6 space-y-6">
        {questions.map((question, index) => {
          const chosen = answers[index];
          const answered = chosen != null;

          return (
            <li key={question.question}>
              <p className="font-medium leading-snug text-foreground">
                {index + 1}. {question.question}
              </p>
              <div className="mt-3 space-y-2">
                {question.options.map((option, optionIndex) => {
                  const isChosen = chosen === optionIndex;
                  const isCorrect = optionIndex === question.answer;

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={answered}
                      onClick={() => setAnswers((previous) => ({ ...previous, [index]: optionIndex }))}
                      className={cn(
                        "flex w-full items-start gap-2.5 rounded-2xl border px-4 py-2.5 text-left text-sm leading-relaxed transition-colors",
                        !answered && "border-border hover:border-primary/40 hover:bg-muted/60",
                        answered && isCorrect && "border-primary/50 bg-primary/10 text-foreground",
                        answered && isChosen && !isCorrect && "border-destructive/50 bg-destructive/5 text-foreground",
                        answered && !isChosen && !isCorrect && "border-border text-muted-foreground",
                      )}
                    >
                      <span className="mt-0.5 shrink-0">
                        {answered && isCorrect ? (
                          <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                        ) : answered && isChosen ? (
                          <X className="h-4 w-4 text-destructive" aria-hidden="true" />
                        ) : (
                          <span className="block h-4 w-4 rounded-full border border-current opacity-40" />
                        )}
                      </span>
                      {option}
                    </button>
                  );
                })}
              </div>
              {answered ? (
                <p className="mt-2.5 rounded-2xl bg-secondary/60 px-4 py-3 text-sm leading-relaxed text-secondary-foreground/90">
                  {question.explain}
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
        <p className="text-sm text-muted-foreground">
          {complete
            ? `${correctCount} of ${questions.length} correct${correctCount === questions.length ? " — nice work." : "."}`
            : `${answeredCount} of ${questions.length} answered`}
        </p>
        {answeredCount > 0 ? (
          <Button variant="ghost" className="rounded-full px-4" onClick={() => setAnswers({})}>
            <RotateCcw className="mr-2 h-4 w-4" aria-hidden="true" />
            Try again
          </Button>
        ) : null}
      </div>
    </section>
  );
}