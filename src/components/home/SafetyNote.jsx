import { Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck } from "lucide-react";
import Reveal from "@/components/site/Reveal";

// The whole safety case, in one line and one link: the long essay lives on
// /safety, where someone who wants it can read all of it.
export default function SafetyNote() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <Reveal>
        <div className="flex flex-col gap-4 rounded-3xl border border-border bg-card px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-8">
          <p className="flex items-start gap-3 text-base leading-relaxed text-bark">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-moss" aria-hidden="true" />
            <span>
              We're not an exchange or a wallet, and we never ask for your seed phrase. The scams that
              cost beginners most are covered in one short tour.
            </span>
          </p>
          <Link
            to="/safety"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
          >
            Read the safety tour
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}