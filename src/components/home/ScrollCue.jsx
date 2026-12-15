import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

// A quiet hint that the opening continues: the word has arrived, but there is
// more below it. It fades away as soon as the story starts moving.
export default function ScrollCue({ className, style }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "ow-cue pointer-events-none absolute inset-x-0 bottom-6 flex justify-center",
        className
      )}
      style={style}
    >
      <span className="flex items-center gap-1.5 rounded-full border border-parchment/15 bg-night/55 px-3.5 py-1.5 backdrop-blur-sm">
        <span className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-parchment/75">
          Scroll
        </span>
        <ChevronDown className="scroll-cue h-3.5 w-3.5 text-gold" />
      </span>
    </div>
  );
}