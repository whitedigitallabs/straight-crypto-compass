import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// The short preview a plant opens: what grows there, and the way in. It sits beside
// the garden on a wide screen so a choice is always answered in view, and the panel
// keeps a steady height so the scene never shifts when the text changes length.
export default function LandmarkCard({ place }) {
  return (
    <div
      key={place.id}
      className="tip-in flex min-h-[15rem] flex-col justify-between gap-5 rounded-[1.6rem] border border-parchment/15 bg-parchment/[0.06] p-5 backdrop-blur-sm sm:p-6"
    >
      <div className="min-w-0">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-gold">{place.label}</p>
        <p className="mt-2 font-heading text-xl font-semibold leading-snug text-parchment">{place.title}</p>
        <p className="mt-2 text-sm leading-relaxed text-parchment/70">{place.promise}</p>
      </div>

      <Button asChild className="w-full rounded-full bg-gold px-6 text-sm font-semibold text-night hover:bg-gold-light">
        <Link to={place.to}>
          {place.cta}
          <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
        </Link>
      </Button>
    </div>
  );
}