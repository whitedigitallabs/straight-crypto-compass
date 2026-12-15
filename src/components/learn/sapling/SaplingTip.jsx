import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SaplingTip({ tip, onClose, className }) {
  return (
    <div className={cn("tip-in rounded-2xl border border-primary/40 bg-card p-3 shadow-sm", className)}>
      <div className="flex items-start justify-between gap-1.5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">The Sapling</p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close tip"
          className="-mr-1 -mt-1 rounded-full p-1 text-muted-foreground transition-colors hover:text-foreground"
        >
          <X className="h-3 w-3" aria-hidden="true" />
        </button>
      </div>
      <p className="mt-1 text-[13px] leading-relaxed text-foreground">{tip.text}</p>
      {tip.action ? <div className="mt-2">{tip.action}</div> : null}
    </div>
  );
}