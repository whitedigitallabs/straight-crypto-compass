import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function TopicButton({ topic }) {
  const Icon = topic.icon;

  return (
    <Link
      to={topic.to}
      className={cn(
        "group flex min-h-[116px] flex-col justify-between rounded-2xl border border-border bg-card p-4 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md",
        topic.wide && "col-span-2 min-h-[92px]",
      )}
    >
      <span className="flex items-start justify-between">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-primary">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <ArrowRight
          className="mt-1 h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
          aria-hidden="true"
        />
      </span>
      <span className="mt-3 block">
        <span className="block font-heading text-sm font-semibold leading-snug text-foreground">
          {topic.title}
        </span>
        <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">{topic.detail}</span>
      </span>
    </Link>
  );
}