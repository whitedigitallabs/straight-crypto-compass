import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { CTA_PRIMARY, LESSON_ONE } from "@/lib/site";

export default function Beat({ beat, visible = true, pinned = false }) {
  return (
    <div
      aria-hidden={!visible}
      className={cn(
        "transition-all duration-500 ease-out motion-reduce:transition-none",
        visible ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0",
        pinned ? "absolute inset-0" : "relative"
      )}
    >
      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-moss">{beat.label}</p>

      {beat.title ? (
        <h2 className="mt-3 font-heading text-[1.9rem] font-medium leading-[1.14] tracking-tight text-ink sm:text-[2.3rem] lg:text-[2.6rem]">
          {beat.title}
        </h2>
      ) : null}

      {beat.body ? <p className="mt-3 max-w-sm text-lg leading-relaxed text-bark">{beat.body}</p> : null}

      {beat.cta ? (
        <Link
          {...LESSON_ONE}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-heading text-[15px] font-semibold text-primary-foreground shadow-[0_18px_40px_-22px_hsl(var(--primary)/0.9)] transition-colors hover:bg-primary/90"
        >
          {CTA_PRIMARY}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}