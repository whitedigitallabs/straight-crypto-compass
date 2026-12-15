import { Link } from "@tanstack/react-router";
import { ArrowRight, Boxes, Cpu, KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/site/Reveal";

const HIGHLIGHTS = [
  { icon: KeyRound, label: "The cryptography underneath" },
  { icon: Cpu, label: "Consensus and mining" },
  { icon: Boxes, label: "Smart contracts and their limits" },
];

export default function AdvancedTeaser() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-8 sm:px-8 sm:pb-12">
      <Reveal>
        <div className="grid gap-6 rounded-[2rem] border border-border bg-card p-6 sm:p-10 lg:grid-cols-[1.35fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Advanced · How it actually works
            </p>
            <h2 className="mt-3 font-heading text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
              Ready for the engineering?
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
              Seven progressive modules on what sits under the surface — the cryptography, how a block is
              built, consensus and mining, and the trade-offs that limit the whole thing.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild className="rounded-full px-6">
                <Link to="/learn/advanced">
                  Explore the seven modules
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <p className="text-sm text-muted-foreground">Nothing here is needed to use crypto safely.</p>
            </div>
          </div>

          <ul className="space-y-2">
            {HIGHLIGHTS.map((item) => (
              <li
                key={item.label}
                className="flex items-center gap-3 rounded-2xl border border-border/70 bg-background px-4 py-3"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <item.icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium text-foreground/85">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}