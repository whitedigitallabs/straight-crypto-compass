import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import ExchangeGateway from "@/components/exchanges/ExchangeGateway";
import ExchangeSwitcher from "@/components/exchanges/ExchangeSwitcher";
import CentralisedSection from "@/components/exchanges/CentralisedSection";
import DecentralisedSection from "@/components/exchanges/DecentralisedSection";
import { Button } from "@/components/ui/button";
import { CTA_PRIMARY, LESSON_ONE } from "@/lib/site";

export const Route = createFileRoute("/exchanges")({
  head: () => ({
    meta: [
      { title: "Where to buy crypto safely — Crypto Sapling" },
      {
        name: "description",
        content:
          "The established centralised exchanges and the main decentralised exchanges, explained for beginners — what each one is good at, what to watch for, and how to check it before you deposit anything.",
      },
    ],
  }),
  component: ExchangesPage,
});

function ExchangesPage() {
  return (
    <>
      <ExchangeGateway />

      <div className="mx-auto w-full max-w-5xl px-5 pb-20 sm:px-8">
        <ExchangeSwitcher />

        <Reveal className="mt-14 sm:mt-16">
          <p className="max-w-3xl font-heading text-xl font-medium leading-snug text-ink sm:text-2xl">
            There are thousands of exchanges and most of them exist to separate you from your money. These are
            the names that have been around long enough to be boring — what each is good at, and what to watch
            for.
          </p>
        </Reveal>

        <div className="mt-14">
          <CentralisedSection />
        </div>

        <DecentralisedSection />

        <Reveal className="mt-16">
          <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-night p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="font-heading text-xl font-semibold text-background">Not ready to buy anything?</h2>
              <p className="mt-1.5 text-base text-background/70">
                Good. Read the six lessons first — they cost nothing and they change what you do next.
              </p>
            </div>
            <Button
              asChild
              size="lg"
              className="w-full rounded-full bg-background px-6 font-semibold text-pine hover:bg-background/90 sm:w-auto"
            >
              <Link {...LESSON_ONE}>
                {CTA_PRIMARY}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </>
  );
}