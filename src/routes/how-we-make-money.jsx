import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Eye, HandCoins } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import Reveal from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { CTA_PRIMARY, LESSON_ONE } from "@/lib/site";

export const Route = createFileRoute("/how-we-make-money")({
  head: () => ({
    meta: [
      { title: "How we make money — Crypto Sapling" },
      {
        name: "description",
        content:
          "Exactly how Crypto Sapling is funded, what would change if that ever changes, and what we will never do for money.",
      },
    ],
  }),
  component: HowWeMakeMoneyPage,
});

function HowWeMakeMoneyPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-20 sm:px-8">
      <PageHeader
        eyebrow="Transparency"
        title="How we make money."
        intro="Short answer: right now, we don't. Longer answer below — because a site about not being scammed should be completely clear about this."
      />

      <Reveal>
        <div className="rounded-[2rem] border border-primary/20 bg-secondary/60 p-6 sm:p-8">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            <HandCoins className="h-4 w-4" aria-hidden="true" />
            Today
          </p>
          <h2 className="mt-3 font-heading text-2xl font-medium tracking-tight text-foreground">
            No ads. No affiliate links. No paid placements.
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-secondary-foreground/85">
            There is nothing on this site to click that pays us. No exchange has paid to be mentioned, no
            coin has paid to be ranked, and no email address has been sold — because none are collected.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 space-y-8">
        <Reveal>
          <div>
            <h2 className="font-heading text-xl font-semibold text-foreground">If that ever changes</h2>
            <p className="mt-2 text-lg leading-relaxed text-foreground/85">
              This site may eventually cover its costs through clearly labelled affiliate links — for
              example, a link to an exchange that pays a small commission if someone signs up. If that
              happens:
            </p>
            <ul className="mt-4 space-y-2.5 text-base leading-relaxed text-foreground/85">
              <li>· Every paid link will be labelled, in the place where you'd click it.</li>
              <li>· It will never change what a lesson says, or which lessons exist.</li>
              <li>· No exchange will ever be described as "safe" or "best" because of a payment.</li>
              <li>· This page will say so, with dates.</li>
            </ul>
          </div>
        </Reveal>

        <Reveal>
          <div>
            <h2 className="font-heading text-xl font-semibold text-foreground">What we'll never do</h2>
            <ul className="mt-3 space-y-3">
              {[
                "Run ads for coins or tokens.",
                "Accept payment to recommend or rank anything.",
                "Ask for your seed phrase, private keys or wallet access.",
                "Offer to trade or manage funds on your behalf.",
                "Sell, rent or share personal data — none is collected.",
                "Use urgency, countdowns or pressure tactics to move you.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-base leading-relaxed text-foreground/85">
                  <BadgeCheck className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal>
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Eye className="h-4 w-4 text-primary" aria-hidden="true" />
              The point of all this
            </p>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              If a site's income depends on you buying something, its advice can't be neutral. This one
              would rather stay small and honest than grow by recommending things you don't need.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Button asChild className="rounded-full px-6">
          <Link {...LESSON_ONE}>
            {CTA_PRIMARY}
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
        <Button asChild variant="outline" className="rounded-full px-6">
          <Link to="/about">Who's behind this</Link>
        </Button>
      </div>
    </div>
  );
}