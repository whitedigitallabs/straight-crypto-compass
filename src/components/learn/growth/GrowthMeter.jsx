import SaplingGrowth from "@/components/learn/growth/SaplingGrowth";
import { GROWTH_COPY, GROWTH_STAGES, growthStageFor } from "@/lib/growthStage";
import { cn } from "@/lib/utils";

export default function GrowthMeter({ doneCount = 0, total = 6, ready = false, glint = false, className }) {
  const stage = growthStageFor(doneCount);
  const percent = total ? Math.round((Math.min(doneCount, total) / total) * 100) : 0;

  return (
    <div className={cn("rounded-3xl border border-border bg-card p-5 sm:p-6", className)}>
      <div className="flex items-center gap-4 sm:gap-6">
        <div className="h-24 w-20 shrink-0">
          <SaplingGrowth stage={stage} glint={glint} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <p className="font-heading text-base font-semibold text-foreground">
              {ready ? GROWTH_STAGES[stage].label : "Your sapling"}
            </p>
            <p className="text-sm text-muted-foreground">
              {ready ? `${doneCount} of ${total} complete` : "—"}
            </p>
          </div>

          <div
            className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-secondary"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={ready ? percent : 0}
            aria-label="Lessons completed"
          >
            <div
              className="h-full rounded-full bg-moss transition-all duration-500 ease-out motion-reduce:transition-none"
              style={{ width: `${ready ? percent : 0}%` }}
            />
          </div>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{GROWTH_COPY}</p>
          {ready ? (
            <p className="mt-1 text-sm leading-relaxed text-foreground/70">{GROWTH_STAGES[stage].note}</p>
          ) : null}
          <p className="mt-2 text-xs text-muted-foreground">
            Progress is saved in this browser only. No account, no email.
          </p>
        </div>
      </div>
    </div>
  );
}