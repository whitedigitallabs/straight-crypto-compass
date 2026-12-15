import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdvancedModuleButton({ topic }) {
  return (
    <Link
      to="/learn/advanced/$topicId"
      params={{ topicId: topic.slug }}
      className={cn(
        "group flex min-h-[132px] flex-col justify-between rounded-2xl border border-border bg-card p-4 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md sm:p-5",
        topic.wide && "sm:col-span-2 sm:min-h-[104px]",
      )}
    >
      <span className="flex items-start justify-between gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary font-heading text-sm font-semibold text-primary">
          {String(topic.number).padStart(2, "0")}
        </span>
        <span className="flex items-center gap-2">
          {topic.optional ? (
            <span className="rounded-full border border-border px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Optional
            </span>
          ) : null}
          <ArrowRight
            className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
            aria-hidden="true"
          />
        </span>
      </span>

      <span className="mt-3 block">
        <span className="block font-heading text-base font-semibold leading-snug text-foreground">
          {topic.title}
        </span>
        <span className="mt-1 block text-sm leading-snug text-muted-foreground">{topic.short}</span>
        <span className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {topic.minutes} min read
        </span>
      </span>
    </Link>
  );
}