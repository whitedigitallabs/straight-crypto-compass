import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// The two rooms off the main path: somewhere to practise without stakes, and the
// engineering for when the essentials stop being enough.
const ROOMS = [
  {
    to: "/learn/seed-phrase",
    eyebrow: "Practice",
    title: "Seed phrase drill",
    body: "Generate a pretend phrase, see what each word represents, and rebuild one from a scrambled backup. Nothing leaves your browser.",
    cta: "Open the practice drill",
    variant: "default",
  },
  {
    to: "/learn/advanced",
    eyebrow: "Advanced",
    title: "Advanced learning",
    body: "Seven modules on the cryptography, block structure, consensus, nodes and smart contracts underneath — for when you want the engineering.",
    cta: "Explore advanced learning",
    variant: "outline",
  },
];

export default function SecondaryStudy() {
  return (
    <section aria-labelledby="secondary-title" className="mx-auto mt-12 w-full max-w-5xl px-5 sm:px-8">
      <h2 id="secondary-title" className="sr-only">
        Practice and advanced learning
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        {ROOMS.map((room) => (
          <div key={room.to} className="rounded-3xl border border-border bg-card p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{room.eyebrow}</p>
            <h3 className="mt-2 font-heading text-lg font-semibold text-foreground">{room.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">{room.body}</p>
            <Button asChild variant={room.variant} className="mt-5 rounded-full px-6">
              <Link to={room.to}>
                {room.cta}
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}