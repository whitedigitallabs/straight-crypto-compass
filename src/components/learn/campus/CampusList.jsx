import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CAMPUS } from "@/components/learn/campus/campusMap";
import { cn } from "@/lib/utils";

// Phones and tablets get the same garden as a list of places: large tap targets,
// the same ten names and promises, no dense scene to hunt through.
export default function CampusList() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {CAMPUS.map((place) => (
        <li key={place.id}>
          <Link
            to={place.to}
            className={cn(
              "group flex h-full items-start gap-3 rounded-2xl border p-4 transition-colors",
              place.primary
                ? "border-gold/45 bg-gold/[0.09] hover:border-gold/70 hover:bg-gold/[0.14]"
                : "border-parchment/15 bg-parchment/[0.05] hover:border-parchment/30 hover:bg-parchment/[0.09]"
            )}
          >
            <span className="min-w-0 flex-1">
              <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-gold">
                {place.label}
              </span>
              <span className="mt-1 block font-heading text-base font-semibold leading-snug text-parchment">
                {place.title}
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-parchment/65">{place.promise}</span>
            </span>
            <ArrowRight
              className="mt-1 h-4 w-4 shrink-0 text-parchment/40 transition-transform group-hover:translate-x-0.5 group-hover:text-gold"
              aria-hidden="true"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}