import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/site/Reveal";
import { CTA_PRIMARY, CTA_SAFETY, LESSON_ONE } from "@/lib/site";

export default function ClosingCta() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-20 sm:px-8 sm:pb-28">
      <Reveal>
        <div className="overflow-hidden rounded-[2rem] bg-night px-6 py-12 text-center sm:px-12 sm:py-16">
          <span className="mx-auto mb-6 block h-px w-16 bg-gold/80" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-background/70">
            Ready when you are
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl font-heading text-3xl font-medium tracking-tight text-background sm:text-4xl">
            Take the first step. It doesn't cost anything.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-background/70">
            Five minutes, no account, no wallet. Just a clearer head about what crypto actually is.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="w-full rounded-full bg-background px-7 text-base font-semibold text-pine hover:bg-background/90 sm:w-auto"
            >
              <Link {...LESSON_ONE}>
                {CTA_PRIMARY}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              size="lg"
              className="w-full rounded-full text-background hover:bg-background/10 hover:text-background sm:w-auto"
            >
              <Link to="/safety">{CTA_SAFETY}</Link>
            </Button>
          </div>

          <p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-background/60">
            Written and maintained by one independent person, not a company.{" "}
            <Link
              to="/about"
              className="font-medium text-background/90 underline decoration-gold/70 underline-offset-4 transition-colors hover:text-background"
            >
              Who runs this site
            </Link>
            {" · "}
            <Link
              to="/how-we-make-money"
              className="font-medium text-background/90 underline decoration-gold/70 underline-offset-4 transition-colors hover:text-background"
            >
              How we make money
            </Link>
          </p>
        </div>
      </Reveal>
    </section>
  );
}