import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CTA_PRIMARY, LESSON_ONE, TRUST_SIGNALS } from "@/lib/site";

// The opening's two actions, and the trust ticks beneath them. The same block is
// used by the pinned desktop reveal and the stacked one, so the promises under
// the first screen never differ.
export default function OpeningActions({ onExplore }) {
  return (
    <>
      <div className="flex w-full max-w-xs flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center">
        <Button
          asChild
          className="h-auto rounded-full bg-gold px-8 py-4 text-base font-semibold text-night shadow-[0_20px_44px_-22px_rgba(0,0,0,0.9)] transition-colors hover:bg-gold/90"
        >
          <Link {...LESSON_ONE}>
            {CTA_PRIMARY}
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>

        <button
          type="button"
          onClick={onExplore}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-parchment/35 px-6 py-3.5 text-sm font-medium text-parchment transition-colors hover:border-parchment/60 hover:bg-parchment/10"
        >
          Scroll to explore
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[0.78rem] text-parchment/85">
        {TRUST_SIGNALS.map((item) => (
          <li key={item} className="flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}