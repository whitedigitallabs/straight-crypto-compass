import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowRight, Check, ShieldCheck, PhoneCall } from "lucide-react";
import NightBand from "@/components/site/NightBand";
import Reveal from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { GOLDEN_RULES, RED_FLAGS, SAFE_PRACTICES, SCAM_TYPES } from "@/lib/safety";
import { CTA_PRIMARY, LESSON_ONE } from "@/lib/site";

export const Route = createFileRoute("/safety")({
  head: () => ({
    meta: [
      { title: "The safety tour — Crypto Sapling" },
      {
        name: "description",
        content:
          "The red flags, the safe habits and the five scams beginners meet most — explained plainly, before you spend anything.",
      },
    ],
  }),
  component: SafetyPage,
});

function SafetyPage() {
  return (
    <>
      <NightBand
        eyebrow="The safety tour"
        title="Learn to spot it before it costs you."
        intro="Almost every crypto scam runs the same playbook. Once you've seen the pattern a few times, it stops working on you."
        action={{
          label: "Read lesson 5 — spotting scams",
          to: "/learn/$lessonId",
          params: { lessonId: "spotting-scams" },
        }}
      />
      <SafetyBody />
    </>
  );
}

// The tour itself stays in parchment; the band above is the only night on this page.
function SafetyBody() {
  return (
    <div className="mx-auto w-full max-w-5xl px-5 pb-20 pt-10 sm:px-8 sm:pt-12">
      <div className="grid gap-4 md:grid-cols-3">
        {GOLDEN_RULES.map((rule, index) => (
          <Reveal key={rule.title} delay={index * 80}>
            <div className="h-full rounded-3xl border border-primary/20 bg-secondary/60 p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-card text-primary">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-heading text-lg font-semibold text-foreground">{rule.title}</h2>
              <p className="mt-2 text-base leading-relaxed text-secondary-foreground/80">{rule.body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-12">
        <div className="grid overflow-hidden rounded-[2rem] border border-border bg-card lg:grid-cols-2">
          <div className="border-b border-border p-6 sm:p-8 lg:border-b-0 lg:border-r">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-warning">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              Slow down if you see
            </p>
            <ul className="mt-5 space-y-3">
              {RED_FLAGS.map((flag) => (
                <li key={flag} className="flex items-start gap-3 text-base leading-relaxed text-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-warning" aria-hidden="true" />
                  {flag}
                </li>
              ))}
            </ul>
          </div>
          <div className="p-6 sm:p-8">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              <Check className="h-4 w-4" aria-hidden="true" />
              You're on solid ground when
            </p>
            <ul className="mt-5 space-y-3">
              {SAFE_PRACTICES.map((practice) => (
                <li key={practice} className="flex items-start gap-3 text-base leading-relaxed text-foreground">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {practice}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>

      <div className="mt-14">
        <Reveal>
          <h2 className="font-heading text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
            The five you're most likely to meet
          </h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            None of these are exotic. They arrive as friendly messages, polished websites and people who
            seem to be helping.
          </p>
        </Reveal>

        <div className="mt-8 space-y-3">
          {SCAM_TYPES.map((scam, index) => (
            <Reveal key={scam.title} delay={index * 60}>
              <div className="rounded-3xl border border-border bg-card p-6 sm:p-7">
                <h3 className="font-heading text-lg font-semibold text-foreground">{scam.title}</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      What it looks like
                    </p>
                    <p className="mt-1.5 text-base leading-relaxed text-foreground/85">{scam.looksLike}</p>
                  </div>
                  <div className="rounded-2xl bg-secondary/60 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                      What to do
                    </p>
                    <p className="mt-1.5 text-base leading-relaxed text-foreground">{scam.doThis}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="mt-12">
        <div className="rounded-[2rem] border border-warning/25 bg-warning/[0.06] p-6 sm:p-8">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-warning">
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            If it's already happened
          </p>
          <h2 className="mt-3 font-heading text-2xl font-medium tracking-tight text-foreground">
            Do these four things, in this order.
          </h2>
          <ol className="mt-5 grid gap-4 sm:grid-cols-2">
            {[
              "Stop sending money — including any \"recovery fee\" someone asks for next.",
              "Move anything remaining into a wallet you control, from a device you trust.",
              "Change the passwords on your email and exchange accounts, and turn on app-based 2FA.",
              "Report it to your bank and to your local police or financial regulator. In the UK, that's Action Fraud.",
            ].map((step, index) => (
              <li key={step} className="flex gap-3 rounded-2xl bg-card p-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-warning/10 text-xs font-semibold text-warning">
                  {index + 1}
                </span>
                <span className="text-base leading-relaxed text-foreground">{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Losing money this way is not a failure of intelligence — these scams are designed by people who
            do it full time. Reporting it helps you and helps the next person.
          </p>
        </div>
      </Reveal>

      <Reveal className="mt-12">
        <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-night p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-heading text-xl font-semibold text-background">Ready for the calm version?</h2>
            <p className="mt-1.5 text-base text-background/70">
              The six lessons explain how all of this works, in order.
            </p>
          </div>
          <Button asChild size="lg" className="w-full rounded-full bg-background px-6 font-semibold text-pine hover:bg-background/90 sm:w-auto">
            <Link {...LESSON_ONE}>
              {CTA_PRIMARY}
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Reveal>
    </div>
  );
}